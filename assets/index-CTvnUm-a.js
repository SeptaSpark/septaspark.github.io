function Mv(s,e){for(var t=0;t<e.length;t++){const r=e[t];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in s)){const l=Object.getOwnPropertyDescriptor(r,o);l&&Object.defineProperty(s,o,l.get?l:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function Rg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Bu={exports:{}},ka={},zu={exports:{}},mt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var im;function Ev(){if(im)return mt;im=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function v(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,N={};function x(O,Q,ke){this.props=O,this.context=Q,this.refs=N,this.updater=ke||E}x.prototype.isReactComponent={},x.prototype.setState=function(O,Q){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,Q,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function y(){}y.prototype=x.prototype;function P(O,Q,ke){this.props=O,this.context=Q,this.refs=N,this.updater=ke||E}var R=P.prototype=new y;R.constructor=P,M(R,x.prototype),R.isPureReactComponent=!0;var b=Array.isArray,F=Object.prototype.hasOwnProperty,L={current:null},S={key:!0,ref:!0,__self:!0,__source:!0};function D(O,Q,ke){var ne,ge={},Ee=null,Fe=null;if(Q!=null)for(ne in Q.ref!==void 0&&(Fe=Q.ref),Q.key!==void 0&&(Ee=""+Q.key),Q)F.call(Q,ne)&&!S.hasOwnProperty(ne)&&(ge[ne]=Q[ne]);var _e=arguments.length-2;if(_e===1)ge.children=ke;else if(1<_e){for(var Ge=Array(_e),yt=0;yt<_e;yt++)Ge[yt]=arguments[yt+2];ge.children=Ge}if(O&&O.defaultProps)for(ne in _e=O.defaultProps,_e)ge[ne]===void 0&&(ge[ne]=_e[ne]);return{$$typeof:s,type:O,key:Ee,ref:Fe,props:ge,_owner:L.current}}function Y(O,Q){return{$$typeof:s,type:O.type,key:Q,ref:O.ref,props:O.props,_owner:O._owner}}function B(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function $(O){var Q={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(ke){return Q[ke]})}var se=/\/+/g;function V(O,Q){return typeof O=="object"&&O!==null&&O.key!=null?$(""+O.key):Q.toString(36)}function le(O,Q,ke,ne,ge){var Ee=typeof O;(Ee==="undefined"||Ee==="boolean")&&(O=null);var Fe=!1;if(O===null)Fe=!0;else switch(Ee){case"string":case"number":Fe=!0;break;case"object":switch(O.$$typeof){case s:case e:Fe=!0}}if(Fe)return Fe=O,ge=ge(Fe),O=ne===""?"."+V(Fe,0):ne,b(ge)?(ke="",O!=null&&(ke=O.replace(se,"$&/")+"/"),le(ge,Q,ke,"",function(yt){return yt})):ge!=null&&(B(ge)&&(ge=Y(ge,ke+(!ge.key||Fe&&Fe.key===ge.key?"":(""+ge.key).replace(se,"$&/")+"/")+O)),Q.push(ge)),1;if(Fe=0,ne=ne===""?".":ne+":",b(O))for(var _e=0;_e<O.length;_e++){Ee=O[_e];var Ge=ne+V(Ee,_e);Fe+=le(Ee,Q,ke,Ge,ge)}else if(Ge=v(O),typeof Ge=="function")for(O=Ge.call(O),_e=0;!(Ee=O.next()).done;)Ee=Ee.value,Ge=ne+V(Ee,_e++),Fe+=le(Ee,Q,ke,Ge,ge);else if(Ee==="object")throw Q=String(O),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return Fe}function oe(O,Q,ke){if(O==null)return O;var ne=[],ge=0;return le(O,ne,"","",function(Ee){return Q.call(ke,Ee,ge++)}),ne}function he(O){if(O._status===-1){var Q=O._result;Q=Q(),Q.then(function(ke){(O._status===0||O._status===-1)&&(O._status=1,O._result=ke)},function(ke){(O._status===0||O._status===-1)&&(O._status=2,O._result=ke)}),O._status===-1&&(O._status=0,O._result=Q)}if(O._status===1)return O._result.default;throw O._result}var G={current:null},j={transition:null},q={ReactCurrentDispatcher:G,ReactCurrentBatchConfig:j,ReactCurrentOwner:L};function K(){throw Error("act(...) is not supported in production builds of React.")}return mt.Children={map:oe,forEach:function(O,Q,ke){oe(O,function(){Q.apply(this,arguments)},ke)},count:function(O){var Q=0;return oe(O,function(){Q++}),Q},toArray:function(O){return oe(O,function(Q){return Q})||[]},only:function(O){if(!B(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},mt.Component=x,mt.Fragment=t,mt.Profiler=o,mt.PureComponent=P,mt.StrictMode=r,mt.Suspense=f,mt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=q,mt.act=K,mt.cloneElement=function(O,Q,ke){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var ne=M({},O.props),ge=O.key,Ee=O.ref,Fe=O._owner;if(Q!=null){if(Q.ref!==void 0&&(Ee=Q.ref,Fe=L.current),Q.key!==void 0&&(ge=""+Q.key),O.type&&O.type.defaultProps)var _e=O.type.defaultProps;for(Ge in Q)F.call(Q,Ge)&&!S.hasOwnProperty(Ge)&&(ne[Ge]=Q[Ge]===void 0&&_e!==void 0?_e[Ge]:Q[Ge])}var Ge=arguments.length-2;if(Ge===1)ne.children=ke;else if(1<Ge){_e=Array(Ge);for(var yt=0;yt<Ge;yt++)_e[yt]=arguments[yt+2];ne.children=_e}return{$$typeof:s,type:O.type,key:ge,ref:Ee,props:ne,_owner:Fe}},mt.createContext=function(O){return O={$$typeof:u,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},mt.createElement=D,mt.createFactory=function(O){var Q=D.bind(null,O);return Q.type=O,Q},mt.createRef=function(){return{current:null}},mt.forwardRef=function(O){return{$$typeof:h,render:O}},mt.isValidElement=B,mt.lazy=function(O){return{$$typeof:g,_payload:{_status:-1,_result:O},_init:he}},mt.memo=function(O,Q){return{$$typeof:p,type:O,compare:Q===void 0?null:Q}},mt.startTransition=function(O){var Q=j.transition;j.transition={};try{O()}finally{j.transition=Q}},mt.unstable_act=K,mt.useCallback=function(O,Q){return G.current.useCallback(O,Q)},mt.useContext=function(O){return G.current.useContext(O)},mt.useDebugValue=function(){},mt.useDeferredValue=function(O){return G.current.useDeferredValue(O)},mt.useEffect=function(O,Q){return G.current.useEffect(O,Q)},mt.useId=function(){return G.current.useId()},mt.useImperativeHandle=function(O,Q,ke){return G.current.useImperativeHandle(O,Q,ke)},mt.useInsertionEffect=function(O,Q){return G.current.useInsertionEffect(O,Q)},mt.useLayoutEffect=function(O,Q){return G.current.useLayoutEffect(O,Q)},mt.useMemo=function(O,Q){return G.current.useMemo(O,Q)},mt.useReducer=function(O,Q,ke){return G.current.useReducer(O,Q,ke)},mt.useRef=function(O){return G.current.useRef(O)},mt.useState=function(O){return G.current.useState(O)},mt.useSyncExternalStore=function(O,Q,ke){return G.current.useSyncExternalStore(O,Q,ke)},mt.useTransition=function(){return G.current.useTransition()},mt.version="18.3.1",mt}var rm;function xf(){return rm||(rm=1,zu.exports=Ev()),zu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm;function wv(){if(sm)return ka;sm=1;var s=xf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,p){var g,_={},v=null,E=null;p!==void 0&&(v=""+p),f.key!==void 0&&(v=""+f.key),f.ref!==void 0&&(E=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(_[g]=f[g]);if(h&&h.defaultProps)for(g in f=h.defaultProps,f)_[g]===void 0&&(_[g]=f[g]);return{$$typeof:e,type:h,key:v,ref:E,props:_,_owner:o.current}}return ka.Fragment=t,ka.jsx=u,ka.jsxs=u,ka}var am;function Tv(){return am||(am=1,Bu.exports=wv()),Bu.exports}var w=Tv(),xe=xf();const Ng=Rg(xe),Av=Mv({__proto__:null,default:Ng},[xe]);var hl={},Hu={exports:{}},Gn={},Gu={exports:{}},Vu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function bv(){return om||(om=1,(function(s){function e(j,q){var K=j.length;j.push(q);e:for(;0<K;){var O=K-1>>>1,Q=j[O];if(0<o(Q,q))j[O]=q,j[K]=Q,K=O;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var q=j[0],K=j.pop();if(K!==q){j[0]=K;e:for(var O=0,Q=j.length,ke=Q>>>1;O<ke;){var ne=2*(O+1)-1,ge=j[ne],Ee=ne+1,Fe=j[Ee];if(0>o(ge,K))Ee<Q&&0>o(Fe,ge)?(j[O]=Fe,j[Ee]=K,O=Ee):(j[O]=ge,j[ne]=K,O=ne);else if(Ee<Q&&0>o(Fe,K))j[O]=Fe,j[Ee]=K,O=Ee;else break e}}return q}function o(j,q){var K=j.sortIndex-q.sortIndex;return K!==0?K:j.id-q.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,h=u.now();s.unstable_now=function(){return u.now()-h}}var f=[],p=[],g=1,_=null,v=3,E=!1,M=!1,N=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(j){for(var q=t(p);q!==null;){if(q.callback===null)r(p);else if(q.startTime<=j)r(p),q.sortIndex=q.expirationTime,e(f,q);else break;q=t(p)}}function b(j){if(N=!1,R(j),!M)if(t(f)!==null)M=!0,he(F);else{var q=t(p);q!==null&&G(b,q.startTime-j)}}function F(j,q){M=!1,N&&(N=!1,y(D),D=-1),E=!0;var K=v;try{for(R(q),_=t(f);_!==null&&(!(_.expirationTime>q)||j&&!$());){var O=_.callback;if(typeof O=="function"){_.callback=null,v=_.priorityLevel;var Q=O(_.expirationTime<=q);q=s.unstable_now(),typeof Q=="function"?_.callback=Q:_===t(f)&&r(f),R(q)}else r(f);_=t(f)}if(_!==null)var ke=!0;else{var ne=t(p);ne!==null&&G(b,ne.startTime-q),ke=!1}return ke}finally{_=null,v=K,E=!1}}var L=!1,S=null,D=-1,Y=5,B=-1;function $(){return!(s.unstable_now()-B<Y)}function se(){if(S!==null){var j=s.unstable_now();B=j;var q=!0;try{q=S(!0,j)}finally{q?V():(L=!1,S=null)}}else L=!1}var V;if(typeof P=="function")V=function(){P(se)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,oe=le.port2;le.port1.onmessage=se,V=function(){oe.postMessage(null)}}else V=function(){x(se,0)};function he(j){S=j,L||(L=!0,V())}function G(j,q){D=x(function(){j(s.unstable_now())},q)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){M||E||(M=!0,he(F))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Y=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(j){switch(v){case 1:case 2:case 3:var q=3;break;default:q=v}var K=v;v=q;try{return j()}finally{v=K}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,q){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var K=v;v=j;try{return q()}finally{v=K}},s.unstable_scheduleCallback=function(j,q,K){var O=s.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?O+K:O):K=O,j){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=K+Q,j={id:g++,callback:q,priorityLevel:j,startTime:K,expirationTime:Q,sortIndex:-1},K>O?(j.sortIndex=K,e(p,j),t(f)===null&&j===t(p)&&(N?(y(D),D=-1):N=!0,G(b,K-O))):(j.sortIndex=Q,e(f,j),M||E||(M=!0,he(F))),j},s.unstable_shouldYield=$,s.unstable_wrapCallback=function(j){var q=v;return function(){var K=v;v=q;try{return j.apply(this,arguments)}finally{v=K}}}})(Vu)),Vu}var lm;function Cv(){return lm||(lm=1,Gu.exports=bv()),Gu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function Rv(){if(cm)return Gn;cm=1;var s=xf(),e=Cv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function v(n){return f.call(_,n)?!0:f.call(g,n)?!1:p.test(n)?_[n]=!0:(g[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function N(n,i,a,c,d,m,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new N(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new N(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new N(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new N(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new N(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new N(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new N(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new N(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new N(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,P);x[i]=new N(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,P);x[i]=new N(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,P);x[i]=new N(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new N(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new N("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new N(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,i,a,c){var d=x.hasOwnProperty(i)?x[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,d,c)&&(a=null),c||d===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var b=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),L=Symbol.for("react.portal"),S=Symbol.for("react.fragment"),D=Symbol.for("react.strict_mode"),Y=Symbol.for("react.profiler"),B=Symbol.for("react.provider"),$=Symbol.for("react.context"),se=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),he=Symbol.for("react.lazy"),G=Symbol.for("react.offscreen"),j=Symbol.iterator;function q(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var K=Object.assign,O;function Q(n){if(O===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+n}var ke=!1;function ne(n,i){if(!n||ke)return"";ke=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var d=ce.stack.split(`
`),m=c.stack.split(`
`),T=d.length-1,U=m.length-1;1<=T&&0<=U&&d[T]!==m[U];)U--;for(;1<=T&&0<=U;T--,U--)if(d[T]!==m[U]){if(T!==1||U!==1)do if(T--,U--,0>U||d[T]!==m[U]){var H=`
`+d[T].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=T&&0<=U);break}}}finally{ke=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?Q(n):""}function ge(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=ne(n.type,!1),n;case 11:return n=ne(n.type.render,!1),n;case 1:return n=ne(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case S:return"Fragment";case L:return"Portal";case Y:return"Profiler";case D:return"StrictMode";case V:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case $:return(n.displayName||"Context")+".Consumer";case B:return(n._context.displayName||"Context")+".Provider";case se:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case he:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function Fe(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===D?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ge(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function yt(n){var i=Ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(T){c=""+T,m.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function et(n){n._valueTracker||(n._valueTracker=yt(n))}function wt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ge(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ct(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ft(n,i){var a=i.checked;return K({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function tn(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ot(n,i){i=i.checked,i!=null&&R(n,"checked",i,!1)}function _n(n,i){Ot(n,i);var a=_e(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Rn(n,i.type,a):i.hasOwnProperty("defaultValue")&&Rn(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Lt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Rn(n,i,a){(i!=="number"||Ct(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Xt=Array.isArray;function nn(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Sn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return K({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Nn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Xt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function W(n,i){var a=_e(i.value),c=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Pn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function It(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Pt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?It(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Re,Yt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Re=Re||document.createElement("div"),Re.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Re.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Je(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var st={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},I=["Webkit","ms","Moz","O"];Object.keys(st).forEach(function(n){I.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),st[i]=st[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||st.hasOwnProperty(n)&&st[n]?(""+i).trim():i+"px"}function J(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=A(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var Se=K({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pe(n,i){if(i){if(Se[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ne=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fe=null,Ae=null,ze=null;function k(n){if(n=Ea(n)){if(typeof fe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Co(i),fe(n.stateNode,n.type,i))}}function ue(n){Ae?ze?ze.push(n):ze=[n]:Ae=n}function ve(){if(Ae){var n=Ae,i=ze;if(ze=Ae=null,k(n),i)for(n=0;n<i.length;n++)k(i[n])}}function Te(n,i){return n(i)}function Le(){}var Ie=!1;function nt(n,i,a){if(Ie)return n(i,a);Ie=!0;try{return Te(n,i,a)}finally{Ie=!1,(Ae!==null||ze!==null)&&(Le(),ve())}}function me(n,i){var a=n.stateNode;if(a===null)return null;var c=Co(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ct=!1;if(h)try{var We={};Object.defineProperty(We,"passive",{get:function(){ct=!0}}),window.addEventListener("test",We,We),window.removeEventListener("test",We,We)}catch{ct=!1}function Ue(n,i,a,c,d,m,T,U,H){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Me){this.onError(Me)}}var ot=!1,kt=null,yn=!1,cs=null,ia={onError:function(n){ot=!0,kt=n}};function cc(n,i,a,c,d,m,T,U,H){ot=!1,kt=null,Ue.apply(ia,arguments)}function lo(n,i,a,c,d,m,T,U,H){if(cc.apply(this,arguments),ot){if(ot){var ce=kt;ot=!1,kt=null}else throw Error(t(198));yn||(yn=!0,cs=ce)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function wi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function us(n){if(Ei(n)!==n)throw Error(t(188))}function co(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return us(d),n;if(m===c)return us(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var T=!1,U=d.child;U;){if(U===a){T=!0,a=d,c=m;break}if(U===c){T=!0,c=d,a=m;break}U=U.sibling}if(!T){for(U=m.child;U;){if(U===a){T=!0,a=m,c=d;break}if(U===c){T=!0,c=m,a=d;break}U=U.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ra(n){return n=co(n),n!==null?Fr(n):null}function Fr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Fr(n);if(i!==null)return i;n=n.sibling}return null}var sa=e.unstable_scheduleCallback,aa=e.unstable_cancelCallback,Ur=e.unstable_shouldYield,uc=e.unstable_requestPaint,Gt=e.unstable_now,uo=e.unstable_getCurrentPriorityLevel,oa=e.unstable_ImmediatePriority,fo=e.unstable_UserBlockingPriority,ds=e.unstable_NormalPriority,ho=e.unstable_LowPriority,C=e.unstable_IdlePriority,z=null,ie=null;function ee(n){if(ie&&typeof ie.onCommitFiberRoot=="function")try{ie.onCommitFiberRoot(z,n,void 0,(n.current.flags&128)===128)}catch{}}var Z=Math.clz32?Math.clz32:De,Pe=Math.log,Xe=Math.LN2;function De(n){return n>>>=0,n===0?32:31-(Pe(n)/Xe|0)|0}var Oe=64,Qe=4194304;function tt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function dt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,T=a&268435455;if(T!==0){var U=T&~d;U!==0?c=tt(U):(m&=T,m!==0&&(c=tt(m)))}else T=a&~d,T!==0?c=tt(T):m!==0&&(c=tt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Z(i),d=1<<a,c|=n[a],i&=~d;return c}function Ye(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ht(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var T=31-Z(m),U=1<<T,H=d[T];H===-1?((U&a)===0||(U&c)!==0)&&(d[T]=Ye(U,i)):H<=i&&(n.expiredLanes|=U),m&=~U}}function Ft(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Rt(){var n=Oe;return Oe<<=1,(Oe&4194240)===0&&(Oe=64),n}function At(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function $t(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Z(i),n[i]=a}function je(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Z(a),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~m}}function on(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Z(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var Ke=0;function Ti(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var ln,ar,li,Ai,_t,Kt=!1,Mn=[],Mt=null,Dt=null,cn=null,or=new Map,la=new Map,lr=[],W0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zf(n,i){switch(n){case"focusin":case"focusout":Mt=null;break;case"dragenter":case"dragleave":Dt=null;break;case"mouseover":case"mouseout":cn=null;break;case"pointerover":case"pointerout":or.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":la.delete(i.pointerId)}}function ca(n,i,a,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ea(i),i!==null&&ar(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function X0(n,i,a,c,d){switch(i){case"focusin":return Mt=ca(Mt,n,i,a,c,d),!0;case"dragenter":return Dt=ca(Dt,n,i,a,c,d),!0;case"mouseover":return cn=ca(cn,n,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return or.set(m,ca(or.get(m)||null,n,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,la.set(m,ca(la.get(m)||null,n,i,a,c,d)),!0}return!1}function Hf(n){var i=Or(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=wi(a),i!==null){n.blockedOn=i,_t(n.priority,function(){li(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function po(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=fc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ne=c,a.target.dispatchEvent(c),Ne=null}else return i=Ea(a),i!==null&&ar(i),n.blockedOn=a,!1;i.shift()}return!0}function Gf(n,i,a){po(n)&&a.delete(i)}function j0(){Kt=!1,Mt!==null&&po(Mt)&&(Mt=null),Dt!==null&&po(Dt)&&(Dt=null),cn!==null&&po(cn)&&(cn=null),or.forEach(Gf),la.forEach(Gf)}function ua(n,i){n.blockedOn===i&&(n.blockedOn=null,Kt||(Kt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,j0)))}function da(n){function i(d){return ua(d,n)}if(0<Mn.length){ua(Mn[0],n);for(var a=1;a<Mn.length;a++){var c=Mn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Mt!==null&&ua(Mt,n),Dt!==null&&ua(Dt,n),cn!==null&&ua(cn,n),or.forEach(i),la.forEach(i),a=0;a<lr.length;a++)c=lr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<lr.length&&(a=lr[0],a.blockedOn===null);)Hf(a),a.blockedOn===null&&lr.shift()}var fs=b.ReactCurrentBatchConfig,mo=!0;function q0(n,i,a,c){var d=Ke,m=fs.transition;fs.transition=null;try{Ke=1,dc(n,i,a,c)}finally{Ke=d,fs.transition=m}}function Y0(n,i,a,c){var d=Ke,m=fs.transition;fs.transition=null;try{Ke=4,dc(n,i,a,c)}finally{Ke=d,fs.transition=m}}function dc(n,i,a,c){if(mo){var d=fc(n,i,a,c);if(d===null)Rc(n,i,c,go,a),zf(n,c);else if(X0(d,n,i,a,c))c.stopPropagation();else if(zf(n,c),i&4&&-1<W0.indexOf(n)){for(;d!==null;){var m=Ea(d);if(m!==null&&ln(m),m=fc(n,i,a,c),m===null&&Rc(n,i,c,go,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else Rc(n,i,c,null,a)}}var go=null;function fc(n,i,a,c){if(go=null,n=de(c),n=Or(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=wi(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return go=n,null}function Vf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(uo()){case oa:return 1;case fo:return 4;case ds:case ho:return 16;case C:return 536870912;default:return 16}default:return 16}}var cr=null,hc=null,xo=null;function Wf(){if(xo)return xo;var n,i=hc,a=i.length,c,d="value"in cr?cr.value:cr.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===d[m-c];c++);return xo=d.slice(n,1<c?1-c:void 0)}function vo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function _o(){return!0}function Xf(){return!1}function Xn(n){function i(a,c,d,m,T){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=T,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?_o:Xf,this.isPropagationStopped=Xf,this}return K(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_o)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_o)},persist:function(){},isPersistent:_o}),i}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pc=Xn(hs),fa=K({},hs,{view:0,detail:0}),$0=Xn(fa),mc,gc,ha,So=K({},fa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ha&&(ha&&n.type==="mousemove"?(mc=n.screenX-ha.screenX,gc=n.screenY-ha.screenY):gc=mc=0,ha=n),mc)},movementY:function(n){return"movementY"in n?n.movementY:gc}}),jf=Xn(So),K0=K({},So,{dataTransfer:0}),Z0=Xn(K0),Q0=K({},fa,{relatedTarget:0}),xc=Xn(Q0),J0=K({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),ex=Xn(J0),tx=K({},hs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),nx=Xn(tx),ix=K({},hs,{data:0}),qf=Xn(ix),rx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ax={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ox(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=ax[n])?!!i[n]:!1}function vc(){return ox}var lx=K({},fa,{key:function(n){if(n.key){var i=rx[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=vo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?sx[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vc,charCode:function(n){return n.type==="keypress"?vo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?vo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),cx=Xn(lx),ux=K({},So,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yf=Xn(ux),dx=K({},fa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vc}),fx=Xn(dx),hx=K({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),px=Xn(hx),mx=K({},So,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),gx=Xn(mx),xx=[9,13,27,32],_c=h&&"CompositionEvent"in window,pa=null;h&&"documentMode"in document&&(pa=document.documentMode);var vx=h&&"TextEvent"in window&&!pa,$f=h&&(!_c||pa&&8<pa&&11>=pa),Kf=" ",Zf=!1;function Qf(n,i){switch(n){case"keyup":return xx.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ps=!1;function _x(n,i){switch(n){case"compositionend":return Jf(i);case"keypress":return i.which!==32?null:(Zf=!0,Kf);case"textInput":return n=i.data,n===Kf&&Zf?null:n;default:return null}}function Sx(n,i){if(ps)return n==="compositionend"||!_c&&Qf(n,i)?(n=Wf(),xo=hc=cr=null,ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return $f&&i.locale!=="ko"?null:i.data;default:return null}}var yx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function eh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!yx[n.type]:i==="textarea"}function th(n,i,a,c){ue(c),i=To(i,"onChange"),0<i.length&&(a=new pc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var ma=null,ga=null;function Mx(n){_h(n,0)}function yo(n){var i=_s(n);if(wt(i))return n}function Ex(n,i){if(n==="change")return i}var nh=!1;if(h){var Sc;if(h){var yc="oninput"in document;if(!yc){var ih=document.createElement("div");ih.setAttribute("oninput","return;"),yc=typeof ih.oninput=="function"}Sc=yc}else Sc=!1;nh=Sc&&(!document.documentMode||9<document.documentMode)}function rh(){ma&&(ma.detachEvent("onpropertychange",sh),ga=ma=null)}function sh(n){if(n.propertyName==="value"&&yo(ga)){var i=[];th(i,ga,n,de(n)),nt(Mx,i)}}function wx(n,i,a){n==="focusin"?(rh(),ma=i,ga=a,ma.attachEvent("onpropertychange",sh)):n==="focusout"&&rh()}function Tx(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return yo(ga)}function Ax(n,i){if(n==="click")return yo(i)}function bx(n,i){if(n==="input"||n==="change")return yo(i)}function Cx(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:Cx;function xa(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!f.call(i,d)||!ci(n[d],i[d]))return!1}return!0}function ah(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function oh(n,i){var a=ah(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=ah(a)}}function lh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?lh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function ch(){for(var n=window,i=Ct();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ct(n.document)}return i}function Mc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Rx(n){var i=ch(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&lh(a.ownerDocument.documentElement,a)){if(c!==null&&Mc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=oh(a,m);var T=oh(a,c);d&&T&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Nx=h&&"documentMode"in document&&11>=document.documentMode,ms=null,Ec=null,va=null,wc=!1;function uh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;wc||ms==null||ms!==Ct(c)||(c=ms,"selectionStart"in c&&Mc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),va&&xa(va,c)||(va=c,c=To(Ec,"onSelect"),0<c.length&&(i=new pc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ms)))}function Mo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var gs={animationend:Mo("Animation","AnimationEnd"),animationiteration:Mo("Animation","AnimationIteration"),animationstart:Mo("Animation","AnimationStart"),transitionend:Mo("Transition","TransitionEnd")},Tc={},dh={};h&&(dh=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Eo(n){if(Tc[n])return Tc[n];if(!gs[n])return n;var i=gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in dh)return Tc[n]=i[a];return n}var fh=Eo("animationend"),hh=Eo("animationiteration"),ph=Eo("animationstart"),mh=Eo("transitionend"),gh=new Map,xh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ur(n,i){gh.set(n,i),l(i,[n])}for(var Ac=0;Ac<xh.length;Ac++){var bc=xh[Ac],Px=bc.toLowerCase(),Dx=bc[0].toUpperCase()+bc.slice(1);ur(Px,"on"+Dx)}ur(fh,"onAnimationEnd"),ur(hh,"onAnimationIteration"),ur(ph,"onAnimationStart"),ur("dblclick","onDoubleClick"),ur("focusin","onFocus"),ur("focusout","onBlur"),ur(mh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _a="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Lx=new Set("cancel close invalid load scroll toggle".split(" ").concat(_a));function vh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,lo(c,i,void 0,n),n.currentTarget=null}function _h(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var T=c.length-1;0<=T;T--){var U=c[T],H=U.instance,ce=U.currentTarget;if(U=U.listener,H!==m&&d.isPropagationStopped())break e;vh(d,U,ce),m=H}else for(T=0;T<c.length;T++){if(U=c[T],H=U.instance,ce=U.currentTarget,U=U.listener,H!==m&&d.isPropagationStopped())break e;vh(d,U,ce),m=H}}}if(yn)throw n=cs,yn=!1,cs=null,n}function Bt(n,i){var a=i[Fc];a===void 0&&(a=i[Fc]=new Set);var c=n+"__bubble";a.has(c)||(Sh(i,n,2,!1),a.add(c))}function Cc(n,i,a){var c=0;i&&(c|=4),Sh(a,n,c,i)}var wo="_reactListening"+Math.random().toString(36).slice(2);function Sa(n){if(!n[wo]){n[wo]=!0,r.forEach(function(a){a!=="selectionchange"&&(Lx.has(a)||Cc(a,!1,n),Cc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[wo]||(i[wo]=!0,Cc("selectionchange",!1,i))}}function Sh(n,i,a,c){switch(Vf(i)){case 1:var d=q0;break;case 4:d=Y0;break;default:d=dc}a=d.bind(null,i,a,n),d=void 0,!ct||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Rc(n,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var U=c.stateNode.containerInfo;if(U===d||U.nodeType===8&&U.parentNode===d)break;if(T===4)for(T=c.return;T!==null;){var H=T.tag;if((H===3||H===4)&&(H=T.stateNode.containerInfo,H===d||H.nodeType===8&&H.parentNode===d))return;T=T.return}for(;U!==null;){if(T=Or(U),T===null)return;if(H=T.tag,H===5||H===6){c=m=T;continue e}U=U.parentNode}}c=c.return}nt(function(){var ce=m,Me=de(a),we=[];e:{var ye=gh.get(n);if(ye!==void 0){var He=pc,qe=n;switch(n){case"keypress":if(vo(a)===0)break e;case"keydown":case"keyup":He=cx;break;case"focusin":qe="focus",He=xc;break;case"focusout":qe="blur",He=xc;break;case"beforeblur":case"afterblur":He=xc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":He=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":He=Z0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":He=fx;break;case fh:case hh:case ph:He=ex;break;case mh:He=px;break;case"scroll":He=$0;break;case"wheel":He=gx;break;case"copy":case"cut":case"paste":He=nx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":He=Yf}var $e=(i&4)!==0,Jt=!$e&&n==="scroll",te=$e?ye!==null?ye+"Capture":null:ye;$e=[];for(var X=ce,re;X!==null;){re=X;var be=re.stateNode;if(re.tag===5&&be!==null&&(re=be,te!==null&&(be=me(X,te),be!=null&&$e.push(ya(X,be,re)))),Jt)break;X=X.return}0<$e.length&&(ye=new He(ye,qe,null,a,Me),we.push({event:ye,listeners:$e}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",He=n==="mouseout"||n==="pointerout",ye&&a!==Ne&&(qe=a.relatedTarget||a.fromElement)&&(Or(qe)||qe[Bi]))break e;if((He||ye)&&(ye=Me.window===Me?Me:(ye=Me.ownerDocument)?ye.defaultView||ye.parentWindow:window,He?(qe=a.relatedTarget||a.toElement,He=ce,qe=qe?Or(qe):null,qe!==null&&(Jt=Ei(qe),qe!==Jt||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(He=null,qe=ce),He!==qe)){if($e=jf,be="onMouseLeave",te="onMouseEnter",X="mouse",(n==="pointerout"||n==="pointerover")&&($e=Yf,be="onPointerLeave",te="onPointerEnter",X="pointer"),Jt=He==null?ye:_s(He),re=qe==null?ye:_s(qe),ye=new $e(be,X+"leave",He,a,Me),ye.target=Jt,ye.relatedTarget=re,be=null,Or(Me)===ce&&($e=new $e(te,X+"enter",qe,a,Me),$e.target=re,$e.relatedTarget=Jt,be=$e),Jt=be,He&&qe)t:{for($e=He,te=qe,X=0,re=$e;re;re=xs(re))X++;for(re=0,be=te;be;be=xs(be))re++;for(;0<X-re;)$e=xs($e),X--;for(;0<re-X;)te=xs(te),re--;for(;X--;){if($e===te||te!==null&&$e===te.alternate)break t;$e=xs($e),te=xs(te)}$e=null}else $e=null;He!==null&&yh(we,ye,He,$e,!1),qe!==null&&Jt!==null&&yh(we,Jt,qe,$e,!0)}}e:{if(ye=ce?_s(ce):window,He=ye.nodeName&&ye.nodeName.toLowerCase(),He==="select"||He==="input"&&ye.type==="file")var Ze=Ex;else if(eh(ye))if(nh)Ze=bx;else{Ze=Tx;var it=wx}else(He=ye.nodeName)&&He.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(Ze=Ax);if(Ze&&(Ze=Ze(n,ce))){th(we,Ze,a,Me);break e}it&&it(n,ye,ce),n==="focusout"&&(it=ye._wrapperState)&&it.controlled&&ye.type==="number"&&Rn(ye,"number",ye.value)}switch(it=ce?_s(ce):window,n){case"focusin":(eh(it)||it.contentEditable==="true")&&(ms=it,Ec=ce,va=null);break;case"focusout":va=Ec=ms=null;break;case"mousedown":wc=!0;break;case"contextmenu":case"mouseup":case"dragend":wc=!1,uh(we,a,Me);break;case"selectionchange":if(Nx)break;case"keydown":case"keyup":uh(we,a,Me)}var rt;if(_c)e:{switch(n){case"compositionstart":var at="onCompositionStart";break e;case"compositionend":at="onCompositionEnd";break e;case"compositionupdate":at="onCompositionUpdate";break e}at=void 0}else ps?Qf(n,a)&&(at="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(at="onCompositionStart");at&&($f&&a.locale!=="ko"&&(ps||at!=="onCompositionStart"?at==="onCompositionEnd"&&ps&&(rt=Wf()):(cr=Me,hc="value"in cr?cr.value:cr.textContent,ps=!0)),it=To(ce,at),0<it.length&&(at=new qf(at,n,null,a,Me),we.push({event:at,listeners:it}),rt?at.data=rt:(rt=Jf(a),rt!==null&&(at.data=rt)))),(rt=vx?_x(n,a):Sx(n,a))&&(ce=To(ce,"onBeforeInput"),0<ce.length&&(Me=new qf("onBeforeInput","beforeinput",null,a,Me),we.push({event:Me,listeners:ce}),Me.data=rt))}_h(we,i)})}function ya(n,i,a){return{instance:n,listener:i,currentTarget:a}}function To(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=me(n,a),m!=null&&c.unshift(ya(n,m,d)),m=me(n,i),m!=null&&c.push(ya(n,m,d))),n=n.return}return c}function xs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function yh(n,i,a,c,d){for(var m=i._reactName,T=[];a!==null&&a!==c;){var U=a,H=U.alternate,ce=U.stateNode;if(H!==null&&H===c)break;U.tag===5&&ce!==null&&(U=ce,d?(H=me(a,m),H!=null&&T.unshift(ya(a,H,U))):d||(H=me(a,m),H!=null&&T.push(ya(a,H,U)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var Ix=/\r\n?/g,Fx=/\u0000|\uFFFD/g;function Mh(n){return(typeof n=="string"?n:""+n).replace(Ix,`
`).replace(Fx,"")}function Ao(n,i,a){if(i=Mh(i),Mh(n)!==i&&a)throw Error(t(425))}function bo(){}var Nc=null,Pc=null;function Dc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lc=typeof setTimeout=="function"?setTimeout:void 0,Ux=typeof clearTimeout=="function"?clearTimeout:void 0,Eh=typeof Promise=="function"?Promise:void 0,Ox=typeof queueMicrotask=="function"?queueMicrotask:typeof Eh<"u"?function(n){return Eh.resolve(null).then(n).catch(kx)}:Lc;function kx(n){setTimeout(function(){throw n})}function Ic(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),da(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);da(i)}function dr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function wh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var vs=Math.random().toString(36).slice(2),bi="__reactFiber$"+vs,Ma="__reactProps$"+vs,Bi="__reactContainer$"+vs,Fc="__reactEvents$"+vs,Bx="__reactListeners$"+vs,zx="__reactHandles$"+vs;function Or(n){var i=n[bi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Bi]||a[bi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=wh(n);n!==null;){if(a=n[bi])return a;n=wh(n)}return i}n=a,a=n.parentNode}return null}function Ea(n){return n=n[bi]||n[Bi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function _s(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Co(n){return n[Ma]||null}var Uc=[],Ss=-1;function fr(n){return{current:n}}function zt(n){0>Ss||(n.current=Uc[Ss],Uc[Ss]=null,Ss--)}function Ut(n,i){Ss++,Uc[Ss]=n.current,n.current=i}var hr={},En=fr(hr),On=fr(!1),kr=hr;function ys(n,i){var a=n.type.contextTypes;if(!a)return hr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function kn(n){return n=n.childContextTypes,n!=null}function Ro(){zt(On),zt(En)}function Th(n,i,a){if(En.current!==hr)throw Error(t(168));Ut(En,i),Ut(On,a)}function Ah(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Fe(n)||"Unknown",d));return K({},a,c)}function No(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||hr,kr=En.current,Ut(En,n),Ut(On,On.current),!0}function bh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Ah(n,i,kr),c.__reactInternalMemoizedMergedChildContext=n,zt(On),zt(En),Ut(En,n)):zt(On),Ut(On,a)}var zi=null,Po=!1,Oc=!1;function Ch(n){zi===null?zi=[n]:zi.push(n)}function Hx(n){Po=!0,Ch(n)}function pr(){if(!Oc&&zi!==null){Oc=!0;var n=0,i=Ke;try{var a=zi;for(Ke=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}zi=null,Po=!1}catch(d){throw zi!==null&&(zi=zi.slice(n+1)),sa(oa,pr),d}finally{Ke=i,Oc=!1}}return null}var Ms=[],Es=0,Do=null,Lo=0,Jn=[],ei=0,Br=null,Hi=1,Gi="";function zr(n,i){Ms[Es++]=Lo,Ms[Es++]=Do,Do=n,Lo=i}function Rh(n,i,a){Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=Br,Br=n;var c=Hi;n=Gi;var d=32-Z(c)-1;c&=~(1<<d),a+=1;var m=32-Z(i)+d;if(30<m){var T=d-d%5;m=(c&(1<<T)-1).toString(32),c>>=T,d-=T,Hi=1<<32-Z(i)+d|a<<d|c,Gi=m+n}else Hi=1<<m|a<<d|c,Gi=n}function kc(n){n.return!==null&&(zr(n,1),Rh(n,1,0))}function Bc(n){for(;n===Do;)Do=Ms[--Es],Ms[Es]=null,Lo=Ms[--Es],Ms[Es]=null;for(;n===Br;)Br=Jn[--ei],Jn[ei]=null,Gi=Jn[--ei],Jn[ei]=null,Hi=Jn[--ei],Jn[ei]=null}var jn=null,qn=null,Vt=!1,ui=null;function Nh(n,i){var a=ri(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Ph(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,jn=n,qn=dr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,jn=n,qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Br!==null?{id:Hi,overflow:Gi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ri(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,jn=n,qn=null,!0):!1;default:return!1}}function zc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Hc(n){if(Vt){var i=qn;if(i){var a=i;if(!Ph(n,i)){if(zc(n))throw Error(t(418));i=dr(a.nextSibling);var c=jn;i&&Ph(n,i)?Nh(c,a):(n.flags=n.flags&-4097|2,Vt=!1,jn=n)}}else{if(zc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Vt=!1,jn=n}}}function Dh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function Io(n){if(n!==jn)return!1;if(!Vt)return Dh(n),Vt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Dc(n.type,n.memoizedProps)),i&&(i=qn)){if(zc(n))throw Lh(),Error(t(418));for(;i;)Nh(n,i),i=dr(i.nextSibling)}if(Dh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){qn=dr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}qn=null}}else qn=jn?dr(n.stateNode.nextSibling):null;return!0}function Lh(){for(var n=qn;n;)n=dr(n.nextSibling)}function ws(){qn=jn=null,Vt=!1}function Gc(n){ui===null?ui=[n]:ui.push(n)}var Gx=b.ReactCurrentBatchConfig;function wa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(T){var U=d.refs;T===null?delete U[m]:U[m]=T},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Fo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Ih(n){var i=n._init;return i(n._payload)}function Fh(n){function i(te,X){if(n){var re=te.deletions;re===null?(te.deletions=[X],te.flags|=16):re.push(X)}}function a(te,X){if(!n)return null;for(;X!==null;)i(te,X),X=X.sibling;return null}function c(te,X){for(te=new Map;X!==null;)X.key!==null?te.set(X.key,X):te.set(X.index,X),X=X.sibling;return te}function d(te,X){return te=Mr(te,X),te.index=0,te.sibling=null,te}function m(te,X,re){return te.index=re,n?(re=te.alternate,re!==null?(re=re.index,re<X?(te.flags|=2,X):re):(te.flags|=2,X)):(te.flags|=1048576,X)}function T(te){return n&&te.alternate===null&&(te.flags|=2),te}function U(te,X,re,be){return X===null||X.tag!==6?(X=Lu(re,te.mode,be),X.return=te,X):(X=d(X,re),X.return=te,X)}function H(te,X,re,be){var Ze=re.type;return Ze===S?Me(te,X,re.props.children,be,re.key):X!==null&&(X.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&Ih(Ze)===X.type)?(be=d(X,re.props),be.ref=wa(te,X,re),be.return=te,be):(be=sl(re.type,re.key,re.props,null,te.mode,be),be.ref=wa(te,X,re),be.return=te,be)}function ce(te,X,re,be){return X===null||X.tag!==4||X.stateNode.containerInfo!==re.containerInfo||X.stateNode.implementation!==re.implementation?(X=Iu(re,te.mode,be),X.return=te,X):(X=d(X,re.children||[]),X.return=te,X)}function Me(te,X,re,be,Ze){return X===null||X.tag!==7?(X=Yr(re,te.mode,be,Ze),X.return=te,X):(X=d(X,re),X.return=te,X)}function we(te,X,re){if(typeof X=="string"&&X!==""||typeof X=="number")return X=Lu(""+X,te.mode,re),X.return=te,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case F:return re=sl(X.type,X.key,X.props,null,te.mode,re),re.ref=wa(te,null,X),re.return=te,re;case L:return X=Iu(X,te.mode,re),X.return=te,X;case he:var be=X._init;return we(te,be(X._payload),re)}if(Xt(X)||q(X))return X=Yr(X,te.mode,re,null),X.return=te,X;Fo(te,X)}return null}function ye(te,X,re,be){var Ze=X!==null?X.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return Ze!==null?null:U(te,X,""+re,be);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case F:return re.key===Ze?H(te,X,re,be):null;case L:return re.key===Ze?ce(te,X,re,be):null;case he:return Ze=re._init,ye(te,X,Ze(re._payload),be)}if(Xt(re)||q(re))return Ze!==null?null:Me(te,X,re,be,null);Fo(te,re)}return null}function He(te,X,re,be,Ze){if(typeof be=="string"&&be!==""||typeof be=="number")return te=te.get(re)||null,U(X,te,""+be,Ze);if(typeof be=="object"&&be!==null){switch(be.$$typeof){case F:return te=te.get(be.key===null?re:be.key)||null,H(X,te,be,Ze);case L:return te=te.get(be.key===null?re:be.key)||null,ce(X,te,be,Ze);case he:var it=be._init;return He(te,X,re,it(be._payload),Ze)}if(Xt(be)||q(be))return te=te.get(re)||null,Me(X,te,be,Ze,null);Fo(X,be)}return null}function qe(te,X,re,be){for(var Ze=null,it=null,rt=X,at=X=0,gn=null;rt!==null&&at<re.length;at++){rt.index>at?(gn=rt,rt=null):gn=rt.sibling;var Tt=ye(te,rt,re[at],be);if(Tt===null){rt===null&&(rt=gn);break}n&&rt&&Tt.alternate===null&&i(te,rt),X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt,rt=gn}if(at===re.length)return a(te,rt),Vt&&zr(te,at),Ze;if(rt===null){for(;at<re.length;at++)rt=we(te,re[at],be),rt!==null&&(X=m(rt,X,at),it===null?Ze=rt:it.sibling=rt,it=rt);return Vt&&zr(te,at),Ze}for(rt=c(te,rt);at<re.length;at++)gn=He(rt,te,at,re[at],be),gn!==null&&(n&&gn.alternate!==null&&rt.delete(gn.key===null?at:gn.key),X=m(gn,X,at),it===null?Ze=gn:it.sibling=gn,it=gn);return n&&rt.forEach(function(Er){return i(te,Er)}),Vt&&zr(te,at),Ze}function $e(te,X,re,be){var Ze=q(re);if(typeof Ze!="function")throw Error(t(150));if(re=Ze.call(re),re==null)throw Error(t(151));for(var it=Ze=null,rt=X,at=X=0,gn=null,Tt=re.next();rt!==null&&!Tt.done;at++,Tt=re.next()){rt.index>at?(gn=rt,rt=null):gn=rt.sibling;var Er=ye(te,rt,Tt.value,be);if(Er===null){rt===null&&(rt=gn);break}n&&rt&&Er.alternate===null&&i(te,rt),X=m(Er,X,at),it===null?Ze=Er:it.sibling=Er,it=Er,rt=gn}if(Tt.done)return a(te,rt),Vt&&zr(te,at),Ze;if(rt===null){for(;!Tt.done;at++,Tt=re.next())Tt=we(te,Tt.value,be),Tt!==null&&(X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return Vt&&zr(te,at),Ze}for(rt=c(te,rt);!Tt.done;at++,Tt=re.next())Tt=He(rt,te,at,Tt.value,be),Tt!==null&&(n&&Tt.alternate!==null&&rt.delete(Tt.key===null?at:Tt.key),X=m(Tt,X,at),it===null?Ze=Tt:it.sibling=Tt,it=Tt);return n&&rt.forEach(function(yv){return i(te,yv)}),Vt&&zr(te,at),Ze}function Jt(te,X,re,be){if(typeof re=="object"&&re!==null&&re.type===S&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case F:e:{for(var Ze=re.key,it=X;it!==null;){if(it.key===Ze){if(Ze=re.type,Ze===S){if(it.tag===7){a(te,it.sibling),X=d(it,re.props.children),X.return=te,te=X;break e}}else if(it.elementType===Ze||typeof Ze=="object"&&Ze!==null&&Ze.$$typeof===he&&Ih(Ze)===it.type){a(te,it.sibling),X=d(it,re.props),X.ref=wa(te,it,re),X.return=te,te=X;break e}a(te,it);break}else i(te,it);it=it.sibling}re.type===S?(X=Yr(re.props.children,te.mode,be,re.key),X.return=te,te=X):(be=sl(re.type,re.key,re.props,null,te.mode,be),be.ref=wa(te,X,re),be.return=te,te=be)}return T(te);case L:e:{for(it=re.key;X!==null;){if(X.key===it)if(X.tag===4&&X.stateNode.containerInfo===re.containerInfo&&X.stateNode.implementation===re.implementation){a(te,X.sibling),X=d(X,re.children||[]),X.return=te,te=X;break e}else{a(te,X);break}else i(te,X);X=X.sibling}X=Iu(re,te.mode,be),X.return=te,te=X}return T(te);case he:return it=re._init,Jt(te,X,it(re._payload),be)}if(Xt(re))return qe(te,X,re,be);if(q(re))return $e(te,X,re,be);Fo(te,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,X!==null&&X.tag===6?(a(te,X.sibling),X=d(X,re),X.return=te,te=X):(a(te,X),X=Lu(re,te.mode,be),X.return=te,te=X),T(te)):a(te,X)}return Jt}var Ts=Fh(!0),Uh=Fh(!1),Uo=fr(null),Oo=null,As=null,Vc=null;function Wc(){Vc=As=Oo=null}function Xc(n){var i=Uo.current;zt(Uo),n._currentValue=i}function jc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function bs(n,i){Oo=n,Vc=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Bn=!0),n.firstContext=null)}function ti(n){var i=n._currentValue;if(Vc!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if(Oo===null)throw Error(t(308));As=n,Oo.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Hr=null;function qc(n){Hr===null?Hr=[n]:Hr.push(n)}function Oh(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,qc(i)):(a.next=d.next,d.next=a),i.interleaved=a,Vi(n,c)}function Vi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var mr=!1;function Yc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function kh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Wi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function gr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Et&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Vi(n,a)}return d=c.interleaved,d===null?(i.next=i,qc(c)):(i.next=d.next,d.next=i),c.interleaved=i,Vi(n,a)}function ko(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,on(n,a)}}function Bh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=T:m=m.next=T,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Bo(n,i,a,c){var d=n.updateQueue;mr=!1;var m=d.firstBaseUpdate,T=d.lastBaseUpdate,U=d.shared.pending;if(U!==null){d.shared.pending=null;var H=U,ce=H.next;H.next=null,T===null?m=ce:T.next=ce,T=H;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,U=Me.lastBaseUpdate,U!==T&&(U===null?Me.firstBaseUpdate=ce:U.next=ce,Me.lastBaseUpdate=H))}if(m!==null){var we=d.baseState;T=0,Me=ce=H=null,U=m;do{var ye=U.lane,He=U.eventTime;if((c&ye)===ye){Me!==null&&(Me=Me.next={eventTime:He,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var qe=n,$e=U;switch(ye=i,He=a,$e.tag){case 1:if(qe=$e.payload,typeof qe=="function"){we=qe.call(He,we,ye);break e}we=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=$e.payload,ye=typeof qe=="function"?qe.call(He,we,ye):qe,ye==null)break e;we=K({},we,ye);break e;case 2:mr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ye=d.effects,ye===null?d.effects=[U]:ye.push(U))}else He={eventTime:He,lane:ye,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Me===null?(ce=Me=He,H=we):Me=Me.next=He,T|=ye;if(U=U.next,U===null){if(U=d.shared.pending,U===null)break;ye=U,U=ye.next,ye.next=null,d.lastBaseUpdate=ye,d.shared.pending=null}}while(!0);if(Me===null&&(H=we),d.baseState=H,d.firstBaseUpdate=ce,d.lastBaseUpdate=Me,i=d.shared.interleaved,i!==null){d=i;do T|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Wr|=T,n.lanes=T,n.memoizedState=we}}function zh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Ta={},Ci=fr(Ta),Aa=fr(Ta),ba=fr(Ta);function Gr(n){if(n===Ta)throw Error(t(174));return n}function $c(n,i){switch(Ut(ba,i),Ut(Aa,n),Ut(Ci,Ta),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Pt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Pt(i,n)}zt(Ci),Ut(Ci,i)}function Cs(){zt(Ci),zt(Aa),zt(ba)}function Hh(n){Gr(ba.current);var i=Gr(Ci.current),a=Pt(i,n.type);i!==a&&(Ut(Aa,n),Ut(Ci,a))}function Kc(n){Aa.current===n&&(zt(Ci),zt(Aa))}var jt=fr(0);function zo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Zc=[];function Qc(){for(var n=0;n<Zc.length;n++)Zc[n]._workInProgressVersionPrimary=null;Zc.length=0}var Ho=b.ReactCurrentDispatcher,Jc=b.ReactCurrentBatchConfig,Vr=0,qt=null,un=null,pn=null,Go=!1,Ca=!1,Ra=0,Vx=0;function wn(){throw Error(t(321))}function eu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ci(n[a],i[a]))return!1;return!0}function tu(n,i,a,c,d,m){if(Vr=m,qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ho.current=n===null||n.memoizedState===null?qx:Yx,n=a(c,d),Ca){m=0;do{if(Ca=!1,Ra=0,25<=m)throw Error(t(301));m+=1,pn=un=null,i.updateQueue=null,Ho.current=$x,n=a(c,d)}while(Ca)}if(Ho.current=Xo,i=un!==null&&un.next!==null,Vr=0,pn=un=qt=null,Go=!1,i)throw Error(t(300));return n}function nu(){var n=Ra!==0;return Ra=0,n}function Ri(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?qt.memoizedState=pn=n:pn=pn.next=n,pn}function ni(){if(un===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var i=pn===null?qt.memoizedState:pn.next;if(i!==null)pn=i,un=n;else{if(n===null)throw Error(t(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},pn===null?qt.memoizedState=pn=n:pn=pn.next=n}return pn}function Na(n,i){return typeof i=="function"?i(n):i}function iu(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=un,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var T=d.next;d.next=m.next,m.next=T}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var U=T=null,H=null,ce=m;do{var Me=ce.lane;if((Vr&Me)===Me)H!==null&&(H=H.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var we={lane:Me,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};H===null?(U=H=we,T=c):H=H.next=we,qt.lanes|=Me,Wr|=Me}ce=ce.next}while(ce!==null&&ce!==m);H===null?T=c:H.next=U,ci(c,i.memoizedState)||(Bn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=H,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do m=d.lane,qt.lanes|=m,Wr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function ru(n){var i=ni(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var T=d=d.next;do m=n(m,T.action),T=T.next;while(T!==d);ci(m,i.memoizedState)||(Bn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function Gh(){}function Vh(n,i){var a=qt,c=ni(),d=i(),m=!ci(c.memoizedState,d);if(m&&(c.memoizedState=d,Bn=!0),c=c.queue,su(jh.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||pn!==null&&pn.memoizedState.tag&1){if(a.flags|=2048,Pa(9,Xh.bind(null,a,c,d,i),void 0,null),mn===null)throw Error(t(349));(Vr&30)!==0||Wh(a,i,d)}return d}function Wh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Xh(n,i,a,c){i.value=a,i.getSnapshot=c,qh(i)&&Yh(n)}function jh(n,i,a){return a(function(){qh(i)&&Yh(n)})}function qh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ci(n,a)}catch{return!0}}function Yh(n){var i=Vi(n,1);i!==null&&pi(i,n,1,-1)}function $h(n){var i=Ri();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:n},i.queue=n,n=n.dispatch=jx.bind(null,qt,n),[i.memoizedState,n]}function Pa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=qt.updateQueue,i===null?(i={lastEffect:null,stores:null},qt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Kh(){return ni().memoizedState}function Vo(n,i,a,c){var d=Ri();qt.flags|=n,d.memoizedState=Pa(1|i,a,void 0,c===void 0?null:c)}function Wo(n,i,a,c){var d=ni();c=c===void 0?null:c;var m=void 0;if(un!==null){var T=un.memoizedState;if(m=T.destroy,c!==null&&eu(c,T.deps)){d.memoizedState=Pa(i,a,m,c);return}}qt.flags|=n,d.memoizedState=Pa(1|i,a,m,c)}function Zh(n,i){return Vo(8390656,8,n,i)}function su(n,i){return Wo(2048,8,n,i)}function Qh(n,i){return Wo(4,2,n,i)}function Jh(n,i){return Wo(4,4,n,i)}function ep(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function tp(n,i,a){return a=a!=null?a.concat([n]):null,Wo(4,4,ep.bind(null,i,n),a)}function au(){}function np(n,i){var a=ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&eu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function ip(n,i){var a=ni();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&eu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function rp(n,i,a){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=a):(ci(a,i)||(a=Rt(),qt.lanes|=a,Wr|=a,n.baseState=!0),i)}function Wx(n,i){var a=Ke;Ke=a!==0&&4>a?a:4,n(!0);var c=Jc.transition;Jc.transition={};try{n(!1),i()}finally{Ke=a,Jc.transition=c}}function sp(){return ni().memoizedState}function Xx(n,i,a){var c=Sr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},ap(n))op(i,a);else if(a=Oh(n,i,a,c),a!==null){var d=Ln();pi(a,n,c,d),lp(a,i,c)}}function jx(n,i,a){var c=Sr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(ap(n))op(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var T=i.lastRenderedState,U=m(T,a);if(d.hasEagerState=!0,d.eagerState=U,ci(U,T)){var H=i.interleaved;H===null?(d.next=d,qc(i)):(d.next=H.next,H.next=d),i.interleaved=d;return}}catch{}finally{}a=Oh(n,i,d,c),a!==null&&(d=Ln(),pi(a,n,c,d),lp(a,i,c))}}function ap(n){var i=n.alternate;return n===qt||i!==null&&i===qt}function op(n,i){Ca=Go=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function lp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,on(n,a)}}var Xo={readContext:ti,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},qx={readContext:ti,useCallback:function(n,i){return Ri().memoizedState=[n,i===void 0?null:i],n},useContext:ti,useEffect:Zh,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Vo(4194308,4,ep.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Vo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Vo(4,2,n,i)},useMemo:function(n,i){var a=Ri();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ri();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Xx.bind(null,qt,n),[c.memoizedState,n]},useRef:function(n){var i=Ri();return n={current:n},i.memoizedState=n},useState:$h,useDebugValue:au,useDeferredValue:function(n){return Ri().memoizedState=n},useTransition:function(){var n=$h(!1),i=n[0];return n=Wx.bind(null,n[1]),Ri().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=qt,d=Ri();if(Vt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),mn===null)throw Error(t(349));(Vr&30)!==0||Wh(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,Zh(jh.bind(null,c,m,n),[n]),c.flags|=2048,Pa(9,Xh.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=Ri(),i=mn.identifierPrefix;if(Vt){var a=Gi,c=Hi;a=(c&~(1<<32-Z(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ra++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Vx++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Yx={readContext:ti,useCallback:np,useContext:ti,useEffect:su,useImperativeHandle:tp,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:ip,useReducer:iu,useRef:Kh,useState:function(){return iu(Na)},useDebugValue:au,useDeferredValue:function(n){var i=ni();return rp(i,un.memoizedState,n)},useTransition:function(){var n=iu(Na)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Gh,useSyncExternalStore:Vh,useId:sp,unstable_isNewReconciler:!1},$x={readContext:ti,useCallback:np,useContext:ti,useEffect:su,useImperativeHandle:tp,useInsertionEffect:Qh,useLayoutEffect:Jh,useMemo:ip,useReducer:ru,useRef:Kh,useState:function(){return ru(Na)},useDebugValue:au,useDeferredValue:function(n){var i=ni();return un===null?i.memoizedState=n:rp(i,un.memoizedState,n)},useTransition:function(){var n=ru(Na)[0],i=ni().memoizedState;return[n,i]},useMutableSource:Gh,useSyncExternalStore:Vh,useId:sp,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=K({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function ou(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:K({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var jo={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Ln(),d=Sr(n),m=Wi(c,d);m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,c),ko(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Ln(),d=Sr(n),m=Wi(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=gr(n,m,d),i!==null&&(pi(i,n,d,c),ko(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Ln(),c=Sr(n),d=Wi(a,c);d.tag=2,i!=null&&(d.callback=i),i=gr(n,d,c),i!==null&&(pi(i,n,c,a),ko(i,n,c))}};function cp(n,i,a,c,d,m,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,T):i.prototype&&i.prototype.isPureReactComponent?!xa(a,c)||!xa(d,m):!0}function up(n,i,a){var c=!1,d=hr,m=i.contextType;return typeof m=="object"&&m!==null?m=ti(m):(d=kn(i)?kr:En.current,c=i.contextTypes,m=(c=c!=null)?ys(n,d):hr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=jo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function dp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&jo.enqueueReplaceState(i,i.state,null)}function lu(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Yc(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=ti(m):(m=kn(i)?kr:En.current,d.context=ys(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(ou(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&jo.enqueueReplaceState(d,d.state,null),Bo(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Rs(n,i){try{var a="",c=i;do a+=ge(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function cu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function uu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Kx=typeof WeakMap=="function"?WeakMap:Map;function fp(n,i,a){a=Wi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){Jo||(Jo=!0,Tu=c),uu(n,i)},a}function hp(n,i,a){a=Wi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){uu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){uu(n,i),typeof c!="function"&&(vr===null?vr=new Set([this]):vr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function pp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new Kx;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=uv.bind(null,n,i,a),i.then(n,n))}function mp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function gp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Wi(-1,1),i.tag=2,gr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var Zx=b.ReactCurrentOwner,Bn=!1;function Dn(n,i,a,c){i.child=n===null?Uh(i,null,a,c):Ts(i,n.child,a,c)}function xp(n,i,a,c,d){a=a.render;var m=i.ref;return bs(i,d),c=tu(n,i,a,c,m,d),a=nu(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&a&&kc(i),i.flags|=1,Dn(n,i,c,d),i.child)}function vp(n,i,a,c,d){if(n===null){var m=a.type;return typeof m=="function"&&!Du(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,_p(n,i,m,c,d)):(n=sl(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var T=m.memoizedProps;if(a=a.compare,a=a!==null?a:xa,a(T,c)&&n.ref===i.ref)return Xi(n,i,d)}return i.flags|=1,n=Mr(m,c),n.ref=i.ref,n.return=i,i.child=n}function _p(n,i,a,c,d){if(n!==null){var m=n.memoizedProps;if(xa(m,c)&&n.ref===i.ref)if(Bn=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(Bn=!0);else return i.lanes=n.lanes,Xi(n,i,d)}return du(n,i,a,c,d)}function Sp(n,i,a){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ut(Ps,Yn),Yn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Ut(Ps,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Ut(Ps,Yn),Yn|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Ut(Ps,Yn),Yn|=c;return Dn(n,i,d,a),i.child}function yp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function du(n,i,a,c,d){var m=kn(a)?kr:En.current;return m=ys(i,m),bs(i,d),a=tu(n,i,a,c,m,d),c=nu(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,Xi(n,i,d)):(Vt&&c&&kc(i),i.flags|=1,Dn(n,i,a,d),i.child)}function Mp(n,i,a,c,d){if(kn(a)){var m=!0;No(i)}else m=!1;if(bs(i,d),i.stateNode===null)Yo(n,i),up(i,a,c),lu(i,a,c,d),c=!0;else if(n===null){var T=i.stateNode,U=i.memoizedProps;T.props=U;var H=T.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=ti(ce):(ce=kn(a)?kr:En.current,ce=ys(i,ce));var Me=a.getDerivedStateFromProps,we=typeof Me=="function"||typeof T.getSnapshotBeforeUpdate=="function";we||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==c||H!==ce)&&dp(i,T,c,ce),mr=!1;var ye=i.memoizedState;T.state=ye,Bo(i,c,T,d),H=i.memoizedState,U!==c||ye!==H||On.current||mr?(typeof Me=="function"&&(ou(i,a,Me,c),H=i.memoizedState),(U=mr||cp(i,a,U,c,ye,H,ce))?(we||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=H),T.props=c,T.state=H,T.context=ce,c=U):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,kh(n,i),U=i.memoizedProps,ce=i.type===i.elementType?U:di(i.type,U),T.props=ce,we=i.pendingProps,ye=T.context,H=a.contextType,typeof H=="object"&&H!==null?H=ti(H):(H=kn(a)?kr:En.current,H=ys(i,H));var He=a.getDerivedStateFromProps;(Me=typeof He=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(U!==we||ye!==H)&&dp(i,T,c,H),mr=!1,ye=i.memoizedState,T.state=ye,Bo(i,c,T,d);var qe=i.memoizedState;U!==we||ye!==qe||On.current||mr?(typeof He=="function"&&(ou(i,a,He,c),qe=i.memoizedState),(ce=mr||cp(i,a,ce,c,ye,qe,H)||!1)?(Me||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,qe,H),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,qe,H)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=qe),T.props=c,T.state=qe,T.context=H,c=ce):(typeof T.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return fu(n,i,a,c,m,d)}function fu(n,i,a,c,d,m){yp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return d&&bh(i,a,!1),Xi(n,i,m);c=i.stateNode,Zx.current=i;var U=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ts(i,n.child,null,m),i.child=Ts(i,null,U,m)):Dn(n,i,U,m),i.memoizedState=c.state,d&&bh(i,a,!0),i.child}function Ep(n){var i=n.stateNode;i.pendingContext?Th(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Th(n,i.context,!1),$c(n,i.containerInfo)}function wp(n,i,a,c,d){return ws(),Gc(d),i.flags|=256,Dn(n,i,a,c),i.child}var hu={dehydrated:null,treeContext:null,retryLane:0};function pu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Tp(n,i,a){var c=i.pendingProps,d=jt.current,m=!1,T=(i.flags&128)!==0,U;if((U=T)||(U=n!==null&&n.memoizedState===null?!1:(d&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Ut(jt,d&1),n===null)return Hc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,m?(c=i.mode,m=i.child,T={mode:"hidden",children:T},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=T):m=al(T,c,0,null),n=Yr(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=pu(a),i.memoizedState=hu,n):mu(i,T));if(d=n.memoizedState,d!==null&&(U=d.dehydrated,U!==null))return Qx(n,i,T,c,U,d,a);if(m){m=c.fallback,T=i.mode,d=n.child,U=d.sibling;var H={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=H,i.deletions=null):(c=Mr(d,H),c.subtreeFlags=d.subtreeFlags&14680064),U!==null?m=Mr(U,m):(m=Yr(m,T,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,T=n.child.memoizedState,T=T===null?pu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},m.memoizedState=T,m.childLanes=n.childLanes&~a,i.memoizedState=hu,c}return m=n.child,n=m.sibling,c=Mr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function mu(n,i){return i=al({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function qo(n,i,a,c){return c!==null&&Gc(c),Ts(i,n.child,null,a),n=mu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function Qx(n,i,a,c,d,m,T){if(a)return i.flags&256?(i.flags&=-257,c=cu(Error(t(422))),qo(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=al({mode:"visible",children:c.children},d,0,null),m=Yr(m,d,T,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Ts(i,n.child,null,T),i.child.memoizedState=pu(T),i.memoizedState=hu,m);if((i.mode&1)===0)return qo(n,i,T,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var U=c.dgst;return c=U,m=Error(t(419)),c=cu(m,c,void 0),qo(n,i,T,c)}if(U=(T&n.childLanes)!==0,Bn||U){if(c=mn,c!==null){switch(T&-T){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|T))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Vi(n,d),pi(c,n,d,-1))}return Pu(),c=cu(Error(t(421))),qo(n,i,T,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=dv.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,qn=dr(d.nextSibling),jn=i,Vt=!0,ui=null,n!==null&&(Jn[ei++]=Hi,Jn[ei++]=Gi,Jn[ei++]=Br,Hi=n.id,Gi=n.overflow,Br=i),i=mu(i,c.children),i.flags|=4096,i)}function Ap(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),jc(n.return,i,a)}function gu(n,i,a,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function bp(n,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Dn(n,i,c.children,a),c=jt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Ap(n,a,i);else if(n.tag===19)Ap(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Ut(jt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&zo(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),gu(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&zo(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}gu(i,!0,a,null,m);break;case"together":gu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Yo(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Xi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Mr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Mr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function Jx(n,i,a){switch(i.tag){case 3:Ep(i),ws();break;case 5:Hh(i);break;case 1:kn(i.type)&&No(i);break;case 4:$c(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Ut(Uo,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Ut(jt,jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Tp(n,i,a):(Ut(jt,jt.current&1),n=Xi(n,i,a),n!==null?n.sibling:null);Ut(jt,jt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return bp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Ut(jt,jt.current),c)break;return null;case 22:case 23:return i.lanes=0,Sp(n,i,a)}return Xi(n,i,a)}var Cp,xu,Rp,Np;Cp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},xu=function(){},Rp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Gr(Ci.current);var m=null;switch(a){case"input":d=ft(n,d),c=ft(n,c),m=[];break;case"select":d=K({},d,{value:void 0}),c=K({},c,{value:void 0}),m=[];break;case"textarea":d=Sn(n,d),c=Sn(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=bo)}pe(a,c);var T;a=null;for(ce in d)if(!c.hasOwnProperty(ce)&&d.hasOwnProperty(ce)&&d[ce]!=null)if(ce==="style"){var U=d[ce];for(T in U)U.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?m||(m=[]):(m=m||[]).push(ce,null));for(ce in c){var H=c[ce];if(U=d!=null?d[ce]:void 0,c.hasOwnProperty(ce)&&H!==U&&(H!=null||U!=null))if(ce==="style")if(U){for(T in U)!U.hasOwnProperty(T)||H&&H.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in H)H.hasOwnProperty(T)&&U[T]!==H[T]&&(a||(a={}),a[T]=H[T])}else a||(m||(m=[]),m.push(ce,a)),a=H;else ce==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,U=U?U.__html:void 0,H!=null&&U!==H&&(m=m||[]).push(ce,H)):ce==="children"?typeof H!="string"&&typeof H!="number"||(m=m||[]).push(ce,""+H):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(H!=null&&ce==="onScroll"&&Bt("scroll",n),m||U===H||(m=[])):(m=m||[]).push(ce,H))}a&&(m=m||[]).push("style",a);var ce=m;(i.updateQueue=ce)&&(i.flags|=4)}},Np=function(n,i,a,c){a!==c&&(i.flags|=4)};function Da(n,i){if(!Vt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Tn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function ev(n,i,a){var c=i.pendingProps;switch(Bc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(i),null;case 1:return kn(i.type)&&Ro(),Tn(i),null;case 3:return c=i.stateNode,Cs(),zt(On),zt(En),Qc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Io(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ui!==null&&(Cu(ui),ui=null))),xu(n,i),Tn(i),null;case 5:Kc(i);var d=Gr(ba.current);if(a=i.type,n!==null&&i.stateNode!=null)Rp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Tn(i),null}if(n=Gr(Ci.current),Io(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[bi]=i,c[Ma]=m,n=(i.mode&1)!==0,a){case"dialog":Bt("cancel",c),Bt("close",c);break;case"iframe":case"object":case"embed":Bt("load",c);break;case"video":case"audio":for(d=0;d<_a.length;d++)Bt(_a[d],c);break;case"source":Bt("error",c);break;case"img":case"image":case"link":Bt("error",c),Bt("load",c);break;case"details":Bt("toggle",c);break;case"input":tn(c,m),Bt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Bt("invalid",c);break;case"textarea":Nn(c,m),Bt("invalid",c)}pe(a,m),d=null;for(var T in m)if(m.hasOwnProperty(T)){var U=m[T];T==="children"?typeof U=="string"?c.textContent!==U&&(m.suppressHydrationWarning!==!0&&Ao(c.textContent,U,n),d=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&Ao(c.textContent,U,n),d=["children",""+U]):o.hasOwnProperty(T)&&U!=null&&T==="onScroll"&&Bt("scroll",c)}switch(a){case"input":et(c),Lt(c,m,!0);break;case"textarea":et(c),Pn(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=bo)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=It(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[bi]=i,n[Ma]=c,Cp(n,i,!1,!1),i.stateNode=n;e:{switch(T=Ce(a,c),a){case"dialog":Bt("cancel",n),Bt("close",n),d=c;break;case"iframe":case"object":case"embed":Bt("load",n),d=c;break;case"video":case"audio":for(d=0;d<_a.length;d++)Bt(_a[d],n);d=c;break;case"source":Bt("error",n),d=c;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),d=c;break;case"details":Bt("toggle",n),d=c;break;case"input":tn(n,c),d=ft(n,c),Bt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=K({},c,{value:void 0}),Bt("invalid",n);break;case"textarea":Nn(n,c),d=Sn(n,c),Bt("invalid",n);break;default:d=c}pe(a,d),U=d;for(m in U)if(U.hasOwnProperty(m)){var H=U[m];m==="style"?J(n,H):m==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&Yt(n,H)):m==="children"?typeof H=="string"?(a!=="textarea"||H!=="")&&Je(n,H):typeof H=="number"&&Je(n,""+H):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?H!=null&&m==="onScroll"&&Bt("scroll",n):H!=null&&R(n,m,H,T))}switch(a){case"input":et(n),Lt(n,c,!1);break;case"textarea":et(n),Pn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+_e(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?nn(n,!!c.multiple,m,!1):c.defaultValue!=null&&nn(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=bo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Tn(i),null;case 6:if(n&&i.stateNode!=null)Np(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Gr(ba.current),Gr(Ci.current),Io(i)){if(c=i.stateNode,a=i.memoizedProps,c[bi]=i,(m=c.nodeValue!==a)&&(n=jn,n!==null))switch(n.tag){case 3:Ao(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ao(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[bi]=i,i.stateNode=c}return Tn(i),null;case 13:if(zt(jt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Vt&&qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Lh(),ws(),i.flags|=98560,m=!1;else if(m=Io(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[bi]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Tn(i),m=!1}else ui!==null&&(Cu(ui),ui=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(jt.current&1)!==0?dn===0&&(dn=3):Pu())),i.updateQueue!==null&&(i.flags|=4),Tn(i),null);case 4:return Cs(),xu(n,i),n===null&&Sa(i.stateNode.containerInfo),Tn(i),null;case 10:return Xc(i.type._context),Tn(i),null;case 17:return kn(i.type)&&Ro(),Tn(i),null;case 19:if(zt(jt),m=i.memoizedState,m===null)return Tn(i),null;if(c=(i.flags&128)!==0,T=m.rendering,T===null)if(c)Da(m,!1);else{if(dn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=zo(n),T!==null){for(i.flags|=128,Da(m,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,T=m.alternate,T===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=T.childLanes,m.lanes=T.lanes,m.child=T.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=T.memoizedProps,m.memoizedState=T.memoizedState,m.updateQueue=T.updateQueue,m.type=T.type,n=T.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Ut(jt,jt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Gt()>Ds&&(i.flags|=128,c=!0,Da(m,!1),i.lanes=4194304)}else{if(!c)if(n=zo(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Da(m,!0),m.tail===null&&m.tailMode==="hidden"&&!T.alternate&&!Vt)return Tn(i),null}else 2*Gt()-m.renderingStartTime>Ds&&a!==1073741824&&(i.flags|=128,c=!0,Da(m,!1),i.lanes=4194304);m.isBackwards?(T.sibling=i.child,i.child=T):(a=m.last,a!==null?a.sibling=T:i.child=T,m.last=T)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Gt(),i.sibling=null,a=jt.current,Ut(jt,c?a&1|2:a&1),i):(Tn(i),null);case 22:case 23:return Nu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(Tn(i),i.subtreeFlags&6&&(i.flags|=8192)):Tn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function tv(n,i){switch(Bc(i),i.tag){case 1:return kn(i.type)&&Ro(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Cs(),zt(On),zt(En),Qc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Kc(i),null;case 13:if(zt(jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ws()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return zt(jt),null;case 4:return Cs(),null;case 10:return Xc(i.type._context),null;case 22:case 23:return Nu(),null;case 24:return null;default:return null}}var $o=!1,An=!1,nv=typeof WeakSet=="function"?WeakSet:Set,Ve=null;function Ns(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){Zt(n,i,c)}else a.current=null}function vu(n,i,a){try{a()}catch(c){Zt(n,i,c)}}var Pp=!1;function iv(n,i){if(Nc=mo,n=ch(),Mc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var T=0,U=-1,H=-1,ce=0,Me=0,we=n,ye=null;t:for(;;){for(var He;we!==a||d!==0&&we.nodeType!==3||(U=T+d),we!==m||c!==0&&we.nodeType!==3||(H=T+c),we.nodeType===3&&(T+=we.nodeValue.length),(He=we.firstChild)!==null;)ye=we,we=He;for(;;){if(we===n)break t;if(ye===a&&++ce===d&&(U=T),ye===m&&++Me===c&&(H=T),(He=we.nextSibling)!==null)break;we=ye,ye=we.parentNode}we=He}a=U===-1||H===-1?null:{start:U,end:H}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pc={focusedElem:n,selectionRange:a},mo=!1,Ve=i;Ve!==null;)if(i=Ve,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Ve=n;else for(;Ve!==null;){i=Ve;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var $e=qe.memoizedProps,Jt=qe.memoizedState,te=i.stateNode,X=te.getSnapshotBeforeUpdate(i.elementType===i.type?$e:di(i.type,$e),Jt);te.__reactInternalSnapshotBeforeUpdate=X}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(be){Zt(i,i.return,be)}if(n=i.sibling,n!==null){n.return=i.return,Ve=n;break}Ve=i.return}return qe=Pp,Pp=!1,qe}function La(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&vu(i,a,m)}d=d.next}while(d!==c)}}function Ko(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function _u(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Dp(n){var i=n.alternate;i!==null&&(n.alternate=null,Dp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[bi],delete i[Ma],delete i[Fc],delete i[Bx],delete i[zx])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Lp(n){return n.tag===5||n.tag===3||n.tag===4}function Ip(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Lp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Su(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=bo));else if(c!==4&&(n=n.child,n!==null))for(Su(n,i,a),n=n.sibling;n!==null;)Su(n,i,a),n=n.sibling}function yu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(yu(n,i,a),n=n.sibling;n!==null;)yu(n,i,a),n=n.sibling}var xn=null,fi=!1;function xr(n,i,a){for(a=a.child;a!==null;)Fp(n,i,a),a=a.sibling}function Fp(n,i,a){if(ie&&typeof ie.onCommitFiberUnmount=="function")try{ie.onCommitFiberUnmount(z,a)}catch{}switch(a.tag){case 5:An||Ns(a,i);case 6:var c=xn,d=fi;xn=null,xr(n,i,a),xn=c,fi=d,xn!==null&&(fi?(n=xn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):xn.removeChild(a.stateNode));break;case 18:xn!==null&&(fi?(n=xn,a=a.stateNode,n.nodeType===8?Ic(n.parentNode,a):n.nodeType===1&&Ic(n,a),da(n)):Ic(xn,a.stateNode));break;case 4:c=xn,d=fi,xn=a.stateNode.containerInfo,fi=!0,xr(n,i,a),xn=c,fi=d;break;case 0:case 11:case 14:case 15:if(!An&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,T=m.destroy;m=m.tag,T!==void 0&&((m&2)!==0||(m&4)!==0)&&vu(a,i,T),d=d.next}while(d!==c)}xr(n,i,a);break;case 1:if(!An&&(Ns(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(U){Zt(a,i,U)}xr(n,i,a);break;case 21:xr(n,i,a);break;case 22:a.mode&1?(An=(c=An)||a.memoizedState!==null,xr(n,i,a),An=c):xr(n,i,a);break;default:xr(n,i,a)}}function Up(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new nv),i.forEach(function(c){var d=fv.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=n,T=i,U=T;e:for(;U!==null;){switch(U.tag){case 5:xn=U.stateNode,fi=!1;break e;case 3:xn=U.stateNode.containerInfo,fi=!0;break e;case 4:xn=U.stateNode.containerInfo,fi=!0;break e}U=U.return}if(xn===null)throw Error(t(160));Fp(m,T,d),xn=null,fi=!1;var H=d.alternate;H!==null&&(H.return=null),d.return=null}catch(ce){Zt(d,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Op(i,n),i=i.sibling}function Op(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Ni(n),c&4){try{La(3,n,n.return),Ko(3,n)}catch($e){Zt(n,n.return,$e)}try{La(5,n,n.return)}catch($e){Zt(n,n.return,$e)}}break;case 1:hi(i,n),Ni(n),c&512&&a!==null&&Ns(a,a.return);break;case 5:if(hi(i,n),Ni(n),c&512&&a!==null&&Ns(a,a.return),n.flags&32){var d=n.stateNode;try{Je(d,"")}catch($e){Zt(n,n.return,$e)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,T=a!==null?a.memoizedProps:m,U=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&Ot(d,m),Ce(U,T);var ce=Ce(U,m);for(T=0;T<H.length;T+=2){var Me=H[T],we=H[T+1];Me==="style"?J(d,we):Me==="dangerouslySetInnerHTML"?Yt(d,we):Me==="children"?Je(d,we):R(d,Me,we,ce)}switch(U){case"input":_n(d,m);break;case"textarea":W(d,m);break;case"select":var ye=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var He=m.value;He!=null?nn(d,!!m.multiple,He,!1):ye!==!!m.multiple&&(m.defaultValue!=null?nn(d,!!m.multiple,m.defaultValue,!0):nn(d,!!m.multiple,m.multiple?[]:"",!1))}d[Ma]=m}catch($e){Zt(n,n.return,$e)}}break;case 6:if(hi(i,n),Ni(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch($e){Zt(n,n.return,$e)}}break;case 3:if(hi(i,n),Ni(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{da(i.containerInfo)}catch($e){Zt(n,n.return,$e)}break;case 4:hi(i,n),Ni(n);break;case 13:hi(i,n),Ni(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(wu=Gt())),c&4&&Up(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(An=(ce=An)||Me,hi(i,n),An=ce):hi(i,n),Ni(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Me&&(n.mode&1)!==0)for(Ve=n,Me=n.child;Me!==null;){for(we=Ve=Me;Ve!==null;){switch(ye=Ve,He=ye.child,ye.tag){case 0:case 11:case 14:case 15:La(4,ye,ye.return);break;case 1:Ns(ye,ye.return);var qe=ye.stateNode;if(typeof qe.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch($e){Zt(c,a,$e)}}break;case 5:Ns(ye,ye.return);break;case 22:if(ye.memoizedState!==null){zp(we);continue}}He!==null?(He.return=ye,Ve=He):zp(we)}Me=Me.sibling}e:for(Me=null,we=n;;){if(we.tag===5){if(Me===null){Me=we;try{d=we.stateNode,ce?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=we.stateNode,H=we.memoizedProps.style,T=H!=null&&H.hasOwnProperty("display")?H.display:null,U.style.display=A("display",T))}catch($e){Zt(n,n.return,$e)}}}else if(we.tag===6){if(Me===null)try{we.stateNode.nodeValue=ce?"":we.memoizedProps}catch($e){Zt(n,n.return,$e)}}else if((we.tag!==22&&we.tag!==23||we.memoizedState===null||we===n)&&we.child!==null){we.child.return=we,we=we.child;continue}if(we===n)break e;for(;we.sibling===null;){if(we.return===null||we.return===n)break e;Me===we&&(Me=null),we=we.return}Me===we&&(Me=null),we.sibling.return=we.return,we=we.sibling}}break;case 19:hi(i,n),Ni(n),c&4&&Up(n);break;case 21:break;default:hi(i,n),Ni(n)}}function Ni(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Lp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(Je(d,""),c.flags&=-33);var m=Ip(n);yu(n,m,d);break;case 3:case 4:var T=c.stateNode.containerInfo,U=Ip(n);Su(n,U,T);break;default:throw Error(t(161))}}catch(H){Zt(n,n.return,H)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function rv(n,i,a){Ve=n,kp(n)}function kp(n,i,a){for(var c=(n.mode&1)!==0;Ve!==null;){var d=Ve,m=d.child;if(d.tag===22&&c){var T=d.memoizedState!==null||$o;if(!T){var U=d.alternate,H=U!==null&&U.memoizedState!==null||An;U=$o;var ce=An;if($o=T,(An=H)&&!ce)for(Ve=d;Ve!==null;)T=Ve,H=T.child,T.tag===22&&T.memoizedState!==null?Hp(d):H!==null?(H.return=T,Ve=H):Hp(d);for(;m!==null;)Ve=m,kp(m),m=m.sibling;Ve=d,$o=U,An=ce}Bp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Ve=m):Bp(n)}}function Bp(n){for(;Ve!==null;){var i=Ve;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:An||Ko(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!An)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:di(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&zh(i,m,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}zh(i,T,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var H=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&a.focus();break;case"img":H.src&&(a.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Me=ce.memoizedState;if(Me!==null){var we=Me.dehydrated;we!==null&&da(we)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}An||i.flags&512&&_u(i)}catch(ye){Zt(i,i.return,ye)}}if(i===n){Ve=null;break}if(a=i.sibling,a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function zp(n){for(;Ve!==null;){var i=Ve;if(i===n){Ve=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Ve=a;break}Ve=i.return}}function Hp(n){for(;Ve!==null;){var i=Ve;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Ko(4,i)}catch(H){Zt(i,a,H)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(H){Zt(i,d,H)}}var m=i.return;try{_u(i)}catch(H){Zt(i,m,H)}break;case 5:var T=i.return;try{_u(i)}catch(H){Zt(i,T,H)}}}catch(H){Zt(i,i.return,H)}if(i===n){Ve=null;break}var U=i.sibling;if(U!==null){U.return=i.return,Ve=U;break}Ve=i.return}}var sv=Math.ceil,Zo=b.ReactCurrentDispatcher,Mu=b.ReactCurrentOwner,ii=b.ReactCurrentBatchConfig,Et=0,mn=null,rn=null,vn=0,Yn=0,Ps=fr(0),dn=0,Ia=null,Wr=0,Qo=0,Eu=0,Fa=null,zn=null,wu=0,Ds=1/0,ji=null,Jo=!1,Tu=null,vr=null,el=!1,_r=null,tl=0,Ua=0,Au=null,nl=-1,il=0;function Ln(){return(Et&6)!==0?Gt():nl!==-1?nl:nl=Gt()}function Sr(n){return(n.mode&1)===0?1:(Et&2)!==0&&vn!==0?vn&-vn:Gx.transition!==null?(il===0&&(il=Rt()),il):(n=Ke,n!==0||(n=window.event,n=n===void 0?16:Vf(n.type)),n)}function pi(n,i,a,c){if(50<Ua)throw Ua=0,Au=null,Error(t(185));$t(n,a,c),((Et&2)===0||n!==mn)&&(n===mn&&((Et&2)===0&&(Qo|=a),dn===4&&yr(n,vn)),Hn(n,c),a===1&&Et===0&&(i.mode&1)===0&&(Ds=Gt()+500,Po&&pr()))}function Hn(n,i){var a=n.callbackNode;ht(n,i);var c=dt(n,n===mn?vn:0);if(c===0)a!==null&&aa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&aa(a),i===1)n.tag===0?Hx(Vp.bind(null,n)):Ch(Vp.bind(null,n)),Ox(function(){(Et&6)===0&&pr()}),a=null;else{switch(Ti(c)){case 1:a=oa;break;case 4:a=fo;break;case 16:a=ds;break;case 536870912:a=C;break;default:a=ds}a=Zp(a,Gp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Gp(n,i){if(nl=-1,il=0,(Et&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ls()&&n.callbackNode!==a)return null;var c=dt(n,n===mn?vn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=rl(n,c);else{i=c;var d=Et;Et|=2;var m=Xp();(mn!==n||vn!==i)&&(ji=null,Ds=Gt()+500,jr(n,i));do try{lv();break}catch(U){Wp(n,U)}while(!0);Wc(),Zo.current=m,Et=d,rn!==null?i=0:(mn=null,vn=0,i=dn)}if(i!==0){if(i===2&&(d=Ft(n),d!==0&&(c=d,i=bu(n,d))),i===1)throw a=Ia,jr(n,0),yr(n,c),Hn(n,Gt()),a;if(i===6)yr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!av(d)&&(i=rl(n,c),i===2&&(m=Ft(n),m!==0&&(c=m,i=bu(n,m))),i===1))throw a=Ia,jr(n,0),yr(n,c),Hn(n,Gt()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,zn,ji);break;case 3:if(yr(n,c),(c&130023424)===c&&(i=wu+500-Gt(),10<i)){if(dt(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Ln(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Lc(qr.bind(null,n,zn,ji),i);break}qr(n,zn,ji);break;case 4:if(yr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var T=31-Z(c);m=1<<T,T=i[T],T>d&&(d=T),c&=~m}if(c=d,c=Gt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*sv(c/1960))-c,10<c){n.timeoutHandle=Lc(qr.bind(null,n,zn,ji),c);break}qr(n,zn,ji);break;case 5:qr(n,zn,ji);break;default:throw Error(t(329))}}}return Hn(n,Gt()),n.callbackNode===a?Gp.bind(null,n):null}function bu(n,i){var a=Fa;return n.current.memoizedState.isDehydrated&&(jr(n,i).flags|=256),n=rl(n,i),n!==2&&(i=zn,zn=a,i!==null&&Cu(i)),n}function Cu(n){zn===null?zn=n:zn.push.apply(zn,n)}function av(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!ci(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function yr(n,i){for(i&=~Eu,i&=~Qo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Z(i),c=1<<a;n[a]=-1,i&=~c}}function Vp(n){if((Et&6)!==0)throw Error(t(327));Ls();var i=dt(n,0);if((i&1)===0)return Hn(n,Gt()),null;var a=rl(n,i);if(n.tag!==0&&a===2){var c=Ft(n);c!==0&&(i=c,a=bu(n,c))}if(a===1)throw a=Ia,jr(n,0),yr(n,i),Hn(n,Gt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,zn,ji),Hn(n,Gt()),null}function Ru(n,i){var a=Et;Et|=1;try{return n(i)}finally{Et=a,Et===0&&(Ds=Gt()+500,Po&&pr())}}function Xr(n){_r!==null&&_r.tag===0&&(Et&6)===0&&Ls();var i=Et;Et|=1;var a=ii.transition,c=Ke;try{if(ii.transition=null,Ke=1,n)return n()}finally{Ke=c,ii.transition=a,Et=i,(Et&6)===0&&pr()}}function Nu(){Yn=Ps.current,zt(Ps)}function jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Ux(a)),rn!==null)for(a=rn.return;a!==null;){var c=a;switch(Bc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Ro();break;case 3:Cs(),zt(On),zt(En),Qc();break;case 5:Kc(c);break;case 4:Cs();break;case 13:zt(jt);break;case 19:zt(jt);break;case 10:Xc(c.type._context);break;case 22:case 23:Nu()}a=a.return}if(mn=n,rn=n=Mr(n.current,null),vn=Yn=i,dn=0,Ia=null,Eu=Qo=Wr=0,zn=Fa=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var T=m.next;m.next=d,c.next=T}a.pending=c}Hr=null}return n}function Wp(n,i){do{var a=rn;try{if(Wc(),Ho.current=Xo,Go){for(var c=qt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Go=!1}if(Vr=0,pn=un=qt=null,Ca=!1,Ra=0,Mu.current=null,a===null||a.return===null){dn=1,Ia=i,rn=null;break}e:{var m=n,T=a.return,U=a,H=i;if(i=vn,U.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ce=H,Me=U,we=Me.tag;if((Me.mode&1)===0&&(we===0||we===11||we===15)){var ye=Me.alternate;ye?(Me.updateQueue=ye.updateQueue,Me.memoizedState=ye.memoizedState,Me.lanes=ye.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var He=mp(T);if(He!==null){He.flags&=-257,gp(He,T,U,m,i),He.mode&1&&pp(m,ce,i),i=He,H=ce;var qe=i.updateQueue;if(qe===null){var $e=new Set;$e.add(H),i.updateQueue=$e}else qe.add(H);break e}else{if((i&1)===0){pp(m,ce,i),Pu();break e}H=Error(t(426))}}else if(Vt&&U.mode&1){var Jt=mp(T);if(Jt!==null){(Jt.flags&65536)===0&&(Jt.flags|=256),gp(Jt,T,U,m,i),Gc(Rs(H,U));break e}}m=H=Rs(H,U),dn!==4&&(dn=2),Fa===null?Fa=[m]:Fa.push(m),m=T;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var te=fp(m,H,i);Bh(m,te);break e;case 1:U=H;var X=m.type,re=m.stateNode;if((m.flags&128)===0&&(typeof X.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(vr===null||!vr.has(re)))){m.flags|=65536,i&=-i,m.lanes|=i;var be=hp(m,U,i);Bh(m,be);break e}}m=m.return}while(m!==null)}qp(a)}catch(Ze){i=Ze,rn===a&&a!==null&&(rn=a=a.return);continue}break}while(!0)}function Xp(){var n=Zo.current;return Zo.current=Xo,n===null?Xo:n}function Pu(){(dn===0||dn===3||dn===2)&&(dn=4),mn===null||(Wr&268435455)===0&&(Qo&268435455)===0||yr(mn,vn)}function rl(n,i){var a=Et;Et|=2;var c=Xp();(mn!==n||vn!==i)&&(ji=null,jr(n,i));do try{ov();break}catch(d){Wp(n,d)}while(!0);if(Wc(),Et=a,Zo.current=c,rn!==null)throw Error(t(261));return mn=null,vn=0,dn}function ov(){for(;rn!==null;)jp(rn)}function lv(){for(;rn!==null&&!Ur();)jp(rn)}function jp(n){var i=Kp(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?qp(n):rn=i,Mu.current=null}function qp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=ev(a,i,Yn),a!==null){rn=a;return}}else{if(a=tv(a,i),a!==null){a.flags&=32767,rn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,rn=null;return}}if(i=i.sibling,i!==null){rn=i;return}rn=i=n}while(i!==null);dn===0&&(dn=5)}function qr(n,i,a){var c=Ke,d=ii.transition;try{ii.transition=null,Ke=1,cv(n,i,a,c)}finally{ii.transition=d,Ke=c}return null}function cv(n,i,a,c){do Ls();while(_r!==null);if((Et&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(je(n,m),n===mn&&(rn=mn=null,vn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||el||(el=!0,Zp(ds,function(){return Ls(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ii.transition,ii.transition=null;var T=Ke;Ke=1;var U=Et;Et|=4,Mu.current=null,iv(n,a),Op(a,n),Rx(Pc),mo=!!Nc,Pc=Nc=null,n.current=a,rv(a),uc(),Et=U,Ke=T,ii.transition=m}else n.current=a;if(el&&(el=!1,_r=n,tl=d),m=n.pendingLanes,m===0&&(vr=null),ee(a.stateNode),Hn(n,Gt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(Jo)throw Jo=!1,n=Tu,Tu=null,n;return(tl&1)!==0&&n.tag!==0&&Ls(),m=n.pendingLanes,(m&1)!==0?n===Au?Ua++:(Ua=0,Au=n):Ua=0,pr(),null}function Ls(){if(_r!==null){var n=Ti(tl),i=ii.transition,a=Ke;try{if(ii.transition=null,Ke=16>n?16:n,_r===null)var c=!1;else{if(n=_r,_r=null,tl=0,(Et&6)!==0)throw Error(t(331));var d=Et;for(Et|=4,Ve=n.current;Ve!==null;){var m=Ve,T=m.child;if((Ve.flags&16)!==0){var U=m.deletions;if(U!==null){for(var H=0;H<U.length;H++){var ce=U[H];for(Ve=ce;Ve!==null;){var Me=Ve;switch(Me.tag){case 0:case 11:case 15:La(8,Me,m)}var we=Me.child;if(we!==null)we.return=Me,Ve=we;else for(;Ve!==null;){Me=Ve;var ye=Me.sibling,He=Me.return;if(Dp(Me),Me===ce){Ve=null;break}if(ye!==null){ye.return=He,Ve=ye;break}Ve=He}}}var qe=m.alternate;if(qe!==null){var $e=qe.child;if($e!==null){qe.child=null;do{var Jt=$e.sibling;$e.sibling=null,$e=Jt}while($e!==null)}}Ve=m}}if((m.subtreeFlags&2064)!==0&&T!==null)T.return=m,Ve=T;else e:for(;Ve!==null;){if(m=Ve,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:La(9,m,m.return)}var te=m.sibling;if(te!==null){te.return=m.return,Ve=te;break e}Ve=m.return}}var X=n.current;for(Ve=X;Ve!==null;){T=Ve;var re=T.child;if((T.subtreeFlags&2064)!==0&&re!==null)re.return=T,Ve=re;else e:for(T=X;Ve!==null;){if(U=Ve,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Ko(9,U)}}catch(Ze){Zt(U,U.return,Ze)}if(U===T){Ve=null;break e}var be=U.sibling;if(be!==null){be.return=U.return,Ve=be;break e}Ve=U.return}}if(Et=d,pr(),ie&&typeof ie.onPostCommitFiberRoot=="function")try{ie.onPostCommitFiberRoot(z,n)}catch{}c=!0}return c}finally{Ke=a,ii.transition=i}}return!1}function Yp(n,i,a){i=Rs(a,i),i=fp(n,i,1),n=gr(n,i,1),i=Ln(),n!==null&&($t(n,1,i),Hn(n,i))}function Zt(n,i,a){if(n.tag===3)Yp(n,n,a);else for(;i!==null;){if(i.tag===3){Yp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(vr===null||!vr.has(c))){n=Rs(a,n),n=hp(i,n,1),i=gr(i,n,1),n=Ln(),i!==null&&($t(i,1,n),Hn(i,n));break}}i=i.return}}function uv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Ln(),n.pingedLanes|=n.suspendedLanes&a,mn===n&&(vn&a)===a&&(dn===4||dn===3&&(vn&130023424)===vn&&500>Gt()-wu?jr(n,0):Eu|=a),Hn(n,i)}function $p(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=Ln();n=Vi(n,i),n!==null&&($t(n,i,a),Hn(n,a))}function dv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),$p(n,a)}function fv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),$p(n,a)}var Kp;Kp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)Bn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Bn=!1,Jx(n,i,a);Bn=(n.flags&131072)!==0}else Bn=!1,Vt&&(i.flags&1048576)!==0&&Rh(i,Lo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Yo(n,i),n=i.pendingProps;var d=ys(i,En.current);bs(i,a),d=tu(null,i,c,n,d,a);var m=nu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(c)?(m=!0,No(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Yc(i),d.updater=jo,i.stateNode=d,d._reactInternals=i,lu(i,c,n,a),i=fu(null,i,c,!0,m,a)):(i.tag=0,Vt&&m&&kc(i),Dn(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Yo(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=pv(c),n=di(c,n),d){case 0:i=du(null,i,c,n,a);break e;case 1:i=Mp(null,i,c,n,a);break e;case 11:i=xp(null,i,c,n,a);break e;case 14:i=vp(null,i,c,di(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:di(c,d),du(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:di(c,d),Mp(n,i,c,d,a);case 3:e:{if(Ep(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,kh(n,i),Bo(i,c,null,a);var T=i.memoizedState;if(c=T.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Rs(Error(t(423)),i),i=wp(n,i,c,a,d);break e}else if(c!==d){d=Rs(Error(t(424)),i),i=wp(n,i,c,a,d);break e}else for(qn=dr(i.stateNode.containerInfo.firstChild),jn=i,Vt=!0,ui=null,a=Uh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ws(),c===d){i=Xi(n,i,a);break e}Dn(n,i,c,a)}i=i.child}return i;case 5:return Hh(i),n===null&&Hc(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,T=d.children,Dc(c,d)?T=null:m!==null&&Dc(c,m)&&(i.flags|=32),yp(n,i),Dn(n,i,T,a),i.child;case 6:return n===null&&Hc(i),null;case 13:return Tp(n,i,a);case 4:return $c(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ts(i,null,c,a):Dn(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:di(c,d),xp(n,i,c,d,a);case 7:return Dn(n,i,i.pendingProps,a),i.child;case 8:return Dn(n,i,i.pendingProps.children,a),i.child;case 12:return Dn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,T=d.value,Ut(Uo,c._currentValue),c._currentValue=T,m!==null)if(ci(m.value,T)){if(m.children===d.children&&!On.current){i=Xi(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){T=m.child;for(var H=U.firstContext;H!==null;){if(H.context===c){if(m.tag===1){H=Wi(-1,a&-a),H.tag=2;var ce=m.updateQueue;if(ce!==null){ce=ce.shared;var Me=ce.pending;Me===null?H.next=H:(H.next=Me.next,Me.next=H),ce.pending=H}}m.lanes|=a,H=m.alternate,H!==null&&(H.lanes|=a),jc(m.return,a,i),U.lanes|=a;break}H=H.next}}else if(m.tag===10)T=m.type===i.type?null:m.child;else if(m.tag===18){if(T=m.return,T===null)throw Error(t(341));T.lanes|=a,U=T.alternate,U!==null&&(U.lanes|=a),jc(T,a,i),T=m.sibling}else T=m.child;if(T!==null)T.return=m;else for(T=m;T!==null;){if(T===i){T=null;break}if(m=T.sibling,m!==null){m.return=T.return,T=m;break}T=T.return}m=T}Dn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,bs(i,a),d=ti(d),c=c(d),i.flags|=1,Dn(n,i,c,a),i.child;case 14:return c=i.type,d=di(c,i.pendingProps),d=di(c.type,d),vp(n,i,c,d,a);case 15:return _p(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:di(c,d),Yo(n,i),i.tag=1,kn(c)?(n=!0,No(i)):n=!1,bs(i,a),up(i,c,d),lu(i,c,d,a),fu(null,i,c,!0,n,a);case 19:return bp(n,i,a);case 22:return Sp(n,i,a)}throw Error(t(156,i.tag))};function Zp(n,i){return sa(n,i)}function hv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ri(n,i,a,c){return new hv(n,i,a,c)}function Du(n){return n=n.prototype,!(!n||!n.isReactComponent)}function pv(n){if(typeof n=="function")return Du(n)?1:0;if(n!=null){if(n=n.$$typeof,n===se)return 11;if(n===oe)return 14}return 2}function Mr(n,i){var a=n.alternate;return a===null?(a=ri(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function sl(n,i,a,c,d,m){var T=2;if(c=n,typeof n=="function")Du(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case S:return Yr(a.children,d,m,i);case D:T=8,d|=8;break;case Y:return n=ri(12,a,i,d|2),n.elementType=Y,n.lanes=m,n;case V:return n=ri(13,a,i,d),n.elementType=V,n.lanes=m,n;case le:return n=ri(19,a,i,d),n.elementType=le,n.lanes=m,n;case G:return al(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case B:T=10;break e;case $:T=9;break e;case se:T=11;break e;case oe:T=14;break e;case he:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ri(T,a,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function Yr(n,i,a,c){return n=ri(7,n,c,i),n.lanes=a,n}function al(n,i,a,c){return n=ri(22,n,c,i),n.elementType=G,n.lanes=a,n.stateNode={isHidden:!1},n}function Lu(n,i,a){return n=ri(6,n,null,i),n.lanes=a,n}function Iu(n,i,a){return i=ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function mv(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=At(0),this.expirationTimes=At(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=At(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Fu(n,i,a,c,d,m,T,U,H){return n=new mv(n,i,a,U,H),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ri(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yc(m),n}function gv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Qp(n){if(!n)return hr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(kn(a))return Ah(n,a,i)}return i}function Jp(n,i,a,c,d,m,T,U,H){return n=Fu(a,c,!0,n,d,m,T,U,H),n.context=Qp(null),a=n.current,c=Ln(),d=Sr(a),m=Wi(c,d),m.callback=i??null,gr(a,m,d),n.current.lanes=d,$t(n,d,c),Hn(n,c),n}function ol(n,i,a,c){var d=i.current,m=Ln(),T=Sr(d);return a=Qp(a),i.context===null?i.context=a:i.pendingContext=a,i=Wi(m,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=gr(d,i,T),n!==null&&(pi(n,d,T,m),ko(n,d,T)),T}function ll(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function em(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Uu(n,i){em(n,i),(n=n.alternate)&&em(n,i)}function xv(){return null}var tm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ou(n){this._internalRoot=n}cl.prototype.render=Ou.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ol(n,i,null,null)},cl.prototype.unmount=Ou.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){ol(null,n,null,null)}),i[Bi]=null}};function cl(n){this._internalRoot=n}cl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ai();n={blockedOn:null,target:n,priority:i};for(var a=0;a<lr.length&&i!==0&&i<lr[a].priority;a++);lr.splice(a,0,n),a===0&&Hf(n)}};function ku(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ul(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function nm(){}function vv(n,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var ce=ll(T);m.call(ce)}}var T=Jp(i,c,n,0,null,!1,!1,"",nm);return n._reactRootContainer=T,n[Bi]=T.current,Sa(n.nodeType===8?n.parentNode:n),Xr(),T}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var U=c;c=function(){var ce=ll(H);U.call(ce)}}var H=Fu(n,0,!1,null,null,!1,!1,"",nm);return n._reactRootContainer=H,n[Bi]=H.current,Sa(n.nodeType===8?n.parentNode:n),Xr(function(){ol(i,H,a,c)}),H}function dl(n,i,a,c,d){var m=a._reactRootContainer;if(m){var T=m;if(typeof d=="function"){var U=d;d=function(){var H=ll(T);U.call(H)}}ol(i,T,n,d)}else T=vv(a,i,n,d,c);return ll(T)}ln=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=tt(i.pendingLanes);a!==0&&(on(i,a|1),Hn(i,Gt()),(Et&6)===0&&(Ds=Gt()+500,pr()))}break;case 13:Xr(function(){var c=Vi(n,1);if(c!==null){var d=Ln();pi(c,n,1,d)}}),Uu(n,1)}},ar=function(n){if(n.tag===13){var i=Vi(n,134217728);if(i!==null){var a=Ln();pi(i,n,134217728,a)}Uu(n,134217728)}},li=function(n){if(n.tag===13){var i=Sr(n),a=Vi(n,i);if(a!==null){var c=Ln();pi(a,n,i,c)}Uu(n,i)}},Ai=function(){return Ke},_t=function(n,i){var a=Ke;try{return Ke=n,i()}finally{Ke=a}},fe=function(n,i,a){switch(i){case"input":if(_n(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=Co(c);if(!d)throw Error(t(90));wt(c),_n(c,d)}}}break;case"textarea":W(n,a);break;case"select":i=a.value,i!=null&&nn(n,!!a.multiple,i,!1)}},Te=Ru,Le=Xr;var _v={usingClientEntryPoint:!1,Events:[Ea,_s,Co,ue,ve,Ru]},Oa={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Sv={bundleType:Oa.bundleType,version:Oa.version,rendererPackageName:Oa.rendererPackageName,rendererConfig:Oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:b.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ra(n),n===null?null:n.stateNode},findFiberByHostInstance:Oa.findFiberByHostInstance||xv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fl.isDisabled&&fl.supportsFiber)try{z=fl.inject(Sv),ie=fl}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_v,Gn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ku(i))throw Error(t(200));return gv(n,i,null,a)},Gn.createRoot=function(n,i){if(!ku(n))throw Error(t(299));var a=!1,c="",d=tm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Fu(n,1,!1,null,null,a,!1,c,d),n[Bi]=i.current,Sa(n.nodeType===8?n.parentNode:n),new Ou(i)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ra(i),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return Xr(n)},Gn.hydrate=function(n,i,a){if(!ul(i))throw Error(t(200));return dl(null,n,i,!0,a)},Gn.hydrateRoot=function(n,i,a){if(!ku(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",T=tm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Jp(i,null,n,1,a??null,d,!1,m,T),n[Bi]=i.current,Sa(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new cl(i)},Gn.render=function(n,i,a){if(!ul(i))throw Error(t(200));return dl(null,n,i,!1,a)},Gn.unmountComponentAtNode=function(n){if(!ul(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){dl(null,null,n,!1,function(){n._reactRootContainer=null,n[Bi]=null})}),!0):!1},Gn.unstable_batchedUpdates=Ru,Gn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!ul(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return dl(n,i,a,!1,c)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var um;function Pg(){if(um)return Hu.exports;um=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Hu.exports=Rv(),Hu.exports}var dm;function Nv(){if(dm)return hl;dm=1;var s=Pg();return hl.createRoot=s.createRoot,hl.hydrateRoot=s.hydrateRoot,hl}var Pv=Nv();const Dv=Rg(Pv);Pg();/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Za(){return Za=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Za.apply(null,arguments)}var Pr;(function(s){s.Pop="POP",s.Push="PUSH",s.Replace="REPLACE"})(Pr||(Pr={}));const fm="popstate";function Lv(s){s===void 0&&(s={});function e(o,l){let{pathname:u="/",search:h="",hash:f=""}=as(o.location.hash.substr(1));return!u.startsWith("/")&&!u.startsWith(".")&&(u="/"+u),Md("",{pathname:u,search:h,hash:f},l.state&&l.state.usr||null,l.state&&l.state.key||"default")}function t(o,l){let u=o.document.querySelector("base"),h="";if(u&&u.getAttribute("href")){let f=o.location.href,p=f.indexOf("#");h=p===-1?f:f.slice(0,p)}return h+"#"+(typeof l=="string"?l:Dg(l))}function r(o,l){vf(o.pathname.charAt(0)==="/","relative pathnames are not supported in hash history.push("+JSON.stringify(l)+")")}return Fv(e,t,r,s)}function an(s,e){if(s===!1||s===null||typeof s>"u")throw new Error(e)}function vf(s,e){if(!s){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Iv(){return Math.random().toString(36).substr(2,8)}function hm(s,e){return{usr:s.state,key:s.key,idx:e}}function Md(s,e,t,r){return t===void 0&&(t=null),Za({pathname:typeof s=="string"?s:s.pathname,search:"",hash:""},typeof e=="string"?as(e):e,{state:t,key:e&&e.key||r||Iv()})}function Dg(s){let{pathname:e="/",search:t="",hash:r=""}=s;return t&&t!=="?"&&(e+=t.charAt(0)==="?"?t:"?"+t),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function as(s){let e={};if(s){let t=s.indexOf("#");t>=0&&(e.hash=s.substr(t),s=s.substr(0,t));let r=s.indexOf("?");r>=0&&(e.search=s.substr(r),s=s.substr(0,r)),s&&(e.pathname=s)}return e}function Fv(s,e,t,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:l=!1}=r,u=o.history,h=Pr.Pop,f=null,p=g();p==null&&(p=0,u.replaceState(Za({},u.state,{idx:p}),""));function g(){return(u.state||{idx:null}).idx}function _(){h=Pr.Pop;let x=g(),y=x==null?null:x-p;p=x,f&&f({action:h,location:N.location,delta:y})}function v(x,y){h=Pr.Push;let P=Md(N.location,x,y);t&&t(P,x),p=g()+1;let R=hm(P,p),b=N.createHref(P);try{u.pushState(R,"",b)}catch(F){if(F instanceof DOMException&&F.name==="DataCloneError")throw F;o.location.assign(b)}l&&f&&f({action:h,location:N.location,delta:1})}function E(x,y){h=Pr.Replace;let P=Md(N.location,x,y);t&&t(P,x),p=g();let R=hm(P,p),b=N.createHref(P);u.replaceState(R,"",b),l&&f&&f({action:h,location:N.location,delta:0})}function M(x){let y=o.location.origin!=="null"?o.location.origin:o.location.href,P=typeof x=="string"?x:Dg(x);return P=P.replace(/ $/,"%20"),an(y,"No window.location.(origin|href) available to create URL for href: "+P),new URL(P,y)}let N={get action(){return h},get location(){return s(o,u)},listen(x){if(f)throw new Error("A history only accepts one active listener");return o.addEventListener(fm,_),f=x,()=>{o.removeEventListener(fm,_),f=null}},createHref(x){return e(o,x)},createURL:M,encodeLocation(x){let y=M(x);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:v,replace:E,go(x){return u.go(x)}};return N}var pm;(function(s){s.data="data",s.deferred="deferred",s.redirect="redirect",s.error="error"})(pm||(pm={}));function Uv(s,e,t){return t===void 0&&(t="/"),Ov(s,e,t)}function Ov(s,e,t,r){let o=typeof e=="string"?as(e):e,l=Fg(o.pathname||"/",t);if(l==null)return null;let u=Lg(s);kv(u);let h=null,f=Kv(l);for(let p=0;h==null&&p<u.length;++p)h=qv(u[p],f);return h}function Lg(s,e,t,r){e===void 0&&(e=[]),t===void 0&&(t=[]),r===void 0&&(r="");let o=(l,u,h)=>{let f={relativePath:h===void 0?l.path||"":h,caseSensitive:l.caseSensitive===!0,childrenIndex:u,route:l};f.relativePath.startsWith("/")&&(an(f.relativePath.startsWith(r),'Absolute route path "'+f.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),f.relativePath=f.relativePath.slice(r.length));let p=ts([r,f.relativePath]),g=t.concat(f);l.children&&l.children.length>0&&(an(l.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+p+'".')),Lg(l.children,e,g,p)),!(l.path==null&&!l.index)&&e.push({path:p,score:Xv(p,l.index),routesMeta:g})};return s.forEach((l,u)=>{var h;if(l.path===""||!((h=l.path)!=null&&h.includes("?")))o(l,u);else for(let f of Ig(l.path))o(l,u,f)}),e}function Ig(s){let e=s.split("/");if(e.length===0)return[];let[t,...r]=e,o=t.endsWith("?"),l=t.replace(/\?$/,"");if(r.length===0)return o?[l,""]:[l];let u=Ig(r.join("/")),h=[];return h.push(...u.map(f=>f===""?l:[l,f].join("/"))),o&&h.push(...u),h.map(f=>s.startsWith("/")&&f===""?"/":f)}function kv(s){s.sort((e,t)=>e.score!==t.score?t.score-e.score:jv(e.routesMeta.map(r=>r.childrenIndex),t.routesMeta.map(r=>r.childrenIndex)))}const Bv=/^:[\w-]+$/,zv=3,Hv=2,Gv=1,Vv=10,Wv=-2,mm=s=>s==="*";function Xv(s,e){let t=s.split("/"),r=t.length;return t.some(mm)&&(r+=Wv),e&&(r+=Hv),t.filter(o=>!mm(o)).reduce((o,l)=>o+(Bv.test(l)?zv:l===""?Gv:Vv),r)}function jv(s,e){return s.length===e.length&&s.slice(0,-1).every((r,o)=>r===e[o])?s[s.length-1]-e[e.length-1]:0}function qv(s,e,t){let{routesMeta:r}=s,o={},l="/",u=[];for(let h=0;h<r.length;++h){let f=r[h],p=h===r.length-1,g=l==="/"?e:e.slice(l.length)||"/",_=Yv({path:f.relativePath,caseSensitive:f.caseSensitive,end:p},g),v=f.route;if(!_)return null;Object.assign(o,_.params),u.push({params:o,pathname:ts([l,_.pathname]),pathnameBase:Jv(ts([l,_.pathnameBase])),route:v}),_.pathnameBase!=="/"&&(l=ts([l,_.pathnameBase]))}return u}function Yv(s,e){typeof s=="string"&&(s={path:s,caseSensitive:!1,end:!0});let[t,r]=$v(s.path,s.caseSensitive,s.end),o=e.match(t);if(!o)return null;let l=o[0],u=l.replace(/(.)\/+$/,"$1"),h=o.slice(1);return{params:r.reduce((p,g,_)=>{let{paramName:v,isOptional:E}=g;if(v==="*"){let N=h[_]||"";u=l.slice(0,l.length-N.length).replace(/(.)\/+$/,"$1")}const M=h[_];return E&&!M?p[v]=void 0:p[v]=(M||"").replace(/%2F/g,"/"),p},{}),pathname:l,pathnameBase:u,pattern:s}}function $v(s,e,t){e===void 0&&(e=!1),t===void 0&&(t=!0),vf(s==="*"||!s.endsWith("*")||s.endsWith("/*"),'Route path "'+s+'" will be treated as if it were '+('"'+s.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+s.replace(/\*$/,"/*")+'".'));let r=[],o="^"+s.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(u,h,f)=>(r.push({paramName:h,isOptional:f!=null}),f?"/?([^\\/]+)?":"/([^\\/]+)"));return s.endsWith("*")?(r.push({paramName:"*"}),o+=s==="*"||s==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):t?o+="\\/*$":s!==""&&s!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,e?void 0:"i"),r]}function Kv(s){try{return s.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return vf(!1,'The URL path "'+s+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),s}}function Fg(s,e){if(e==="/")return s;if(!s.toLowerCase().startsWith(e.toLowerCase()))return null;let t=e.endsWith("/")?e.length-1:e.length,r=s.charAt(t);return r&&r!=="/"?null:s.slice(t)||"/"}function Zv(s,e){e===void 0&&(e="/");let{pathname:t,search:r="",hash:o=""}=typeof s=="string"?as(s):s,l;return t?(t=kg(t),t.startsWith("/")?l=gm(t.substring(1),"/"):l=gm(t,e)):l=e,{pathname:l,search:e_(r),hash:t_(o)}}function gm(s,e){let t=e.replace(/\/+$/,"").split("/");return s.split("/").forEach(o=>{o===".."?t.length>1&&t.pop():o!=="."&&t.push(o)}),t.length>1?t.join("/"):"/"}function Wu(s,e,t,r){return"Cannot include a '"+s+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+t+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Qv(s){return s.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Ug(s,e){let t=Qv(s);return e?t.map((r,o)=>o===t.length-1?r.pathname:r.pathnameBase):t.map(r=>r.pathnameBase)}function Og(s,e,t,r){r===void 0&&(r=!1);let o;typeof s=="string"?o=as(s):(o=Za({},s),an(!o.pathname||!o.pathname.includes("?"),Wu("?","pathname","search",o)),an(!o.pathname||!o.pathname.includes("#"),Wu("#","pathname","hash",o)),an(!o.search||!o.search.includes("#"),Wu("#","search","hash",o)));let l=s===""||o.pathname==="",u=l?"/":o.pathname,h;if(u==null)h=t;else{let _=e.length-1;if(!r&&u.startsWith("..")){let v=u.split("/");for(;v[0]==="..";)v.shift(),_-=1;o.pathname=v.join("/")}h=_>=0?e[_]:"/"}let f=Zv(o,h),p=u&&u!=="/"&&u.endsWith("/"),g=(l||u===".")&&t.endsWith("/");return!f.pathname.endsWith("/")&&(p||g)&&(f.pathname+="/"),f}const kg=s=>s.replace(/\/\/+/g,"/"),ts=s=>kg(s.join("/")),Jv=s=>s.replace(/\/+$/,"").replace(/^\/*/,"/"),e_=s=>!s||s==="?"?"":s.startsWith("?")?s:"?"+s,t_=s=>!s||s==="#"?"":s.startsWith("#")?s:"#"+s;function n_(s){return s!=null&&typeof s.status=="number"&&typeof s.statusText=="string"&&typeof s.internal=="boolean"&&"data"in s}const Bg=["post","put","patch","delete"];new Set(Bg);const i_=["get",...Bg];new Set(i_);/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Qa(){return Qa=Object.assign?Object.assign.bind():function(s){for(var e=1;e<arguments.length;e++){var t=arguments[e];for(var r in t)({}).hasOwnProperty.call(t,r)&&(s[r]=t[r])}return s},Qa.apply(null,arguments)}const _f=xe.createContext(null),r_=xe.createContext(null),io=xe.createContext(null),ic=xe.createContext(null),os=xe.createContext({outlet:null,matches:[],isDataRoute:!1}),zg=xe.createContext(null);function ro(){return xe.useContext(ic)!=null}function rc(){return ro()||an(!1),xe.useContext(ic).location}function Hg(s){xe.useContext(io).static||xe.useLayoutEffect(s)}function s_(){let{isDataRoute:s}=xe.useContext(os);return s?v_():a_()}function a_(){ro()||an(!1);let s=xe.useContext(_f),{basename:e,future:t,navigator:r}=xe.useContext(io),{matches:o}=xe.useContext(os),{pathname:l}=rc(),u=JSON.stringify(Ug(o,t.v7_relativeSplatPath)),h=xe.useRef(!1);return Hg(()=>{h.current=!0}),xe.useCallback(function(p,g){if(g===void 0&&(g={}),!h.current)return;if(typeof p=="number"){r.go(p);return}let _=Og(p,JSON.parse(u),l,g.relative==="path");s==null&&e!=="/"&&(_.pathname=_.pathname==="/"?e:ts([e,_.pathname])),(g.replace?r.replace:r.push)(_,g.state,g)},[e,r,u,l,s])}function o_(s,e){return l_(s,e)}function l_(s,e,t,r){ro()||an(!1);let{navigator:o}=xe.useContext(io),{matches:l}=xe.useContext(os),u=l[l.length-1],h=u?u.params:{};u&&u.pathname;let f=u?u.pathnameBase:"/";u&&u.route;let p=rc(),g;if(e){var _;let x=typeof e=="string"?as(e):e;f==="/"||(_=x.pathname)!=null&&_.startsWith(f)||an(!1),g=x}else g=p;let v=g.pathname||"/",E=v;if(f!=="/"){let x=f.replace(/^\//,"").split("/");E="/"+v.replace(/^\//,"").split("/").slice(x.length).join("/")}let M=Uv(s,{pathname:E}),N=h_(M&&M.map(x=>Object.assign({},x,{params:Object.assign({},h,x.params),pathname:ts([f,o.encodeLocation?o.encodeLocation(x.pathname).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?f:ts([f,o.encodeLocation?o.encodeLocation(x.pathnameBase).pathname:x.pathnameBase])})),l,t,r);return e&&N?xe.createElement(ic.Provider,{value:{location:Qa({pathname:"/",search:"",hash:"",state:null,key:"default"},g),navigationType:Pr.Pop}},N):N}function c_(){let s=x_(),e=n_(s)?s.status+" "+s.statusText:s instanceof Error?s.message:JSON.stringify(s),t=s instanceof Error?s.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return xe.createElement(xe.Fragment,null,xe.createElement("h2",null,"Unexpected Application Error!"),xe.createElement("h3",{style:{fontStyle:"italic"}},e),t?xe.createElement("pre",{style:o},t):null,null)}const u_=xe.createElement(c_,null);class d_ extends xe.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){console.error("React Router caught the following error during render",e,t)}render(){return this.state.error!==void 0?xe.createElement(os.Provider,{value:this.props.routeContext},xe.createElement(zg.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function f_(s){let{routeContext:e,match:t,children:r}=s,o=xe.useContext(_f);return o&&o.static&&o.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=t.route.id),xe.createElement(os.Provider,{value:e},r)}function h_(s,e,t,r){var o;if(e===void 0&&(e=[]),t===void 0&&(t=null),r===void 0&&(r=null),s==null){var l;if(!t)return null;if(t.errors)s=t.matches;else if((l=r)!=null&&l.v7_partialHydration&&e.length===0&&!t.initialized&&t.matches.length>0)s=t.matches;else return null}let u=s,h=(o=t)==null?void 0:o.errors;if(h!=null){let g=u.findIndex(_=>_.route.id&&(h==null?void 0:h[_.route.id])!==void 0);g>=0||an(!1),u=u.slice(0,Math.min(u.length,g+1))}let f=!1,p=-1;if(t&&r&&r.v7_partialHydration)for(let g=0;g<u.length;g++){let _=u[g];if((_.route.HydrateFallback||_.route.hydrateFallbackElement)&&(p=g),_.route.id){let{loaderData:v,errors:E}=t,M=_.route.loader&&v[_.route.id]===void 0&&(!E||E[_.route.id]===void 0);if(_.route.lazy||M){f=!0,p>=0?u=u.slice(0,p+1):u=[u[0]];break}}}return u.reduceRight((g,_,v)=>{let E,M=!1,N=null,x=null;t&&(E=h&&_.route.id?h[_.route.id]:void 0,N=_.route.errorElement||u_,f&&(p<0&&v===0?(__("route-fallback"),M=!0,x=null):p===v&&(M=!0,x=_.route.hydrateFallbackElement||null)));let y=e.concat(u.slice(0,v+1)),P=()=>{let R;return E?R=N:M?R=x:_.route.Component?R=xe.createElement(_.route.Component,null):_.route.element?R=_.route.element:R=g,xe.createElement(f_,{match:_,routeContext:{outlet:g,matches:y,isDataRoute:t!=null},children:R})};return t&&(_.route.ErrorBoundary||_.route.errorElement||v===0)?xe.createElement(d_,{location:t.location,revalidation:t.revalidation,component:N,error:E,children:P(),routeContext:{outlet:null,matches:y,isDataRoute:!0}}):P()},null)}var Gg=(function(s){return s.UseBlocker="useBlocker",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s})(Gg||{}),Vg=(function(s){return s.UseBlocker="useBlocker",s.UseLoaderData="useLoaderData",s.UseActionData="useActionData",s.UseRouteError="useRouteError",s.UseNavigation="useNavigation",s.UseRouteLoaderData="useRouteLoaderData",s.UseMatches="useMatches",s.UseRevalidator="useRevalidator",s.UseNavigateStable="useNavigate",s.UseRouteId="useRouteId",s})(Vg||{});function p_(s){let e=xe.useContext(_f);return e||an(!1),e}function m_(s){let e=xe.useContext(r_);return e||an(!1),e}function g_(s){let e=xe.useContext(os);return e||an(!1),e}function Wg(s){let e=g_(),t=e.matches[e.matches.length-1];return t.route.id||an(!1),t.route.id}function x_(){var s;let e=xe.useContext(zg),t=m_(),r=Wg();return e!==void 0?e:(s=t.errors)==null?void 0:s[r]}function v_(){let{router:s}=p_(Gg.UseNavigateStable),e=Wg(Vg.UseNavigateStable),t=xe.useRef(!1);return Hg(()=>{t.current=!0}),xe.useCallback(function(o,l){l===void 0&&(l={}),t.current&&(typeof o=="number"?s.navigate(o):s.navigate(o,Qa({fromRouteId:e},l)))},[s,e])}const xm={};function __(s,e,t){xm[s]||(xm[s]=!0)}function S_(s,e){s==null||s.v7_startTransition,s==null||s.v7_relativeSplatPath}function y_(s){let{to:e,replace:t,state:r,relative:o}=s;ro()||an(!1);let{future:l,static:u}=xe.useContext(io),{matches:h}=xe.useContext(os),{pathname:f}=rc(),p=s_(),g=Og(e,Ug(h,l.v7_relativeSplatPath),f,o==="path"),_=JSON.stringify(g);return xe.useEffect(()=>p(JSON.parse(_),{replace:t,state:r,relative:o}),[p,_,o,t,r]),null}function Ed(s){an(!1)}function M_(s){let{basename:e="/",children:t=null,location:r,navigationType:o=Pr.Pop,navigator:l,static:u=!1,future:h}=s;ro()&&an(!1);let f=e.replace(/^\/*/,"/"),p=xe.useMemo(()=>({basename:f,navigator:l,static:u,future:Qa({v7_relativeSplatPath:!1},h)}),[f,h,l,u]);typeof r=="string"&&(r=as(r));let{pathname:g="/",search:_="",hash:v="",state:E=null,key:M="default"}=r,N=xe.useMemo(()=>{let x=Fg(g,f);return x==null?null:{location:{pathname:x,search:_,hash:v,state:E,key:M},navigationType:o}},[f,g,_,v,E,M,o]);return N==null?null:xe.createElement(io.Provider,{value:p},xe.createElement(ic.Provider,{children:t,value:N}))}function E_(s){let{children:e,location:t}=s;return o_(wd(e),t)}new Promise(()=>{});function wd(s,e){e===void 0&&(e=[]);let t=[];return xe.Children.forEach(s,(r,o)=>{if(!xe.isValidElement(r))return;let l=[...e,o];if(r.type===xe.Fragment){t.push.apply(t,wd(r.props.children,l));return}r.type!==Ed&&an(!1),!r.props.index||!r.props.children||an(!1);let u={id:r.props.id||l.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(u.children=wd(r.props.children,l)),t.push(u)}),t}/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const w_="6";try{window.__reactRouterVersion=w_}catch{}const T_="startTransition",vm=Av[T_];function A_(s){let{basename:e,children:t,future:r,window:o}=s,l=xe.useRef();l.current==null&&(l.current=Lv({window:o,v5Compat:!0}));let u=l.current,[h,f]=xe.useState({action:u.action,location:u.location}),{v7_startTransition:p}=r||{},g=xe.useCallback(_=>{p&&vm?vm(()=>f(_)):f(_)},[f,p]);return xe.useLayoutEffect(()=>u.listen(g),[u,g]),xe.useEffect(()=>S_(r),[r]),xe.createElement(M_,{basename:e,children:t,location:h.location,navigationType:h.action,navigator:u,future:r})}var _m;(function(s){s.UseScrollRestoration="useScrollRestoration",s.UseSubmit="useSubmit",s.UseSubmitFetcher="useSubmitFetcher",s.UseFetcher="useFetcher",s.useViewTransitionState="useViewTransitionState"})(_m||(_m={}));var Sm;(function(s){s.UseFetcher="useFetcher",s.UseFetchers="useFetchers",s.UseScrollRestoration="useScrollRestoration"})(Sm||(Sm={}));const b_=()=>{const{pathname:s}=rc();return xe.useEffect(()=>{window.scrollTo(0,0)},[s]),null};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sf="188",C_=0,ym=1,R_=2,Hl=1,N_=2,ja=3,ns=0,Wn=1,Ji=2,qs=0,Ka=1,Mm=2,Em=3,wm=4,P_=5,js=100,D_=101,L_=102,I_=103,F_=104,U_=200,O_=201,k_=202,B_=203,Xg=204,jg=205,z_=206,H_=207,G_=208,V_=209,W_=210,X_=211,j_=212,q_=213,Y_=214,Td=0,Ad=1,bd=2,Ja=3,Cd=4,Rd=5,Nd=6,Pd=7,qg=0,$_=1,K_=2,nr=0,Yg=1,$g=2,Kg=3,Zg=4,Qg=5,Jg=6,e0=7,t0=300,Lr=301,is=302,Gl=303,Vl=304,Dd=1e3,tr=1001,Ld=1002,Qt=1003,Xu=1004,Tm=1005,Vn=1006,Z_=1007,$s=1008,Zn=1009,n0=1010,i0=1011,eo=1012,yf=1013,Oi=1014,_i=1015,ki=1016,Mf=1017,Ef=1018,Ks=1020,r0=35902,s0=35899,a0=1021,o0=1022,Fi=1023,rr=1026,er=1027,l0=1028,wf=1029,rs=1030,Tf=1031,Af=1033,Wl=33776,Xl=33777,jl=33778,ql=33779,Id=35840,Fd=35841,Ud=35842,Od=35843,kd=36196,Bd=37492,zd=37496,Hd=37488,Gd=37489,$l=37490,Vd=37491,Wd=37808,Xd=37809,jd=37810,qd=37811,Yd=37812,$d=37813,Kd=37814,Zd=37815,Qd=37816,Jd=37817,ef=37818,tf=37819,nf=37820,rf=37821,sf=36492,af=36494,of=36495,lf=36283,cf=36284,Kl=36285,uf=36286,Q_=3200,df=0,J_=1,Rr="",ai="srgb",Zl="srgb-linear",Ql="linear",Nt="srgb",ju=7680,eS=519,tS=512,nS=513,iS=514,c0=515,rS=516,sS=517,u0=518,d0=519,aS=35044,Am="300 es",Si=2e3,to=2001;function oS(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lS(){const s=Jl("canvas");return s.style.display="block",s}const bm={};function Cm(...s){const e="THREE."+s.shift();console.log(e,...s)}function f0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function lt(...s){s=f0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function bt(...s){s=f0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function yi(...s){const e=s.join(" ");e in bm||(bm[e]=!0,lt(...s))}function cS(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const uS={[Td]:Td,[bd]:Nd,[Cd]:Cd,[Ja]:Rd,[Ad]:Ad,[Nd]:bd,[Pd]:Pd,[Rd]:Ja};class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qu=Math.PI/180,ff=180/Math.PI;function so(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function xt(s,e,t){return Math.max(e,Math.min(t,s))}function dS(s,e){return(s%e+e)%e}function Yu(s,e,t){return(1-t)*s+t*e}function hf(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fS(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function hS(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Uf=class Uf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uf.prototype.isVector2=!0;let gt=Uf;class Js{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,h){let f=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3],v=l[u+0],E=l[u+1],M=l[u+2],N=l[u+3];if(_!==N||f!==v||p!==E||g!==M){let x=f*v+p*E+g*M+_*N;x<0&&(v=-v,E=-E,M=-M,N=-N,x=-x);let y=1-h;if(x<.9995){const P=Math.acos(x),R=Math.sin(P);y=Math.sin(y*P)/R,h=Math.sin(h*P)/R,f=f*y+v*h,p=p*y+E*h,g=g*y+M*h,_=_*y+N*h}else{f=f*y+v*h,p=p*y+E*h,g=g*y+M*h,_=_*y+N*h;const P=1/Math.sqrt(f*f+p*p+g*g+_*_);f*=P,p*=P,g*=P,_*=P}}e[t]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,o,l,u){const h=r[o],f=r[o+1],p=r[o+2],g=r[o+3],_=l[u],v=l[u+1],E=l[u+2],M=l[u+3];return e[t]=h*M+g*_+f*E-p*v,e[t+1]=f*M+g*v+p*_-h*E,e[t+2]=p*M+g*E+h*v-f*_,e[t+3]=g*M-h*_-f*v-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,h=Math.cos,f=Math.sin,p=h(r/2),g=h(o/2),_=h(l/2),v=f(r/2),E=f(o/2),M=f(l/2);switch(u){case"XYZ":this._x=v*g*_+p*E*M,this._y=p*E*_-v*g*M,this._z=p*g*M+v*E*_,this._w=p*g*_-v*E*M;break;case"YXZ":this._x=v*g*_+p*E*M,this._y=p*E*_-v*g*M,this._z=p*g*M-v*E*_,this._w=p*g*_+v*E*M;break;case"ZXY":this._x=v*g*_-p*E*M,this._y=p*E*_+v*g*M,this._z=p*g*M+v*E*_,this._w=p*g*_-v*E*M;break;case"ZYX":this._x=v*g*_-p*E*M,this._y=p*E*_+v*g*M,this._z=p*g*M-v*E*_,this._w=p*g*_+v*E*M;break;case"YZX":this._x=v*g*_+p*E*M,this._y=p*E*_+v*g*M,this._z=p*g*M-v*E*_,this._w=p*g*_-v*E*M;break;case"XZY":this._x=v*g*_-p*E*M,this._y=p*E*_-v*g*M,this._z=p*g*M+v*E*_,this._w=p*g*_+v*E*M;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],h=t[5],f=t[9],p=t[2],g=t[6],_=t[10],v=r+h+_;if(v>0){const E=.5/Math.sqrt(v+1);this._w=.25/E,this._x=(g-f)*E,this._y=(l-p)*E,this._z=(u-o)*E}else if(r>h&&r>_){const E=2*Math.sqrt(1+r-h-_);this._w=(g-f)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+p)/E}else if(h>_){const E=2*Math.sqrt(1+h-r-_);this._w=(l-p)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(f+g)/E}else{const E=2*Math.sqrt(1+_-r-h);this._w=(u-o)/E,this._x=(l+p)/E,this._y=(f+g)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,h=t._x,f=t._y,p=t._z,g=t._w;return this._x=r*g+u*h+o*p-l*f,this._y=o*g+u*f+l*h-r*p,this._z=l*g+u*p+r*f-o*h,this._w=u*g-r*h-o*f-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,h=this.dot(e);h<0&&(r=-r,o=-o,l=-l,u=-u,h=-h);let f=1-t;if(h<.9995){const p=Math.acos(h),g=Math.sin(p);f=Math.sin(f*p)/g,t=Math.sin(t*p)/g,this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this._onChangeCallback()}else this._x=this._x*f+r*t,this._y=this._y*f+o*t,this._z=this._z*f+l*t,this._w=this._w*f+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Of=class Of{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,h=e.z,f=e.w,p=2*(u*o-h*r),g=2*(h*t-l*o),_=2*(l*r-u*t);return this.x=t+f*p+u*_-h*g,this.y=r+f*g+h*p-l*_,this.z=o+f*_+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,h=t.y,f=t.z;return this.x=o*f-l*h,this.y=l*u-r*f,this.z=r*h-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return $u.copy(this).projectOnVector(e),this.sub($u)}reflect(e){return this.sub($u.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(xt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Of.prototype.isVector3=!0;let ae=Of;const $u=new ae,Rm=new Js,kf=class kf{constructor(e,t,r,o,l,u,h,f,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p)}set(e,t,r,o,l,u,h,f,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=h,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[3],f=r[6],p=r[1],g=r[4],_=r[7],v=r[2],E=r[5],M=r[8],N=o[0],x=o[3],y=o[6],P=o[1],R=o[4],b=o[7],F=o[2],L=o[5],S=o[8];return l[0]=u*N+h*P+f*F,l[3]=u*x+h*R+f*L,l[6]=u*y+h*b+f*S,l[1]=p*N+g*P+_*F,l[4]=p*x+g*R+_*L,l[7]=p*y+g*b+_*S,l[2]=v*N+E*P+M*F,l[5]=v*x+E*R+M*L,l[8]=v*y+E*b+M*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8];return t*u*g-t*h*p-r*l*g+r*h*f+o*l*p-o*u*f}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8],_=g*u-h*p,v=h*f-g*l,E=p*l-u*f,M=t*_+r*v+o*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/M;return e[0]=_*N,e[1]=(o*p-g*r)*N,e[2]=(h*r-o*u)*N,e[3]=v*N,e[4]=(g*t-o*f)*N,e[5]=(o*l-h*t)*N,e[6]=E*N,e[7]=(r*f-p*t)*N,e[8]=(u*t-r*l)*N,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,h){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*h)+u+e,-o*p,o*f,-o*(-p*u+f*h)+h+t,0,0,1),this}scale(e,t){return yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};kf.prototype.isMatrix3=!0;let ut=kf;const Ku=new ut,Nm=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pS(){const s={enabled:!0,workingColorSpace:Zl,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Nt&&(o.r=ir(o.r),o.g=ir(o.g),o.b=ir(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Nt&&(o.r=Ys(o.r),o.g=Ys(o.g),o.b=Ys(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Rr?Ql:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Zl]:{primaries:e,whitePoint:r,transfer:Ql,toXYZ:Nm,fromXYZ:Pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:r,transfer:Nt,toXYZ:Nm,fromXYZ:Pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),s}const St=pS();function ir(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ys(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Is;class mS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Is===void 0&&(Is=Jl("canvas")),Is.width=e.width,Is.height=e.height;const o=Is.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Is}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Jl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ir(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ir(t[r]/255)*255):t[r]=ir(t[r]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gS=0;class Cf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gS++}),this.uuid=so(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,h=o.length;u<h;u++)o[u].isDataTexture?l.push(Zu(o[u].image)):l.push(Zu(o[u]))}else l=Zu(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Zu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?mS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let xS=0;const Qu=new ae;class Fn extends ls{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,r=tr,o=tr,l=Vn,u=$s,h=Fi,f=Zn,p=Fn.DEFAULT_ANISOTROPY,g=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xS++}),this.uuid=so(),this.name="",this.source=new Cf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=h,this.internalFormat=null,this.type=f,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qu).x}get height(){return this.source.getSize(Qu).y}get depth(){return this.source.getSize(Qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==t0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dd:e.x=e.x-Math.floor(e.x);break;case tr:e.x=e.x<0?0:1;break;case Ld:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dd:e.y=e.y-Math.floor(e.y);break;case tr:e.y=e.y<0?0:1;break;case Ld:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=t0;Fn.DEFAULT_ANISOTROPY=1;const Bf=class Bf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=xt(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const f=e.elements,p=f[0],g=f[4],_=f[8],v=f[1],E=f[5],M=f[9],N=f[2],x=f[6],y=f[10];if(Math.abs(g-v)<.01&&Math.abs(_-N)<.01&&Math.abs(M-x)<.01){if(Math.abs(g+v)<.1&&Math.abs(_+N)<.1&&Math.abs(M+x)<.1&&Math.abs(p+E+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(p+1)/2,b=(E+1)/2,F=(y+1)/2,L=(g+v)/4,S=(_+N)/4,D=(M+x)/4;return R>b&&R>F?R<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(R),o=L/r,l=S/r):b>F?b<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(b),r=L/o,l=D/o):F<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),r=S/l,o=D/l),this.set(r,o,l,t),this}let P=Math.sqrt((x-M)*(x-M)+(_-N)*(_-N)+(v-g)*(v-g));return Math.abs(P)<.001&&(P=1),this.x=(x-M)/P,this.y=(_-N)/P,this.z=(v-g)/P,this.w=Math.acos((p+E+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(xt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bf.prototype.isVector4=!0;let Ht=Bf;class vS extends ls{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Fn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++){const h=this.textures[l],f=h.images?h.images[0]:h.image;f.width=e,f.height=t,f.depth=r,h.isData3DTexture!==!0&&(h.isArrayTexture=f.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Cf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends vS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class h0 extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _S extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const nc=class nc{constructor(e,t,r,o,l,u,h,f,p,g,_,v,E,M,N,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,h,f,p,g,_,v,E,M,N,x)}set(e,t,r,o,l,u,h,f,p,g,_,v,E,M,N,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=u,y[9]=h,y[13]=f,y[2]=p,y[6]=g,y[10]=_,y[14]=v,y[3]=E,y[7]=M,y[11]=N,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Fs.setFromMatrixColumn(e,0).length(),l=1/Fs.setFromMatrixColumn(e,1).length(),u=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),h=Math.sin(r),f=Math.cos(o),p=Math.sin(o),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const v=u*g,E=u*_,M=h*g,N=h*_;t[0]=f*g,t[4]=-f*_,t[8]=p,t[1]=E+M*p,t[5]=v-N*p,t[9]=-h*f,t[2]=N-v*p,t[6]=M+E*p,t[10]=u*f}else if(e.order==="YXZ"){const v=f*g,E=f*_,M=p*g,N=p*_;t[0]=v+N*h,t[4]=M*h-E,t[8]=u*p,t[1]=u*_,t[5]=u*g,t[9]=-h,t[2]=E*h-M,t[6]=N+v*h,t[10]=u*f}else if(e.order==="ZXY"){const v=f*g,E=f*_,M=p*g,N=p*_;t[0]=v-N*h,t[4]=-u*_,t[8]=M+E*h,t[1]=E+M*h,t[5]=u*g,t[9]=N-v*h,t[2]=-u*p,t[6]=h,t[10]=u*f}else if(e.order==="ZYX"){const v=u*g,E=u*_,M=h*g,N=h*_;t[0]=f*g,t[4]=M*p-E,t[8]=v*p+N,t[1]=f*_,t[5]=N*p+v,t[9]=E*p-M,t[2]=-p,t[6]=h*f,t[10]=u*f}else if(e.order==="YZX"){const v=u*f,E=u*p,M=h*f,N=h*p;t[0]=f*g,t[4]=N-v*_,t[8]=M*_+E,t[1]=_,t[5]=u*g,t[9]=-h*g,t[2]=-p*g,t[6]=E*_+M,t[10]=v-N*_}else if(e.order==="XZY"){const v=u*f,E=u*p,M=h*f,N=h*p;t[0]=f*g,t[4]=-_,t[8]=p*g,t[1]=v*_+N,t[5]=u*g,t[9]=E*_-M,t[2]=M*_-E,t[6]=h*g,t[10]=N*_+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SS,e,yS)}lookAt(e,t,r){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),wr.crossVectors(r,$n),wr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),wr.crossVectors(r,$n)),wr.normalize(),pl.crossVectors($n,wr),o[0]=wr.x,o[4]=pl.x,o[8]=$n.x,o[1]=wr.y,o[5]=pl.y,o[9]=$n.y,o[2]=wr.z,o[6]=pl.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],h=r[4],f=r[8],p=r[12],g=r[1],_=r[5],v=r[9],E=r[13],M=r[2],N=r[6],x=r[10],y=r[14],P=r[3],R=r[7],b=r[11],F=r[15],L=o[0],S=o[4],D=o[8],Y=o[12],B=o[1],$=o[5],se=o[9],V=o[13],le=o[2],oe=o[6],he=o[10],G=o[14],j=o[3],q=o[7],K=o[11],O=o[15];return l[0]=u*L+h*B+f*le+p*j,l[4]=u*S+h*$+f*oe+p*q,l[8]=u*D+h*se+f*he+p*K,l[12]=u*Y+h*V+f*G+p*O,l[1]=g*L+_*B+v*le+E*j,l[5]=g*S+_*$+v*oe+E*q,l[9]=g*D+_*se+v*he+E*K,l[13]=g*Y+_*V+v*G+E*O,l[2]=M*L+N*B+x*le+y*j,l[6]=M*S+N*$+x*oe+y*q,l[10]=M*D+N*se+x*he+y*K,l[14]=M*Y+N*V+x*G+y*O,l[3]=P*L+R*B+b*le+F*j,l[7]=P*S+R*$+b*oe+F*q,l[11]=P*D+R*se+b*he+F*K,l[15]=P*Y+R*V+b*G+F*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],h=e[5],f=e[9],p=e[13],g=e[2],_=e[6],v=e[10],E=e[14],M=e[3],N=e[7],x=e[11],y=e[15],P=f*E-p*v,R=h*E-p*_,b=h*v-f*_,F=u*E-p*g,L=u*v-f*g,S=u*_-h*g;return t*(N*P-x*R+y*b)-r*(M*P-x*F+y*L)+o*(M*R-N*F+y*S)-l*(M*b-N*L+x*S)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],h=e[9],f=e[2],p=e[6],g=e[10];return t*(u*g-h*p)-r*(l*g-h*f)+o*(l*p-u*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],h=e[5],f=e[6],p=e[7],g=e[8],_=e[9],v=e[10],E=e[11],M=e[12],N=e[13],x=e[14],y=e[15],P=t*h-r*u,R=t*f-o*u,b=t*p-l*u,F=r*f-o*h,L=r*p-l*h,S=o*p-l*f,D=g*N-_*M,Y=g*x-v*M,B=g*y-E*M,$=_*x-v*N,se=_*y-E*N,V=v*y-E*x,le=P*V-R*se+b*$+F*B-L*Y+S*D;if(le===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const oe=1/le;return e[0]=(h*V-f*se+p*$)*oe,e[1]=(o*se-r*V-l*$)*oe,e[2]=(N*S-x*L+y*F)*oe,e[3]=(v*L-_*S-E*F)*oe,e[4]=(f*B-u*V-p*Y)*oe,e[5]=(t*V-o*B+l*Y)*oe,e[6]=(x*b-M*S-y*R)*oe,e[7]=(g*S-v*b+E*R)*oe,e[8]=(u*se-h*B+p*D)*oe,e[9]=(r*B-t*se-l*D)*oe,e[10]=(M*L-N*b+y*P)*oe,e[11]=(_*b-g*L-E*P)*oe,e[12]=(h*Y-u*$-f*D)*oe,e[13]=(t*$-r*Y+o*D)*oe,e[14]=(N*R-M*F-x*P)*oe,e[15]=(g*F-_*R+v*P)*oe,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,h=e.y,f=e.z,p=l*u,g=l*h;return this.set(p*u+r,p*h-o*f,p*f+o*h,0,p*h+o*f,g*h+r,g*f-o*u,0,p*f-o*h,g*f+o*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,h=t._z,f=t._w,p=l+l,g=u+u,_=h+h,v=l*p,E=l*g,M=l*_,N=u*g,x=u*_,y=h*_,P=f*p,R=f*g,b=f*_,F=r.x,L=r.y,S=r.z;return o[0]=(1-(N+y))*F,o[1]=(E+b)*F,o[2]=(M-R)*F,o[3]=0,o[4]=(E-b)*L,o[5]=(1-(v+y))*L,o[6]=(x+P)*L,o[7]=0,o[8]=(M+R)*S,o[9]=(x-P)*S,o[10]=(1-(v+N))*S,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Fs.set(o[0],o[1],o[2]).length();const h=Fs.set(o[4],o[5],o[6]).length(),f=Fs.set(o[8],o[9],o[10]).length();l<0&&(u=-u),mi.copy(this);const p=1/u,g=1/h,_=1/f;return mi.elements[0]*=p,mi.elements[1]*=p,mi.elements[2]*=p,mi.elements[4]*=g,mi.elements[5]*=g,mi.elements[6]*=g,mi.elements[8]*=_,mi.elements[9]*=_,mi.elements[10]*=_,t.setFromRotationMatrix(mi),r.x=u,r.y=h,r.z=f,this}makePerspective(e,t,r,o,l,u,h=Si,f=!1){const p=this.elements,g=2*l/(t-e),_=2*l/(r-o),v=(t+e)/(t-e),E=(r+o)/(r-o);let M,N;if(f)M=l/(u-l),N=u*l/(u-l);else if(h===Si)M=-(u+l)/(u-l),N=-2*u*l/(u-l);else if(h===to)M=-u/(u-l),N=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=v,p[12]=0,p[1]=0,p[5]=_,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=N,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,u,h=Si,f=!1){const p=this.elements,g=2/(t-e),_=2/(r-o),v=-(t+e)/(t-e),E=-(r+o)/(r-o);let M,N;if(f)M=1/(u-l),N=u/(u-l);else if(h===Si)M=-2/(u-l),N=-(u+l)/(u-l);else if(h===to)M=-1/(u-l),N=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=g,p[4]=0,p[8]=0,p[12]=v,p[1]=0,p[5]=_,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=M,p[14]=N,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};nc.prototype.isMatrix4=!0;let Wt=nc;const Fs=new ae,mi=new Wt,SS=new ae(0,0,0),yS=new ae(1,1,1),wr=new ae,pl=new ae,$n=new ae,Dm=new Wt,Lm=new Js;class Ir{constructor(e=0,t=0,r=0,o=Ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],h=o[8],f=o[1],p=o[5],g=o[9],_=o[2],v=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,p),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(xt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,E),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-xt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,E),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,p),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-g,E),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Dm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ir.DEFAULT_ORDER="XYZ";class p0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let MS=0;const Im=new ae,Us=new Js,qi=new Wt,ml=new ae,Ba=new ae,ES=new ae,wS=new Js,Fm=new ae(1,0,0),Um=new ae(0,1,0),Om=new ae(0,0,1),km={type:"added"},TS={type:"removed"},Os={type:"childadded",child:null},Ju={type:"childremoved",child:null};let ed=!0,td=!0;class Qn extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:MS++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qn.DEFAULT_UP.clone();const e=new ae,t=new Ir,r=new Js,o=new ae(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ut}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=ed,this.matrixWorldAutoUpdate=td,this.matrixWorldNeedsUpdate=!1,this.layers=new p0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Fm,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Om,e)}translateOnAxis(e,t){return Im.copy(e).applyQuaternion(this.quaternion),this.position.add(Im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fm,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ml.copy(e):ml.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Ba,ml,this.up):qi.lookAt(ml,Ba,this.up),this.quaternion.setFromRotationMatrix(qi),o&&(qi.extractRotation(o.matrixWorld),Us.setFromRotationMatrix(qi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(km),Os.child=e,this.dispatchEvent(Os),Os.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(TS),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(km),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,ES),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,wS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const f=h.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){const _=f[p];l(e.shapes,_)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let f=0,p=this.material.length;f<p;f++)h.push(l(e.materials,this.material[f]));o.material=h}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const f=this.animations[h];o.animations.push(l(e.animations,f))}}if(t){const h=u(e.geometries),f=u(e.materials),p=u(e.textures),g=u(e.images),_=u(e.shapes),v=u(e.skeletons),E=u(e.animations),M=u(e.nodes);h.length>0&&(r.geometries=h),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),v.length>0&&(r.skeletons=v),E.length>0&&(r.animations=E),M.length>0&&(r.nodes=M)}return r.object=o,r;function u(h){const f=[];for(const p in h){const g=h[p];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ed=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),td=e}}Qn.DEFAULT_UP=new ae(0,1,0);class qa extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const AS={type:"move"};class nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const h=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const N of e.hand.values()){const x=t.getJointPose(N,r),y=this._getHandJoint(p,N);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],v=g.position.distanceTo(_.position),E=.02,M=.005;p.inputState.pinching&&v>E+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&v<=E-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(AS)))}return h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new qa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const m0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function id(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=St.workingColorSpace){return this.r=e,this.g=t,this.b=r,St.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=St.workingColorSpace){if(e=dS(e,1),t=xt(t,0,1),r=xt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=id(u,l,e+1/3),this.g=id(u,l,e),this.b=id(u,l,e-1/3)}return St.colorSpaceToWorking(this,o),this}setStyle(e,t=ai){function r(l){l!==void 0&&parseFloat(l)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],h=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const r=m0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return St.workingToColorSpace(Cn.copy(this),e),Math.round(xt(Cn.r*255,0,255))*65536+Math.round(xt(Cn.g*255,0,255))*256+Math.round(xt(Cn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Cn.copy(this),t);const r=Cn.r,o=Cn.g,l=Cn.b,u=Math.max(r,o,l),h=Math.min(r,o,l);let f,p;const g=(h+u)/2;if(h===u)f=0,p=0;else{const _=u-h;switch(p=g<=.5?_/(u+h):_/(2-u-h),u){case r:f=(o-l)/_+(o<l?6:0);break;case o:f=(l-r)/_+2;break;case l:f=(r-o)/_+4;break}f/=6}return e.h=f,e.s=p,e.l=g,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ai){St.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,r=Cn.g,o=Cn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL($r),gi.s===0&&(gi.h=$r.h),$r.s===0&&($r.h=gi.h);const r=Yu(gi.h,$r.h,t),o=Yu(gi.s,$r.s,t),l=Yu(gi.l,$r.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new vt;vt.NAMES=m0;class bS extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ir,this.environmentIntensity=1,this.environmentRotation=new Ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const xi=new ae,Yi=new ae,rd=new ae,$i=new ae,ks=new ae,Bs=new ae,Bm=new ae,sd=new ae,ad=new ae,od=new ae,ld=new Ht,cd=new Ht,ud=new Ht;class Nr{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),xi.subVectors(e,t),o.cross(xi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){xi.subVectors(o,t),Yi.subVectors(r,t),rd.subVectors(e,t);const u=xi.dot(xi),h=xi.dot(Yi),f=xi.dot(rd),p=Yi.dot(Yi),g=Yi.dot(rd),_=u*p-h*h;if(_===0)return l.set(0,0,0),null;const v=1/_,E=(p*f-h*g)*v,M=(u*g-h*f)*v;return l.set(1-E-M,M,E)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,r,o,l,u,h,f){return this.getBarycoord(e,t,r,o,$i)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,$i.x),f.addScaledVector(u,$i.y),f.addScaledVector(h,$i.z),f)}static getInterpolatedAttribute(e,t,r,o,l,u){return ld.setScalar(0),cd.setScalar(0),ud.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,r),ud.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(ld,l.x),u.addScaledVector(cd,l.y),u.addScaledVector(ud,l.z),u}static isFrontFacing(e,t,r,o){return xi.subVectors(r,t),Yi.subVectors(e,t),xi.cross(Yi).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),xi.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Nr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Nr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Nr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Nr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Nr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,h;ks.subVectors(o,r),Bs.subVectors(l,r),sd.subVectors(e,r);const f=ks.dot(sd),p=Bs.dot(sd);if(f<=0&&p<=0)return t.copy(r);ad.subVectors(e,o);const g=ks.dot(ad),_=Bs.dot(ad);if(g>=0&&_<=g)return t.copy(o);const v=f*_-g*p;if(v<=0&&f>=0&&g<=0&&f-g>0)return u=f/(f-g),t.copy(r).addScaledVector(ks,u);od.subVectors(e,l);const E=ks.dot(od),M=Bs.dot(od);if(M>=0&&E<=M)return t.copy(l);const N=E*p-f*M;if(N<=0&&p>=0&&M<=0)return h=p/(p-M),t.copy(r).addScaledVector(Bs,h);const x=g*M-E*_;if(x<=0&&_-g>=0&&E-M>=0)return Bm.subVectors(l,o),h=(_-g)/(_-g+(E-M)),t.copy(o).addScaledVector(Bm,h);const y=1/(x+N+v);return u=N*y,h=v*y,t.copy(r).addScaledVector(ks,u).addScaledVector(Bs,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ao{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,h=l.count;u<h;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),gl.copy(r.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),xl.subVectors(this.max,za),zs.subVectors(e.a,za),Hs.subVectors(e.b,za),Gs.subVectors(e.c,za),!dd(CS,zs,Hs,Gs,xl)))return!1;Tr.subVectors(Hs,zs),Ar.subVectors(Gs,Hs),Kr.subVectors(zs,Gs);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Kr.z,Kr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Kr.z,0,-Kr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Kr.y,Kr.x,0];return dd(t,zs,Hs,Gs,xl)?(vl.crossVectors(Tr,Ar),t=[vl.x,vl.y,vl.z],dd(t,zs,Hs,Gs,xl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],vi=new ae,gl=new ao,zs=new ae,Hs=new ae,Gs=new ae,Tr=new ae,Ar=new ae,Kr=new ae,za=new ae,xl=new ae,vl=new ae,Zr=new ae,CS=[1,0,0,0,1,0,0,0,1];function dd(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Zr.fromArray(s,l);const h=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),f=e.dot(Zr),p=t.dot(Zr),g=r.dot(Zr);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>h)return!1}return!0}const sn=new ae,_l=new gt;let RS=0;class Dr extends ls{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:RS++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=aS,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)_l.fromBufferAttribute(this,t),_l.applyMatrix3(e),this.setXY(t,_l.x,_l.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fS(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):hS(e,this.array)}}class g0 extends Dr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class x0 extends Dr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Un extends Dr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const NS=new ao,Ha=new ae,fd=new ae;class sc{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):NS.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ha.subVectors(e,this.center);const t=Ha.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ha,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ha.copy(e.center).add(fd)),this.expandByPoint(Ha.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let PS=0;const si=new Wt,hd=new Qn,Vs=new ae,Kn=new ao,Ga=new ao,Pi=new ae,Sl=new ae,yl=new ae;class Mi extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:PS++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oS(e)?x0:g0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ut().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,r){return si.makeTranslation(e,t,r),this.applyMatrix4(si),this}scale(e,t,r){return si.makeScale(e,t,r),this.applyMatrix4(si),this}lookAt(e){return hd.lookAt(e),hd.updateMatrix(),this.applyMatrix4(hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Un(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ao);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Kn.setFromBufferAttribute(l),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,Kn.min),yl.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const h=t[l];Ga.setFromBufferAttribute(h),this.morphTargetsRelative?(Sl.addVectors(Kn.min,Ga.min),yl.addVectors(Kn.max,Ga.max),Kn.expandByPoint(Sl),Kn.expandByPoint(yl)):(Kn.expandByPoint(Ga.min),Kn.expandByPoint(Ga.max))}Kn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Pi.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Pi));if(t)for(let l=0,u=t.length;l<u;l++){const h=t[l],f=this.morphTargetsRelative;for(let p=0,g=h.count;p<g;p++)Pi.fromBufferAttribute(h,p),f&&(Vs.fromBufferAttribute(e,p),Pi.add(Vs)),o=Math.max(o,r.distanceToSquared(Pi))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Dr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const h=[],f=[],p=new Uint8Array(r.count);for(let Y=0;Y<r.count;Y++)h[Y]=new ae,f[Y]=new ae;const g=new ae,_=new ae,v=new ae,E=new gt,M=new gt,N=new gt,x=new ae,y=new ae;function P(Y,B,$){p[Y]=p[B]=p[$]=1,g.fromBufferAttribute(r,Y),_.fromBufferAttribute(r,B),v.fromBufferAttribute(r,$),E.fromBufferAttribute(l,Y),M.fromBufferAttribute(l,B),N.fromBufferAttribute(l,$),_.sub(g),v.sub(g),M.sub(E),N.sub(E);const se=1/(M.x*N.y-N.x*M.y);isFinite(se)&&(x.copy(_).multiplyScalar(N.y).addScaledVector(v,-M.y).multiplyScalar(se),y.copy(v).multiplyScalar(M.x).addScaledVector(_,-N.x).multiplyScalar(se),h[Y].add(x),h[B].add(x),h[$].add(x),f[Y].add(y),f[B].add(y),f[$].add(y))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let Y=0,B=R.length;Y<B;++Y){const $=R[Y],se=$.start,V=$.count;for(let le=se,oe=Math.min(e.count,se+V);le<oe;le+=3)P(e.getX(le+0),e.getX(le+1),e.getX(le+2))}const b=new ae,F=new ae,L=new ae,S=new ae;function D(Y){L.fromBufferAttribute(o,Y),S.copy(L);const B=h[Y];b.copy(B),b.sub(L.multiplyScalar(L.dot(B))).normalize(),b.lengthSq()===0&&(Math.abs(S.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(S,b).normalize()),F.crossVectors(S,B);const se=F.dot(f[Y])<0?-1:1;u.setXYZW(Y,b.x,b.y,b.z,se)}for(let Y=0,B=r.count;Y<B;++Y)p[Y]&&D(Y);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Dr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,E=r.count;v<E;v++)r.setXYZ(v,0,0,0);const o=new ae,l=new ae,u=new ae,h=new ae,f=new ae,p=new ae,g=new ae,_=new ae;if(e)for(let v=0,E=e.count;v<E;v+=3){const M=e.getX(v+0),N=e.getX(v+1),x=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,N),u.fromBufferAttribute(t,x),g.subVectors(u,l),_.subVectors(o,l),g.cross(_),h.fromBufferAttribute(r,M),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,x),h.add(g),f.add(g),p.add(g),r.setXYZ(M,h.x,h.y,h.z),r.setXYZ(N,f.x,f.y,f.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let v=0,E=t.count;v<E;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),g.subVectors(u,l),_.subVectors(o,l),g.cross(_),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Pi.fromBufferAttribute(e,t),Pi.normalize(),e.setXYZ(t,Pi.x,Pi.y,Pi.z)}toNonIndexed(){function e(h,f){const p=h.array,g=h.itemSize,_=h.normalized,v=new p.constructor(f.length*g);let E=0,M=0;for(let N=0,x=f.length;N<x;N++){h.isInterleavedBufferAttribute?E=f[N]*h.data.stride+h.offset:E=f[N]*g;for(let y=0;y<g;y++)v[M++]=p[E++]}return new Dr(v,g,_)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Mi,r=this.index.array,o=this.attributes;for(const h in o){const f=o[h],p=e(f,r);t.setAttribute(h,p)}const l=this.morphAttributes;for(const h in l){const f=[],p=l[h];for(let g=0,_=p.length;g<_;g++){const v=p[g],E=e(v,r);f.push(E)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let h=0,f=u.length;h<f;h++){const p=u[h];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const o={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],g=[];for(let _=0,v=p.length;_<v;_++){const E=p[_];g.push(E.toJSON(e.data))}g.length>0&&(o[f]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],_=l[p];for(let v=0,E=_.length;v<E;v++)g.push(_[v].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pd=new ae,DS=new ae,LS=new ut;class Cr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=pd.subVectors(r,t).cross(DS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(pd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||LS.getNormalMatrix(e),o=this.coplanarPoint(pd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let IS=0;class ea extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:IS++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Ka,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xg,this.blendDst=jg,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ju,this.stencilZFail=ju,this.stencilZPass=ju,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const h in l){const f=l[h];delete f.metadata,u.push(f)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Cr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new gt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new ae,md=new ae,Ml=new ae,El=new ae;class v0{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){md.copy(e).add(t).multiplyScalar(.5),Ml.copy(t).sub(e).normalize(),El.copy(this.origin).sub(md);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Ml),h=El.dot(this.direction),f=-El.dot(Ml),p=El.lengthSq(),g=Math.abs(1-u*u);let _,v,E,M;if(g>0)if(_=u*f-h,v=u*h-f,M=l*g,_>=0)if(v>=-M)if(v<=M){const N=1/g;_*=N,v*=N,E=_*(_+u*v+2*h)+v*(u*_+v+2*f)+p}else v=l,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*f)+p;else v=-l,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*f)+p;else v<=-M?(_=Math.max(0,-(-u*l+h)),v=_>0?-l:Math.min(Math.max(-l,-f),l),E=-_*_+v*(v+2*f)+p):v<=M?(_=0,v=Math.min(Math.max(-l,-f),l),E=v*(v+2*f)+p):(_=Math.max(0,-(u*l+h)),v=_>0?l:Math.min(Math.max(-l,-f),l),E=-_*_+v*(v+2*f)+p);else v=u>0?-l:l,_=Math.max(0,-(u*v+h)),E=-_*_+v*(v+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),o&&o.copy(md).addScaledVector(Ml,v),E}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const r=Zi.dot(this.direction),o=Zi.dot(Zi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),h=r-u,f=r+u;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,h,f;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,v=this.origin;return p>=0?(r=(e.min.x-v.x)*p,o=(e.max.x-v.x)*p):(r=(e.max.x-v.x)*p,o=(e.min.x-v.x)*p),g>=0?(l=(e.min.y-v.y)*g,u=(e.max.y-v.y)*g):(l=(e.max.y-v.y)*g,u=(e.min.y-v.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),_>=0?(h=(e.min.z-v.z)*_,f=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,f=(e.min.z-v.z)*_),r>f||h>o)||((h>r||r!==r)&&(r=h),(f<o||o!==o)&&(o=f),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,h=this.direction,f=h.x,p=h.y,g=h.z,_=e.x-u.x,v=e.y-u.y,E=e.z-u.z,M=t.x-u.x,N=t.y-u.y,x=t.z-u.z,y=r.x-u.x,P=r.y-u.y,R=r.z-u.z,b=Math.abs(f),F=Math.abs(p),L=Math.abs(g);let S,D,Y,B,$,se,V,le,oe,he,G,j;if(b>=F&&b>=L?(Y=f,se=_,oe=M,j=y,f>=0?(S=p,D=g,B=v,$=E,V=N,le=x,he=P,G=R):(S=g,D=p,B=E,$=v,V=x,le=N,he=R,G=P)):F>=L?(Y=p,se=v,oe=N,j=P,p>=0?(S=g,D=f,B=E,$=_,V=x,le=M,he=R,G=y):(S=f,D=g,B=_,$=E,V=M,le=x,he=y,G=R)):(Y=g,se=E,oe=x,j=R,g>=0?(S=f,D=p,B=_,$=v,V=M,le=N,he=y,G=P):(S=p,D=f,B=v,$=_,V=N,le=M,he=P,G=y)),Y===0)return null;const q=S/Y,K=D/Y,O=1/Y,Q=B-q*se,ke=$-K*se,ne=V-q*oe,ge=le-K*oe,Ee=he-q*j,Fe=G-K*j,_e=Ee*ge-Fe*ne,Ge=Q*Fe-ke*Ee,yt=ne*ke-ge*Q;if(o){if(_e<0||Ge<0||yt<0)return null}else if((_e<0||Ge<0||yt<0)&&(_e>0||Ge>0||yt>0))return null;const et=_e+Ge+yt;if(et===0)return null;const wt=O*(_e*se+Ge*oe+yt*j);return(et>0?wt<0:wt>0)?null:this.at(wt/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class FS extends ea{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.combine=qg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const zm=new Wt,Qr=new v0,wl=new sc,Hm=new ae,Tl=new ae,Al=new ae,bl=new ae,Gm=new ae,Vm=new ae,Wm=new ae,Cl=new gt,Rl=new gt,Nl=new gt,gd=new Ht,Pl=new Ht,Xm=new ae,Dl=new ae;class sr extends Qn{constructor(e=new Mi,t=new FS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],h=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const f=this.morphTargetInfluences;if(u&&f){Pl.setScalar(0);for(let p=0,g=u.length;p<g;p++){const _=f[p];_!==0&&(gd.fromBufferAttribute(u[p],t),h?Pl.addScaledVector(gd,_):Pl.addScaledVector(gd.sub(r),_))}r.add(Pl)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),wl.copy(r.boundingSphere),wl.applyMatrix4(l),Qr.copy(e.ray).recast(e.near),!(wl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(wl,Hm)===null||Qr.origin.distanceToSquared(Hm)>(e.far-e.near)**2))&&(zm.copy(l).invert(),Qr.copy(e.ray).applyMatrix4(zm),!(r.boundingBox!==null&&Qr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,h=l.index,f=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,v=l.groups,E=l.drawRange;if(h!==null)if(Array.isArray(u))for(let M=0,N=v.length;M<N;M++){const x=v[M],y=u[x.materialIndex],P=Math.max(x.start,E.start),R=Math.min(h.count,Math.min(x.start+x.count,E.start+E.count));for(let b=P,F=R;b<F;b+=3){const L=h.getX(b),S=h.getX(b+1),D=h.getX(b+2);o=Ll(this,y,e,r,p,g,_,L,S,D),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),N=Math.min(h.count,E.start+E.count);for(let x=M,y=N;x<y;x+=3){const P=h.getX(x),R=h.getX(x+1),b=h.getX(x+2);o=Ll(this,u,e,r,p,g,_,P,R,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(f!==void 0)if(Array.isArray(u))for(let M=0,N=v.length;M<N;M++){const x=v[M],y=u[x.materialIndex],P=Math.max(x.start,E.start),R=Math.min(f.count,Math.min(x.start+x.count,E.start+E.count));for(let b=P,F=R;b<F;b+=3){const L=b,S=b+1,D=b+2;o=Ll(this,y,e,r,p,g,_,L,S,D),o&&(o.faceIndex=Math.floor(b/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),N=Math.min(f.count,E.start+E.count);for(let x=M,y=N;x<y;x+=3){const P=x,R=x+1,b=x+2;o=Ll(this,u,e,r,p,g,_,P,R,b),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function US(s,e,t,r,o,l,u,h){let f;if(e.side===Wn?f=r.intersectTriangle(u,l,o,!0,h):f=r.intersectTriangle(o,l,u,e.side===ns,h),f===null)return null;Dl.copy(h),Dl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Dl);return p<t.near||p>t.far?null:{distance:p,point:Dl.clone(),object:s}}function Ll(s,e,t,r,o,l,u,h,f,p){s.getVertexAttribute("position",h,Tl),s.getVertexAttribute("position",f,Al),s.getVertexAttribute("position",p,bl);const g=US(s,e,t,r,Tl,Al,bl,Xm);if(g){const _=new ae;Nr.getBarycoord(Xm,Tl,Al,bl,_),o&&(s.getVertexAttribute("uv",h,Cl),s.getVertexAttribute("uv",f,Rl),s.getVertexAttribute("uv",p,Nl),g.uv=new gt().addScaledVector(Cl,_.x).addScaledVector(Rl,_.y).addScaledVector(Nl,_.z)),l&&(s.getVertexAttribute("uv1",h,Cl),s.getVertexAttribute("uv1",f,Rl),s.getVertexAttribute("uv1",p,Nl),g.uv1=new gt().addScaledVector(Cl,_.x).addScaledVector(Rl,_.y).addScaledVector(Nl,_.z)),u&&(s.getVertexAttribute("normal",h,Gm),s.getVertexAttribute("normal",f,Vm),s.getVertexAttribute("normal",p,Wm),g.normal=new ae().addScaledVector(Gm,_.x).addScaledVector(Vm,_.y).addScaledVector(Wm,_.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:h,b:f,c:p,normal:new ae,materialIndex:0};Nr.getNormal(Tl,Al,bl,v.normal),g.face=v,g.barycoord=_}return g}class OS extends Fn{constructor(e=null,t=1,r=1,o,l,u,h,f,p=Qt,g=Qt,_,v){super(null,u,h,f,p,g,o,l,_,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jr=new sc,kS=new gt(.5,.5),Il=new ae;class no{constructor(e=new Cr,t=new Cr,r=new Cr,o=new Cr,l=new Cr,u=new Cr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(o),h[4].copy(l),h[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Si,r=!1){const o=this.planes,l=e.elements,u=l[0],h=l[1],f=l[2],p=l[3],g=l[4],_=l[5],v=l[6],E=l[7],M=l[8],N=l[9],x=l[10],y=l[11],P=l[12],R=l[13],b=l[14],F=l[15];if(o[0].setComponents(p-u,E-g,y-M,F-P).normalize(),o[1].setComponents(p+u,E+g,y+M,F+P).normalize(),o[2].setComponents(p+h,E+_,y+N,F+R).normalize(),o[3].setComponents(p-h,E-_,y-N,F-R).normalize(),r)o[4].setComponents(f,v,x,b).normalize(),o[5].setComponents(p-f,E-v,y-x,F-b).normalize();else if(o[4].setComponents(p-f,E-v,y-x,F-b).normalize(),t===Si)o[5].setComponents(p+f,E+v,y+x,F+b).normalize();else if(t===to)o[5].setComponents(f,v,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const t=kS.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Il.x=o.normal.x>0?e.max.x:e.min.x,Il.y=o.normal.y>0?e.max.y:e.min.y,Il.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const jm=new Wt;class Rf{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];jm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new no),r[o].setFromProjectionMatrix(jm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new no),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Rf().copy(this)}}class _0 extends ea{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const qm=new Wt,pf=new v0,Fl=new sc,Ul=new ae;class BS extends Qn{constructor(e=new Mi,t=new _0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Fl.copy(r.boundingSphere),Fl.applyMatrix4(o),Fl.radius+=l,e.ray.intersectsSphere(Fl)===!1)return;qm.copy(o).invert(),pf.copy(e.ray).applyMatrix4(qm);const h=l/o.getMaxScaleOnAxis(),f=h*h,p=r.index,_=r.attributes.position;if(p!==null){const v=Math.max(0,u.start),E=Math.min(p.count,u.start+u.count);for(let M=v,N=E;M<N;M++){const x=p.getX(M);Ul.fromBufferAttribute(_,x),Ym(Ul,x,f,o,e,t,this)}}else{const v=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let M=v,N=E;M<N;M++)Ul.fromBufferAttribute(_,M),Ym(Ul,M,f,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const h=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function Ym(s,e,t,r,o,l,u){const h=pf.distanceSqToPoint(s);if(h<t){const f=new ae;pf.closestPointToPoint(s,f),f.applyMatrix4(r);const p=o.ray.origin.distanceTo(f);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(h),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class S0 extends Fn{constructor(e=[],t=Lr,r,o,l,u,h,f,p,g){super(e,t,r,o,l,u,h,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Fn{constructor(e,t,r=Oi,o,l,u,h=Qt,f=Qt,p,g=rr,_=1){if(g!==rr&&g!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:_};super(v,o,l,u,h,f,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class y0 extends Zs{constructor(e,t=Oi,r=Lr,o,l,u=Qt,h=Qt,f,p=rr){const g={width:e,height:e,depth:1},_=[g,g,g,g,g,g];super(e,e,t,r,o,l,u,h,f,p),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class M0 extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class oo extends Mi{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const h=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],g=[],_=[];let v=0,E=0;M("z","y","x",-1,-1,r,t,e,u,l,0),M("z","y","x",1,-1,r,t,-e,u,l,1),M("x","z","y",1,1,e,r,t,o,u,2),M("x","z","y",1,-1,e,r,-t,o,u,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(f),this.setAttribute("position",new Un(p,3)),this.setAttribute("normal",new Un(g,3)),this.setAttribute("uv",new Un(_,2));function M(N,x,y,P,R,b,F,L,S,D,Y){const B=b/S,$=F/D,se=b/2,V=F/2,le=L/2,oe=S+1,he=D+1;let G=0,j=0;const q=new ae;for(let K=0;K<he;K++){const O=K*$-V;for(let Q=0;Q<oe;Q++){const ke=Q*B-se;q[N]=ke*P,q[x]=O*R,q[y]=le,p.push(q.x,q.y,q.z),q[N]=0,q[x]=0,q[y]=L>0?1:-1,g.push(q.x,q.y,q.z),_.push(Q/S),_.push(1-K/D),G+=1}}for(let K=0;K<D;K++)for(let O=0;O<S;O++){const Q=v+O+oe*K,ke=v+O+oe*(K+1),ne=v+(O+1)+oe*(K+1),ge=v+(O+1)+oe*K;f.push(Q,ke,ge),f.push(ke,ne,ge),j+=6}h.addGroup(E,j,Y),E+=j,v+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ac extends Mi{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,h=Math.floor(r),f=Math.floor(o),p=h+1,g=f+1,_=e/h,v=t/f,E=[],M=[],N=[],x=[];for(let y=0;y<g;y++){const P=y*v-u;for(let R=0;R<p;R++){const b=R*_-l;M.push(b,-P,0),N.push(0,0,1),x.push(R/h),x.push(1-y/f)}}for(let y=0;y<f;y++)for(let P=0;P<h;P++){const R=P+p*y,b=P+p*(y+1),F=P+1+p*(y+1),L=P+1+p*y;E.push(R,b,L),E.push(b,F,L)}this.setIndex(E),this.setAttribute("position",new Un(M,3)),this.setAttribute("normal",new Un(N,3)),this.setAttribute("uv",new Un(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nf extends Mi{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+h,Math.PI);let p=0;const g=[],_=new ae,v=new ae,E=[],M=[],N=[],x=[];for(let y=0;y<=r;y++){const P=[],R=y/r,b=u+R*h,F=e*Math.cos(b),L=Math.sqrt(e*e-F*F);let S=0;y===0&&u===0?S=.5/t:y===r&&f===Math.PI&&(S=-.5/t);for(let D=0;D<=t;D++){const Y=D/t,B=o+Y*l;_.x=-L*Math.cos(B),_.y=F,_.z=L*Math.sin(B),M.push(_.x,_.y,_.z),v.copy(_).normalize(),N.push(v.x,v.y,v.z),x.push(Y+S,1-R),P.push(p++)}g.push(P)}for(let y=0;y<r;y++)for(let P=0;P<t;P++){const R=g[y][P+1],b=g[y][P],F=g[y+1][P],L=g[y+1][P+1];(y!==0||u>0)&&E.push(R,b,L),(y!==r-1||f<Math.PI)&&E.push(b,F,L)}this.setIndex(E),this.setAttribute("position",new Un(M,3)),this.setAttribute("normal",new Un(N,3)),this.setAttribute("uv",new Un(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Pf extends Mi{constructor(e=1,t=.4,r=64,o=8,l=2,u=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:r,radialSegments:o,p:l,q:u},r=Math.floor(r),o=Math.floor(o);const h=[],f=[],p=[],g=[],_=new ae,v=new ae,E=new ae,M=new ae,N=new ae,x=new ae,y=new ae;for(let R=0;R<=r;++R){const b=R/r*l*Math.PI*2;P(b,l,u,e,E),P(b+.01,l,u,e,M),x.subVectors(M,E),y.addVectors(M,E),N.crossVectors(x,y),y.crossVectors(N,x),N.normalize(),y.normalize();for(let F=0;F<=o;++F){const L=F/o*Math.PI*2,S=-t*Math.cos(L),D=t*Math.sin(L);_.x=E.x+(S*y.x+D*N.x),_.y=E.y+(S*y.y+D*N.y),_.z=E.z+(S*y.z+D*N.z),f.push(_.x,_.y,_.z),v.subVectors(_,E).normalize(),p.push(v.x,v.y,v.z),g.push(R/r),g.push(F/o)}}for(let R=1;R<=r;R++)for(let b=1;b<=o;b++){const F=(o+1)*(R-1)+(b-1),L=(o+1)*R+(b-1),S=(o+1)*R+b,D=(o+1)*(R-1)+b;h.push(F,L,D),h.push(L,S,D)}this.setIndex(h),this.setAttribute("position",new Un(f,3)),this.setAttribute("normal",new Un(p,3)),this.setAttribute("uv",new Un(g,2));function P(R,b,F,L,S){const D=Math.cos(R),Y=Math.sin(R),B=F/b*R,$=Math.cos(B);S.x=L*(2+$)*.5*D,S.y=L*(2+$)*Y*.5,S.z=L*Math.sin(B)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pf(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}}function Qs(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if($m(o))o.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if($m(o[0])){const l=[];for(let u=0,h=o.length;u<h;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function In(s){const e={};for(let t=0;t<s.length;t++){const r=Qs(s[t]);for(const o in r)e[o]=r[o]}return e}function $m(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function E0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const HS={clone:Qs,merge:In};var GS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,VS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends ea{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=GS,this.fragmentShader=VS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=zS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new vt().setHex(o.value);break;case"v2":this.uniforms[r].value=new gt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[r].value=new Ht().fromArray(o.value);break;case"m3":this.uniforms[r].value=new ut().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Wt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class WS extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class XS extends ea{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=df,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ir,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Km extends XS{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class jS extends ea{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Q_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qS extends ea{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Df extends Qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const xd=new Wt,Zm=new ae,Qm=new ae;class w0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zm),Qm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){xd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(xd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,h=o?o.w/l.y:1,f=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*u,0,0,.5*u+f,0,.5*h,0,.5*h+p,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+f,0,.5*h,0,.5*h+p,0,0,.5,.5,0,0,0,1),t.multiply(xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ol=new ae,kl=new Js,Di=new ae;class T0 extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,kl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,kl,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Ol,kl,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,kl,Di.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const br=new ae,Jm=new gt,eg=new gt;class oi extends T0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ff*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ff*2*Math.atan(Math.tan(qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Jm,eg),t.subVectors(eg,Jm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qu*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/f,t-=u.offsetY*r/p,o*=u.width/f,r*=u.height/p}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class YS extends w0{constructor(){super(new oi(90,1,.5,500)),this.isPointLightShadow=!0}}class tg extends Df{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new YS}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class A0 extends T0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,h=o+t,f=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,h-=g*this.view.offsetY,f=h-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $S extends w0{constructor(){super(new A0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class KS extends Df{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new $S}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class ZS extends Df{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ws=-90,Xs=1;class Lf extends Qn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new oi(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new oi(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const u=new oi(Ws,Xs,e,t);u.layers=this.layers,this.add(u);const h=new oi(Ws,Xs,e,t);h.layers=this.layers,this.add(h);const f=new oi(Ws,Xs,e,t);f.layers=this.layers,this.add(f);const p=new oi(Ws,Xs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,h,f]=t;for(const p of t)this.remove(p);if(e===Si)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===to)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,h,f,p,g]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const N=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=N,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(_,v,E),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class QS extends oi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class JS{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ng(s,e,t,r){const o=ey(r);switch(t){case a0:return s*e;case l0:return s*e/o.components*o.byteLength;case wf:return s*e/o.components*o.byteLength;case rs:return s*e*2/o.components*o.byteLength;case Tf:return s*e*2/o.components*o.byteLength;case o0:return s*e*3/o.components*o.byteLength;case Fi:return s*e*4/o.components*o.byteLength;case Af:return s*e*4/o.components*o.byteLength;case Wl:case Xl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case jl:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fd:case Od:return Math.max(s,16)*Math.max(e,8)/4;case Id:case Ud:return Math.max(s,8)*Math.max(e,8)/2;case kd:case Bd:case Hd:case Gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zd:case $l:case Vd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case jd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case qd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case sf:case af:case of:return Math.ceil(s/4)*Math.ceil(e/4)*16;case lf:case cf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Kl:case uf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ey(s){switch(s){case Zn:case n0:return{byteLength:1,components:1};case eo:case i0:case ki:return{byteLength:2,components:1};case Mf:case Ef:return{byteLength:2,components:4};case Oi:case yf:case _i:return{byteLength:4,components:1};case r0:case s0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sf}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function b0(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function ty(s){const e=new WeakMap;function t(f,p){const g=f.array,_=f.usage,v=g.byteLength,E=s.createBuffer();s.bindBuffer(p,E),s.bufferData(p,g,_),f.onUploadCallback();let M;if(g instanceof Float32Array)M=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=s.HALF_FLOAT;else if(g instanceof Uint16Array)M=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=s.SHORT;else if(g instanceof Uint32Array)M=s.UNSIGNED_INT;else if(g instanceof Int32Array)M=s.INT;else if(g instanceof Int8Array)M=s.BYTE;else if(g instanceof Uint8Array)M=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:E,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:f.version,size:v}}function r(f,p,g){const _=p.array,v=p.updateRanges;if(s.bindBuffer(g,f),v.length===0)s.bufferSubData(g,0,_);else{v.sort(o);let E=0;for(let M=1;M<v.length;M++){const N=v[E],x=v[M];x.start<=N.start+N.count+1?N.count=Math.max(N.count,x.start+x.count-N.start):(++E,v[E]=x)}v.length=E+1;for(let M=0,N=v.length;M<N;M++){const x=v[M];s.bufferSubData(g,x.start*_.BYTES_PER_ELEMENT,_,x.start,x.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f,p){return f.start-p.start}function l(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function u(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function h(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const g=e.get(f);if(g===void 0)e.set(f,t(f,p));else if(g.version<f.version){if(g.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,f,p),g.version=f.version}}return{get:l,remove:u,update:h}}var ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,iy=`#ifdef USE_ALPHAHASH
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
#endif`,ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ay=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,oy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ly=`#ifdef USE_AOMAP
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
#endif`,cy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uy=`#ifdef USE_BATCHING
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
#endif`,dy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,py=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,my=`#ifdef USE_IRIDESCENCE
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
#endif`,gy=`#ifdef USE_BUMPMAP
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
#endif`,xy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,My=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ey=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ty=`#define PI 3.141592653589793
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
} // validated`,Ay=`vec3 transformedNormal = objectNormal;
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
#endif`,by=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ry=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Py="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ly=`#ifdef USE_ENVMAP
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
#endif`,Iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fy=`#ifdef USE_ENVMAP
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
#endif`,Uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Oy=`#ifdef USE_ENVMAP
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
#endif`,ky=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,By=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gy=`#ifdef USE_GRADIENTMAP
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
}`,Vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qy=`#ifdef USE_ANISOTROPY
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
#endif`,Yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$y=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ky=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qy=`PhysicalMaterial material;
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
#endif`,Jy=`uniform sampler2D dfgLUT;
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
}`,eM=`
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
#endif`,tM=`#if defined( RE_IndirectDiffuse )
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
#endif`,nM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dM=`#if defined( USE_POINTS_UV )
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
#endif`,fM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mM=`#if defined( USE_MORPHCOLORS )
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
#endif`,gM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xM=`#ifdef USE_MORPHTARGETS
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
#endif`,vM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_M=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,SM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,EM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wM=`#ifdef USE_NORMALMAP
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
#endif`,TM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,AM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,CM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,NM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,DM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,IM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,FM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,UM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zM=`float getShadowMask() {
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
}`,HM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GM=`#ifdef USE_SKINNING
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
#endif`,VM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,WM=`#ifdef USE_SKINNING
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
#endif`,XM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,YM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$M=`#ifdef USE_TRANSMISSION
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
#endif`,KM=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nE=`uniform sampler2D t2D;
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
}`,iE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rE=`uniform float backgroundBlurriness;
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
}`,sE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oE=`#include <common>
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
}`,lE=`#if DEPTH_PACKING == 3200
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
}`,cE=`#define DISTANCE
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
}`,uE=`#define DISTANCE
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
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hE=`uniform float scale;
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
}`,pE=`uniform vec3 diffuse;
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
}`,mE=`#include <common>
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
}`,gE=`uniform vec3 diffuse;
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
}`,xE=`#define LAMBERT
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
}`,vE=`#define LAMBERT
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
}`,_E=`#define MATCAP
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
}`,SE=`#define MATCAP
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
}`,yE=`#define NORMAL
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
}`,ME=`#define NORMAL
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
}`,EE=`#define PHONG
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
}`,wE=`#define PHONG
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
}`,TE=`#define STANDARD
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
}`,AE=`#define STANDARD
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
}`,bE=`#define TOON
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
}`,CE=`#define TOON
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
}`,RE=`uniform float size;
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
}`,NE=`uniform vec3 diffuse;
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
}`,PE=`#include <common>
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
}`,DE=`uniform vec3 color;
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
}`,LE=`uniform float rotation;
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
}`,IE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:ny,alphahash_pars_fragment:iy,alphamap_fragment:ry,alphamap_pars_fragment:sy,alphatest_fragment:ay,alphatest_pars_fragment:oy,aomap_fragment:ly,aomap_pars_fragment:cy,batching_pars_vertex:uy,batching_vertex:dy,begin_vertex:fy,beginnormal_vertex:hy,bsdfs:py,iridescence_fragment:my,bumpmap_pars_fragment:gy,clipping_planes_fragment:xy,clipping_planes_pars_fragment:vy,clipping_planes_pars_vertex:_y,clipping_planes_vertex:Sy,color_fragment:yy,color_pars_fragment:My,color_pars_vertex:Ey,color_vertex:wy,common:Ty,defaultnormal_vertex:Ay,displacementmap_pars_vertex:by,displacementmap_vertex:Cy,emissivemap_fragment:Ry,emissivemap_pars_fragment:Ny,colorspace_fragment:Py,colorspace_pars_fragment:Dy,envmap_fragment:Ly,envmap_common_pars_fragment:Iy,envmap_pars_fragment:Fy,envmap_pars_vertex:Uy,envmap_physical_pars_fragment:qy,envmap_vertex:Oy,fog_vertex:ky,fog_pars_vertex:By,fog_fragment:zy,fog_pars_fragment:Hy,gradientmap_pars_fragment:Gy,lightmap_pars_fragment:Vy,lights_lambert_fragment:Wy,lights_lambert_pars_fragment:Xy,lights_pars_begin:jy,lights_toon_fragment:Yy,lights_toon_pars_fragment:$y,lights_phong_fragment:Ky,lights_phong_pars_fragment:Zy,lights_physical_fragment:Qy,lights_physical_pars_fragment:Jy,lights_fragment_begin:eM,lights_fragment_maps:tM,lights_fragment_end:nM,lightprobes_pars_fragment:iM,logdepthbuf_fragment:rM,logdepthbuf_pars_fragment:sM,logdepthbuf_pars_vertex:aM,logdepthbuf_vertex:oM,map_fragment:lM,map_pars_fragment:cM,map_particle_fragment:uM,map_particle_pars_fragment:dM,metalnessmap_fragment:fM,metalnessmap_pars_fragment:hM,morphinstance_vertex:pM,morphcolor_vertex:mM,morphnormal_vertex:gM,morphtarget_pars_vertex:xM,morphtarget_vertex:vM,normal_fragment_begin:_M,normal_fragment_maps:SM,normal_pars_fragment:yM,normal_pars_vertex:MM,normal_vertex:EM,normalmap_pars_fragment:wM,clearcoat_normal_fragment_begin:TM,clearcoat_normal_fragment_maps:AM,clearcoat_pars_fragment:bM,iridescence_pars_fragment:CM,opaque_fragment:RM,packing:NM,premultiplied_alpha_fragment:PM,project_vertex:DM,dithering_fragment:LM,dithering_pars_fragment:IM,roughnessmap_fragment:FM,roughnessmap_pars_fragment:UM,shadowmap_pars_fragment:OM,shadowmap_pars_vertex:kM,shadowmap_vertex:BM,shadowmask_pars_fragment:zM,skinbase_vertex:HM,skinning_pars_vertex:GM,skinning_vertex:VM,skinnormal_vertex:WM,specularmap_fragment:XM,specularmap_pars_fragment:jM,tonemapping_fragment:qM,tonemapping_pars_fragment:YM,transmission_fragment:$M,transmission_pars_fragment:KM,uv_pars_fragment:ZM,uv_pars_vertex:QM,uv_vertex:JM,worldpos_vertex:eE,background_vert:tE,background_frag:nE,backgroundCube_vert:iE,backgroundCube_frag:rE,cube_vert:sE,cube_frag:aE,depth_vert:oE,depth_frag:lE,distance_vert:cE,distance_frag:uE,equirect_vert:dE,equirect_frag:fE,linedashed_vert:hE,linedashed_frag:pE,meshbasic_vert:mE,meshbasic_frag:gE,meshlambert_vert:xE,meshlambert_frag:vE,meshmatcap_vert:_E,meshmatcap_frag:SE,meshnormal_vert:yE,meshnormal_frag:ME,meshphong_vert:EE,meshphong_frag:wE,meshphysical_vert:TE,meshphysical_frag:AE,meshtoon_vert:bE,meshtoon_frag:CE,points_vert:RE,points_frag:NE,shadow_vert:PE,shadow_frag:DE,sprite_vert:LE,sprite_frag:IE};class If extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new S0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new oo(5,5,5),l=new ss({name:"CubemapFromEquirect",uniforms:Qs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Wn,blending:qs});l.uniforms.tEquirect.value=t;const u=new sr(o,l),h=t.minFilter;return t.minFilter===$s&&(t.minFilter=Vn),new Lf(1,10,this).update(e,u),t.minFilter=h,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}class C0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Lf(1,10,null),this._boxMesh=new sr(new oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Lr||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function ec(s,e,t){return new If(s,{minFilter:$s,generateMipmaps:e,type:ki,colorSpace:Zl,depthBuffer:t})}function ta(s,e,t){return new ss({name:s,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:Wn,blending:qs,depthTest:!1,depthWrite:!1})}function ig(s){return ta(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rg(s){return ta(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const FE=256,sg=256,UE=512;class OE{constructor(e){this._cubeMapGenerator=new C0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(hf(6/l),16),FE),h=Math.min(2*u,sg),f=2/h,p=2/u,g=Math.max(Math.sqrt(Math.max(l*l-p*p/3-f*f/6,0)),.25*p);r!==null&&r.width!==u&&(r.dispose(),r=null),r===null&&(r=ec(u,!1,!1),r.texture.minFilter=Vn);const _=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=kE());const v=this._blurMaterial.uniforms;return v.envMap.value=_.texture,v.falloff.value=-.5/(g*g),v.level.value=Math.log2(_.width/h),v.sourceSize.value=h,v.radius.value=u>16?Math.ceil(4*g/f):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Lr||e.mapping===is?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(hf(o),sg),UE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ec(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function kE(){return ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Be={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ii={basic:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:In([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:In([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:In([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:In([Be.points,Be.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:In([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:In([Be.common,Be.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:In([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:In([Be.sprite,Be.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:In([Be.common,Be.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:In([Be.lights,Be.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ii.physical={uniforms:In([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Bl={r:0,b:0,g:0},BE=new Wt,R0=new ut;R0.set(-1,0,0,0,1,0,0,0,1);function zE(s,e,t,r,o,l){const u=new vt(0);let h=o===!0?0:1,f,p,g=null,_=0,v=null,E=new WeakMap,M=null;function N(F){let L=F.isScene===!0?F.background:null;if(L&&L.isTexture){const S=L.mapping;(S===Lr||S===is||S===Gl||S===Vl)&&F.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=x(F):L=e.get(L)}return L}function x(F){const L=F.background;let S=E.get(F);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},E.set(F,S));const D=F.backgroundBlurriness;if(S.texture!==L||S.version!==L.pmremVersion||S.blurriness!==D){const Y=L.image;if(!(Y&&(L.isCubeTexture===!0?Y.length===6&&Y.includes(void 0)===!1:Y.height>0)))return null;M===null&&(M=new OE(s)),S.renderTarget=M.fromTexture(L,D,S.renderTarget),S.texture!==L&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),L.addEventListener("dispose",S.onTextureDispose),S.texture=L),S.version=L.pmremVersion,S.blurriness=D}return S.renderTarget.texture}function y(F){let L=!1;const S=N(F);S===null?R(u,h):S&&S.isColor&&(R(S,1),L=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?t.buffers.color.setClear(0,0,0,1,l):D==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(F,L){const S=N(L);S&&S.isCubeTexture?(p===void 0&&(p=new sr(new oo(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:Qs(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(D,Y,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=S,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(BE.makeRotationFromEuler(L.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(R0),p.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,(g!==S||_!==S.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,g=S,_=S.version,v=s.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(f===void 0&&(f=new sr(new ac(2,2),new ss({name:"BackgroundMaterial",uniforms:Qs(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(f)),f.material.uniforms.t2D.value=S,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.toneMapped=St.getTransfer(S.colorSpace)!==Nt,S.matrixAutoUpdate===!0&&S.updateMatrix(),f.material.uniforms.uvTransform.value.copy(S.matrix),(g!==S||_!==S.version||v!==s.toneMapping)&&(f.material.needsUpdate=!0,g=S,_=S.version,v=s.toneMapping),f.layers.enableAll(),F.unshift(f,f.geometry,f.material,0,0,null))}function R(F,L){F.getRGB(Bl,E0(s)),t.buffers.color.setClear(Bl.r,Bl.g,Bl.b,L,l)}function b(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),E=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return u},setClearColor:function(F,L=1){u.set(F),h=L,R(u,h)},getClearAlpha:function(){return h},setClearAlpha:function(F){h=F,R(u,h)},render:y,addToRenderList:P,dispose:b}}function HE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function h($,se,V,le,oe){let he=!1;const G=_($,le,V,se);l!==G&&(l=G,p(l.object)),he=E($,le,V,oe),he&&M($,le,V,oe),oe!==null&&e.update(oe,s.ELEMENT_ARRAY_BUFFER),(he||u)&&(u=!1,b($,se,V,le),oe!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(oe).buffer))}function f(){return s.createVertexArray()}function p($){return s.bindVertexArray($)}function g($){return s.deleteVertexArray($)}function _($,se,V,le){const oe=le.wireframe===!0;let he=r[se.id];he===void 0&&(he={},r[se.id]=he);const G=$.isInstancedMesh===!0?$.id:0;let j=he[G];j===void 0&&(j={},he[G]=j);let q=j[V.id];q===void 0&&(q={},j[V.id]=q);let K=q[oe];return K===void 0&&(K=v(f()),q[oe]=K),K}function v($){const se=[],V=[],le=[];for(let oe=0;oe<t;oe++)se[oe]=0,V[oe]=0,le[oe]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:se,enabledAttributes:V,attributeDivisors:le,object:$,attributes:{},index:null}}function E($,se,V,le){const oe=l.attributes,he=se.attributes;let G=0;const j=V.getAttributes();for(const q in j)if(j[q].location>=0){const O=oe[q];let Q=he[q];if(Q===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(Q=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(Q=$.instanceColor)),O===void 0||O.attribute!==Q||Q&&O.data!==Q.data)return!0;G++}return l.attributesNum!==G||l.index!==le}function M($,se,V,le){const oe={},he=se.attributes;let G=0;const j=V.getAttributes();for(const q in j)if(j[q].location>=0){let O=he[q];O===void 0&&(q==="instanceMatrix"&&$.instanceMatrix&&(O=$.instanceMatrix),q==="instanceColor"&&$.instanceColor&&(O=$.instanceColor));const Q={};Q.attribute=O,O&&O.data&&(Q.data=O.data),oe[q]=Q,G++}l.attributes=oe,l.attributesNum=G,l.index=le}function N(){const $=l.newAttributes;for(let se=0,V=$.length;se<V;se++)$[se]=0}function x($){y($,0)}function y($,se){const V=l.newAttributes,le=l.enabledAttributes,oe=l.attributeDivisors;V[$]=1,le[$]===0&&(s.enableVertexAttribArray($),le[$]=1),oe[$]!==se&&(s.vertexAttribDivisor($,se),oe[$]=se)}function P(){const $=l.newAttributes,se=l.enabledAttributes;for(let V=0,le=se.length;V<le;V++)se[V]!==$[V]&&(s.disableVertexAttribArray(V),se[V]=0)}function R($,se,V,le,oe,he,G){G===!0?s.vertexAttribIPointer($,se,V,oe,he):s.vertexAttribPointer($,se,V,le,oe,he)}function b($,se,V,le){N();const oe=le.attributes,he=V.getAttributes(),G=se.defaultAttributeValues;for(const j in he){const q=he[j];if(q.location>=0){let K=oe[j];if(K===void 0&&(j==="instanceMatrix"&&$.instanceMatrix&&(K=$.instanceMatrix),j==="instanceColor"&&$.instanceColor&&(K=$.instanceColor)),K!==void 0){const O=K.normalized,Q=K.itemSize,ke=e.get(K);if(ke===void 0)continue;const ne=ke.buffer,ge=ke.type,Ee=ke.bytesPerElement,Fe=ge===s.INT||ge===s.UNSIGNED_INT||K.gpuType===yf;if(K.isInterleavedBufferAttribute){const _e=K.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let et=0;et<q.locationSize;et++)y(q.location+et,_e.meshPerAttribute);$.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let et=0;et<q.locationSize;et++)x(q.location+et);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let et=0;et<q.locationSize;et++)R(q.location+et,Q/q.locationSize,ge,O,Ge*Ee,(yt+Q/q.locationSize*et)*Ee,Fe)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<q.locationSize;_e++)y(q.location+_e,K.meshPerAttribute);$.isInstancedMesh!==!0&&le._maxInstanceCount===void 0&&(le._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<q.locationSize;_e++)x(q.location+_e);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let _e=0;_e<q.locationSize;_e++)R(q.location+_e,Q/q.locationSize,ge,O,Q*Ee,Q/q.locationSize*_e*Ee,Fe)}}else if(G!==void 0){const O=G[j];if(O!==void 0)switch(O.length){case 2:s.vertexAttrib2fv(q.location,O);break;case 3:s.vertexAttrib3fv(q.location,O);break;case 4:s.vertexAttrib4fv(q.location,O);break;default:s.vertexAttrib1fv(q.location,O)}}}}P()}function F(){Y();for(const $ in r){const se=r[$];for(const V in se){const le=se[V];for(const oe in le){const he=le[oe];for(const G in he)g(he[G].object),delete he[G];delete le[oe]}}delete r[$]}}function L($){if(r[$.id]===void 0)return;const se=r[$.id];for(const V in se){const le=se[V];for(const oe in le){const he=le[oe];for(const G in he)g(he[G].object),delete he[G];delete le[oe]}}delete r[$.id]}function S($){for(const se in r){const V=r[se];for(const le in V){const oe=V[le];if(oe[$.id]===void 0)continue;const he=oe[$.id];for(const G in he)g(he[G].object),delete he[G];delete oe[$.id]}}}function D($){for(const se in r){const V=r[se],le=$.isInstancedMesh===!0?$.id:0,oe=V[le];if(oe!==void 0){for(const he in oe){const G=oe[he];for(const j in G)g(G[j].object),delete G[j];delete oe[he]}delete V[le],Object.keys(V).length===0&&delete r[se]}}}function Y(){B(),u=!0,l!==o&&(l=o,p(l.object))}function B(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:Y,resetDefaultState:B,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfObject:D,releaseStatesOfProgram:S,initAttributes:N,enableAttribute:x,disableUnusedAttributes:P}}function GE(s,e,t){let r;function o(f){r=f}function l(f,p){s.drawArrays(r,f,p),t.update(p,r,1)}function u(f,p,g){g!==0&&(s.drawArraysInstanced(r,f,p,g),t.update(p,r,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,p,0,g);let v=0;for(let E=0;E<g;E++)v+=p[E];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function VE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(S){return!(S!==Fi&&r.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){const D=S===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Zn&&S!==_i&&!D&&r.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function f(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=f(p);g!==p&&(lt("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:h,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:E,maxVertexTextures:M,maxTextureSize:N,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:b,maxSamples:F,samples:L}}function WE(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Cr,h=new ut,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const E=_.length!==0||v||r!==0||o;return o=v,r=_.length,E},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,v){t=g(_,v,0)},this.setState=function(_,v,E){const M=_.clippingPlanes,N=_.clipIntersection,x=_.clipShadows,y=s.get(_);if(!o||M===null||M.length===0||l&&!x)l?g(null):p();else{const P=l?0:r,R=P*4;let b=y.clippingState||null;f.value=b,b=g(M,v,R,E);for(let F=0;F!==R;++F)b[F]=t[F];y.clippingState=b,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=P}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,v,E,M){const N=_!==null?_.length:0;let x=null;if(N!==0){if(x=f.value,M!==!0||x===null){const y=E+N*4,P=v.matrixWorldInverse;h.getNormalMatrix(P),(x===null||x.length<y)&&(x=new Float32Array(y));for(let R=0,b=E;R!==N;++R,b+=4)u.copy(_[R]).applyMatrix4(P,h),u.normal.toArray(x,b),x[b+3]=u.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,x}}const ag=256,XE=3,jE=20,N0=256,P0=16,qE=3,YE=new ae,$E=new vt;class tc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new C0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:h=YE}=l,f=this._renderer;this._setSize(u);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const _=f.autoClear,v=f.autoClearColor,E=f.autoClearDepth,M=f.autoClearStencil,N=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,N===null&&(e.background=f.getClearColor($E));const x=new Lf(r,o,g);return x.position.copy(h),x.update(f,e),f.autoClear=_,f.autoClearColor=v,f.autoClearDepth=E,f.autoClearStencil=M,e.background=N,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ag,hf(e))}_fromTexture(e,t){e.mapping===Lr||e.mapping===is?this._setSize(e.image.length===0?ag:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=ec(e,!1,!1),r=Math.log2(e)-XE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KE(),this._integrationMaterial=ZE());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/P0);for(let u=0;u<=r;u++){const h=tc.lodToRoughness(u,r);if(u>r-qE)l.roughness.value=h,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const f=h>0?Math.log2(t)+.5*Math.log2(6/(N0*Math.pow(h,4)))+.5:0;o.roughness.value=h,o.lodBias.value=f,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=QE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function KE(){return ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${N0}u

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
	`)}function ZE(){return ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:P0}},`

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
	`)}function QE(){return ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jE}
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
	`)}function JE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,E=!1){return v==null?null:E?u(v):l(v)}function l(v){if(v&&v.isTexture){const E=v.mapping;if(E===Gl||E===Vl)if(e.has(v)){const M=e.get(v).texture;return h(M,v.mapping)}else{const M=v.image;if(M&&M.height>0){const N=new If(M.height);return N.fromEquirectangularTexture(s,v),e.set(v,N),v.addEventListener("dispose",p),h(N.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const E=v.mapping,M=E===Gl||E===Vl,N=E===Lr||E===is;if(M||N){let x=t.get(v);const y=x!==void 0?x.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==y)return r===null&&(r=new tc(s)),x=M?r.fromEquirectangular(v,x):r.fromCubemap(v,x),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),x.texture;if(x!==void 0)return x.texture;{const P=v.image;return M&&P&&P.height>0||N&&P&&f(P)?(r===null&&(r=new tc(s)),x=M?r.fromEquirectangular(v):r.fromCubemap(v),x.texture.pmremVersion=v.pmremVersion,t.set(v,x),v.addEventListener("dispose",g),x.texture):null}}}return v}function h(v,E){return E===Gl?v.mapping=Lr:E===Vl&&(v.mapping=is),v}function f(v){let E=0;const M=6;for(let N=0;N<M;N++)v[N]!==void 0&&E++;return E===M}function p(v){const E=v.target;E.removeEventListener("dispose",p);const M=e.get(E);M!==void 0&&(e.delete(E),M.dispose())}function g(v){const E=v.target;E.removeEventListener("dispose",g);const M=t.get(E);M!==void 0&&(t.delete(E),M.dispose())}function _(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:_}}function e1(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&yi("WebGLRenderer: "+r+" extension not supported."),o}}}function t1(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(M=>delete o[M]);function h(M){f(M.target)}function f(M){M.index!==null&&e.remove(M.index);for(const x in M.attributes)e.remove(M.attributes[x]);M.removeEventListener("dispose",h),delete o[M.id],u.unregister(M);const N=l.get(M);N&&(e.remove(N),l.delete(M)),r.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function p(M,N){return o[N.id]!==void 0||(N.addEventListener("dispose",h),o[N.id]=new WeakRef(N),u.register(N,N.id,N),t.memory.geometries++),N}function g(M){const N=M.attributes;for(const x in N)e.update(N[x],s.ARRAY_BUFFER)}function _(M){const N=M.index,x=M.attributes.position;let y=0;if(x===void 0)return;const P=N!==null?N.count:x.count-1,R=x.count>=65535?x0:g0,b=new R(Math.ceil(P/3)*6,1),F=b.array;if(N!==null){const S=N.array;y=N.version;for(let D=0,Y=0;D<P;D+=3){const B=S[D+0],$=S[D+1],se=S[D+2];F[Y++]=B,F[Y++]=$,F[Y++]=$,F[Y++]=se,F[Y++]=se,F[Y++]=B}}else{y=x.version;for(let S=0,D=0;S<P;S+=3){const Y=S+0,B=S+1,$=S+2;F[D++]=Y,F[D++]=B,F[D++]=B,F[D++]=$,F[D++]=$,F[D++]=Y}}b.version=y;const L=l.get(M);L&&e.remove(L),l.set(M,b)}function v(M){const N=l.get(M);if(N){const x=M.index;x!==null&&N.version<x.version&&_(M)}else _(M);return l.get(M)}function E(){for(const M in o){const N=o[M].deref();N!==void 0&&f(N)}}return{get:p,update:g,getWireframeAttribute:v,dispose:E}}function n1(s,e,t){let r;function o(_){r=_}let l,u;function h(_){l=_.type,u=_.bytesPerElement}function f(_,v){s.drawElements(r,v,l,_*u),t.update(v,r,1)}function p(_,v,E){E!==0&&(s.drawElementsInstanced(r,v,l,_*u,E),t.update(v,r,E))}function g(_,v,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,_,0,E);let N=0;for(let x=0;x<E;x++)N+=v[x];t.update(N,r,1)}this.setMode=o,this.setIndex=h,this.render=f,this.renderInstances=p,this.renderMultiDraw=g}function i1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,h){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:bt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function r1(s,e,t){const r=new WeakMap,o=new Ht;function l(u,h,f){const p=u.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=g!==void 0?g.length:0;let v=r.get(h);if(v===void 0||v.count!==_){let B=function(){D.dispose(),r.delete(h),h.removeEventListener("dispose",B)};var E=B;v!==void 0&&v.texture.dispose();const M=h.morphAttributes.position!==void 0,N=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],R=h.morphAttributes.color||[];let b=0;M===!0&&(b=1),N===!0&&(b=2),x===!0&&(b=3);let F=h.attributes.position.count*b,L=1;F>e.maxTextureSize&&(L=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const S=new Float32Array(F*L*4*_),D=new h0(S,F,L,_);D.type=_i,D.needsUpdate=!0;const Y=b*4;for(let $=0;$<_;$++){const se=y[$],V=P[$],le=R[$],oe=F*L*4*$;for(let he=0;he<se.count;he++){const G=he*Y;M===!0&&(o.fromBufferAttribute(se,he),S[oe+G+0]=o.x,S[oe+G+1]=o.y,S[oe+G+2]=o.z,S[oe+G+3]=0),N===!0&&(o.fromBufferAttribute(V,he),S[oe+G+4]=o.x,S[oe+G+5]=o.y,S[oe+G+6]=o.z,S[oe+G+7]=0),x===!0&&(o.fromBufferAttribute(le,he),S[oe+G+8]=o.x,S[oe+G+9]=o.y,S[oe+G+10]=o.z,S[oe+G+11]=le.itemSize===4?o.w:1)}}v={count:_,texture:D,size:new gt(F,L)},r.set(h,v),h.addEventListener("dispose",B)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let M=0;for(let x=0;x<p.length;x++)M+=p[x];const N=h.morphTargetsRelative?1:1-M;f.getUniforms().setValue(s,"morphTargetBaseInfluence",N),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function s1(s,e,t,r,o){let l=new WeakMap;function u(p){const g=o.render.frame,_=p.geometry,v=e.get(p,_);if(l.get(v)!==g&&(e.update(v),l.set(v,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),l.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const E=p.skeleton;l.get(E)!==g&&(E.update(),l.set(E,g))}return v}function h(){l=new WeakMap}function f(p){const g=p.target;g.removeEventListener("dispose",f),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:h}}const a1={[Yg]:"LINEAR_TONE_MAPPING",[$g]:"REINHARD_TONE_MAPPING",[Kg]:"CINEON_TONE_MAPPING",[Zg]:"ACES_FILMIC_TONE_MAPPING",[Jg]:"AGX_TONE_MAPPING",[e0]:"NEUTRAL_TONE_MAPPING",[Qg]:"CUSTOM_TONE_MAPPING"};function o1(s,e,t,r,o,l){const u=new Ui(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,f=null,p=null;const g=new Mi;g.setAttribute("position",new Un([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Un([0,2,0,0,2,0],2));const _=new WS({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new sr(g,_),E=new A0(-1,1,1,-1,0,1);let M=null,N=null,x=!1,y,P=null,R=[],b=!1,F=performance.now();this.setSize=function(L,S){u.setSize(L,S),h!==null&&h.setSize(L,S),f!==null&&f.setSize(L,S);for(let D=0;D<R.length;D++){const Y=R[D];Y.setSize&&Y.setSize(L,S)}},this.setEffects=function(L){R=L,b=R.length>0&&R[0].isRenderPass===!0;const S=u.width,D=u.height;R.length>0&&h===null&&(h=new Ui(S,D,{type:ki,depthBuffer:!1,stencilBuffer:!1}),f=new Ui(S,D,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const Y=o===!0&&R.some(B=>B.needsDepthTexture===!0);Y!==(u.depthTexture!==null)&&(Y===!0&&p===null&&(p=new Zs(S,D),l===!0&&(p.format=er,p.type=Ks)),u.dispose(),u.depthTexture=Y?p:null,u.resolveDepthBuffer=Y,u.storeMultisampledDepthBuffer=Y);for(let B=0;B<R.length;B++){const $=R[B];$.setSize&&$.setSize(S,D),Y&&$.needsDepthTexture===!0&&$.setDepthTexture&&$.setDepthTexture(p)}},this.begin=function(L,S){if(x||L.toneMapping===nr&&R.length===0)return!1;if(P=S,S!==null){const D=S.width,Y=S.height;(u.width!==D||u.height!==Y)&&this.setSize(D,Y)}return b===!1&&L.setRenderTarget(u),y=L.toneMapping,L.toneMapping=nr,!0},this.hasRenderPass=function(){return b},this.end=function(L){L.toneMapping=y,x=!0;const S=performance.now(),D=(S-F)/1e3;F=S;let Y=u,B=h;for(let $=0;$<R.length;$++){const se=R[$];se.enabled!==!1&&(se.render(L,B,Y,D),se.needsSwap!==!1&&(Y=B,B=B===h?f:h))}if(M!==L.outputColorSpace||N!==L.toneMapping){M=L.outputColorSpace,N=L.toneMapping,_.defines={},St.getTransfer(M)===Nt&&(_.defines.SRGB_TRANSFER="");const $=a1[N];$&&(_.defines[$]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=Y.texture,L.setRenderTarget(P),L.render(v,E),P=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){u.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),g.dispose(),_.dispose()}}const D0=new Fn,L0=new Zs(1,1),I0=new y0(1),F0=new h0,U0=new _S,O0=new S0,og=[],lg=[],cg=new Float32Array(16),ug=new Float32Array(9),dg=new Float32Array(4);function na(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=og[o];if(l===void 0&&(l=new Float32Array(o),og[o]=l),e!==0){r.toArray(l,0);for(let u=1,h=0;u!==e;++u)h+=t,s[u].toArray(l,h)}return l}function fn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function hn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function oc(s,e){let t=lg[e];t===void 0&&(t=new Int32Array(e),lg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function l1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function c1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2fv(this.addr,e),hn(t,e)}}function u1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(fn(t,e))return;s.uniform3fv(this.addr,e),hn(t,e)}}function d1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4fv(this.addr,e),hn(t,e)}}function f1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;dg.set(r),s.uniformMatrix2fv(this.addr,!1,dg),hn(t,r)}}function h1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;ug.set(r),s.uniformMatrix3fv(this.addr,!1,ug),hn(t,r)}}function p1(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(fn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(fn(t,r))return;cg.set(r),s.uniformMatrix4fv(this.addr,!1,cg),hn(t,r)}}function m1(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function g1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2iv(this.addr,e),hn(t,e)}}function x1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3iv(this.addr,e),hn(t,e)}}function v1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4iv(this.addr,e),hn(t,e)}}function _1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function S1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(fn(t,e))return;s.uniform2uiv(this.addr,e),hn(t,e)}}function y1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(fn(t,e))return;s.uniform3uiv(this.addr,e),hn(t,e)}}function M1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(fn(t,e))return;s.uniform4uiv(this.addr,e),hn(t,e)}}function lc(s){return s.version===0&&(s.compareFunction=d0,s.needsUpdate=!0),s}function E1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=lc(L0):l=D0,t.setTexture2D(e||l,o)}function w1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||U0,o)}function T1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=lc(I0):l=O0,t.setTextureCube(e||l,o)}function A1(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||F0,o)}function b1(s){switch(s){case 5126:return l1;case 35664:return c1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return h1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return x1;case 35669:case 35673:return v1;case 5125:return _1;case 36294:return S1;case 36295:return y1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(s,e){s.uniform1fv(this.addr,e)}function R1(s,e){const t=na(e,this.size,2);s.uniform2fv(this.addr,t)}function N1(s,e){const t=na(e,this.size,3);s.uniform3fv(this.addr,t)}function P1(s,e){const t=na(e,this.size,4);s.uniform4fv(this.addr,t)}function D1(s,e){const t=na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function L1(s,e){const t=na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function I1(s,e){const t=na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function F1(s,e){s.uniform1iv(this.addr,e)}function U1(s,e){s.uniform2iv(this.addr,e)}function O1(s,e){s.uniform3iv(this.addr,e)}function k1(s,e){s.uniform4iv(this.addr,e)}function B1(s,e){s.uniform1uiv(this.addr,e)}function z1(s,e){s.uniform2uiv(this.addr,e)}function H1(s,e){s.uniform3uiv(this.addr,e)}function G1(s,e){s.uniform4uiv(this.addr,e)}function V1(s,e,t){const r=this.cache,o=e.length,l=oc(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=lc(L0):u=D0;for(let h=0;h!==o;++h)t.setTexture2D(e[h]||u,l[h])}function W1(s,e,t){const r=this.cache,o=e.length,l=oc(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||U0,l[u])}function X1(s,e,t){const r=this.cache,o=e.length,l=oc(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=lc(I0):u=O0;for(let h=0;h!==o;++h)t.setTextureCube(e[h]||u,l[h])}function j1(s,e,t){const r=this.cache,o=e.length,l=oc(t,o);fn(r,l)||(s.uniform1iv(this.addr,l),hn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||F0,l[u])}function q1(s){switch(s){case 5126:return C1;case 35664:return R1;case 35665:return N1;case 35666:return P1;case 35674:return D1;case 35675:return L1;case 35676:return I1;case 5124:case 35670:return F1;case 35667:case 35671:return U1;case 35668:case 35672:return O1;case 35669:case 35673:return k1;case 5125:return B1;case 36294:return z1;case 36295:return H1;case 36296:return G1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return j1}}class Y1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=b1(t.type)}}class $1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q1(t.type)}}class K1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const h=o[l];h.setValue(e,t[h.id],r)}}}const vd=/(\w+)(\])?(\[|\.)?/g;function fg(s,e){s.seq.push(e),s.map[e.id]=e}function Z1(s,e,t){const r=s.name,o=r.length;for(vd.lastIndex=0;;){const l=vd.exec(r),u=vd.lastIndex;let h=l[1];const f=l[2]==="]",p=l[3];if(f&&(h=h|0),p===void 0||p==="["&&u+2===o){fg(t,p===void 0?new Y1(h,s,e):new $1(h,s,e));break}else{let _=t.map[h];_===void 0&&(_=new K1(h),fg(t,_)),t=_}}}class Yl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const h=e.getActiveUniform(t,u),f=e.getUniformLocation(t,h.name);Z1(h,f,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const h=t[l],f=r[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function hg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const Q1=37297;let J1=0;function ew(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const h=u+1;r.push(`${h===e?">":" "} ${h}: ${t[u]}`)}return r.join(`
`)}const pg=new ut;function tw(s){St._getMatrix(pg,St.workingColorSpace,s);const e=`mat3( ${pg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(s)){case Ql:return[e,"LinearTransferOETF"];case Nt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function mg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+ew(s.getShaderSource(e),h)}else return l}function nw(s,e){const t=tw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iw={[Yg]:"Linear",[$g]:"Reinhard",[Kg]:"Cineon",[Zg]:"ACESFilmic",[Jg]:"AgX",[e0]:"Neutral",[Qg]:"Custom"};function rw(s,e){const t=iw[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zl=new ae;function sw(){St.getLuminanceCoefficients(zl);const s=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function ow(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function lw(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:h}}return t}function Ya(s){return s!==""}function gg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(s){return s.replace(cw,uw)}function uw(s,e){const t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}const dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vg(s){return s.replace(dw,fw)}function fw(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function _g(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const hw={[Hl]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function pw(s){return hw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mw={[is]:"ENVMAP_MODE_REFRACTION"};function gw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":mw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const xw={[qg]:"ENVMAP_BLENDING_MULTIPLY",[$_]:"ENVMAP_BLENDING_MIX",[K_]:"ENVMAP_BLENDING_ADD"};function vw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xw[s.combine]||"ENVMAP_BLENDING_NONE"}function _w(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,h=t.fragmentShader;const f=pw(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=gw(t),_=vw(t),v=aw(t),E=ow(l),M=o.createProgram();let N,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(N=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ya).join(`
`),N.length>0&&(N+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Ya).join(`
`),x.length>0&&(x+=`
`)):(N=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),x=[_g(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==nr?"#define TONE_MAPPING":"",t.toneMapping!==nr?pt.tonemapping_pars_fragment:"",t.toneMapping!==nr?rw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,nw("linearToOutputTexel",t.outputColorSpace),sw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),u=mf(u),u=gg(u,t),u=xg(u,t),h=mf(h),h=gg(h,t),h=xg(h,t),u=vg(u),h=vg(h),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,N=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,x=["#define varying in",t.glslVersion===Am?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Am?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const P=y+N+u,R=y+x+h,b=hg(o,o.VERTEX_SHADER,P),F=hg(o,o.FRAGMENT_SHADER,R);o.attachShader(M,b),o.attachShader(M,F),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function L(B){if(s.debug.checkShaderErrors){const $=o.getProgramInfoLog(M)||"",se=o.getShaderInfoLog(b)||"",V=o.getShaderInfoLog(F)||"",le=$.trim(),oe=se.trim(),he=V.trim();let G=!0,j=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,M,b,F);else{const q=mg(o,b,"vertex"),K=mg(o,F,"fragment");bt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+le+`
`+q+`
`+K)}else le!==""?lt("WebGLProgram: Program Info Log:",le):(oe===""||he==="")&&(j=!1);j&&(B.diagnostics={runnable:G,programLog:le,vertexShader:{log:oe,prefix:N},fragmentShader:{log:he,prefix:x}})}o.deleteShader(b),o.deleteShader(F),S=new Yl(o,M),D=lw(o,M)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let D;this.getAttributes=function(){return D===void 0&&L(this),D};let Y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=o.getProgramParameter(M,Q1)),Y},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J1++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=b,this.fragmentShader=F,this}let Sw=0;class yw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new Mw(e),t.set(e,r)),r}}class Mw{constructor(e){this.id=Sw++,this.code=e,this.usedTimes=0}}function Ew(s){return s===rs||s===$l||s===Kl}function ww(s,e,t,r,o,l){const u=new p0,h=new yw,f=new Set,p=[],g=new Map,_=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(S){return f.add(S),S===0?"uv":`uv${S}`}function M(S,D,Y,B,$,se){const V=B.fog,le=$.geometry,oe=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?B.environment:null,he=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,G=e.get(S.envMap||oe,he),j=v[S.type];let q=r.precision;S.precision!==null&&(q=r.getMaxPrecision(S.precision),q!==S.precision&&lt("WebGLProgram.getParameters:",S.precision,"not supported, using",q,"instead."));const K=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,O=K!==void 0?K.length:0;let Q=0;le.morphAttributes.position!==void 0&&(Q=1),le.morphAttributes.normal!==void 0&&(Q=2),le.morphAttributes.color!==void 0&&(Q=3);let ke,ne,ge,Ee;if(j){const Ue=Ii[j];ke=Ue.vertexShader,ne=Ue.fragmentShader}else{ke=S.vertexShader,ne=S.fragmentShader;const Ue=h.getVertexShaderStage(S),ot=h.getFragmentShaderStage(S);h.update(S,Ue,ot),ge=Ue.id,Ee=ot.id}const Fe=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),Ge=$.isInstancedMesh===!0,yt=$.isBatchedMesh===!0,et=!!S.map,wt=!!S.matcap,Ct=!!G,ft=Ct&&G.isPMREMTexture===!0,tn=!!S.aoMap,Ot=!!S.lightMap,_n=!!S.bumpMap&&S.wireframe===!1,Lt=!!S.normalMap,Rn=!!S.displacementMap,Xt=!!S.emissiveMap,nn=!!S.metalnessMap,Sn=!!S.roughnessMap,Nn=S.anisotropy>0,W=S.clearcoat>0,Pn=S.diffuseRoughness>0,It=S.dispersion>0,Pt=S.retroreflectivity>0,Re=S.iridescence>0,Yt=S.sheen>0,Je=S.transmission>0,st=Nn&&!!S.anisotropyMap,I=W&&!!S.clearcoatMap,A=W&&!!S.clearcoatNormalMap,J=W&&!!S.clearcoatRoughnessMap,Se=Pn&&!!S.diffuseRoughnessMap,pe=Re&&!!S.iridescenceMap,Ce=Re&&!!S.iridescenceThicknessMap,Ne=Yt&&!!S.sheenColorMap,de=Yt&&!!S.sheenRoughnessMap,fe=!!S.specularMap,Ae=!!S.specularColorMap,ze=!!S.specularIntensityMap,k=Je&&!!S.transmissionMap,ue=Je&&!!S.thicknessMap,ve=!!S.gradientMap,Te=!!S.alphaMap,Le=S.alphaTest>0,Ie=!!S.alphaHash,nt=!!S.extensions;let me=nr;S.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(me=s.toneMapping);const ct=ft?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,We={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:ke,fragmentShader:ne,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:Ee,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:q,batching:yt,batchingColor:yt&&$._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&$.instanceColor!==null,instancingMorph:Ge&&$.morphTexture!==null,outputColorSpace:Fe===null?s.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:et,matcap:wt,envMap:Ct,envMapMode:Ct&&G.mapping,envMapPMREM:ft,envMapMaxLod:ft?ct.length-1:null,envMapSize:ft?ct[0].width:null,aoMap:tn,lightMap:Ot,bumpMap:_n,normalMap:Lt,displacementMap:Rn,emissiveMap:Xt,normalMapObjectSpace:Lt&&S.normalMapType===J_,normalMapTangentSpace:Lt&&S.normalMapType===df,packedNormalMap:Lt&&S.normalMapType===df&&Ew(S.normalMap.format),metalnessMap:nn,roughnessMap:Sn,anisotropy:Nn,anisotropyMap:st,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:Pn,diffuseRoughnessMap:Se,dispersion:It,retroreflection:Pt,iridescence:Re,iridescenceMap:pe,iridescenceThicknessMap:Ce,sheen:Yt,sheenColorMap:Ne,sheenRoughnessMap:de,specularMap:fe,specularColorMap:Ae,specularIntensityMap:ze,transmission:Je,transmissionMap:k,thicknessMap:ue,gradientMap:ve,opaque:S.transparent===!1&&S.blending===Ka&&S.alphaToCoverage===!1,alphaMap:Te,alphaTest:Le,alphaHash:Ie,combine:S.combine,mapUv:et&&E(S.map.channel),aoMapUv:tn&&E(S.aoMap.channel),lightMapUv:Ot&&E(S.lightMap.channel),bumpMapUv:_n&&E(S.bumpMap.channel),normalMapUv:Lt&&E(S.normalMap.channel),displacementMapUv:Rn&&E(S.displacementMap.channel),emissiveMapUv:Xt&&E(S.emissiveMap.channel),metalnessMapUv:nn&&E(S.metalnessMap.channel),roughnessMapUv:Sn&&E(S.roughnessMap.channel),anisotropyMapUv:st&&E(S.anisotropyMap.channel),clearcoatMapUv:I&&E(S.clearcoatMap.channel),clearcoatNormalMapUv:A&&E(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&E(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&E(S.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&E(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&E(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&E(S.sheenColorMap.channel),sheenRoughnessMapUv:de&&E(S.sheenRoughnessMap.channel),specularMapUv:fe&&E(S.specularMap.channel),specularColorMapUv:Ae&&E(S.specularColorMap.channel),specularIntensityMapUv:ze&&E(S.specularIntensityMap.channel),transmissionMapUv:k&&E(S.transmissionMap.channel),thicknessMapUv:ue&&E(S.thicknessMap.channel),alphaMapUv:Te&&E(S.alphaMap.channel),vertexTangents:!!le.attributes.tangent&&(Lt||Nn),vertexNormals:!!le.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!le.attributes.uv&&(et||Te),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||le.attributes.normal===void 0&&Lt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:_e,skinning:$.isSkinnedMesh===!0,hasPositionAttribute:le.attributes.position!==void 0,morphTargets:le.morphAttributes.position!==void 0,morphNormals:le.morphAttributes.normal!==void 0,morphColors:le.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Q,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbeGrids:se.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:me,decodeVideoTexture:et&&S.map.isVideoTexture===!0&&St.getTransfer(S.map.colorSpace)===Nt,decodeVideoTextureEmissive:Xt&&S.emissiveMap.isVideoTexture===!0&&St.getTransfer(S.emissiveMap.colorSpace)===Nt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ji,flipSided:S.side===Wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:nt&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&S.extensions.multiDraw===!0||yt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return We.vertexUv1s=f.has(1),We.vertexUv2s=f.has(2),We.vertexUv3s=f.has(3),f.clear(),We}function N(S){const D=[];if(S.shaderID?D.push(S.shaderID):(D.push(S.customVertexShaderID),D.push(S.customFragmentShaderID)),S.defines!==void 0)for(const Y in S.defines)D.push(Y),D.push(S.defines[Y]);return S.isRawShaderMaterial===!1&&(x(D,S),y(D,S)),D.push(S.customProgramCacheKey),D.join()}function x(S,D){S.push(D.precision),S.push(D.outputColorSpace),S.push(D.envMapMode),S.push(D.envMapPMREM),S.push(D.envMapMaxLod),S.push(D.envMapSize),S.push(D.mapUv),S.push(D.alphaMapUv),S.push(D.lightMapUv),S.push(D.aoMapUv),S.push(D.bumpMapUv),S.push(D.normalMapUv),S.push(D.displacementMapUv),S.push(D.emissiveMapUv),S.push(D.metalnessMapUv),S.push(D.roughnessMapUv),S.push(D.anisotropyMapUv),S.push(D.clearcoatMapUv),S.push(D.clearcoatNormalMapUv),S.push(D.clearcoatRoughnessMapUv),S.push(D.diffuseRoughnessMapUv),S.push(D.iridescenceMapUv),S.push(D.iridescenceThicknessMapUv),S.push(D.sheenColorMapUv),S.push(D.sheenRoughnessMapUv),S.push(D.specularMapUv),S.push(D.specularColorMapUv),S.push(D.specularIntensityMapUv),S.push(D.transmissionMapUv),S.push(D.thicknessMapUv),S.push(D.combine),S.push(D.fogExp2),S.push(D.sizeAttenuation),S.push(D.morphTargetsCount),S.push(D.numSunLights),S.push(D.numDirLights),S.push(D.numPointLights),S.push(D.numSpotLights),S.push(D.numSpotLightMaps),S.push(D.numHemiLights),S.push(D.numRectAreaLights),S.push(D.numSunLightShadows),S.push(D.numDirLightShadows),S.push(D.numPointLightShadows),S.push(D.numSpotLightShadows),S.push(D.numSpotLightShadowsWithMaps),S.push(D.numLightProbeGrids),S.push(D.shadowMapType),S.push(D.toneMapping),S.push(D.numClippingPlanes),S.push(D.numClipIntersection),S.push(D.depthPacking)}function y(S,D){u.disableAll(),D.instancing&&u.enable(0),D.instancingColor&&u.enable(1),D.instancingMorph&&u.enable(2),D.matcap&&u.enable(3),D.envMap&&u.enable(4),D.normalMapObjectSpace&&u.enable(5),D.normalMapTangentSpace&&u.enable(6),D.clearcoat&&u.enable(7),D.iridescence&&u.enable(8),D.alphaTest&&u.enable(9),D.vertexColors&&u.enable(10),D.vertexAlphas&&u.enable(11),D.vertexUv1s&&u.enable(12),D.vertexUv2s&&u.enable(13),D.vertexUv3s&&u.enable(14),D.vertexTangents&&u.enable(15),D.anisotropy&&u.enable(16),D.alphaHash&&u.enable(17),D.batching&&u.enable(18),D.dispersion&&u.enable(19),D.retroreflection&&u.enable(24),D.diffuseRoughness&&u.enable(25),D.batchingColor&&u.enable(20),D.gradientMap&&u.enable(21),D.packedNormalMap&&u.enable(22),D.vertexNormals&&u.enable(23),S.push(u.mask),u.disableAll(),D.fog&&u.enable(0),D.useFog&&u.enable(1),D.flatShading&&u.enable(2),D.logarithmicDepthBuffer&&u.enable(3),D.reversedDepthBuffer&&u.enable(4),D.skinning&&u.enable(5),D.morphTargets&&u.enable(6),D.morphNormals&&u.enable(7),D.morphColors&&u.enable(8),D.premultipliedAlpha&&u.enable(9),D.shadowMapEnabled&&u.enable(10),D.doubleSided&&u.enable(11),D.flipSided&&u.enable(12),D.useDepthPacking&&u.enable(13),D.dithering&&u.enable(14),D.transmission&&u.enable(15),D.sheen&&u.enable(16),D.opaque&&u.enable(17),D.pointsUvs&&u.enable(18),D.decodeVideoTexture&&u.enable(19),D.decodeVideoTextureEmissive&&u.enable(20),D.alphaToCoverage&&u.enable(21),D.numLightProbeGrids>0&&u.enable(22),D.hasPositionAttribute&&u.enable(23),S.push(u.mask)}function P(S){const D=v[S.type];let Y;if(D){const B=Ii[D];Y=HS.clone(B.uniforms)}else Y=S.uniforms;return Y}function R(S,D){let Y=g.get(D);return Y!==void 0?++Y.usedTimes:(Y=new _w(s,D,S,o),p.push(Y),g.set(D,Y)),Y}function b(S){if(--S.usedTimes===0){const D=p.indexOf(S);p[D]=p[p.length-1],p.pop(),g.delete(S.cacheKey),S.destroy()}}function F(S){h.remove(S)}function L(){h.dispose()}return{getParameters:M,getProgramCacheKey:N,getUniforms:P,acquireProgram:R,releaseProgram:b,releaseShaderCache:F,programs:p,dispose:L}}function Tw(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let h=s.get(u);return h===void 0&&(h={},s.set(u,h)),h}function r(u){s.delete(u)}function o(u,h,f){s.get(u)[h]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Aw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Sg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function yg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let E=0;return v.isInstancedMesh&&(E+=2),v.isSkinnedMesh&&(E+=1),E}function h(v,E,M,N,x,y){let P=s[e];return P===void 0?(P={id:v.id,object:v,geometry:E,material:M,materialVariant:u(v),groupOrder:N,renderOrder:v.renderOrder,z:x,group:y},s[e]=P):(P.id=v.id,P.object=v,P.geometry=E,P.material=M,P.materialVariant=u(v),P.groupOrder=N,P.renderOrder=v.renderOrder,P.z=x,P.group=y),e++,P}function f(v,E,M,N,x,y,P){P.reversedDepth===!0&&(x=-x);const R=h(v,E,M,N,x,y);M.transmission>0?r.push(R):M.transparent===!0?o.push(R):t.push(R)}function p(v,E,M,N,x,y){const P=h(v,E,M,N,x,y);M.transmission>0?r.unshift(P):M.transparent===!0?o.unshift(P):t.unshift(P)}function g(v,E){t.length>1&&t.sort(v||Aw),r.length>1&&r.sort(E||Sg),o.length>1&&o.sort(E||Sg)}function _(){for(let v=e,E=s.length;v<E;v++){const M=s[v];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:p,finish:_,sort:g}}function bw(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new yg,s.set(r,[u])):o>=l.length?(u=new yg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function Cw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new vt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function Rw(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let Nw=0;function Pw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Dw(s){const e=new Cw,t=Rw(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new ae,l=new Wt,u=new Wt;function h(p){let g=0,_=0,v=0,E=0,M=0,N=0,x=0,y=0,P=0,R=0,b=0,F=0,L=0,S=0,D=0,Y=0;p.sort(Pw);for(let $=0,se=p.length;$<se;$++){const V=p[$],le=V.color,oe=V.intensity,he=V.distance;let G=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===rs?G=V.shadow.map.texture:G=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=le.r*oe,_+=le.g*oe,v+=le.b*oe;else if(V.isSunLight){const j=e.get(V);if(j.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const q=V.shadow,K=t.get(V);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[M]=K,r.sunShadowMap[M]=G;const O=q.getViewportCount();for(let Q=0;Q<O;Q++)r.sunShadowMatrix[N+Q]=q.getMatrix(Q),r.sunShadowCascade[N+Q]=q._cascadeData[Q];N+=O,M++}r.sun[E]=j,E++}else if(V.isDirectionalLight){const j=e.get(V);if(j.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const q=V.shadow,K=t.get(V);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,r.directionalShadow[x]=K,r.directionalShadowMap[x]=G,r.directionalShadowMatrix[x]=V.shadow.matrix,F++}r.directional[x]=j,x++}else if(V.isSpotLight){const j=e.get(V);j.position.setFromMatrixPosition(V.matrixWorld),j.color.copy(le).multiplyScalar(oe),j.distance=he,j.coneCos=Math.cos(V.angle),j.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),j.decay=V.decay,r.spot[P]=j;const q=V.shadow;if(V.map&&(r.spotLightMap[D]=V.map,D++,q.updateMatrices(V),V.castShadow&&Y++),r.spotLightMatrix[P]=q.matrix,V.castShadow){const K=t.get(V);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,r.spotShadow[P]=K,r.spotShadowMap[P]=G,S++}P++}else if(V.isRectAreaLight){const j=e.get(V);j.color.copy(le).multiplyScalar(oe),j.halfWidth.set(V.width*.5,0,0),j.halfHeight.set(0,V.height*.5,0),r.rectArea[R]=j,R++}else if(V.isPointLight){const j=e.get(V);if(j.color.copy(V.color).multiplyScalar(V.intensity),j.distance=V.distance,j.decay=V.decay,V.castShadow){const q=V.shadow,K=t.get(V);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,r.pointShadow[y]=K,r.pointShadowMap[y]=G,r.pointShadowMatrix[y]=V.shadow.matrix,L++}r.point[y]=j,y++}else if(V.isHemisphereLight){const j=e.get(V);j.skyColor.copy(V.color).multiplyScalar(oe),j.groundColor.copy(V.groundColor).multiplyScalar(oe),r.hemi[b]=j,b++}}R>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=v;const B=r.hash;(B.sunLength!==E||B.directionalLength!==x||B.pointLength!==y||B.spotLength!==P||B.rectAreaLength!==R||B.hemiLength!==b||B.numSunShadows!==M||B.numDirectionalShadows!==F||B.numPointShadows!==L||B.numSpotShadows!==S||B.numSpotMaps!==D)&&(r.sun.length=E,r.directional.length=x,r.spot.length=P,r.rectArea.length=R,r.point.length=y,r.hemi.length=b,r.sunShadow.length=M,r.sunShadowMap.length=M,r.sunShadowMatrix.length=N,r.sunShadowCascade.length=N,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=S,r.spotShadowMap.length=S,r.spotLightMatrix.length=S+D-Y,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=Y,B.sunLength=E,B.directionalLength=x,B.pointLength=y,B.spotLength=P,B.rectAreaLength=R,B.hemiLength=b,B.numSunShadows=M,B.numDirectionalShadows=F,B.numPointShadows=L,B.numSpotShadows=S,B.numSpotMaps=D,r.version=Nw++)}function f(p,g){let _=0,v=0,E=0,M=0,N=0,x=0;const y=g.matrixWorldInverse;for(let P=0,R=p.length;P<R;P++){const b=p[P];if(b.isSunLight){const F=r.sun[_];F.direction.setFromMatrixPosition(b.matrixWorld),F.direction.transformDirection(y),_++}else if(b.isDirectionalLight){const F=r.directional[v];F.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(y),v++}else if(b.isSpotLight){const F=r.spot[M];F.position.setFromMatrixPosition(b.matrixWorld),F.position.applyMatrix4(y),F.direction.setFromMatrixPosition(b.matrixWorld),o.setFromMatrixPosition(b.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(y),M++}else if(b.isRectAreaLight){const F=r.rectArea[N];F.position.setFromMatrixPosition(b.matrixWorld),F.position.applyMatrix4(y),u.identity(),l.copy(b.matrixWorld),l.premultiply(y),u.extractRotation(l),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),F.halfWidth.applyMatrix4(u),F.halfHeight.applyMatrix4(u),N++}else if(b.isPointLight){const F=r.point[E];F.position.setFromMatrixPosition(b.matrixWorld),F.position.applyMatrix4(y),E++}else if(b.isHemisphereLight){const F=r.hemi[x];F.direction.setFromMatrixPosition(b.matrixWorld),F.direction.transformDirection(y),x++}}}return{setup:h,setupView:f,state:r}}function Mg(s){const e=new Dw(s),t=[],r=[],o=[];function l(_){g.camera=_,t.length=0,r.length=0,o.length=0}function u(_){_.isLightProbeGrid?o.push(_):t.push(_)}function h(_){r.push(_)}function f(){e.setup(t),o.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function p(_){e.setupView(t,_)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:f,setupLightsView:p,pushLight:u,pushShadow:h}}function Lw(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let h;return u===void 0?(h=new Mg(s),e.set(o,[h])):l>=u.length?(h=new Mg(s),u.push(h)):h=u[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}const Iw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fw=`uniform sampler2D shadow_pass;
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
}`,Uw=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],Ow=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],Eg=new Wt,Va=new ae,_d=new ae;function kw(s,e,t){let r=new no;const o=new gt,l=new gt,u=new Ht,h=new jS,f=new qS,p={},g=t.maxTextureSize,_={[ns]:Wn,[Wn]:ns,[Ji]:Ji},v=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:Iw,fragmentShader:Fw}),E=v.clone();E.defines.HORIZONTAL_PASS=1;const M=new Mi;M.setAttribute("position",new Dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new sr(M,v),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let y=this.type;this.render=function(L,S,D){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===N_&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hl);const Y=s.getRenderTarget(),B=s.getActiveCubeFace(),$=s.getActiveMipmapLevel(),se=s.state;se.setBlending(qs),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);const V=y!==this.type;V&&S.traverse(function(le){le.material&&(Array.isArray(le.material)?le.material.forEach(oe=>oe.needsUpdate=!0):le.material.needsUpdate=!0)});for(let le=0,oe=L.length;le<oe;le++){const he=L[le],G=he.shadow;if(G===void 0){lt("WebGLShadowMap:",he,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;o.copy(G.mapSize);const j=G.getFrameExtents();o.multiply(j),l.copy(G.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/j.x),o.x=l.x*j.x,G.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/j.y),o.y=l.y*j.y,G.mapSize.y=l.y));const q=s.state.buffers.depth.getReversed();if(G.camera._reversedDepth=q,G.map===null||V===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ja){if(he.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ui(o.x,o.y,{format:rs,type:ki,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),G.map.texture.name=he.name+".shadowMap",G.map.depthTexture=new Zs(o.x,o.y,_i),G.map.depthTexture.name=he.name+".shadowMapDepth",G.map.depthTexture.format=rr,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt}else he.isPointLight?(G.map=new If(o.x),G.map.depthTexture=new y0(o.x,Oi)):(G.map=new Ui(o.x,o.y),G.map.depthTexture=new Zs(o.x,o.y,Oi)),G.map.depthTexture.name=he.name+".shadowMap",G.map.depthTexture.format=rr,this.type===Hl?(G.map.depthTexture.compareFunction=q?u0:c0,G.map.depthTexture.minFilter=Vn,G.map.depthTexture.magFilter=Vn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Qt,G.map.depthTexture.magFilter=Qt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==o.x||G.map.height!==o.y)&&G.map.setSize(o.x,o.y);const K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();he.isPointLight!==!0&&G.updateMatrices(he,D);const O=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:D.layers;for(let Q=0;Q<K;Q++){const ke=G.getCamera(Q);if(he.isPointLight){const ne=G.camera,ge=G.matrix,Ee=he.distance||ne.far;Ee!==ne.far&&(ne.far=Ee,ne.updateProjectionMatrix()),Va.setFromMatrixPosition(he.matrixWorld),ne.position.copy(Va),_d.copy(ne.position),_d.add(Uw[Q]),ne.up.copy(Ow[Q]),ne.lookAt(_d),ne.updateMatrixWorld(),ge.makeTranslation(-Va.x,-Va.y,-Va.z),Eg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Eg,ne.coordinateSystem,ne.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)s.setRenderTarget(G.map,Q),s.clear();else{Q===0&&(s.setRenderTarget(G.map),s.clear());const ne=G.getViewport(Q);u.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),se.viewport(u)}r=G.getFrustum(Q),b(S,D,ke,he,O,this.type)}G.isPointLightShadow!==!0&&this.type===ja&&P(G,D),G.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(Y,B,$)};function P(L,S){const D=e.update(N);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,E.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,E.needsUpdate=!0),L.mapPass===null?L.mapPass=new Ui(o.x,o.y,{format:rs,type:ki}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),v.uniforms.shadow_pass.value=L.map.depthTexture,v.uniforms.resolution.value.set(L.map.width,L.map.height),v.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(S,null,D,v,N,null),E.uniforms.shadow_pass.value=L.mapPass.texture,E.uniforms.resolution.value.set(L.map.width,L.map.height),E.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(S,null,D,E,N,null)}function R(L,S,D,Y){let B=null;const $=D.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if($!==void 0)B=$;else if(B=D.isPointLight===!0?f:h,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){const se=B.uuid,V=S.uuid;let le=p[se];le===void 0&&(le={},p[se]=le);let oe=le[V];oe===void 0&&(oe=B.clone(),le[V]=oe,S.addEventListener("dispose",F)),B=oe}if(B.visible=S.visible,B.wireframe=S.wireframe,Y===ja?B.side=S.shadowSide!==null?S.shadowSide:S.side:B.side=S.shadowSide!==null?S.shadowSide:_[S.side],B.alphaMap=S.alphaMap,B.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,B.map=S.map,B.clipShadows=S.clipShadows,B.clippingPlanes=S.clippingPlanes,B.clipIntersection=S.clipIntersection,B.displacementMap=S.displacementMap,B.displacementScale=S.displacementScale,B.displacementBias=S.displacementBias,B.wireframeLinewidth=S.wireframeLinewidth,B.linewidth=S.linewidth,D.isPointLight===!0&&B.isMeshDistanceMaterial===!0){const se=s.properties.get(B);se.light=D}return B}function b(L,S,D,Y,B,$){if(L.visible===!1)return;if(L.layers.test(B)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&$===ja)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,L.matrixWorld);const le=e.update(L),oe=L.material;if(Array.isArray(oe)){const he=le.groups;for(let G=0,j=he.length;G<j;G++){const q=he[G],K=oe[q.materialIndex];if(K&&K.visible){const O=R(L,K,Y,$);L.onBeforeShadow(s,L,S,D,le,O,q),s.renderBufferDirect(D,null,le,O,L,q),L.onAfterShadow(s,L,S,D,le,O,q)}}}else if(oe.visible){const he=R(L,oe,Y,$);L.onBeforeShadow(s,L,S,D,le,he,null),s.renderBufferDirect(D,null,le,he,L,null),L.onAfterShadow(s,L,S,D,le,he,null)}}const V=L.children;for(let le=0,oe=V.length;le<oe;le++)b(V[le],S,D,Y,B,$)}function F(L){L.target.removeEventListener("dispose",F);for(const D in p){const Y=p[D],B=L.target.uuid;B in Y&&(Y[B].dispose(),delete Y[B])}}}function Bw(s,e){function t(){let k=!1;const ue=new Ht;let ve=null;const Te=new Ht(0,0,0,0);return{setMask:function(Le){ve!==Le&&!k&&(s.colorMask(Le,Le,Le,Le),ve=Le)},setLocked:function(Le){k=Le},setClear:function(Le,Ie,nt,me,ct){ct===!0&&(Le*=me,Ie*=me,nt*=me),ue.set(Le,Ie,nt,me),Te.equals(ue)===!1&&(s.clearColor(Le,Ie,nt,me),Te.copy(ue))},reset:function(){k=!1,ve=null,Te.set(-1,0,0,0)}}}function r(){let k=!1,ue=!1,ve=null,Te=null,Le=null;return{setReversed:function(Ie){if(ue!==Ie){const nt=e.get("EXT_clip_control");Ie?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ue=Ie;const me=Le;Le=null,this.setClear(me)}},getReversed:function(){return ue},setTest:function(Ie){Ie?_e(s.DEPTH_TEST):Ge(s.DEPTH_TEST)},setMask:function(Ie){ve!==Ie&&!k&&(s.depthMask(Ie),ve=Ie)},setFunc:function(Ie){if(ue&&(Ie=uS[Ie]),Te!==Ie){switch(Ie){case Td:s.depthFunc(s.NEVER);break;case Ad:s.depthFunc(s.ALWAYS);break;case bd:s.depthFunc(s.LESS);break;case Ja:s.depthFunc(s.LEQUAL);break;case Cd:s.depthFunc(s.EQUAL);break;case Rd:s.depthFunc(s.GEQUAL);break;case Nd:s.depthFunc(s.GREATER);break;case Pd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=Ie}},setLocked:function(Ie){k=Ie},setClear:function(Ie){Le!==Ie&&(Le=Ie,ue&&(Ie=1-Ie),s.clearDepth(Ie))},reset:function(){k=!1,ve=null,Te=null,Le=null,ue=!1}}}function o(){let k=!1,ue=null,ve=null,Te=null,Le=null,Ie=null,nt=null,me=null,ct=null;return{setTest:function(We){k||(We?_e(s.STENCIL_TEST):Ge(s.STENCIL_TEST))},setMask:function(We){ue!==We&&!k&&(s.stencilMask(We),ue=We)},setFunc:function(We,Ue,ot){(ve!==We||Te!==Ue||Le!==ot)&&(s.stencilFunc(We,Ue,ot),ve=We,Te=Ue,Le=ot)},setOp:function(We,Ue,ot){(Ie!==We||nt!==Ue||me!==ot)&&(s.stencilOp(We,Ue,ot),Ie=We,nt=Ue,me=ot)},setLocked:function(We){k=We},setClear:function(We){ct!==We&&(s.clearStencil(We),ct=We)},reset:function(){k=!1,ue=null,ve=null,Te=null,Le=null,Ie=null,nt=null,me=null,ct=null}}}const l=new t,u=new r,h=new o;let f={};const p=new WeakMap;let g={},_={},v={},E=new WeakMap,M=[],N=null,x=!1,y=null,P=null,R=null,b=null,F=null,L=null,S=null,D=new vt(0,0,0),Y=0,B=!1,$=null,se=null,V=null,le=null,oe=null;const he=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,j=0;const q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=j>=2);let K=null,O={};const Q=s.getParameter(s.SCISSOR_BOX),ke=s.getParameter(s.VIEWPORT),ne=new Ht().fromArray(Q),ge=new Ht().fromArray(ke);function Ee(k,ue,ve,Te){const Le=new Uint8Array(4),Ie=s.createTexture();s.bindTexture(k,Ie),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ue,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,Le):s.texImage2D(ue+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Le);return Ie}const Fe={};Fe[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),Fe[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Fe[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),h.setClear(0),_e(s.DEPTH_TEST),u.setFunc(Ja),Lt(!1),Rn(ym),_e(s.CULL_FACE),Ot(qs);function _e(k){g[k]!==!0&&(s.enable(k),g[k]=!0)}function Ge(k){g[k]!==!1&&(s.disable(k),g[k]=!1)}function yt(k,ue){return k===s.FRAMEBUFFER?v[s.DRAW_FRAMEBUFFER]===ue&&v[s.READ_FRAMEBUFFER]===ue?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ue),v[s.DRAW_FRAMEBUFFER]=ue,v[s.READ_FRAMEBUFFER]=ue,!0):v[k]===ue?!1:(s.bindFramebuffer(k,ue),v[k]=ue,!0)}function et(k){return k===s.FRAMEBUFFER&&(k=s.DRAW_FRAMEBUFFER),v[k]||null}function wt(k,ue){let ve=M,Te=!1;if(k){ve=E.get(ue),ve===void 0&&(ve=[],E.set(ue,ve));const Le=k.textures;if(ve.length!==Le.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let Ie=0,nt=Le.length;Ie<nt;Ie++)ve[Ie]=s.COLOR_ATTACHMENT0+Ie;ve.length=Le.length,Te=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ve)}function Ct(k){return N!==k?(s.useProgram(k),N=k,!0):!1}const ft={[js]:s.FUNC_ADD,[D_]:s.FUNC_SUBTRACT,[L_]:s.FUNC_REVERSE_SUBTRACT};ft[I_]=s.MIN,ft[F_]=s.MAX;const tn={[U_]:s.ZERO,[O_]:s.ONE,[k_]:s.SRC_COLOR,[Xg]:s.SRC_ALPHA,[W_]:s.SRC_ALPHA_SATURATE,[G_]:s.DST_COLOR,[z_]:s.DST_ALPHA,[B_]:s.ONE_MINUS_SRC_COLOR,[jg]:s.ONE_MINUS_SRC_ALPHA,[V_]:s.ONE_MINUS_DST_COLOR,[H_]:s.ONE_MINUS_DST_ALPHA,[X_]:s.CONSTANT_COLOR,[j_]:s.ONE_MINUS_CONSTANT_COLOR,[q_]:s.CONSTANT_ALPHA,[Y_]:s.ONE_MINUS_CONSTANT_ALPHA};function Ot(k,ue,ve,Te,Le,Ie,nt,me,ct,We){if(k===qs){x===!0&&(Ge(s.BLEND),x=!1);return}if(x===!1&&(_e(s.BLEND),x=!0),k!==P_){if(k!==y||We!==B){if((P!==js||F!==js)&&(s.blendEquation(s.FUNC_ADD),P=js,F=js),We)switch(k){case Ka:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mm:s.blendFunc(s.ONE,s.ONE);break;case Em:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:bt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ka:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Mm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Em:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wm:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",k);break}R=null,b=null,L=null,S=null,D.set(0,0,0),Y=0,y=k,B=We}return}Le=Le||ue,Ie=Ie||ve,nt=nt||Te,(ue!==P||Le!==F)&&(s.blendEquationSeparate(ft[ue],ft[Le]),P=ue,F=Le),(ve!==R||Te!==b||Ie!==L||nt!==S)&&(s.blendFuncSeparate(tn[ve],tn[Te],tn[Ie],tn[nt]),R=ve,b=Te,L=Ie,S=nt),(me.equals(D)===!1||ct!==Y)&&(s.blendColor(me.r,me.g,me.b,ct),D.copy(me),Y=ct),y=k,B=!1}function _n(k,ue){k.side===Ji?Ge(s.CULL_FACE):_e(s.CULL_FACE);let ve=k.side===Wn;ue&&(ve=!ve),Lt(ve),k.blending===Ka&&k.transparent===!1?Ot(qs):Ot(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),u.setFunc(k.depthFunc),u.setTest(k.depthTest),u.setMask(k.depthWrite),l.setMask(k.colorWrite);const Te=k.stencilWrite;h.setTest(Te),Te&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),nn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Ge(s.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){$!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),$=k)}function Rn(k){k!==C_?(_e(s.CULL_FACE),k!==se&&(k===ym?s.cullFace(s.BACK):k===R_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ge(s.CULL_FACE),se=k}function Xt(k){k!==V&&(G&&s.lineWidth(k),V=k)}function nn(k,ue,ve){k?(_e(s.POLYGON_OFFSET_FILL),(le!==ue||oe!==ve)&&(le=ue,oe=ve,u.getReversed()&&(ue=-ue,ve=-ve),s.polygonOffset(ue,ve))):Ge(s.POLYGON_OFFSET_FILL)}function Sn(k){k?_e(s.SCISSOR_TEST):Ge(s.SCISSOR_TEST)}function Nn(k){k===void 0&&(k=s.TEXTURE0+he-1),K!==k&&(s.activeTexture(k),K=k)}function W(k,ue,ve){ve===void 0&&(K===null?ve=s.TEXTURE0+he-1:ve=K);let Te=O[ve];Te===void 0&&(Te={type:void 0,texture:void 0},O[ve]=Te),(Te.type!==k||Te.texture!==ue)&&(K!==ve&&(s.activeTexture(ve),K=ve),s.bindTexture(k,ue||Fe[k]),Te.type=k,Te.texture=ue)}function Pn(){const k=O[K];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function It(){try{s.compressedTexImage2D(...arguments)}catch(k){bt("WebGLState:",k)}}function Pt(){try{s.compressedTexImage3D(...arguments)}catch(k){bt("WebGLState:",k)}}function Re(){try{s.texSubImage2D(...arguments)}catch(k){bt("WebGLState:",k)}}function Yt(){try{s.texSubImage3D(...arguments)}catch(k){bt("WebGLState:",k)}}function Je(){try{s.compressedTexSubImage2D(...arguments)}catch(k){bt("WebGLState:",k)}}function st(){try{s.compressedTexSubImage3D(...arguments)}catch(k){bt("WebGLState:",k)}}function I(){try{s.texStorage2D(...arguments)}catch(k){bt("WebGLState:",k)}}function A(){try{s.texStorage3D(...arguments)}catch(k){bt("WebGLState:",k)}}function J(){try{s.texImage2D(...arguments)}catch(k){bt("WebGLState:",k)}}function Se(){try{s.texImage3D(...arguments)}catch(k){bt("WebGLState:",k)}}function pe(k){return _[k]!==void 0?_[k]:s.getParameter(k)}function Ce(k,ue){_[k]!==ue&&(s.pixelStorei(k,ue),_[k]=ue)}function Ne(k){ne.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function de(k){ge.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),ge.copy(k))}function fe(k,ue){let ve=p.get(ue);ve===void 0&&(ve=new WeakMap,p.set(ue,ve));let Te=ve.get(k);Te===void 0&&(Te=s.getUniformBlockIndex(ue,k.name),s.uniformBlockBinding(ue,Te,Te),ve.set(k,Te))}function Ae(k,ue,ve){const Le=p.get(ue).get(k);f[Le]!==ve&&(s.bindBufferBase(s.UNIFORM_BUFFER,Le,ve),f[Le]=ve)}function ze(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},_={},K=null,O={},v={},f={},E=new WeakMap,M=[],N=null,x=!1,y=null,P=null,R=null,b=null,F=null,L=null,S=null,D=new vt(0,0,0),Y=0,B=!1,$=null,se=null,V=null,le=null,oe=null,ne.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),h.reset()}return{buffers:{color:l,depth:u,stencil:h},enable:_e,disable:Ge,bindFramebuffer:yt,getBoundFramebuffer:et,drawBuffers:wt,useProgram:Ct,setBlending:Ot,setMaterial:_n,setFlipSided:Lt,setCullFace:Rn,setLineWidth:Xt,setPolygonOffset:nn,setScissorTest:Sn,activeTexture:Nn,bindTexture:W,unbindTexture:Pn,compressedTexImage2D:It,compressedTexImage3D:Pt,texImage2D:J,texImage3D:Se,pixelStorei:Ce,getParameter:pe,updateUBOMapping:fe,uniformBlockBinding:Ae,texStorage2D:I,texStorage3D:A,texSubImage2D:Re,texSubImage3D:Yt,compressedTexSubImage2D:Je,compressedTexSubImage3D:st,scissor:Ne,viewport:de,reset:ze}}function zw(s,e,t,r,o,l,u){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new gt,g=new WeakMap,_=new Set;let v;const E=new WeakMap,M=new Set,N=new FinalizationRegistry(I=>M.delete(I));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(I,A){return x?new OffscreenCanvas(I,A):Jl("canvas")}function P(I,A,J){let Se=1;const pe=st(I);if((pe.width>J||pe.height>J)&&(Se=J/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const Ce=Math.floor(Se*pe.width),Ne=Math.floor(Se*pe.height);v===void 0&&(v=y(Ce,Ne));const de=A?y(Ce,Ne):v;return de.width=Ce,de.height=Ne,de.getContext("2d").drawImage(I,0,0,Ce,Ne),lt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ce+"x"+Ne+")."),de}else return"data"in I&&lt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),I;return I}function R(I){return I.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function b(I){s.generateMipmap(I)}function F(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(I,A,J,Se,pe,Ce=!1){if(I!==null){if(s[I]!==void 0)return s[I];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ne;Se&&(Ne=e.get("EXT_texture_norm16"),Ne||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=A;if(A===s.RED&&(J===s.FLOAT&&(de=s.R32F),J===s.HALF_FLOAT&&(de=s.R16F),J===s.UNSIGNED_BYTE&&(de=s.R8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.R16_EXT),J===s.SHORT&&Ne&&(de=Ne.R16_SNORM_EXT)),A===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.R8UI),J===s.UNSIGNED_SHORT&&(de=s.R16UI),J===s.UNSIGNED_INT&&(de=s.R32UI),J===s.BYTE&&(de=s.R8I),J===s.SHORT&&(de=s.R16I),J===s.INT&&(de=s.R32I)),A===s.RG&&(J===s.FLOAT&&(de=s.RG32F),J===s.HALF_FLOAT&&(de=s.RG16F),J===s.UNSIGNED_BYTE&&(de=s.RG8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RG16_EXT),J===s.SHORT&&Ne&&(de=Ne.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RG8UI),J===s.UNSIGNED_SHORT&&(de=s.RG16UI),J===s.UNSIGNED_INT&&(de=s.RG32UI),J===s.BYTE&&(de=s.RG8I),J===s.SHORT&&(de=s.RG16I),J===s.INT&&(de=s.RG32I)),A===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGB8UI),J===s.UNSIGNED_SHORT&&(de=s.RGB16UI),J===s.UNSIGNED_INT&&(de=s.RGB32UI),J===s.BYTE&&(de=s.RGB8I),J===s.SHORT&&(de=s.RGB16I),J===s.INT&&(de=s.RGB32I)),A===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),J===s.UNSIGNED_INT&&(de=s.RGBA32UI),J===s.BYTE&&(de=s.RGBA8I),J===s.SHORT&&(de=s.RGBA16I),J===s.INT&&(de=s.RGBA32I)),A===s.RGB&&(J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RGB16_EXT),J===s.SHORT&&Ne&&(de=Ne.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),A===s.RGBA){const fe=Ce?Ql:St.getTransfer(pe);J===s.FLOAT&&(de=s.RGBA32F),J===s.HALF_FLOAT&&(de=s.RGBA16F),J===s.UNSIGNED_BYTE&&(de=fe===Nt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RGBA16_EXT),J===s.SHORT&&Ne&&(de=Ne.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function S(I,A){let J;return I?A===null||A===Oi||A===Ks?J=s.DEPTH24_STENCIL8:A===_i?J=s.DEPTH32F_STENCIL8:A===eo&&(J=s.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===Ks?J=s.DEPTH_COMPONENT24:A===_i?J=s.DEPTH_COMPONENT32F:A===eo&&(J=s.DEPTH_COMPONENT16),J}function D(I,A){return R(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==Vn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function Y(I){const A=new WeakRef(I);r.get(I).__ref=A,M.add(A),N.register(I,A,A)}function B(I){const A=r.get(I).__ref;A!==void 0&&(M.delete(A),N.unregister(A))}function $(I){V(I.target)}function se(I){le(I.target)}function V(I){I.removeEventListener("dispose",$),B(I),he(I),I.isVideoTexture&&g.delete(I),I.isHTMLTexture&&_.delete(I)}function le(I){I.removeEventListener("dispose",se),B(I),j(I)}function oe(){for(const I of M){const A=I.deref();A!==void 0&&(A.isRenderTarget===!0?le(A):V(A))}M.clear(),_.clear()}function he(I){const A=r.get(I);if(A.__webglInit===void 0)return;const J=I.source,Se=E.get(J);if(Se){const pe=Se[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(I),Object.keys(Se).length===0&&E.delete(J)}r.remove(I)}function G(I){const A=r.get(I);s.deleteTexture(A.__webglTexture);const J=I.source,Se=E.get(J);delete Se[A.__cacheKey],u.memory.textures--}function j(I){const A=r.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();const J=I.depthTexture;if(J&&J.renderTarget===I&&V(J),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let Ce=0;Ce<A.__webglFramebuffer[pe].length;Ce++)s.deleteFramebuffer(A.__webglFramebuffer[pe][Ce]);else s.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)s.deleteFramebuffer(A.__webglFramebuffer[pe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Se=I.textures;for(let pe=0,Ce=Se.length;pe<Ce;pe++){const Ne=r.get(Se[pe]);Ne.__webglTexture&&(s.deleteTexture(Ne.__webglTexture),u.memory.textures--),r.remove(Se[pe])}r.remove(I)}let q=0;function K(){q=0}function O(){return q}function Q(I){q=I}function ke(){const I=q;return I>=o.maxTextures&&lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+o.maxTextures),q+=1,I}function ne(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ge(I,A){const J=r.get(I);if(I.isVideoTexture&&Yt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&J.__version!==I.version){const Se=I.image;if(Se===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ot(J,I,A);return}}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+A)}function Ee(I,A){const J=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Ot(J,I,A);return}else I.isExternalTexture&&(J.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+A)}function Fe(I,A){const J=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){Ot(J,I,A);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+A)}function _e(I,A){const J=r.get(I);if(I.version>0&&J.__version!==I.version){_n(J,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+A)}const Ge={[Dd]:s.REPEAT,[tr]:s.CLAMP_TO_EDGE,[Ld]:s.MIRRORED_REPEAT},yt={[Qt]:s.NEAREST,[Xu]:s.NEAREST_MIPMAP_NEAREST,[Tm]:s.NEAREST_MIPMAP_LINEAR,[Vn]:s.LINEAR,[Z_]:s.LINEAR_MIPMAP_NEAREST,[$s]:s.LINEAR_MIPMAP_LINEAR},et={[tS]:s.NEVER,[d0]:s.ALWAYS,[nS]:s.LESS,[c0]:s.LEQUAL,[iS]:s.EQUAL,[u0]:s.GEQUAL,[rS]:s.GREATER,[sS]:s.NOTEQUAL};function wt(I,A){let J=A.magFilter,Se=A.minFilter;if(A.type===_i&&A.format!==rr&&A.format!==er&&e.has("OES_texture_float_linear")===!1&&((J!==Qt||Se!==Qt&&Se!==Xu)&&yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Qt,Se=Se!==Qt&&Se!==Vn&&A.mipmaps.length>0?Xu:Qt),s.texParameteri(I,s.TEXTURE_WRAP_S,Ge[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Ge[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Ge[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,yt[J]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,yt[Se]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,et[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Qt||A.minFilter!==Tm&&A.minFilter!==$s||A.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const pe=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ct(I,A){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",$),Y(A));const Se=A.source;let pe=E.get(Se);pe===void 0&&(pe={},E.set(Se,pe));const Ce=ne(A);if(Ce!==I.__cacheKey){pe[Ce]===void 0&&(pe[Ce]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,J=!0),pe[Ce].usedTimes++;const Ne=pe[I.__cacheKey];Ne!==void 0&&(pe[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&G(A)),I.__cacheKey=Ce,I.__webglTexture=pe[Ce].texture}return J}function ft(I,A,J){return Math.floor(Math.floor(I/J)/A)}function tn(I,A,J,Se){const Ce=I.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,J,Se,A.data);else{Ce.sort((ze,k)=>ze.start-k.start);let Ne=0;for(let ze=1;ze<Ce.length;ze++){const k=Ce[Ne],ue=Ce[ze],ve=k.start+k.count,Te=ft(ue.start,A.width,4),Le=ft(k.start,A.width,4);ue.start<=ve+1&&Te===Le&&ft(ue.start+ue.count-1,A.width,4)===Te?k.count=Math.max(k.count,ue.start+ue.count-k.start):(++Ne,Ce[Ne]=ue)}Ce.length=Ne+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),fe=t.getParameter(s.UNPACK_SKIP_PIXELS),Ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let ze=0,k=Ce.length;ze<k;ze++){const ue=Ce[ze],ve=Math.floor(ue.start/4),Te=Math.ceil(ue.count/4),Le=ve%A.width,Ie=Math.floor(ve/A.width),nt=Te,me=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ie),t.texSubImage2D(s.TEXTURE_2D,0,Le,Ie,nt,me,J,Se,A.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function Ot(I,A,J){let Se=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Se=s.TEXTURE_3D);const pe=Ct(I,A),Ce=A.source;t.bindTexture(Se,I.__webglTexture,s.TEXTURE0+J);const Ne=r.get(Ce);if(Ce.version!==Ne.__version||pe===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const me=St.getPrimaries(St.workingColorSpace),ct=A.colorSpace===Rr?null:St.getPrimaries(A.colorSpace),We=A.colorSpace===Rr||me===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let fe=P(A.image,!1,o.maxTextureSize);fe=Je(A,fe);const Ae=l.convert(A.format,A.colorSpace),ze=l.convert(A.type);let k=L(A.internalFormat,Ae,ze,A.normalized,A.colorSpace,A.isVideoTexture);wt(Se,A);let ue;const ve=A.mipmaps,Te=A.isVideoTexture!==!0,Le=Ne.__version===void 0||pe===!0,Ie=Ce.dataReady,nt=D(A,fe);if(A.isDepthTexture)k=S(A.format===er,A.type),Le&&(Te?t.texStorage2D(s.TEXTURE_2D,1,k,fe.width,fe.height):t.texImage2D(s.TEXTURE_2D,0,k,fe.width,fe.height,0,Ae,ze,null));else if(A.isDataTexture)if(ve.length>0){Te&&Le&&t.texStorage2D(s.TEXTURE_2D,nt,k,ve[0].width,ve[0].height);for(let me=0,ct=ve.length;me<ct;me++)ue=ve[me],Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ue.width,ue.height,Ae,ze,ue.data):t.texImage2D(s.TEXTURE_2D,me,k,ue.width,ue.height,0,Ae,ze,ue.data);A.generateMipmaps=!1}else Te?(Le&&t.texStorage2D(s.TEXTURE_2D,nt,k,fe.width,fe.height),Ie&&tn(A,fe,Ae,ze)):t.texImage2D(s.TEXTURE_2D,0,k,fe.width,fe.height,0,Ae,ze,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Te&&Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,k,ve[0].width,ve[0].height,fe.depth);for(let me=0,ct=ve.length;me<ct;me++)if(ue=ve[me],A.format!==Fi)if(Ae!==null)if(Te){if(Ie)if(A.layerUpdates.size>0){const We=ng(ue.width,ue.height,A.format,A.type);for(const Ue of A.layerUpdates){const ot=ue.data.subarray(Ue*We/ue.data.BYTES_PER_ELEMENT,(Ue+1)*We/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,Ue,ue.width,ue.height,1,Ae,ot)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ue.width,ue.height,fe.depth,Ae,ue.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,me,k,ue.width,ue.height,fe.depth,0,ue.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ie&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,me,0,0,0,ue.width,ue.height,fe.depth,Ae,ze,ue.data):t.texImage3D(s.TEXTURE_2D_ARRAY,me,k,ue.width,ue.height,fe.depth,0,Ae,ze,ue.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Te&&Le&&t.texStorage2D(s.TEXTURE_2D,nt,k,ve[0].width,ve[0].height);for(let me=0,ct=ve.length;me<ct;me++)ue=ve[me],A.format!==Fi?Ae!==null?Te?Ie&&t.compressedTexSubImage2D(s.TEXTURE_2D,me,0,0,ue.width,ue.height,Ae,ue.data):t.compressedTexImage2D(s.TEXTURE_2D,me,k,ue.width,ue.height,0,ue.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,ue.width,ue.height,Ae,ze,ue.data):t.texImage2D(s.TEXTURE_2D,me,k,ue.width,ue.height,0,Ae,ze,ue.data)}else if(A.isDataArrayTexture)if(Te){if(Le&&t.texStorage3D(s.TEXTURE_2D_ARRAY,nt,k,fe.width,fe.height,fe.depth),Ie)if(A.layerUpdates.size>0){const me=ng(fe.width,fe.height,A.format,A.type);for(const ct of A.layerUpdates){const We=fe.data.subarray(ct*me/fe.data.BYTES_PER_ELEMENT,(ct+1)*me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,fe.width,fe.height,1,Ae,ze,We)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ae,ze,fe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,k,fe.width,fe.height,fe.depth,0,Ae,ze,fe.data);else if(A.isData3DTexture)Te?(Le&&t.texStorage3D(s.TEXTURE_3D,nt,k,fe.width,fe.height,fe.depth),Ie&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ae,ze,fe.data)):t.texImage3D(s.TEXTURE_3D,0,k,fe.width,fe.height,fe.depth,0,Ae,ze,fe.data);else if(A.isFramebufferTexture){if(Le)if(Te)t.texStorage2D(s.TEXTURE_2D,nt,k,fe.width,fe.height);else{let me=fe.width,ct=fe.height;for(let We=0;We<nt;We++)t.texImage2D(s.TEXTURE_2D,We,k,me,ct,0,Ae,ze,null),me>>=1,ct>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const me=s.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),fe.hasAttribute("drawable")||fe.setAttribute("drawable",""),fe.parentNode!==me){me.appendChild(fe),_.add(A),me.onpaint=ot=>{const kt=ot.changedElements;for(const yn of _)kt.includes(yn.image)&&(yn.needsUpdate=!0)},me.requestPaint();return}let ct;try{ct=me.getElementImageDefaultSize(fe)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;me.requestPaint();return}const We=Math.ceil(ct.width),Ue=Math.ceil(ct.height);if(We===0||Ue===0)return;(Le||I.__width!==We||I.__height!==Ue)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,We,Ue,0,s.RGBA,s.UNSIGNED_BYTE,null),I.__width=We,I.__height=Ue),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,fe,{width:We,height:Ue}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Te&&Le){const me=st(ve[0]);t.texStorage2D(s.TEXTURE_2D,nt,k,me.width,me.height)}for(let me=0,ct=ve.length;me<ct;me++)ue=ve[me],Te?Ie&&t.texSubImage2D(s.TEXTURE_2D,me,0,0,Ae,ze,ue):t.texImage2D(s.TEXTURE_2D,me,k,Ae,ze,ue);A.generateMipmaps=!1}else if(Te){if(Le){const me=st(fe);t.texStorage2D(s.TEXTURE_2D,nt,k,me.width,me.height)}Ie&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,ze,fe)}else t.texImage2D(s.TEXTURE_2D,0,k,Ae,ze,fe);R(A)&&A.mipmapsAutoUpdate===!0&&b(Se),Ne.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function _n(I,A,J){if(A.image.length!==6)return;const Se=Ct(I,A),pe=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+J);const Ce=r.get(pe);if(pe.version!==Ce.__version||Se===!0){t.activeTexture(s.TEXTURE0+J);const Ne=St.getPrimaries(St.workingColorSpace),de=A.colorSpace===Rr?null:St.getPrimaries(A.colorSpace),fe=A.colorSpace===Rr||Ne===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Ae=A.isCompressedTexture||A.image[0].isCompressedTexture,ze=A.image[0]&&A.image[0].isDataTexture,k=[];for(let Ue=0;Ue<6;Ue++)!Ae&&!ze?k[Ue]=P(A.image[Ue],!0,o.maxCubemapSize):k[Ue]=ze?A.image[Ue].image:A.image[Ue],k[Ue]=Je(A,k[Ue]);const ue=k[0],ve=l.convert(A.format,A.colorSpace),Te=l.convert(A.type);let Le=L(A.internalFormat,ve,Te,A.normalized,A.colorSpace);const Ie=A.isVideoTexture!==!0,nt=Ce.__version===void 0||Se===!0,me=pe.dataReady;let ct=D(A,ue);wt(s.TEXTURE_CUBE_MAP,A);let We;if(A.isDepthTexture){if(Le=S(A.format===er,A.type),nt)if(Ie)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Le,ue.width,ue.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,ue.width,ue.height,0,ve,Te,null)}else if(Ae){Ie&&nt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Le,ue.width,ue.height);for(let Ue=0;Ue<6;Ue++){We=k[Ue].mipmaps;for(let ot=0;ot<We.length;ot++){const kt=We[ot];A.format!==Fi?ve!==null?Ie?me&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,kt.width,kt.height,ve,kt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,Le,kt.width,kt.height,0,kt.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,0,0,kt.width,kt.height,ve,Te,kt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot,Le,kt.width,kt.height,0,ve,Te,kt.data)}}}else{if(We=A.mipmaps,Ie&&nt){We.length>0&&ct++;const Ue=st(k[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Le,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ze){Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,k[Ue].width,k[Ue].height,ve,Te,k[Ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,k[Ue].width,k[Ue].height,0,ve,Te,k[Ue].data);for(let ot=0;ot<We.length;ot++){const yn=We[ot].image[Ue].image;Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,yn.width,yn.height,ve,Te,yn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,Le,yn.width,yn.height,0,ve,Te,yn.data)}}else{Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,ve,Te,k[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Le,ve,Te,k[Ue]);for(let ot=0;ot<We.length;ot++){const kt=We[ot];Ie?me&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,0,0,ve,Te,kt.image[Ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,ot+1,Le,ve,Te,kt.image[Ue])}}}R(A)&&A.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),Ce.__version=pe.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function Lt(I,A,J,Se,pe,Ce){const Ne=l.convert(J.format,J.colorSpace),de=l.convert(J.type),fe=L(J.internalFormat,Ne,de,J.normalized,J.colorSpace),Ae=r.get(A),ze=r.get(J);if(ze.__renderTarget=A,!Ae.__hasExternalTextures){const k=Math.max(1,A.width>>Ce),ue=Math.max(1,A.height>>Ce);pe===s.TEXTURE_3D||pe===s.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ce,fe,k,ue,A.depth,0,Ne,de,null):t.texImage2D(pe,Ce,fe,k,ue,0,Ne,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),Re(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,pe,ze.__webglTexture,0,Pt(A)):(pe===s.TEXTURE_2D||pe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,pe,ze.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Rn(I,A,J){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const Se=A.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,Ce=S(A.stencilBuffer,pe),Ne=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Re(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(A),Ce,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(A),Ce,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,I)}else{const Se=A.textures;for(let pe=0;pe<Se.length;pe++){const Ce=Se[pe],Ne=l.convert(Ce.format,Ce.colorSpace),de=l.convert(Ce.type),fe=L(Ce.internalFormat,Ne,de,Ce.normalized,Ce.colorSpace);Re(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(A),fe,A.width,A.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(A),fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Xt(I,A,J){const Se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=r.get(A.depthTexture);pe.__renderTarget=A;const Ce=Se?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||Ce.width!==A.width||Ce.height!==A.height)&&(Ce.width=A.width,Ce.height=A.height,A.depthTexture.needsUpdate=!0),Se?_e(A.depthTexture,0):ge(A.depthTexture,0);const Ne=pe.__webglTexture,de=Pt(A),fe=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Ae=A.depthTexture.format===er?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===rr)Re(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,fe,Ne,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,fe,Ne,0);else if(A.depthTexture.format===er)Re(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,fe,Ne,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,fe,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function nn(I){const A=r.get(I),J=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const Se=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Se){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=Se}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let Se=0;Se<6;Se++)Xt(A.__webglFramebuffer[Se],I,Se);else I.texture.mipmaps.length>0?Xt(A.__webglFramebuffer[0],I,0):Xt(A.__webglFramebuffer,I,0);else if(J){A.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Se]),A.__webglDepthbuffer[Se]===void 0)A.__webglDepthbuffer[Se]=s.createRenderbuffer(),Rn(A.__webglDepthbuffer[Se],I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Rn(A.__webglDepthbuffer,I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Sn(I,A,J){const Se=r.get(I);A!==void 0&&Lt(Se.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&nn(I)}function Nn(I){const A=I.texture,J=r.get(I),Se=r.get(A);I.addEventListener("dispose",se),Y(I);const pe=I.textures,Ce=I.isWebGLCubeRenderTarget===!0,Ne=pe.length>1;if(Ne||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=A.version,u.memory.textures++),Ce){J.__webglFramebuffer=[];for(let de=0;de<6;de++)if(A.mipmaps.length>0){J.__webglFramebuffer[de]=[];for(let fe=0;fe<A.mipmaps.length;fe++)J.__webglFramebuffer[de][fe]=s.createFramebuffer()}else J.__webglFramebuffer[de]=s.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let de=0;de<A.mipmaps.length;de++)J.__webglFramebuffer[de]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let de=0,fe=pe.length;de<fe;de++){const Ae=r.get(pe[de]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&Re(I)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let de=0;de<pe.length;de++){const fe=pe[de];J.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[de]);const Ae=l.convert(fe.format,fe.colorSpace),ze=l.convert(fe.type),k=L(fe.internalFormat,Ae,ze,fe.normalized,fe.colorSpace,I.isXRRenderTarget===!0),ue=Pt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ue,k,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,J.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Rn(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),wt(s.TEXTURE_CUBE_MAP,A);for(let de=0;de<6;de++)if(A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Lt(J.__webglFramebuffer[de][fe],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,fe);else Lt(J.__webglFramebuffer[de],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);R(A)?b(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let de=0,fe=pe.length;de<fe;de++){const Ae=pe[de],ze=r.get(Ae);let k=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(k=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(k,ze.__webglTexture),wt(k,Ae),Lt(J.__webglFramebuffer,I,Ae,s.COLOR_ATTACHMENT0+de,k,0),R(Ae)&&b(k)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(de=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,Se.__webglTexture),wt(de,A),A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Lt(J.__webglFramebuffer[fe],I,A,s.COLOR_ATTACHMENT0,de,fe);else Lt(J.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,de,0);R(A)?b(de):A.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&nn(I)}function W(I){const A=I.textures;for(let J=0,Se=A.length;J<Se;J++){const pe=A[J];if(R(pe)&&pe.mipmapsAutoUpdate===!0){const Ce=F(I),Ne=r.get(pe).__webglTexture;t.bindTexture(Ce,Ne),b(Ce),t.unbindTexture()}}}const Pn=[];function It(I){if(I.samples>0){if(Re(I)===!1){const A=I.textures,J=I.width,Se=I.height;let pe=s.COLOR_BUFFER_BIT;const Ce=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=r.get(I),de=A.length>1;if(de)for(let Ae=0;Ae<A.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Ae=0;Ae<A.length;Ae++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(pe|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(pe|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ae]);const ze=r.get(A[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ze,0)}s.blitFramebuffer(0,0,J,Se,0,0,J,Se,pe,s.NEAREST),f===!0&&(Pn.length=0,Pn.push(s.COLOR_ATTACHMENT0+Ae),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Pn.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Pn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Ae=0;Ae<A.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Ae]);const ze=r.get(A[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&f){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Pt(I){return Math.min(o.maxSamples,I.samples)}function Re(I){const A=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Yt(I){const A=u.render.frame;g.get(I)!==A&&(g.set(I,A),I.update())}function Je(I,A){const J=I.colorSpace,Se=I.format,pe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Zl&&J!==Rr&&(St.getTransfer(J)===Nt?(Se!==Fi||pe!==Zn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",J)),A}function st(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(p.width=I.naturalWidth||I.width,p.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(p.width=I.displayWidth,p.height=I.displayHeight):(p.width=I.width,p.height=I.height),p}this.allocateTextureUnit=ke,this.resetTextureUnits=K,this.getTextureUnits=O,this.setTextureUnits=Q,this.setTexture2D=ge,this.setTexture2DArray=Ee,this.setTexture3D=Fe,this.setTextureCube=_e,this.rebindTextures=Sn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=nn,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Re,this.dispose=oe}function Hw(s,e){function t(r,o=Rr){let l;const u=St.getTransfer(o);if(r===Zn)return s.UNSIGNED_BYTE;if(r===Mf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Ef)return s.UNSIGNED_SHORT_5_5_5_1;if(r===r0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===s0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===n0)return s.BYTE;if(r===i0)return s.SHORT;if(r===eo)return s.UNSIGNED_SHORT;if(r===yf)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===_i)return s.FLOAT;if(r===ki)return s.HALF_FLOAT;if(r===a0)return s.ALPHA;if(r===o0)return s.RGB;if(r===Fi)return s.RGBA;if(r===rr)return s.DEPTH_COMPONENT;if(r===er)return s.DEPTH_STENCIL;if(r===l0)return s.RED;if(r===wf)return s.RED_INTEGER;if(r===rs)return s.RG;if(r===Tf)return s.RG_INTEGER;if(r===Af)return s.RGBA_INTEGER;if(r===Wl||r===Xl||r===jl||r===ql)if(u===Nt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Wl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Wl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Xl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ql)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Id||r===Fd||r===Ud||r===Od)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Id)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Fd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ud)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Od)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kd||r===Bd||r===zd||r===Hd||r===Gd||r===$l||r===Vd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===kd||r===Bd)return u===Nt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===zd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Hd)return l.COMPRESSED_R11_EAC;if(r===Gd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===$l)return l.COMPRESSED_RG11_EAC;if(r===Vd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Wd||r===Xd||r===jd||r===qd||r===Yd||r===$d||r===Kd||r===Zd||r===Qd||r===Jd||r===ef||r===tf||r===nf||r===rf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Wd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Xd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===jd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===qd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Yd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===$d)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Kd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Zd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jd)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ef)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===tf)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===nf)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===rf)return u===Nt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===sf||r===af||r===of)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===sf)return u===Nt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===af)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===of)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===lf||r===cf||r===Kl||r===uf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===lf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===cf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Kl)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const Gw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vw=`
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

}`;class Ww{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new M0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ss({vertexShader:Gw,fragmentShader:Vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new sr(new ac(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xw extends ls{constructor(e,t){super();const r=this;let o=null,l=1,u=null,h="local-floor",f=1,p=null,g=null,_=null,v=null,E=null,M=null;const N=typeof XRWebGLBinding<"u",x=new Ww,y={},P=t.getContextAttributes();let R=null,b=null;const F=[],L=[],S=new gt;let D=null,Y=null;const B=new oi;B.viewport=new Ht;const $=new oi;$.viewport=new Ht;const se=[B,$],V=new QS;let le=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=F[ne];return ge===void 0&&(ge=new nd,F[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=F[ne];return ge===void 0&&(ge=new nd,F[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=F[ne];return ge===void 0&&(ge=new nd,F[ne]=ge),ge.getHandSpace()};function he(ne){const ge=L.indexOf(ne.inputSource);if(ge===-1)return;const Ee=F[ge];Ee!==void 0&&(Ee.update(ne.inputSource,ne.frame,p||u),Ee.dispatchEvent({type:ne.type,data:ne.inputSource}))}function G(){o.removeEventListener("select",he),o.removeEventListener("selectstart",he),o.removeEventListener("selectend",he),o.removeEventListener("squeeze",he),o.removeEventListener("squeezestart",he),o.removeEventListener("squeezeend",he),o.removeEventListener("end",G),o.removeEventListener("inputsourceschange",j);for(let ne=0;ne<F.length;ne++){const ge=L[ne];ge!==null&&(L[ne]=null,F[ne].disconnect(ge))}le=null,oe=null,x.reset();for(const ne in y)delete y[ne];if(e.setRenderTarget(R),E=null,v=null,_=null,o=null,b=null,ke.stop(),r.isPresenting=!1,e.setPixelRatio(D),e.setSize(S.width,S.height,!1),Y!==null){const ne=Y.camera;ne.fov=Y.fov,ne.zoom=Y.zoom,ne.updateProjectionMatrix(),Y=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){l=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){h=ne,r.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(ne){p=ne},this.getBaseLayer=function(){return v!==null?v:E},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(o,t)),_},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(R=e.getRenderTarget(),o.addEventListener("select",he),o.addEventListener("selectstart",he),o.addEventListener("selectend",he),o.addEventListener("squeeze",he),o.addEventListener("squeezestart",he),o.addEventListener("squeezeend",he),o.addEventListener("end",G),o.addEventListener("inputsourceschange",j),P.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(S),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Fe=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=P.stencil?er:rr,Fe=P.stencil?Ks:Oi);const Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};_=this.getBinding(),v=_.createProjectionLayer(Ge),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),b=new Ui(v.textureWidth,v.textureHeight,{format:Fi,type:Zn,depthTexture:new Zs(v.textureWidth,v.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Ee={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,Ee),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),b=new Ui(E.framebufferWidth,E.framebufferHeight,{format:Fi,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await o.requestReferenceSpace(h),ke.setContext(o),ke.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(ne){for(let ge=0;ge<ne.removed.length;ge++){const Ee=ne.removed[ge],Fe=L.indexOf(Ee);Fe>=0&&(L[Fe]=null,F[Fe].disconnect(Ee))}for(let ge=0;ge<ne.added.length;ge++){const Ee=ne.added[ge];let Fe=L.indexOf(Ee);if(Fe===-1){for(let Ge=0;Ge<F.length;Ge++)if(Ge>=L.length){L.push(Ee),Fe=Ge;break}else if(L[Ge]===null){L[Ge]=Ee,Fe=Ge;break}if(Fe===-1)break}const _e=F[Fe];_e&&_e.connect(Ee)}}function q(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let ge=ne.near,Ee=ne.far;x.texture!==null&&(x.depthNear>0&&(ge=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),V.near=$.near=B.near=ge,V.far=$.far=B.far=Ee,(le!==V.near||oe!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),le=V.near,oe=V.far),V.layers.mask=ne.layers.mask|6,B.layers.mask=V.layers.mask&-5,$.layers.mask=V.layers.mask&-3;const Fe=ne.parent,_e=V.cameras;q(V,Fe);for(let Ge=0;Ge<_e.length;Ge++)q(_e[Ge],Fe);V.projectionMatrix.copy(B.projectionMatrix),V.projectionMatrixInverse.copy(B.projectionMatrixInverse),Y===null&&ne.isPerspectiveCamera&&(Y={camera:ne,fov:ne.fov,zoom:ne.zoom}),K(ne,V,Fe)};function K(ne,ge,Ee){Ee===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Ee.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=ff*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(v===null&&E===null))return f},this.setFoveation=function(ne){f=ne,v!==null&&(v.fixedFoveation=ne),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=ne)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(V)},this.getCameraTexture=function(ne){return y[ne]};let O=null;function Q(ne,ge){if(g=ge.getViewerPose(p||u),M=ge,g!==null){const Ee=g.views;E!==null&&(e.setRenderTargetFramebuffer(b,E.framebuffer),e.setRenderTarget(b));let Fe=!1;Ee.length!==V.cameras.length&&(V.cameras.length=0,Fe=!0);for(let et=0;et<Ee.length;et++){const wt=Ee[et];let Ct=null;if(E!==null)Ct=E.getViewport(wt);else{const tn=_.getViewSubImage(v,wt);Ct=tn.viewport,et===0&&(e.setRenderTargetTextures(b,tn.colorTexture,tn.depthStencilTexture),e.setRenderTarget(b))}let ft=se[et];ft===void 0&&(ft=new oi,ft.layers.enable(et),ft.viewport=new Ht,se[et]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),et===0&&(V.matrix.copy(ft.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Fe===!0&&V.cameras.push(ft)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&N){_=r.getBinding();const et=_.getDepthInformation(Ee[0]);et&&et.isValid&&et.texture&&x.init(et,o.renderState)}if(_e&&_e.includes("camera-access")&&N){e.state.unbindTexture(),_=r.getBinding();for(let et=0;et<Ee.length;et++){const wt=Ee[et].camera;if(wt){let Ct=y[wt];Ct||(Ct=new M0,y[wt]=Ct);const ft=_.getCameraImage(wt);Ct.sourceTexture=ft}}}}for(let Ee=0;Ee<F.length;Ee++){const Fe=L[Ee],_e=F[Ee];Fe!==null&&_e!==void 0&&_e.update(Fe,ge,p||u)}O&&O(ne,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),M=null}const ke=new b0;ke.setAnimationLoop(Q),this.setAnimationLoop=function(ne){O=ne},this.dispose=function(){}}}const jw=new Wt,k0=new ut;k0.set(-1,0,0,0,1,0,0,0,1);function qw(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,E0(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,P,R,b){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(x,y):y.isMeshLambertMaterial?(l(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(x,y),_(x,y)):y.isMeshPhongMaterial?(l(x,y),g(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(x,y),v(x,y),y.isMeshPhysicalMaterial&&E(x,y,b)):y.isMeshMatcapMaterial?(l(x,y),M(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),N(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(u(x,y),y.isLineDashedMaterial&&h(x,y)):y.isPointsMaterial?f(x,y,P,R):y.isSpriteMaterial?p(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Wn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Wn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const P=e.get(y),R=P.envMap,b=P.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(jw.makeRotationFromEuler(b)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(k0),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function u(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function h(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function f(x,y,P,R){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*P,x.scale.value=R*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function g(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function _(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function v(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function E(x,y,P){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=P.texture,x.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function M(x,y){y.matcap&&(x.matcap.value=y.matcap)}function N(x,y){const P=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(P.matrixWorld),x.nearDistance.value=P.shadow.camera.near,x.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function Yw(s,e,t,r){let o={},l={};function u(P,R){const b=R.program;r.uniformBlockBinding(P,b,o[P.id])}function h(P,R){let b=o[P.id];b===void 0&&(M(P),b=f(P),o[P.id]=b,P.addEventListener("dispose",x));const F=R.program;r.updateUBOMapping(P,F);const L=e.render.frame;l[P.id]!==L&&(p(P),l[P.id]=L)}function f(P){const R=s.createBuffer(),b=P.__size,F=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,b,F),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function p(P){const R=o[P.id],b=P.uniforms,F=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let L=0,S=b.length;L<S;L++){const D=b[L];if(Array.isArray(D))for(let Y=0,B=D.length;Y<B;Y++)g(D[Y],L,Y,F);else g(D,L,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(P,R,b,F){if(v(P,R,b,F)===!0){const L=P.__offset,S=P.value;if(Array.isArray(S)){let D=0;for(let Y=0;Y<S.length;Y++){const B=S[Y],$=N(B,!0);_(B,P.__data,D),D+=$.storage/Float32Array.BYTES_PER_ELEMENT}}else _(S,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,P.__data)}}function _(P,R,b){typeof P=="number"||typeof P=="boolean"?R[b]=P:P.isMatrix3?(R[b]=P.elements[0],R[b+1]=P.elements[1],R[b+2]=P.elements[2],R[b+3]=0,R[b+4]=P.elements[3],R[b+5]=P.elements[4],R[b+6]=P.elements[5],R[b+7]=0,R[b+8]=P.elements[6],R[b+9]=P.elements[7],R[b+10]=P.elements[8],R[b+11]=0):ArrayBuffer.isView(P)?R.set(P.subarray(0,R.length-b),b):P.toArray(R,b)}function v(P,R,b,F){const L=P.value,S=R+"_"+b;if(Array.isArray(L)){F[S]===void 0&&(F[S]=[]);const D=F[S];let Y=!1;for(let B=0;B<L.length;B++)E(L[B],D,B)===!0&&(Y=!0);return Y}return E(L,F,S)}function E(P,R,b){if(R[b]===void 0)return typeof P=="number"||typeof P=="boolean"?R[b]=P:ArrayBuffer.isView(P)?R[b]=P.slice():R[b]=P.clone(),!0;{const F=R[b];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return R[b]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(F.equals(P)===!1)return F.copy(P),!0}}return!1}function M(P){const R=P.uniforms;let b=0;const F=16;for(let S=0,D=R.length;S<D;S++){const Y=Array.isArray(R[S])?R[S]:[R[S]];for(let B=0,$=Y.length;B<$;B++){const se=Y[B],V=Array.isArray(se.value)?se.value:[se.value],le=Array.isArray(R[S])||Array.isArray(se.value);let oe=b;for(let G=0,j=V.length;G<j;G++){const q=V[G],K=N(q,le),O=b%F,Q=O%K.boundary,ke=O+Q;b+=Q,ke!==0&&F-ke<K.storage&&(b+=F-ke),G===0&&(oe=b),b+=K.storage}const he=se.type==="int"?Int32Array:se.type==="uint"?Uint32Array:Float32Array;se.__data=new he((b-oe)/Float32Array.BYTES_PER_ELEMENT),se.__offset=oe}}const L=b%F;return L>0&&(b+=F-L),P.__size=b,P.__cache={},this}function N(P,R){const b={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(b.boundary=4,b.storage=4):P.isVector2?(b.boundary=8,b.storage=8):P.isVector3||P.isColor?(b.boundary=16,b.storage=12):P.isVector4?(b.boundary=16,b.storage=16):P.isMatrix3?(b.boundary=16,b.storage=48):P.isMatrix4?(b.boundary=16,b.storage=64):P.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(b.boundary=16,b.storage=P.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",P),R===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function x(P){const R=P.target;R.removeEventListener("dispose",x),s.deleteBuffer(o[R.id]),delete o[R.id],delete l[R.id]}function y(){for(const P in o)s.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:h,dispose:y}}const $w=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Li=null;function Kw(){return Li===null&&(Li=new OS($w,16,16,rs,ki),Li.name="DFG_LUT",Li.minFilter=Vn,Li.magFilter=Vn,Li.wrapS=tr,Li.wrapT=tr,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}class Zw{constructor(e={}){const{canvas:t=lS(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:E=Zn}=e;this.isWebGLRenderer=!0;let M;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=r.getContextAttributes().alpha}else M=u;const N=E,x=new Set([Af,Tf,wf]),y=new Set([Zn,Oi,eo,Ks,Mf,Ef]),P=new Uint32Array(4),R=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,L=null;const S=[],D=[];let Y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const B=this;let $=!1,se=null,V=null,le=null,oe=null;this._outputColorSpace=ai;let he=0,G=0,j=null,q=-1,K=null;const O=new Ht,Q=new Ht;let ke=null;const ne=new vt(0);let ge=0,Ee=t.width,Fe=t.height,_e=1,Ge=null,yt=null;const et=new Ht(0,0,Ee,Fe),wt=new Ht(0,0,Ee,Fe);let Ct=!1;const ft=new no,tn=new Rf;let Ot=!1,_n=!1;const Lt=new Wt,Rn=new ae,Xt=new Ht,nn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Sn=!1;function Nn(){return j===null?_e:1}let W=r;function Pn(C,z){return t.getContext(C,z)}let It,Pt,Re,Yt,Je,st,I,A,J,Se,pe,Ce,Ne,de,fe,Ae,ze,k,ue,ve,Te,Le,Ie;try{const C={alpha:!0,depth:o,stencil:l,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sf}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),W===null){const z="webgl2";if(W=Pn(z,C),W===null)throw Pn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(C){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),bt("WebGLRenderer: "+C.message),C}function nt(){It=new e1(W),It.init(),Te=new Hw(W,It),Pt=new VE(W,It,e,Te),Re=new Bw(W,It),Pt.reversedDepthBuffer&&v&&Re.buffers.depth.setReversed(!0),V=W.createFramebuffer(),le=W.createFramebuffer(),oe=W.createFramebuffer(),Yt=new i1(W),Je=new Tw,st=new zw(W,It,Re,Je,Pt,Te,Yt),I=new JE(B),A=new ty(W),Le=new HE(W,A),J=new t1(W,A,Yt,Le),Se=new s1(W,J,A,Le,Yt),k=new r1(W,Pt,st),fe=new WE(Je),pe=new ww(B,I,It,Pt,Le,fe),Ce=new qw(B,Je),Ne=new bw,de=new Lw(It),ze=new zE(B,I,Re,Se,M,f),Ae=new kw(B,Se,Pt),Ie=new Yw(W,Yt,Pt,Re),ue=new GE(W,It,Yt),ve=new n1(W,It,Yt),Yt.programs=pe.programs,B.capabilities=Pt,B.extensions=It,B.properties=Je,B.renderLists=Ne,B.shadowMap=Ae,B.state=Re,B.info=Yt}N!==Zn&&(Y=new o1(N,t.width,t.height,h,o,l));const me=new Xw(B,W);this.xr=me,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const C=It.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=It.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(C){C===void 0||C===_e||(_e=C,this.setSize(Ee,Fe,!1))},this.getSize=function(C){return C.set(Ee,Fe)},this.setSize=function(C,z,ie=!0){if(me.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=C,Fe=z,t.width=Math.floor(C*_e),t.height=Math.floor(z*_e),ie===!0&&(t.style.width=C+"px",t.style.height=z+"px"),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(Ee*_e,Fe*_e).floor()},this.setDrawingBufferSize=function(C,z,ie){Ee=C,Fe=z,_e=ie,t.width=Math.floor(C*ie),t.height=Math.floor(z*ie),Y!==null&&Y.setSize(t.width,t.height),this.setViewport(0,0,C,z)},this.setEffects=function(C){if(N===Zn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let z=0;z<C.length;z++)if(C[z].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(O)},this.getViewport=function(C){return C.copy(et)},this.setViewport=function(C,z,ie,ee){C.isVector4?et.set(C.x,C.y,C.z,C.w):et.set(C,z,ie,ee),Re.viewport(O.copy(et).multiplyScalar(Nn()).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,z,ie,ee){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,z,ie,ee),Re.scissor(Q.copy(wt).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(C){Re.setScissorTest(Ct=C)},this.setOpaqueSort=function(C){Ge=C},this.setTransparentSort=function(C){yt=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,ie=!0){let ee=0;if(C){let Z=!1;if(j!==null){const Pe=j.texture.format;Z=x.has(Pe)}if(Z){const Pe=j.texture.type,Xe=y.has(Pe),De=ze.getClearColor(),Oe=ze.getClearAlpha(),Qe=De.r,tt=De.g,dt=De.b;Xe?(P[0]=Qe,P[1]=tt,P[2]=dt,P[3]=Oe,W.clearBufferuiv(W.COLOR,0,P)):(R[0]=Qe,R[1]=tt,R[2]=dt,R[3]=Oe,W.clearBufferiv(W.COLOR,0,R))}else ee|=W.COLOR_BUFFER_BIT}z&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),se=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),Y!==null&&Y.dispose(),ze.dispose(),Ne.dispose(),de.dispose(),st.dispose(),Je.dispose(),I.dispose(),Se.dispose(),J.dispose(),Le.dispose(),Ie.dispose(),pe.dispose(),me.dispose(),me.removeEventListener("sessionstart",lo),me.removeEventListener("sessionend",Ei),wi.stop()};function ct(C){C.preventDefault(),Cm("WebGLRenderer: Context Lost."),$=!0}function We(){Cm("WebGLRenderer: Context Restored."),$=!1;const C=Yt.autoReset,z=Ae.enabled,ie=Ae.autoUpdate,ee=Ae.needsUpdate,Z=Ae.type;nt(),Yt.autoReset=C,Ae.enabled=z,Ae.autoUpdate=ie,Ae.needsUpdate=ee,Ae.type=Z}function Ue(C){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){const z=C.target;z.removeEventListener("dispose",ot),kt(z)}function kt(C){yn(C),Je.remove(C)}function yn(C){const z=Je.get(C).programs;z!==void 0&&(z.forEach(function(ie){pe.releaseProgram(ie)}),(C.isShaderMaterial||C.isNodeMaterial)&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,ie,ee,Z,Pe){z===null&&(z=nn);const Xe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,De=oa(C,z,ie,ee,Z);Re.setMaterial(ee,Xe);let Oe=ie.index,Qe=1;if(ee.wireframe===!0){if(Oe=J.getWireframeAttribute(ie),Oe===void 0)return;Qe=2}const tt=ie.drawRange,dt=ie.attributes.position;let Ye=tt.start*Qe,ht=(tt.start+tt.count)*Qe;Pe!==null&&(Ye=Math.max(Ye,Pe.start*Qe),ht=Math.min(ht,(Pe.start+Pe.count)*Qe)),Oe!==null?(Ye=Math.max(Ye,0),ht=Math.min(ht,Oe.count)):dt!=null&&(Ye=Math.max(Ye,0),ht=Math.min(ht,dt.count));const Ft=ht-Ye;if(Ft<0||Ft===1/0)return;Le.setup(Z,ee,De,ie,Oe);let Rt,At=ue;if(Oe!==null&&(Rt=A.get(Oe),At=ve,At.setIndex(Rt)),Z.isMesh)ee.wireframe===!0?(Re.setLineWidth(ee.wireframeLinewidth*Nn()),At.setMode(W.LINES)):At.setMode(W.TRIANGLES);else if(Z.isLine){let $t=ee.linewidth;$t===void 0&&($t=1),Re.setLineWidth($t*Nn()),Z.isLineSegments?At.setMode(W.LINES):Z.isLineLoop?At.setMode(W.LINE_LOOP):At.setMode(W.LINE_STRIP)}else Z.isPoints?At.setMode(W.POINTS):Z.isSprite&&At.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(It.get("WEBGL_multi_draw"))At.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const $t=Z._multiDrawStarts,je=Z._multiDrawCounts,on=Z._multiDrawCount,Ke=Oe?A.get(Oe).bytesPerElement:1,Ti=Je.get(ee).currentProgram.getUniforms();for(let ln=0;ln<on;ln++)Ti.setValue(W,"_gl_DrawID",ln),At.render($t[ln]/Ke,je[ln])}else if(Z.isInstancedMesh)At.renderInstances(Ye,Ft,Z.count);else if(ie.isInstancedBufferGeometry){const $t=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,je=Math.min(ie.instanceCount,$t);At.renderInstances(Ye,Ft,je)}else At.render(Ye,Ft)};function cs(C,z,ie,ee){se!==null&&C.isNodeMaterial&&se.setObject(ee,C),Ot===!0&&fe.setState(C,ie,!1),C.transparent===!0&&C.side===Ji&&C.forceSinglePass===!1?(C.side=Wn,C.needsUpdate=!0,Ur(C,z,ee),C.side=ns,C.needsUpdate=!0,Ur(C,z,ee),C.side=Ji):Ur(C,z,ee)}this.compile=function(C,z,ie=null){ie===null&&(ie=C),se!==null&&se.renderStart(C,z,ie),L=de.get(ie),L.init(z),D.push(L),ie.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(L.pushLight(Z),Z.castShadow&&L.pushShadow(Z))}),C!==ie&&C.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(L.pushLight(Z),Z.castShadow&&L.pushShadow(Z))}),L.setupLights(),se!==null&&se.updateLights(L.state.lightsArray),_n=this.localClippingEnabled,Ot=fe.init(this.clippingPlanes,_n),Ot===!0&&fe.setGlobalState(this.clippingPlanes,z),se!==null&&Ae.render(L.state.shadowsArray,ie,z);const ee=new Set;return C.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){const De=Pe[Xe];cs(De,ie,z,Z),ee.add(De)}else cs(Pe,ie,z,Z),ee.add(Pe)}),L=D.pop(),se!==null&&se.renderEnd(),ee},this.compileAsync=function(C,z,ie=null){const ee=this.compile(C,z,ie);return new Promise(Z=>{function Pe(){if(ee.forEach(function(Xe){const Oe=Je.get(Xe).currentProgram;(Oe===void 0||Oe.isReady())&&ee.delete(Xe)}),ee.size===0){Z(C);return}setTimeout(Pe,10)}It.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ia=null;function cc(C){ia&&ia(C)}function lo(){wi.stop()}function Ei(){wi.start()}const wi=new b0;wi.setAnimationLoop(cc),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(C){ia=C,me.setAnimationLoop(C),C===null?wi.stop():wi.start()},me.addEventListener("sessionstart",lo),me.addEventListener("sessionend",Ei),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;se!==null&&se.renderStart(C,z);const ie=me.enabled===!0&&me.isPresenting===!0,ee=Y!==null&&(j===null||ie)&&Y.begin(B,j);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),C.isScene===!0&&C.onBeforeRender(B,C,z,j),L=de.get(C,D.length),L.init(z),L.state.textureUnits=st.getTextureUnits(),D.push(L),Lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?tn.setFromArrayCamera(z):ft.setFromProjectionMatrix(Lt,Si,z.reversedDepth),_n=this.localClippingEnabled,Ot=fe.init(this.clippingPlanes,_n),F=Ne.get(C,S.length),F.init(),S.push(F),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const Xe=B.xr.getDepthSensingMesh();Xe!==null&&us(Xe,z,-1/0,B.sortObjects)}us(C,z,0,B.sortObjects),F.finish(),se!==null&&se.updateLights(L.state.lightsArray),B.sortObjects===!0&&F.sort(Ge,yt),Sn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Sn&&ze.addToRenderList(F,C),this.info.autoReset===!0&&this.info.reset(),Ot===!0&&fe.beginShadows();const Z=L.state.shadowsArray;if(Ae.render(Z,C,z),Ot===!0&&fe.endShadows(),(ee&&Y.hasRenderPass())===!1){const Xe=F.opaque,De=F.transmissive;if(L.setupLights(),z.isArrayCamera){const Oe=z.cameras;if(De.length>0)for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];ra(Xe,De,C,dt)}Sn&&ze.render(C);for(let Qe=0,tt=Oe.length;Qe<tt;Qe++){const dt=Oe[Qe];co(F,C,dt,dt.viewport)}}else De.length>0&&ra(Xe,De,C,z),Sn&&ze.render(C),co(F,C,z)}j!==null&&G===0&&(st.updateMultisampleRenderTarget(j),st.updateRenderTargetMipmap(j)),ee&&Y.end(B),C.isScene===!0&&C.onAfterRender(B,C,z),Le.resetDefaultState(),q=-1,K=null,D.pop(),D.length>0?(L=D[D.length-1],st.setTextureUnits(L.state.textureUnits),Ot===!0&&fe.setGlobalState(B.clippingPlanes,L.state.camera)):L=null,S.pop(),S.length>0?F=S[S.length-1]:F=null,se!==null&&se.renderEnd()};function us(C,z,ie,ee){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)ie=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){const Xe=z.isArrayCamera?tn:ft;if(!C.frustumCulled||C.intersectsFrustum(Xe)){ee&&Xt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Lt);const De=Se.update(C),Oe=C.material;Oe.visible&&F.push(C,De,Oe,ie,Xt.z,null,z)}}else if(C.isMesh||C.isLine||C.isPoints){const Xe=z.isArrayCamera?tn:ft;if(!C.frustumCulled||C.intersectsFrustum(Xe)){const De=Se.update(C),Oe=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Xt.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Xt.copy(De.boundingSphere.center)),Xt.applyMatrix4(C.matrixWorld).applyMatrix4(Lt)),Array.isArray(Oe)){const Qe=De.groups;for(let tt=0,dt=Qe.length;tt<dt;tt++){const Ye=Qe[tt],ht=Oe[Ye.materialIndex];ht&&ht.visible&&F.push(C,De,ht,ie,Xt.z,Ye,z)}}else Oe.visible&&F.push(C,De,Oe,ie,Xt.z,null,z)}}}const Pe=C.children;for(let Xe=0,De=Pe.length;Xe<De;Xe++)us(Pe[Xe],z,ie,ee)}function co(C,z,ie,ee){const{opaque:Z,transmissive:Pe,transparent:Xe}=C;L.setupLightsView(ie),Ot===!0&&fe.setGlobalState(B.clippingPlanes,ie),ee&&Re.viewport(O.copy(ee)),Z.length>0&&Fr(Z,z,ie),Pe.length>0&&Fr(Pe,z,ie),Xe.length>0&&Fr(Xe,z,ie),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ra(C,z,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ee.id]===void 0){const Ye=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ee.id]=new Ui(1,1,{generateMipmaps:!0,type:Ye?ki:Zn,minFilter:$s,samples:Math.max(4,Pt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const Pe=L.state.transmissionRenderTarget[ee.id],Xe=ee.viewport||O;Pe.setSize(Xe.z*B.transmissionResolutionScale,Xe.w*B.transmissionResolutionScale);const De=B.getRenderTarget(),Oe=B.getActiveCubeFace(),Qe=B.getActiveMipmapLevel();B.setRenderTarget(Pe),B.getClearColor(ne),ge=B.getClearAlpha(),ge<1&&B.setClearColor(16777215,.5),B.clear(),Sn&&ze.render(ie);const tt=B.toneMapping;B.toneMapping=nr;const dt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),L.setupLightsView(ee),Ot===!0&&fe.setGlobalState(B.clippingPlanes,ee),Fr(C,ie,ee),st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe),It.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let ht=0,Ft=z.length;ht<Ft;ht++){const Rt=z[ht],{object:At,geometry:$t,material:je,group:on}=Rt;if(je.side===Ji&&At.layers.test(ee.layers)){const Ke=je.side;je.side=Wn,je.needsUpdate=!0,sa(At,ie,ee,$t,je,on),je.side=Ke,je.needsUpdate=!0,Ye=!0}}Ye===!0&&(st.updateMultisampleRenderTarget(Pe),st.updateRenderTargetMipmap(Pe))}B.setRenderTarget(De,Oe,Qe),B.setClearColor(ne,ge),dt!==void 0&&(ee.viewport=dt),B.toneMapping=tt}function Fr(C,z,ie){const ee=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,Pe=C.length;Z<Pe;Z++){const Xe=C[Z],{object:De,geometry:Oe,group:Qe}=Xe;let tt=Xe.material;tt.allowOverride===!0&&ee!==null&&(tt=ee),De.layers.test(ie.layers)&&sa(De,z,ie,Oe,tt,Qe)}}function sa(C,z,ie,ee,Z,Pe){se!==null&&Z.isNodeMaterial&&se.setObject(C,Z),C.onBeforeRender(B,z,ie,ee,Z,Pe),C.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Z.onBeforeRender(B,z,ie,ee,C,Pe),Z.transparent===!0&&Z.side===Ji&&Z.forceSinglePass===!1?(Z.side=Wn,Z.needsUpdate=!0,B.renderBufferDirect(ie,z,ee,Z,C,Pe),Z.side=ns,Z.needsUpdate=!0,B.renderBufferDirect(ie,z,ee,Z,C,Pe),Z.side=Ji):B.renderBufferDirect(ie,z,ee,Z,C,Pe),C.onAfterRender(B,z,ie,ee,Z,Pe)}function aa(C){let z=0;for(const ie of C)ie.texture!==null&&z++;return z}function Ur(C,z,ie){z.isScene!==!0&&(z=nn);const ee=Je.get(C),Z=L.state.lights,Pe=L.state.shadowsArray,Xe=Z.state.version,De=pe.getParameters(C,Z.state,Pe,z,ie,L.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(De);let Qe=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?z.environment:null,ee.fog=z.fog;const tt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=I.get(C.envMap||ee.environment,tt),ee.envMapRotation=ee.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",ot),Qe=new Map,ee.programs=Qe,ee.programVariants=new Map);let dt=Qe.get(Oe);if(dt!==void 0){if(ee.currentProgram===dt&&ee.lightsStateVersion===Xe)return uo(C,De),dt}else De.uniforms=pe.getUniforms(C),se!==null&&C.isNodeMaterial&&se.build(C,ie,De),C.onBeforeCompile(De,B),dt=pe.acquireProgram(De,Oe),Qe.set(Oe,dt),ee.uniforms=De.uniforms;const Ye=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ye.clippingPlanes=fe.uniform),uo(C,De),ee.needsLights=ds(C),ee.lightsStateVersion=Xe,ee.needsLights&&(Ye.ambientLightColor.value=Z.state.ambient,Ye.sunLights.value=Z.state.sun,Ye.sunLightShadows.value=Z.state.sunShadow,Ye.directionalLights.value=Z.state.directional,Ye.directionalLightShadows.value=Z.state.directionalShadow,Ye.spotLights.value=Z.state.spot,Ye.spotLightShadows.value=Z.state.spotShadow,Ye.rectAreaLights.value=Z.state.rectArea,Ye.ltc_1.value=Z.state.rectAreaLTC1,Ye.ltc_2.value=Z.state.rectAreaLTC2,Ye.pointLights.value=Z.state.point,Ye.pointLightShadows.value=Z.state.pointShadow,Ye.hemisphereLights.value=Z.state.hemi,Ye.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ye.sunShadowCascade.value=Z.state.sunShadowCascade,Ye.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ye.spotLightMatrix.value=Z.state.spotLightMatrix,Ye.spotLightMap.value=Z.state.spotLightMap,Ye.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.numLightProbeGrids=aa(L.state.lightProbeGridArray),ee.currentProgram=dt,ee.uniformsList=null,dt}function uc(C,z,ie,ee,Z){const Pe=Je.get(C),Xe=Pe.currentProgram.id+","+ee+","+Z;let De=Pe.programVariants.get(Xe);return De===void 0?(De=Ur(C,z,ie),Pe.programVariants.set(Xe,De)):(Pe.currentProgram=De,Pe.uniformsList=null,Pe.outputColorSpace=ee,Pe.toneMapping=Z),De}function Gt(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Yl.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function uo(C,z){const ie=Je.get(C);ie.outputColorSpace=z.outputColorSpace,ie.batching=z.batching,ie.batchingColor=z.batchingColor,ie.instancing=z.instancing,ie.instancingColor=z.instancingColor,ie.instancingMorph=z.instancingMorph,ie.skinning=z.skinning,ie.morphTargets=z.morphTargets,ie.morphNormals=z.morphNormals,ie.morphColors=z.morphColors,ie.morphTargetsCount=z.morphTargetsCount,ie.numClippingPlanes=z.numClippingPlanes,ie.numIntersection=z.numClipIntersection,ie.vertexAlphas=z.vertexAlphas,ie.vertexTangents=z.vertexTangents,ie.toneMapping=z.toneMapping}function oa(C,z,ie,ee,Z){z.isScene!==!0&&(z=nn),st.resetTextureUnits();const Pe=z.fog,Xe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?z.environment:null,De=j===null?B.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:St.workingColorSpace,Oe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Qe=I.get(ee.envMap||Xe,Oe),tt=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,dt=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ye=!!ie.morphAttributes.position,ht=!!ie.morphAttributes.normal,Ft=!!ie.morphAttributes.color;let Rt=nr;ee.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Rt=B.toneMapping);const At=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,$t=At!==void 0?At.length:0,je=Je.get(ee),on=L.state.lights;if(Ot===!0&&(_n===!0||C!==K)){const Mt=C===K&&ee.id===q;fe.setState(ee,C,Mt)}let Ke=!1,Ti=!1;ee.version===je.__version?je.needsLights&&je.lightsStateVersion!==on.state.version||Z.isBatchedMesh&&je.batching===!1||!Z.isBatchedMesh&&je.batching===!0||Z.isBatchedMesh&&je.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&je.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&je.instancing===!1||!Z.isInstancedMesh&&je.instancing===!0||Z.isSkinnedMesh&&je.skinning===!1||!Z.isSkinnedMesh&&je.skinning===!0||Z.isInstancedMesh&&je.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&je.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&je.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&je.instancingMorph===!1&&Z.morphTexture!==null||je.envMap!==Qe||ee.fog===!0&&je.fog!==Pe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==fe.numPlanes||je.numIntersection!==fe.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==dt||je.morphTargets!==Ye||je.morphNormals!==ht||je.morphColors!==Ft||je.morphTargetsCount!==$t||je.numLightProbeGrids!==aa(L.state.lightProbeGridArray)?Ke=!0:(je.outputColorSpace!==De||je.toneMapping!==Rt)&&(Ti=!0):(Ke=!0,je.__version=ee.version);let ln=je.currentProgram;(Ke===!0||Ti===!0)&&(ln=Ti===!0?uc(ee,z,Z,De,Rt):Ur(ee,z,Z),se&&ee.isNodeMaterial&&se.onUpdateProgram(ee,ln,je));let ar=!1,li=!1,Ai=!1;const _t=ln.getUniforms(),Kt=je.uniforms;if(Re.useProgram(ln.program)&&(ar=!0,li=!0,Ai=!0),ee.id!==q&&(q=ee.id,li=!0),ar||K!==C){Re.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(W,"projectionMatrix",C.projectionMatrix),_t.setValue(W,"viewMatrix",C.matrixWorldInverse);const Dt=_t.map.cameraPosition;Dt!==void 0&&Dt.setValue(W,Rn.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&_t.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&_t.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),K!==C&&(K=C,li=!0,Ai=!0)}if(je.needsLights&&(on.state.sunShadowMap.length>0&&_t.setValue(W,"sunShadowMap",on.state.sunShadowMap,st),on.state.directionalShadowMap.length>0&&_t.setValue(W,"directionalShadowMap",on.state.directionalShadowMap,st),on.state.spotShadowMap.length>0&&_t.setValue(W,"spotShadowMap",on.state.spotShadowMap,st),on.state.pointShadowMap.length>0&&_t.setValue(W,"pointShadowMap",on.state.pointShadowMap,st)),Z.isSkinnedMesh){_t.setOptional(W,Z,"bindMatrix"),_t.setOptional(W,Z,"bindMatrixInverse");const Mt=Z.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),_t.setValue(W,"boneTexture",Mt.boneTexture,st))}Z.isBatchedMesh&&(_t.setOptional(W,Z,"batchingTexture"),_t.setValue(W,"batchingTexture",Z._matricesTexture,st),_t.setOptional(W,Z,"batchingIdTexture"),_t.setValue(W,"batchingIdTexture",Z._indirectTexture,st),_t.setOptional(W,Z,"batchingColorTexture"),Z._colorsTexture!==null&&_t.setValue(W,"batchingColorTexture",Z._colorsTexture,st));const Mn=ie.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&k.update(Z,ie,ln),(li||je.receiveShadow!==Z.receiveShadow)&&(je.receiveShadow=Z.receiveShadow,_t.setValue(W,"receiveShadow",Z.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&z.environment!==null&&(Kt.envMapIntensity.value=z.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Kw()),li){if(_t.setValue(W,"toneMappingExposure",B.toneMappingExposure),je.needsLights&&fo(Kt,Ai),Pe&&ee.fog===!0&&Ce.refreshFogUniforms(Kt,Pe),Ce.refreshMaterialUniforms(Kt,ee,_e,Fe,L.state.transmissionRenderTarget[C.id]),je.needsLights&&je.numLightProbeGrids>0){const Mt=b;let Dt=0;for(const cn of L.state.lightProbeGridArray)cn.texture!==null&&(Mt.textures[Dt]=cn.texture,Mt.min[Dt]=cn.boundingBox.min,Mt.max[Dt]=cn.boundingBox.max,Mt.resolution[Dt]=cn.resolution,Mt.intensity[Dt]=cn.intensity,Dt++);for(const cn in Mt)Mt[cn].length=Dt;Kt.probesSH.value=Mt.textures,Kt.probesMin.value=Mt.min,Kt.probesMax.value=Mt.max,Kt.probesResolution.value=Mt.resolution,Kt.probesIntensity.value=Mt.intensity}Yl.upload(W,Gt(je),Kt,st)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Yl.upload(W,Gt(je),Kt,st),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&_t.setValue(W,"center",Z.center),_t.setValue(W,"modelViewMatrix",Z.modelViewMatrix),_t.setValue(W,"normalMatrix",Z.normalMatrix),_t.setValue(W,"modelMatrix",Z.matrixWorld),ee.uniformsGroups!==void 0){const Mt=ee.uniformsGroups;for(let Dt=0,cn=Mt.length;Dt<cn;Dt++){const or=Mt[Dt];Ie.update(or,ln),Ie.bind(or,ln)}}return ln}function fo(C,z){C.ambientLightColor.needsUpdate=z,C.sunLights.needsUpdate=z,C.sunLightShadows.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function ds(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(C,z,ie){const ee=Je.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Je.get(C.texture).__webglTexture=z,Je.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const ie=Je.get(C);ie.__webglFramebuffer=z,ie.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(C,z=0,ie=0){j=C,he=z,G=ie;let ee=null,Z=!1,Pe=!1;if(C){const De=Je.get(C);if(De.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(W.FRAMEBUFFER,De.__webglFramebuffer),O.copy(C.viewport),Q.copy(C.scissor),ke=C.scissorTest,Re.viewport(O),Re.scissor(Q),Re.setScissorTest(ke),q=-1;return}else if(De.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if(De.__hasExternalTextures)st.rebindTextures(C,Je.get(C.texture).__webglTexture,Je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const tt=C.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&Je.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Pe=!0);const Qe=Je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[z])?ee=Qe[z][ie]:ee=Qe[z],Z=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?ee=Je.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?ee=Qe[ie]:ee=Qe,O.copy(C.viewport),Q.copy(C.scissor),ke=C.scissorTest}else O.copy(et).multiplyScalar(_e).round(),Q.copy(wt).multiplyScalar(_e).round(),ke=Ct;if(ie!==0&&(ee=V),Re.bindFramebuffer(W.FRAMEBUFFER,ee)&&Re.drawBuffers(C,ee),Re.viewport(O),Re.scissor(Q),Re.setScissorTest(ke),Z){const De=Je.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,ie)}else if(Pe){const De=z;for(let Oe=0;Oe<C.textures.length;Oe++){const Qe=Je.get(C.textures[Oe]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Oe,Qe.__webglTexture,ie,De)}}else if(C!==null&&ie!==0){const De=Je.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,ie)}q=-1};function ho(C){const z=Je.get(C);return(z.__readFormat!==C.format||z.__readType!==C.type)&&(z.__readFormat=C.format,z.__readType=C.type,z.__formatReadable=Pt.textureFormatReadable(C.format),z.__typeReadable=Pt.textureTypeReadable(C.type)),z}this.readRenderTargetPixels=function(C,z,ie,ee,Z,Pe,Xe,De=0){if(!(C&&C.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe){const Qe=Re.getBoundFramebuffer(W.READ_FRAMEBUFFER);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);try{const tt=C.textures[De],dt=tt.format,Ye=tt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);const ht=ho(tt);if(ht.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-ee&&ie>=0&&ie<=C.height-Z&&W.readPixels(z,ie,ee,Z,Te.convert(dt),Te.convert(Ye),Pe)}finally{Re.bindFramebuffer(W.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,z,ie,ee,Z,Pe,Xe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe]),Array.isArray(Oe)&&(Oe=Oe[0]),Oe)if(z>=0&&z<=C.width-ee&&ie>=0&&ie<=C.height-Z){const Qe=Re.getBoundFramebuffer(W.READ_FRAMEBUFFER);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Oe);const tt=C.textures[De],dt=tt.format,Ye=tt.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);const ht=ho(tt);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ft=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.bufferData(W.PIXEL_PACK_BUFFER,Pe.byteLength,W.STREAM_READ),W.readPixels(z,ie,ee,Z,Te.convert(dt),Te.convert(Ye),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Re.bindFramebuffer(W.READ_FRAMEBUFFER,Qe);const Rt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await cS(W,Rt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ft),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Pe),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Ft),W.deleteSync(Rt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,ie=0){const ee=Math.pow(2,-ie),Z=Math.floor(C.image.width*ee),Pe=Math.floor(C.image.height*ee),Xe=z!==null?z.x:0,De=z!==null?z.y:0;st.setTexture2D(C,0),Re.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,ie,0,0,Xe,De,Z,Pe),Re.unbindTexture()},this.copyTextureToTexture=function(C,z,ie=null,ee=null,Z=0,Pe=0){let Xe,De,Oe,Qe,tt,dt,Ye,ht,Ft;const Rt=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ie!==null)Xe=ie.max.x-ie.min.x,De=ie.max.y-ie.min.y,Oe=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,tt=ie.min.y,dt=ie.isBox3?ie.min.z:0;else{const _t=Math.pow(2,-Z);Xe=Math.floor(C.width*_t),De=Math.floor(C.height*_t),C.isDataArrayTexture?Oe=Rt.depth:C.isData3DTexture?Oe=Math.floor(Rt.depth*_t):Oe=1,Qe=0,tt=0,dt=0}ee!==null?(Ye=ee.x,ht=ee.y,Ft=ee.z):(Ye=0,ht=0,Ft=0);const At=Te.convert(z.format),$t=Te.convert(z.type);let je;z.isData3DTexture?(st.setTexture3D(z,0),je=W.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(st.setTexture2DArray(z,0),je=W.TEXTURE_2D_ARRAY):(st.setTexture2D(z,0),je=W.TEXTURE_2D),Re.activeTexture(W.TEXTURE0),Re.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,z.flipY),Re.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Re.pixelStorei(W.UNPACK_ALIGNMENT,z.unpackAlignment);const on=Re.getParameter(W.UNPACK_ROW_LENGTH),Ke=Re.getParameter(W.UNPACK_IMAGE_HEIGHT),Ti=Re.getParameter(W.UNPACK_SKIP_PIXELS),ln=Re.getParameter(W.UNPACK_SKIP_ROWS),ar=Re.getParameter(W.UNPACK_SKIP_IMAGES);Re.pixelStorei(W.UNPACK_ROW_LENGTH,Rt.width),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Rt.height),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,Qe),Re.pixelStorei(W.UNPACK_SKIP_ROWS,tt),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,dt);const li=C.isDataArrayTexture||C.isData3DTexture,Ai=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const _t=Je.get(C),Kt=Je.get(z),Mn=Je.get(_t.__renderTarget),Mt=Je.get(Kt.__renderTarget);Re.bindFramebuffer(W.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Dt=0;Dt<Oe;Dt++)li&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(C).__webglTexture,Z,dt+Dt),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.get(z).__webglTexture,Pe,Ft+Dt)),W.blitFramebuffer(Qe,tt,Qe+Xe,tt+De,Ye,ht,Ye+Xe,ht+De,W.DEPTH_BUFFER_BIT,W.NEAREST);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||C.isRenderTargetTexture||Je.has(C)){const _t=Je.get(C),Kt=Je.get(z);Re.bindFramebuffer(W.READ_FRAMEBUFFER,le),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,oe);for(let Mn=0;Mn<Oe;Mn++)li?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,_t.__webglTexture,Z,dt+Mn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,_t.__webglTexture,Z),Ai?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Kt.__webglTexture,Pe,Ft+Mn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Kt.__webglTexture,Pe),Z!==0?W.blitFramebuffer(Qe,tt,Qe+Xe,tt+De,Ye,ht,Ye+Xe,ht+De,W.COLOR_BUFFER_BIT,W.NEAREST):Ai?W.copyTexSubImage3D(je,Pe,Ye,ht,Ft+Mn,Qe,tt,Xe,De):W.copyTexSubImage2D(je,Pe,Ye,ht,Qe,tt,Xe,De);Re.bindFramebuffer(W.READ_FRAMEBUFFER,null),Re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ai?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(je,Pe,Ye,ht,Ft,Xe,De,Oe,At,$t,Rt.data):z.isCompressedArrayTexture?W.compressedTexSubImage3D(je,Pe,Ye,ht,Ft,Rt.width,Rt.height,Oe,At,Rt.data):W.texSubImage3D(je,Pe,Ye,ht,Ft,Xe,De,Oe,At,$t,Rt):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Pe,Ye,ht,Xe,De,At,$t,Rt.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Pe,Ye,ht,Rt.width,Rt.height,At,Rt.data):W.texSubImage2D(W.TEXTURE_2D,Pe,Ye,ht,Xe,De,At,$t,Rt);Re.pixelStorei(W.UNPACK_ROW_LENGTH,on),Re.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ke),Re.pixelStorei(W.UNPACK_SKIP_PIXELS,Ti),Re.pixelStorei(W.UNPACK_SKIP_ROWS,ln),Re.pixelStorei(W.UNPACK_SKIP_IMAGES,ar),Pe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&W.generateMipmap(je),Re.unbindTexture()},this.initRenderTarget=function(C){Je.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),Re.unbindTexture()},this.resetState=function(){he=0,G=0,j=null,Re.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const Qw=()=>{const s=xe.useRef(null);return xe.useEffect(()=>{var he;const e=s.current;if(!e)return;const t=typeof window<"u"&&((he=window.matchMedia)==null?void 0:he.call(window,"(prefers-reduced-motion: reduce)").matches),r=e.clientWidth||window.innerWidth,o=e.clientHeight||680,l=new bS,u=new oi(42,r/o,.1,100);u.position.set(0,.2,6.4);const h=new Zw({antialias:!0,alpha:!0,powerPreference:"high-performance"});h.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),h.setSize(r,o),e.innerHTML="",e.appendChild(h.domElement),l.add(new ZS(16775149,2.2));const f=new KS(16777215,1.8);f.position.set(4,6,5),l.add(f);const p=new tg(16486972,5.5,18);p.position.set(2.5,1.5,3.5),l.add(p);const g=new tg(16622767,4,18);g.position.set(-3,-1,3),l.add(g);const _=new qa;_.position.set(2.1,0,0),l.add(_);const v=new Pf(1.45,.36,180,32,2,3),E=new Km({color:16628340,emissive:16701354,emissiveIntensity:.22,roughness:.22,metalness:.05,clearcoat:1,clearcoatRoughness:.12,transparent:!0,opacity:.58}),M=new sr(v,E);_.add(M);const N=[{r:.42,x:-2.2,y:1.25,z:-.6,color:16347926,opacity:.35},{r:.26,x:1.9,y:-1.35,z:.4,color:16478597,opacity:.32},{r:.55,x:-4.2,y:-.8,z:-1.8,color:16628340,opacity:.3}],x=[],y=[];N.forEach((G,j)=>{const q=new Nf(G.r,32,32),K=new Km({color:G.color,roughness:.18,clearcoat:.9,transparent:!0,opacity:G.opacity}),O=new sr(q,K);O.position.set(G.x,G.y,G.z),O.userData={baseY:G.y,idx:j},_.add(O),x.push(O),y.push(q,K)});const P=75,R=new Float32Array(P*3);for(let G=0;G<P;G++)R[G*3]=(Math.random()-.5)*12,R[G*3+1]=(Math.random()-.5)*6,R[G*3+2]=(Math.random()-.5)*4;const b=new Mi;b.setAttribute("position",new Dr(R,3));const F=new _0({color:15357964,size:.065,transparent:!0,opacity:.32}),L=new BS(b,F);l.add(L);let S=0,D=0,Y=0;const B=()=>{S=Math.min(1,window.scrollY/Math.max(1,window.innerHeight*1.4))},$=G=>{D=G.clientX/window.innerWidth*2-1,Y=-(G.clientY/window.innerHeight)*2+1},se=()=>{if(!e)return;const G=e.clientWidth||window.innerWidth,j=e.clientHeight||680;u.aspect=G/j,u.updateProjectionMatrix(),h.setSize(G,j)};window.addEventListener("scroll",B,{passive:!0}),window.addEventListener("mousemove",$,{passive:!0}),window.addEventListener("resize",se);const V=new JS;let le=0;const oe=()=>{le=requestAnimationFrame(oe);const G=V.getElapsedTime();t||(_.position.x=2-S*1.8+D*.25,_.position.y=Math.sin(G*.6)*.14-S*.6+Y*.18,M.rotation.y=G*.18+S*1.4,M.rotation.x=G*.11+Y*.2,x.forEach(j=>{const q=j.userData.idx||0;j.position.y=j.userData.baseY+Math.sin(G*.9+q*1.4)*.18}),L.rotation.y=G*.03+D*.08),h.render(l,u)};return oe(),()=>{cancelAnimationFrame(le),window.removeEventListener("scroll",B),window.removeEventListener("mousemove",$),window.removeEventListener("resize",se),v.dispose(),E.dispose(),y.forEach(G=>G.dispose()),b.dispose(),F.dispose(),h.dispose()}},[]),w.jsx("div",{ref:s,className:"absolute inset-0 pointer-events-none overflow-hidden","aria-hidden":"true"})},Wa=[{id:"quantra",name:"Spark Life OS",category:"personal",sourceLabel:"Offline-First Android App",plainBenefit:"Private finance, workouts & wellness — 100% on your phone",description:"An all-in-one personal command centre for daily spending, fitness routines, and wellness tracking. Your data stays strictly on your device with optional Google Drive backup and zero central server.",realOutcome:"Zero Central Server · On-Device Privacy",linkUrl:"https://github.com/SeptaSpark/Quantra-Life-OS",hasLiveTry:!0},{id:"menuza",name:"SeptaMenu",category:"business",sourceLabel:"Digital QR Menu & Catering",plainBenefit:"Turns printed menus into a real flip-book in English & Tamil",description:"Customers scan a table QR code with zero app install, flip through dishes with real photos, build catering banana-leaf quotes, and send neat order requests straight to WhatsApp.",realOutcome:"Printable QR Stickers · WhatsApp Orders",linkUrl:"https://github.com/SeptaSpark/SeptaMenu",hasLiveTry:!0},{id:"eventza",name:"SeptaEvents",category:"business",sourceLabel:"Events & Celebrations",plainBenefit:"3-step instant quote builder for event vendors (EN / தமிழ்)",description:"Built for wedding photographers, decorators, makeup artists & caterers — branded storefront via 1 QR or bio link, 3-step interactive estimate builder, and structured WhatsApp booking inquiries in under 60 seconds.",realOutcome:"3-Step ₹ Quote · WhatsApp Bookings",linkUrl:"https://github.com/SeptaSpark",hasLiveTry:!0}];/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),B0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eT={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tT=xe.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...h},f)=>xe.createElement("svg",{ref:f,...eT,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:B0("lucide",o),...h},[...u.map(([p,g])=>xe.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const en=(s,e)=>{const t=xe.forwardRef(({className:r,...o},l)=>xe.createElement(tT,{ref:l,iconNode:e,className:B0(`lucide-${Jw(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=en("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tg=en("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z0=en("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H0=en("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nT=en("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iT=en("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rT=en("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sT=en("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const es=en("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aT=en("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const G0=en("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oT=en("Droplets",[["path",{d:"M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",key:"1ptgy4"}],["path",{d:"M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",key:"1sl1rz"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ff=en("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lT=en("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cT=en("MessageSquareHeart",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8",key:"1blaws"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V0=en("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uT=en("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dT=en("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=en("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fT=en("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hT=en("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Ag="septaspark_quantra_demo_v1",bg=[{id:"q1",type:"income",title:"Monthly Salary",amount:48e3,category:"Salary"},{id:"q2",type:"expense",title:"Grocery Store",amount:2450,category:"Food"},{id:"q3",type:"expense",title:"Gym Membership",amount:1500,category:"Fitness"},{id:"q4",type:"expense",title:"Electricity Bill",amount:1180,category:"Bills"}],pT=()=>{const[s,e]=xe.useState(()=>{try{const R=localStorage.getItem(Ag);return R?JSON.parse(R):bg}catch{return bg}}),[t,r]=xe.useState(""),[o,l]=xe.useState(""),[u,h]=xe.useState("expense"),[f,p]=xe.useState("Food"),[g,_]=xe.useState(5),[v,E]=xe.useState([{id:"h1",label:"30-min Morning Walk",done:!0},{id:"h2",label:"Log Daily Expenses",done:!0},{id:"h3",label:"Read 20 Minutes",done:!1}]);xe.useEffect(()=>{try{localStorage.setItem(Ag,JSON.stringify(s))}catch{}},[s]);const M=s.filter(R=>R.type==="income").reduce((R,b)=>R+b.amount,0),N=s.filter(R=>R.type==="expense").reduce((R,b)=>R+b.amount,0),x=M-N,y=xe.useMemo(()=>{const R={};return s.filter(b=>b.type==="expense").forEach(b=>{R[b.category]=(R[b.category]||0)+b.amount}),Object.entries(R).sort((b,F)=>F[1]-b[1])},[s]),P=R=>{R.preventDefault();const b=Number(o);!t.trim()||!b||b<=0||(e(F=>[{id:String(Date.now()),type:u,title:t.trim(),amount:Math.round(b),category:f},...F]),r(""),l(""))};return w.jsxs("div",{className:"space-y-5",children:[w.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[w.jsxs("div",{className:"flex items-center gap-2 text-base font-bold text-[#1F1D1B]",children:[w.jsx(gf,{className:"w-4 h-4 text-[#EA580C]"}),w.jsx("span",{children:"Spark Life OS — On-Device Finance & Habit Command Centre"})]}),w.jsx("span",{className:"text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200",children:"Saved locally in browser · Zero server"})]}),w.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[w.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3]",children:[w.jsx("div",{className:"text-[11px] font-bold uppercase text-[#6B5E57]",children:"Net Balance"}),w.jsxs("div",{className:"text-2xl font-extrabold text-[#1F1D1B] tabular-nums",children:["₹",x.toLocaleString("en-IN")]})]}),w.jsxs("div",{className:"p-4 rounded-xl bg-emerald-50/70 border border-emerald-200",children:[w.jsx("div",{className:"text-[11px] font-bold uppercase text-emerald-700",children:"Income"}),w.jsxs("div",{className:"text-2xl font-extrabold text-emerald-800 tabular-nums",children:["₹",M.toLocaleString("en-IN")]})]}),w.jsxs("div",{className:"p-4 rounded-xl bg-orange-50/70 border border-[#F2D5C4]",children:[w.jsx("div",{className:"text-[11px] font-bold uppercase text-[#C2410C]",children:"Spent"}),w.jsxs("div",{className:"text-2xl font-extrabold text-[#EA580C] tabular-nums",children:["₹",N.toLocaleString("en-IN")]})]})]}),w.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4",children:[w.jsxs("div",{className:"lg:col-span-7 space-y-3",children:[w.jsxs("form",{onSubmit:P,className:"grid grid-cols-2 sm:grid-cols-5 gap-2",children:[w.jsxs("select",{value:u,onChange:R=>h(R.target.value),className:"rounded-lg bg-[#FFF9F5] border border-[#EED6C8] px-2.5 py-2 text-xs font-semibold",children:[w.jsx("option",{value:"expense",children:"Expense"}),w.jsx("option",{value:"income",children:"Income"})]}),w.jsx("input",{value:t,onChange:R=>r(R.target.value),placeholder:"Item (e.g. Fuel)",className:"col-span-1 sm:col-span-2 rounded-lg bg-[#FFF9F5] border border-[#EED6C8] px-3 py-2 text-xs"}),w.jsx("input",{type:"number",min:"1",value:o,onChange:R=>l(R.target.value),placeholder:"₹ Amount",className:"rounded-lg bg-[#FFF9F5] border border-[#EED6C8] px-2.5 py-2 text-xs tabular-nums"}),w.jsxs("button",{type:"submit",className:"inline-flex items-center justify-center gap-1 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold py-2 px-3",children:[w.jsx(uT,{className:"w-3.5 h-3.5"})," Add"]})]}),w.jsx("div",{className:"flex flex-wrap gap-1.5",children:["Food","Fitness","Bills","Travel","Salary"].map(R=>w.jsx("button",{type:"button",onClick:()=>p(R),className:`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${f===R?"bg-[#1F1D1B] border-[#1F1D1B] text-white":"bg-white border-[#EED6C8] text-[#5A4D46]"}`,children:R},R))}),w.jsx("div",{className:"space-y-1.5 max-h-52 overflow-y-auto pr-1",children:s.map(R=>w.jsxs("div",{className:"flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] text-xs",children:[w.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[w.jsx("span",{className:`w-2 h-2 rounded-full shrink-0 ${R.type==="income"?"bg-emerald-500":"bg-[#EA580C]"}`}),w.jsx("span",{className:"font-semibold truncate",children:R.title}),w.jsx("span",{className:"text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#EED6C8] text-[#6B5E57]",children:R.category})]}),w.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[w.jsxs("span",{className:`font-bold tabular-nums ${R.type==="income"?"text-emerald-700":"text-[#1F1D1B]"}`,children:[R.type==="income"?"+":"-","₹",R.amount.toLocaleString("en-IN")]}),w.jsx("button",{type:"button","aria-label":"Delete",onClick:()=>e(b=>b.filter(F=>F.id!==R.id)),className:"text-[#9A8B82] hover:text-red-600",children:w.jsx(fT,{className:"w-3.5 h-3.5"})})]})]},R.id))})]}),w.jsxs("div",{className:"lg:col-span-5 space-y-3",children:[w.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] space-y-2.5",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#C2410C]",children:"Spending by Category"}),y.length===0?w.jsx("div",{className:"text-xs text-[#6B5E57]",children:"Add an expense to see live breakdown."}):y.map(([R,b])=>{const F=N?Math.round(b/N*100):0;return w.jsxs("div",{className:"space-y-1",children:[w.jsxs("div",{className:"flex justify-between text-xs font-semibold",children:[w.jsx("span",{children:R}),w.jsxs("span",{className:"tabular-nums",children:["₹",b.toLocaleString("en-IN")," (",F,"%)"]})]}),w.jsx("div",{className:"h-2 rounded-full bg-[#F5E6DC] overflow-hidden",children:w.jsx("div",{className:"h-full bg-[#EA580C] rounded-full",style:{width:`${F}%`}})})]},R)})]}),w.jsxs("div",{className:"p-4 rounded-xl bg-white border border-[#F2DFD3] space-y-2.5",children:[w.jsxs("div",{className:"flex items-center justify-between text-xs font-bold",children:[w.jsxs("span",{className:"inline-flex items-center gap-1.5 text-[#1F1D1B]",children:[w.jsx(oT,{className:"w-3.5 h-3.5 text-sky-600"})," Water: ",g," / 8 glasses"]}),w.jsx("button",{type:"button",onClick:()=>_(R=>R>=8?0:R+1),className:"text-[11px] font-bold text-[#EA580C] hover:underline",children:g>=8?"Reset":"+1 Glass"})]}),w.jsx("div",{className:"space-y-1.5 pt-1 border-t border-[#F5E6DC]",children:v.map(R=>w.jsxs("button",{type:"button",onClick:()=>E(b=>b.map(F=>F.id===R.id?{...F,done:!F.done}:F)),className:"w-full flex items-center gap-2 text-xs text-left",children:[w.jsx("span",{className:`w-4 h-4 rounded flex items-center justify-center border ${R.done?"bg-emerald-600 border-emerald-600 text-white":"border-[#D9C7BB]"}`,children:R.done&&w.jsx(nT,{className:"w-3 h-3"})}),w.jsx("span",{className:R.done?"line-through text-[#8D7F76]":"font-medium text-[#1F1D1B]",children:R.label})]},R.id))})]})]})]})]})},Xa=[{titleEn:"Tiffin & Breakfast",titleTa:"காலை உணவு",items:[{id:"m1",nameEn:"Ghee Roast Dosa",nameTa:"நெய் ரோஸ்ட் தோசை",desc:"Crisp fermented crepe with sambar & 3 chutneys",price:120},{id:"m2",nameEn:"Podi Idli (3 pcs)",nameTa:"பொடி இட்லி",desc:"Mini steamed idlis tossed in sesame spice podi",price:95},{id:"m3",nameEn:"Ven Pongal & Vadai",nameTa:"வெண் பொங்கல் & வடை",desc:"Pepper-cumin ghee pongal with crisp medu vadai",price:110}]},{titleEn:"Biryani & Mains",titleTa:"பிரியாணி & உணவு",items:[{id:"m4",nameEn:"Chicken Dum Biryani",nameTa:"சிக்கன் தம் பிரியாணி",desc:"Seeraga samba rice with raita & brinjal gravy",price:240},{id:"m5",nameEn:"Kothu Parotta",nameTa:"கொத்து பரோட்டா",desc:"Minced parotta griddled with salna & spices",price:170},{id:"m6",nameEn:"Paneer Butter Masala",nameTa:"பன்னீர் பட்டர் மசாலா",desc:"Creamy tomato gravy served with 2 butter naan",price:210}]},{titleEn:"Drinks & Desserts",titleTa:"பானங்கள் & இனிப்பு",items:[{id:"m7",nameEn:"Madras Filter Coffee",nameTa:"ஃபில்டர் காபி",desc:"Brass davara tumbler, fresh decoction",price:45},{id:"m8",nameEn:"Jigarthanda",nameTa:"ஜிகர்தண்டா",desc:"Chilled Madurai almond-gum dessert drink",price:115},{id:"m9",nameEn:"Elaneer Payasam",nameTa:"இளநீர் பாயாசம்",desc:"Silky tender-coconut sweet pudding",price:130}]}],mT=()=>{const[s,e]=xe.useState("en"),[t,r]=xe.useState(0),[o,l]=xe.useState("T04"),[u,h]=xe.useState({m1:1,m7:2}),p=xe.useMemo(()=>Xa.flatMap(M=>M.items),[]).filter(M=>(u[M.id]||0)>0),g=p.reduce((M,N)=>M+N.price*(u[N.id]||0),0),_=[`Hello Marina Spice Kitchen (Table ${o}),`,"Order request from SeptaMenu QR Menu:",...p.map(M=>`• ${u[M.id]}x ${M.nameEn} — ₹${M.price*(u[M.id]||0)}`),`Subtotal: ₹${g}`].join(`
`),v=Xa[t],E=(M,N)=>{h(x=>{const y=Math.max(0,(x[M]||0)+N);return{...x,[M]:y}})};return w.jsxs("div",{className:"space-y-4",children:[w.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[w.jsxs("div",{className:"flex items-center gap-2 text-base font-bold text-[#1F1D1B]",children:[w.jsx(z0,{className:"w-4 h-4 text-[#EA580C]"}),w.jsx("span",{children:"SeptaMenu — Live Bilingual Flip-Book QR Menu"})]}),w.jsxs("div",{className:"flex items-center gap-2",children:[w.jsxs("select",{value:o,onChange:M=>l(M.target.value),className:"rounded-full bg-[#FFF9F5] border border-[#EED6C8] px-3 py-1 text-xs font-bold",children:[w.jsx("option",{value:"T01",children:"Table T01"}),w.jsx("option",{value:"T04",children:"Table T04"}),w.jsx("option",{value:"T08",children:"Table T08"}),w.jsx("option",{value:"PARCEL",children:"Parcel"})]}),w.jsxs("div",{className:"inline-flex rounded-full border border-[#EED6C8] bg-[#FFF9F5] p-0.5 text-xs font-bold",children:[w.jsx("button",{type:"button",onClick:()=>e("en"),className:`px-3 py-1 rounded-full ${s==="en"?"bg-[#1F1D1B] text-white":"text-[#5A4D46]"}`,children:"EN"}),w.jsx("button",{type:"button",onClick:()=>e("ta"),className:`px-3 py-1 rounded-full ${s==="ta"?"bg-[#1F1D1B] text-white":"text-[#5A4D46]"}`,children:"தமிழ்"})]})]})]}),w.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",children:[w.jsxs("div",{className:"lg:col-span-7 rounded-2xl overflow-hidden border-2 border-[#C69D4C]/60 shadow-lg bg-[#FBF7EF]",children:[w.jsxs("div",{className:"bg-[#4D1626] text-white px-5 py-3.5 flex items-center justify-between border-b-2 border-[#C69D4C]",children:[w.jsxs("div",{children:[w.jsxs("div",{className:"text-[10px] uppercase tracking-[0.14em] text-[#EAD4A1] font-semibold",children:["Marina Spice Kitchen · ",o]}),w.jsx("div",{className:"font-serif text-lg font-bold",children:s==="ta"?v.titleTa:v.titleEn})]}),w.jsxs("span",{className:"text-xs font-semibold text-[#EAD4A1]",children:["Page ",t+1," / ",Xa.length]})]}),w.jsx("div",{className:"p-4 space-y-3",children:v.items.map(M=>{const N=u[M.id]||0;return w.jsxs("div",{className:"flex items-start justify-between gap-3 pb-3 border-b border-[#E4D8C3] last:border-none last:pb-0",children:[w.jsxs("div",{children:[w.jsx("div",{className:"font-bold text-sm text-[#221C18]",children:s==="ta"?M.nameTa:M.nameEn}),w.jsx("div",{className:"text-xs text-[#6C6158] mt-0.5",children:M.desc})]}),w.jsxs("div",{className:"text-right shrink-0 space-y-1.5",children:[w.jsxs("div",{className:"font-bold text-sm text-[#4D1626] tabular-nums",children:["₹",M.price]}),N>0?w.jsxs("div",{className:"inline-flex items-center border border-[#4D1626] rounded-md overflow-hidden text-xs font-bold",children:[w.jsx("button",{type:"button",onClick:()=>E(M.id,-1),className:"w-6 h-6 bg-[#4D1626] text-white",children:"-"}),w.jsx("span",{className:"px-2 tabular-nums text-[#221C18]",children:N}),w.jsx("button",{type:"button",onClick:()=>E(M.id,1),className:"w-6 h-6 bg-[#4D1626] text-white",children:"+"})]}):w.jsx("button",{type:"button",onClick:()=>E(M.id,1),className:"px-2.5 py-1 rounded-md border border-[#4D1626] text-[#4D1626] hover:bg-[#4D1626] hover:text-white text-[11px] font-bold",children:s==="ta"?"+ சேர்":"+ Add"})]})]},M.id)})}),w.jsxs("div",{className:"bg-[#F3EBDC] px-4 py-2.5 flex items-center justify-between border-t border-[#E4D8C3]",children:[w.jsxs("button",{type:"button",disabled:t===0,onClick:()=>r(M=>Math.max(0,M-1)),className:"inline-flex items-center gap-1 text-xs font-bold text-[#4D1626] disabled:opacity-35",children:[w.jsx(iT,{className:"w-4 h-4"})," Prev Page"]}),w.jsxs("button",{type:"button",disabled:t===Xa.length-1,onClick:()=>r(M=>Math.min(Xa.length-1,M+1)),className:"inline-flex items-center gap-1 text-xs font-bold text-[#4D1626] disabled:opacity-35",children:["Next Page ",w.jsx(rT,{className:"w-4 h-4"})]})]})]}),w.jsxs("div",{className:"lg:col-span-5 p-4 rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] space-y-3",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:"Live WhatsApp Order Preview"}),p.length===0?w.jsx("div",{className:"text-xs text-[#6B5E57] py-4",children:"Tap “+ Add” on any dish to build a table order."}):w.jsxs("div",{className:"space-y-1.5 text-xs",children:[p.map(M=>w.jsxs("div",{className:"flex justify-between",children:[w.jsxs("span",{children:[u[M.id],"x ",s==="ta"?M.nameTa:M.nameEn]}),w.jsxs("strong",{className:"tabular-nums",children:["₹",M.price*(u[M.id]||0)]})]},M.id)),w.jsxs("div",{className:"pt-2 mt-2 border-t border-[#EED6C8] flex justify-between text-sm font-extrabold",children:[w.jsx("span",{children:"Subtotal"}),w.jsxs("span",{className:"text-[#EA580C] tabular-nums",children:["₹",g]})]})]}),w.jsxs("a",{href:`https://wa.me/?text=${encodeURIComponent(_)}`,target:"_blank",rel:"noreferrer",className:`w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-xs font-bold transition-colors ${p.length?"bg-emerald-600 hover:bg-emerald-700 text-white":"bg-neutral-200 text-neutral-500 pointer-events-none"}`,children:[w.jsx(Ff,{className:"w-3.5 h-3.5"})," Test Send on WhatsApp"]})]})]})]})},gT=["Wedding","Reception","Engagement","Corporate Event"],Sd=[{id:"ess",name:"Essential",price:25e3,desc:"Candid photo + traditional highlights"},{id:"sig",name:"Signature",price:48e3,desc:"Photo + cinematic video + printed album"},{id:"grd",name:"Grand",price:82e3,desc:"Full 2-day team, drone & express reel"}],Cg=[{id:"drone",label:"Drone Coverage",price:12e3},{id:"prewed",label:"Pre-Wedding Shoot",price:18e3},{id:"reel",label:"Same-Day Highlight Reel",price:8500},{id:"album",label:"Extra Hardcover Album",price:7e3}],xT=()=>{const[s,e]=xe.useState(1),[t,r]=xe.useState("Wedding"),[o,l]=xe.useState("2027-02-14"),[u,h]=xe.useState(250),[f,p]=xe.useState("sig"),[g,_]=xe.useState(["drone"]),[v,E]=xe.useState(!1),M=Sd.find(b=>b.id===f)||Sd[1],N=Cg.filter(b=>g.includes(b.id)),x=M.price+N.reduce((b,F)=>b+F.price,0),y=b=>_(F=>F.includes(b)?F.filter(L=>L!==b):[...F,b]),P=["SeptaEvents Instant Estimate",`Event: ${t} (${o}) • ~${u} guests`,`Package: ${M.name} — ₹${M.price.toLocaleString("en-IN")}`,...N.map(b=>`Add-on: ${b.label} — ₹${b.price.toLocaleString("en-IN")}`),`Estimated Total: ₹${x.toLocaleString("en-IN")}`].join(`
`),R=async()=>{var b;await((b=navigator.clipboard)==null?void 0:b.writeText(P).catch(()=>{})),E(!0),setTimeout(()=>E(!1),1800)};return w.jsxs("div",{className:"space-y-4",children:[w.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[w.jsxs("div",{className:"flex items-center gap-2 text-base font-bold text-[#1F1D1B]",children:[w.jsx(H0,{className:"w-4 h-4 text-[#EA580C]"}),w.jsx("span",{children:"SeptaEvents — 3-Step Instant Estimate Builder"})]}),w.jsx("div",{className:"flex items-center gap-1.5 text-xs font-bold",children:[1,2,3].map(b=>w.jsxs("button",{type:"button",onClick:()=>e(b),className:`px-3 py-1 rounded-full border ${s===b?"bg-[#EA580C] border-[#EA580C] text-white":"bg-[#FFF9F5] border-[#EED6C8] text-[#5A4D46]"}`,children:["Step ",b]},b))})]}),w.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-4 items-start",children:[w.jsxs("div",{className:"lg:col-span-7 p-4 rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] space-y-4",children:[s===1&&w.jsxs("div",{className:"space-y-3",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#C2410C]",children:"1. Event Type, Date & Guest Count"}),w.jsx("div",{className:"flex flex-wrap gap-2",children:gT.map(b=>w.jsx("button",{type:"button",onClick:()=>r(b),className:`px-3.5 py-2 rounded-full text-xs font-bold border ${t===b?"bg-[#1F1D1B] border-[#1F1D1B] text-white":"bg-white border-[#EED6C8] text-[#5A4D46]"}`,children:b},b))}),w.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1",children:[w.jsxs("label",{className:"text-xs font-semibold text-[#5A4D46] space-y-1",children:[w.jsx("span",{children:"Event Date"}),w.jsx("input",{type:"date",value:o,onChange:b=>l(b.target.value),className:"w-full rounded-lg bg-white border border-[#EED6C8] px-3 py-2 text-xs"})]}),w.jsxs("label",{className:"text-xs font-semibold text-[#5A4D46] space-y-1",children:[w.jsxs("span",{children:["Expected Guests: ",w.jsx("strong",{className:"text-[#EA580C]",children:u})]}),w.jsx("input",{type:"range",min:50,max:800,step:25,value:u,onChange:b=>h(Number(b.target.value)),className:"w-full accent-[#EA580C] mt-2"})]})]}),w.jsx("button",{type:"button",onClick:()=>e(2),className:"px-5 py-2 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold",children:"Next: Choose Package →"})]}),s===2&&w.jsxs("div",{className:"space-y-3",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#C2410C]",children:"2. Select Package & Optional Add-Ons"}),w.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2",children:Sd.map(b=>w.jsxs("button",{type:"button",onClick:()=>p(b.id),className:`p-3 rounded-xl text-left border transition-colors ${f===b.id?"bg-[#EA580C] border-[#EA580C] text-white":"bg-white border-[#EED6C8] text-[#1F1D1B]"}`,children:[w.jsx("div",{className:"font-bold text-xs",children:b.name}),w.jsxs("div",{className:"text-sm font-extrabold tabular-nums mt-0.5",children:["₹",b.price.toLocaleString("en-IN")]}),w.jsx("div",{className:`text-[10.5px] mt-1 ${f===b.id?"text-orange-100":"text-[#6B5E57]"}`,children:b.desc})]},b.id))}),w.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1",children:Cg.map(b=>{const F=g.includes(b.id);return w.jsxs("button",{type:"button",onClick:()=>y(b.id),className:`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold border ${F?"bg-emerald-50 border-emerald-300 text-emerald-900":"bg-white border-[#EED6C8] text-[#5A4D46]"}`,children:[w.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[F&&w.jsx(es,{className:"w-3.5 h-3.5 text-emerald-600"}),b.label]}),w.jsxs("span",{className:"tabular-nums",children:["+₹",b.price.toLocaleString("en-IN")]})]},b.id)})}),w.jsxs("div",{className:"flex gap-2",children:[w.jsx("button",{type:"button",onClick:()=>e(1),className:"px-4 py-2 rounded-full bg-white border border-[#EED6C8] text-xs font-bold",children:"← Back"}),w.jsx("button",{type:"button",onClick:()=>e(3),className:"px-5 py-2 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold",children:"Next: Review ₹ Quote →"})]})]}),s===3&&w.jsxs("div",{className:"space-y-3",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#C2410C]",children:"3. Ready to Share With Family or Send on WhatsApp"}),w.jsx("pre",{className:"p-3.5 rounded-xl bg-white border border-[#EED6C8] text-xs font-mono whitespace-pre-wrap text-[#1F1D1B]",children:P}),w.jsxs("div",{className:"flex flex-wrap gap-2",children:[w.jsxs("button",{type:"button",onClick:R,className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1F1D1B] text-white text-xs font-bold",children:[w.jsx(G0,{className:"w-3.5 h-3.5"})," ",v?"Copied!":"Copy Quote"]}),w.jsxs("a",{href:`https://wa.me/?text=${encodeURIComponent(P)}`,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold",children:[w.jsx(Ff,{className:"w-3.5 h-3.5"})," Send via WhatsApp"]}),w.jsx("button",{type:"button",onClick:()=>e(1),className:"px-4 py-2 rounded-full bg-white border border-[#EED6C8] text-xs font-bold",children:"Start Over"})]})]})]}),w.jsxs("div",{className:"lg:col-span-5 p-4 rounded-2xl bg-white border border-[#F2D5C4] space-y-2.5",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:"Live Estimate"}),w.jsxs("div",{className:"text-xs text-[#5A4D46]",children:[w.jsx("strong",{children:t})," · ",o," · ~",u," guests"]}),w.jsxs("div",{className:"pt-2 border-t border-[#F5E6DC] space-y-1.5 text-xs",children:[w.jsxs("div",{className:"flex justify-between",children:[w.jsxs("span",{children:[M.name," Package"]}),w.jsxs("strong",{className:"tabular-nums",children:["₹",M.price.toLocaleString("en-IN")]})]}),N.map(b=>w.jsxs("div",{className:"flex justify-between text-[#5A4D46]",children:[w.jsxs("span",{children:["+ ",b.label]}),w.jsxs("span",{className:"tabular-nums",children:["₹",b.price.toLocaleString("en-IN")]})]},b.id))]}),w.jsxs("div",{className:"pt-2 mt-2 border-t border-[#EED6C8] flex items-baseline justify-between",children:[w.jsx("span",{className:"text-xs font-bold uppercase text-[#5A4D46]",children:"Total Quote"}),w.jsxs("span",{className:"text-2xl font-extrabold text-[#EA580C] tabular-nums",children:["₹",x.toLocaleString("en-IN")]})]}),w.jsx("div",{className:"text-[11px] text-[#6B5E57]",children:"Sample vendor pricing — each SeptaEvents vendor enters their own packages & WhatsApp number."})]})]})]})},vT=({slug:s,name:e,onRequestSimilar:t})=>{const r=s.toLowerCase();return w.jsxs("div",{className:"rounded-2xl border border-[#F2D5C4] bg-white p-5 sm:p-7 space-y-4 shadow-sm text-[#1F1D1B]",children:[w.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-[#F5E6DC]",children:[w.jsxs("div",{className:"flex items-center gap-2 text-[#EA580C] text-xs font-bold uppercase tracking-wider",children:[w.jsx(V0,{className:"w-4 h-4"}),w.jsxs("span",{children:["Working Live Demo · ",e]})]}),t&&w.jsx("button",{type:"button",onClick:()=>t(e),className:"text-xs font-bold text-[#EA580C] hover:underline",children:"Want this for your business? Request Preview →"})]}),r.includes("quantra")?w.jsx(pT,{}):r.includes("menuza")?w.jsx(mT,{}):w.jsx(xT,{})]})},$a="septasparktechnology@gmail.com",_T=`https://formsubmit.co/ajax/${$a}`,ST=({presetScope:s,presetMessage:e})=>{const[t,r]=xe.useState(""),[o,l]=xe.useState(""),[u,h]=xe.useState(""),[f,p]=xe.useState("SeptaMenu — Digital Flip-Book Menu"),[g,_]=xe.useState(""),[v,E]=xe.useState("idle"),[M,N]=xe.useState(""),[x,y]=xe.useState(!1);xe.useEffect(()=>{s&&p(s),e&&_(e)},[s,e]);const P=()=>`[SeptaSpark Inquiry] ${f} — ${u||t||"New Client"}`,R=()=>[`Name: ${t||"N/A"}`,`Reply Email: ${o||"N/A"}`,`Business / Event: ${u||"N/A"}`,`Product: ${f}`,"","Details:",g||"(No additional notes provided)"].join(`
`),b=`mailto:${$a}?subject=${encodeURIComponent(P())}&body=${encodeURIComponent(R())}`,F=`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent($a)}&su=${encodeURIComponent(P())}&body=${encodeURIComponent(R())}`,L=async D=>{D.preventDefault(),E("sending"),N("");try{(await fetch(_T,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({name:t,email:o,company:u,scope:f,message:g,_subject:P()})})).ok?E("sent"):(E("error"),N("Replace TARGET_GMAIL in GmailInquiryConnector.tsx with your real SeptaSpark email to activate direct sending."))}catch{E("error"),N("Direct send requires replacing TARGET_GMAIL with your real email address. You can also copy the message below.")}},S=async()=>{await navigator.clipboard.writeText(`To: ${$a}
Subject: ${P()}

${R()}`),y(!0),setTimeout(()=>y(!1),2e3)};return v==="sent"?w.jsxs("div",{className:"p-8 rounded-2xl bg-white border border-[#F2D5C4] shadow-md space-y-4",children:[w.jsxs("div",{className:"inline-flex items-center gap-2 text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full text-xs font-bold uppercase",children:[w.jsx(es,{className:"w-4 h-4"}),w.jsx("span",{children:"Inquiry Sent"})]}),w.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:"Thanks for reaching out!"}),w.jsx("p",{className:"text-sm text-[#5A4D46]",children:"We'll reply with a tailored preview plan shortly."}),w.jsx("button",{type:"button",onClick:()=>E("idle"),className:"px-4 py-2 text-xs font-bold uppercase tracking-wider border border-[#EED6C8] rounded-full hover:bg-[#EA580C] hover:text-white transition-colors",children:"Send Another Inquiry"})]}):w.jsx("div",{className:"p-6 sm:p-8 rounded-2xl bg-white border border-[#F2D5C4] space-y-5 shadow-lg shadow-orange-950/5",children:w.jsxs("form",{onSubmit:L,className:"space-y-5",children:[w.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-2 border-b border-neutral-200 pb-4",children:[w.jsxs("div",{className:"flex items-center gap-2",children:[w.jsx(lT,{className:"w-4 h-4 text-[#EA580C]"}),w.jsxs("span",{className:"text-xs font-mono font-bold uppercase tracking-wider text-[#1F1D1B]",children:["Direct Inquiry → ",$a]})]}),w.jsx("span",{className:"text-[11px] font-mono text-[#6B5E57]",children:"Direct Inbox + Gmail Web Ready"})]}),w.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[w.jsxs("label",{className:"block space-y-1",children:[w.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Your Name *"}),w.jsx("input",{required:!0,value:t,onChange:D=>r(D.target.value),placeholder:"Arun Kumar",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),w.jsxs("label",{className:"block space-y-1",children:[w.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Email *"}),w.jsx("input",{required:!0,type:"email",value:o,onChange:D=>l(D.target.value),placeholder:"you@example.com",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]})]}),w.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4",children:[w.jsxs("label",{className:"block space-y-1",children:[w.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Business / Event"}),w.jsx("input",{value:u,onChange:D=>h(D.target.value),placeholder:"Cafe / Event Name",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),w.jsxs("label",{className:"block space-y-1",children:[w.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Product"}),w.jsxs("select",{value:f,onChange:D=>p(D.target.value),className:"w-full px-3 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]",children:[w.jsx("option",{children:"SeptaMenu — Digital Flip-Book Menu"}),w.jsx("option",{children:"Spark Life OS — Private Android App"}),w.jsx("option",{children:"SeptaEvents — Digital Event Booklet"})]})]})]}),w.jsxs("label",{className:"block space-y-1",children:[w.jsx("span",{className:"text-xs font-bold uppercase tracking-wide text-[#5A4D46]",children:"Project Details *"}),w.jsx("textarea",{required:!0,rows:4,value:g,onChange:D=>_(D.target.value),placeholder:"Tell us about your menu, app needs, or upcoming event...",className:"w-full px-3.5 py-2.5 rounded-lg border border-[#EED6C8] bg-[#FFF9F5] text-sm text-[#1F1D1B] focus:outline-none focus:border-[#EA580C]"})]}),v==="error"&&w.jsxs("div",{className:"p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2 text-xs text-amber-900",children:[w.jsx(sT,{className:"w-4 h-4 shrink-0 mt-0.5 text-amber-700"}),w.jsx("span",{children:M})]}),w.jsxs("div",{className:"flex flex-wrap items-center gap-2.5 pt-1",children:[w.jsxs("button",{type:"submit",disabled:v==="sending",className:"inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold transition-colors disabled:opacity-60",children:[w.jsx(dT,{className:"w-4 h-4"}),w.jsx("span",{children:v==="sending"?"Sending...":"Send Inquiry Now"})]}),w.jsxs("a",{href:F,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:[w.jsx(Ff,{className:"w-3.5 h-3.5"}),w.jsx("span",{children:"Gmail Web"})]}),w.jsx("a",{href:b,className:"inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C] text-xs font-bold transition-colors",children:w.jsx("span",{children:"Mail App"})}),w.jsxs("button",{type:"button",onClick:S,className:"inline-flex items-center gap-1.5 px-3.5 py-3 rounded-full border border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C] text-xs font-bold transition-colors",children:[w.jsx(G0,{className:"w-3.5 h-3.5"}),w.jsx("span",{children:x?"Copied!":"Copy Brief"})]})]})]})})},yd=[{id:"menuza",label:"Customers pinch-zoom a heavy PDF menu or price list on phones",demoId:"menuza",scope:"SeptaMenu — Digital Flip-Book Menu",timeline:"Live phone preview first · Zero app install",reply:"SeptaMenu turns your printed menu into a tactile burgundy-and-gold flip-book in English and Tamil, complete with printable QR table standees and 1-tap WhatsApp order requests."},{id:"quantra",label:"I want to track money, workouts & habits without cloud servers",demoId:"quantra",scope:"Spark Life OS — Private Android App",timeline:"100% on-device · Optional Google Drive backup",reply:"Spark Life OS keeps your personal finances, workouts, and wellness data strictly on your phone with zero central server, zero ads, and optional private backup."},{id:"eventza",label:"Guests keep losing event schedules, venue pins & menus in PDFs",demoId:"eventza",scope:"SeptaEvents — Digital Event Booklet",timeline:"1 QR scan · Instant updates",reply:"SeptaEvents brings every event detail—schedules, Google Maps pins, meal options, and catering estimates—into one calm mobile booklet guests open with a single scan."}],yT=[{step:"01 · Live Working Proof First",title:"Inspect Before Committing",detail:"For menus, catalogs, or event booklets, we build a working preview tailored to your name and content so you test it right on your phone first."},{step:"02 · Privacy-First Design",title:"Zero Unnecessary Accounts",detail:"Customers scan and browse with no app download, and personal apps like Spark Life OS store everything strictly on your own device."},{step:"03 · Built for Everyday Use",title:"Simple, Calm & Bilingual",detail:"Clear navigation, English & Tamil support where needed, printable QR standees, and plain-English handover with zero jargon."}],Qi=({children:s,delay:e=0,className:t="",id:r})=>{const o=xe.useRef(null),[l,u]=xe.useState(!1);return xe.useEffect(()=>{const h=o.current;if(!h)return;const f=new IntersectionObserver(p=>{var g;(g=p[0])!=null&&g.isIntersecting&&(u(!0),f.disconnect())},{threshold:.1});return f.observe(h),()=>f.disconnect()},[]),w.jsx("div",{id:r,ref:o,style:{transitionDelay:`${e}ms`},className:`transition-all duration-700 ease-out ${l?"opacity-100 translate-y-0 scale-100":"opacity-0 translate-y-7 scale-[0.98]"} ${t}`,children:s})},MT=()=>{const[s,e]=xe.useState("all"),[t,r]=xe.useState("quantra"),[o,l]=xe.useState("menuza"),[u,h]=xe.useState(null),[f,p]=xe.useState(void 0),[g,_]=xe.useState(void 0),[v,E]=xe.useState(0);xe.useEffect(()=>{const R=()=>{const b=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);E(Math.round(window.scrollY/b*100))};return window.addEventListener("scroll",R,{passive:!0}),()=>window.removeEventListener("scroll",R)},[]);const M=s==="all"?Wa:Wa.filter(R=>R.category===s),N=Wa.find(R=>R.id===t)||Wa[0],x=R=>{var b;h(null),r(R),(b=document.getElementById("live-demo"))==null||b.scrollIntoView({behavior:"smooth"})},y=R=>{var b;h(null),p(R.toLowerCase().includes("quantra")?"Spark Life OS — Private Android App":R.toLowerCase().includes("eventza")?"SeptaEvents — Digital Event Booklet":"SeptaMenu — Digital Flip-Book Menu"),_(`Hi SeptaSpark team — I saw "${R}" and would like to try a preview.`),(b=document.getElementById("contact"))==null||b.scrollIntoView({behavior:"smooth"})},P=R=>{var b;(b=document.getElementById(R))==null||b.scrollIntoView({behavior:"smooth"})};return w.jsxs("div",{className:"min-h-screen bg-[#FFF3EB] text-[#1F1D1B] font-sans selection:bg-[#EA580C] selection:text-white",children:[w.jsx("div",{className:"fixed top-0 left-0 right-0 h-1 z-50 bg-[#FCE2D2]",children:w.jsx("div",{className:"h-full bg-gradient-to-r from-[#EA580C] to-[#FB7185] transition-[width] duration-75",style:{width:`${v}%`}})}),w.jsx("header",{className:"sticky top-0 z-40 bg-[#FFF3EB]/85 backdrop-blur-md border-b border-[#F2D8C7]",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4",children:[w.jsxs("button",{type:"button",onClick:()=>P("top"),className:"flex items-center gap-2.5 font-extrabold text-lg tracking-tight text-[#1F1D1B]",children:[w.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark logo",className:"w-8 h-8 rounded-xl object-cover object-center bg-[#090d16] shadow-sm border border-[#EED6C8]"}),w.jsx("span",{children:"SeptaSpark Technologies"})]}),w.jsxs("nav",{className:"hidden md:flex items-center gap-7 text-sm font-medium text-[#5A4D46]",children:[w.jsx("button",{type:"button",onClick:()=>P("services"),className:"hover:text-[#EA580C] transition-colors",children:"What We Build"}),w.jsx("button",{type:"button",onClick:()=>P("showcase"),className:"hover:text-[#EA580C] transition-colors",children:"Our 3 Products"}),w.jsx("button",{type:"button",onClick:()=>P("live-demo"),className:"hover:text-[#EA580C] transition-colors",children:"Try Live Demos"}),w.jsx("button",{type:"button",onClick:()=>P("process"),className:"hover:text-[#EA580C] transition-colors",children:"How We Work"})]}),w.jsx("div",{className:"flex items-center gap-2.5",children:w.jsx("button",{type:"button",onClick:()=>P("contact"),className:"px-4 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs sm:text-sm font-semibold transition-colors shadow-sm",children:"Get a Free Demo"})})]})}),w.jsxs("section",{id:"top",className:"relative overflow-hidden bg-[#FFF3EB]",children:[w.jsx(Qw,{}),w.jsx("div",{className:"relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28",children:w.jsxs("div",{className:"max-w-2xl space-y-6",children:[w.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur border border-[#F2D5C4] text-xs font-semibold text-[#C2410C] shadow-sm",children:[w.jsx("span",{className:"w-2 h-2 rounded-full bg-[#EA580C] animate-pulse"}),w.jsx("span",{children:"SeptaSpark Technologies · Spark Life OS · SeptaMenu · SeptaEvents"})]}),w.jsx("h1",{className:"text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#1F1D1B]",children:"Empowering a Smarter World with Calm Software."}),w.jsxs("p",{className:"text-lg sm:text-xl text-[#5A4D46] leading-relaxed",children:["Practical, privacy-first apps built for real life: offline personal finance, tactile bilingual QR menus, and seamless digital event booklets."," ",w.jsx("strong",{className:"text-[#1F1D1B]",children:"Inspect a working preview before you commit."})]}),w.jsxs("div",{className:"flex flex-wrap items-center gap-3.5 pt-2",children:[w.jsxs("button",{type:"button",onClick:()=>P("contact"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-bold shadow-md shadow-orange-500/20 transition-all hover:-translate-y-0.5",children:[w.jsx("span",{children:"Request a Custom Preview"}),w.jsx(wg,{className:"w-4 h-4"})]}),w.jsxs("button",{type:"button",onClick:()=>P("showcase"),className:"inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-[#EED6C8] text-[#1F1D1B] text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5",children:[w.jsx(V0,{className:"w-4 h-4 text-[#EA580C]"}),w.jsx("span",{children:"Explore Real Examples"})]})]}),w.jsxs("div",{className:"pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6B5E57]",children:[w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," Working preview before payment"]}),w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," Plain-English handover & support"]}),w.jsxs("span",{className:"flex items-center gap-1.5",children:[w.jsx(es,{className:"w-4 h-4 text-[#EA580C]"})," 100% transparent code & ownership"]})]})]})})]}),w.jsx("section",{id:"services",className:"bg-white border-y border-[#F2E4DA] py-20",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[w.jsx(Qi,{className:"rounded-3xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 sm:p-8 shadow-sm",children:w.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",children:[w.jsxs("div",{className:"lg:col-span-6 space-y-4",children:[w.jsxs("div",{className:"inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:[w.jsx(aT,{className:"w-4 h-4"}),w.jsx("span",{children:"Interactive Fit Finder · 30 Seconds"})]}),w.jsx("h2",{className:"text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1F1D1B]",children:"What are you trying to solve right now?"}),w.jsx("div",{className:"space-y-2",children:yd.map(R=>w.jsxs("button",{type:"button",onClick:()=>l(R.id),className:`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold border transition-all flex items-center justify-between gap-2 ${o===R.id?"bg-[#EA580C] border-[#EA580C] text-white shadow-sm":"bg-white border-[#EED6C8] text-[#1F1D1B] hover:border-[#EA580C]"}`,children:[w.jsx("span",{children:R.label}),w.jsx(wg,{className:"w-4 h-4 shrink-0"})]},R.id))})]}),(()=>{const R=yd.find(b=>b.id===o)||yd[0];return w.jsxs("div",{className:"lg:col-span-6 rounded-2xl bg-white border border-[#F2D5C4] p-6 space-y-4 shadow-sm",children:[w.jsxs("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:["Recommended Approach • ",R.timeline]}),w.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:R.scope}),w.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:R.reply}),w.jsxs("div",{className:"flex flex-wrap gap-3 pt-2",children:[w.jsx("button",{type:"button",onClick:()=>x(R.demoId),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Matching Demo"}),w.jsx("button",{type:"button",onClick:()=>{p(R.scope),_(`Hi SeptaSpark team — we selected "${R.label}" and would like a preview.`),P("contact")},className:"px-5 py-2.5 rounded-full bg-[#1F1D1B] hover:bg-[#EA580C] text-white text-xs font-bold transition-colors",children:"Ask Our Team →"})]})]})})()]})}),w.jsxs("div",{children:[w.jsxs(Qi,{className:"max-w-2xl mb-10 space-y-2",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"What We Can Build For You"}),w.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Simple, reliable solutions for everyday business bottlenecks."})]}),w.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:[{id:"quantra",icon:gf,title:"Spark Life OS",text:"Offline-first Android companion for personal finance, workouts, and wellness—100% private on your phone with optional Drive backup."},{id:"menuza",icon:z0,title:"SeptaMenu",text:"Bilingual EN/TA flip-book QR menu for restaurants & cafes with printable table stickers, card scanning, and WhatsApp order requests."},{id:"eventza",icon:H0,title:"SeptaEvents",text:"Digital event & wedding booklet bringing schedules, venue pins, meal menus, and guest updates into one clean QR scan."}].map((R,b)=>w.jsx(Qi,{delay:b*100,children:w.jsxs("div",{onClick:()=>x(R.id),className:"cursor-pointer h-full rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-7 space-y-3 hover:shadow-md hover:border-[#EA580C]/50 transition-all",children:[w.jsx("div",{className:"w-11 h-11 rounded-xl bg-[#FFE8D9] text-[#EA580C] flex items-center justify-center",children:w.jsx(R.icon,{className:"w-5 h-5"})}),w.jsx("h3",{className:"text-xl font-bold text-[#1F1D1B]",children:R.title}),w.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:R.text}),w.jsx("div",{className:"pt-2 text-xs font-bold text-[#EA580C]",children:"Try Interactive Example →"})]})},R.title))})]})]})}),w.jsx("section",{id:"showcase",className:"bg-[#FFF3EB] py-20",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-10",children:[w.jsxs(Qi,{className:"flex flex-wrap items-end justify-between gap-4",children:[w.jsxs("div",{className:"max-w-xl space-y-2",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C]",children:"January 2027 Launch Lineup"}),w.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight",children:"Three flagship builds—ready to explore."})]}),w.jsx("div",{className:"flex flex-wrap gap-2",children:[{id:"all",label:"All 3 Products"},{id:"personal",label:"Personal & Finance"},{id:"business",label:"Hospitality & Events"}].map(R=>w.jsx("button",{type:"button",onClick:()=>e(R.id),className:`px-4 py-2 rounded-full text-xs font-bold transition-all ${s===R.id?"bg-[#EA580C] text-white shadow-sm":"bg-white text-[#5A4D46] border border-[#EED6C8] hover:border-[#EA580C]"}`,children:R.label},R.id))})]}),w.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",children:M.map((R,b)=>w.jsx(Qi,{delay:b%3*90,children:w.jsxs("article",{className:"h-full rounded-2xl bg-white border border-[#F2DFD3] p-6 flex flex-col justify-between shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300",children:[w.jsxs("div",{className:"space-y-3",children:[w.jsx("div",{className:"text-[11px] font-bold uppercase tracking-wider text-[#EA580C]",children:R.sourceLabel}),w.jsx("h3",{className:"text-xl font-extrabold text-[#1F1D1B]",children:R.name}),w.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:R.plainBenefit}),w.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:R.description})]}),w.jsxs("div",{className:"pt-4 mt-5 border-t border-[#F7EAE1] flex items-center justify-between gap-2",children:[w.jsxs("span",{className:"text-xs font-semibold text-[#1F1D1B] flex items-center gap-1",children:[w.jsx(es,{className:"w-3.5 h-3.5 text-emerald-600 shrink-0"}),R.realOutcome]}),w.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[w.jsx("button",{type:"button",onClick:()=>x(R.id),className:"px-3 py-1.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Preview"}),w.jsxs("button",{type:"button",onClick:()=>h(R),className:"text-xs font-bold text-[#5A4D46] hover:text-[#EA580C] inline-flex items-center gap-0.5",children:["Details ",w.jsx(Tg,{className:"w-3.5 h-3.5"})]})]})]})]})},R.id))})]})}),w.jsx("section",{id:"live-demo",className:"bg-white border-y border-[#F2E4DA] py-20",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 space-y-16",children:[w.jsxs(Qi,{className:"space-y-6",children:[w.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-4",children:[w.jsxs("div",{children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Interactive Sandbox"}),w.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"See how our tools work before we build yours"})]}),w.jsx("div",{className:"flex flex-wrap gap-2",children:Wa.map(R=>w.jsx("button",{type:"button",onClick:()=>r(R.id),className:`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${t===R.id?"bg-[#1F1D1B] text-white":"bg-[#FFF3EB] text-[#5A4D46] hover:bg-[#FFE4D1]"}`,children:R.name},R.id))})]}),w.jsx(vT,{slug:N.id,name:N.name,onRequestSimilar:y})]}),w.jsxs(Qi,{id:"process",className:"space-y-8 pt-4",children:[w.jsxs("div",{className:"max-w-2xl",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-widest text-[#EA580C] mb-1",children:"Why Teams Work With Us"}),w.jsx("h2",{className:"text-3xl font-extrabold tracking-tight",children:"Reliable delivery, full ownership, and working proof first."})]}),w.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:yT.map(R=>w.jsxs("div",{className:"rounded-2xl bg-[#FFF9F5] border border-[#F2DFD3] p-6 flex flex-col justify-between space-y-3",children:[w.jsxs("div",{className:"flex items-center justify-between",children:[w.jsx("span",{className:"text-xs font-extrabold uppercase tracking-wider text-[#EA580C]",children:R.step}),w.jsx(gf,{className:"w-4 h-4 text-[#EA580C]"})]}),w.jsx("h3",{className:"text-lg font-extrabold text-[#1F1D1B]",children:R.title}),w.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:R.detail})]},R.step))})]})]})}),w.jsx("section",{id:"contact",className:"bg-[#FFE8D9] py-20",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start",children:[w.jsxs(Qi,{className:"lg:col-span-5 space-y-4",children:[w.jsxs("div",{className:"text-xs font-bold uppercase tracking-widest text-[#C2410C] flex items-center gap-1.5",children:[w.jsx(cT,{className:"w-4 h-4"}),w.jsx("span",{children:"Direct Team Connection"})]}),w.jsx("h2",{className:"text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1F1D1B]",children:"Talk directly with the builders—no middlemen."}),w.jsxs("p",{className:"text-base text-[#5A4D46] leading-relaxed",children:["Interested in ",w.jsx("strong",{children:"Spark Life OS"}),", ",w.jsx("strong",{children:"SeptaMenu"}),", or ",w.jsx("strong",{children:"SeptaEvents"}),"? Send a note to ",w.jsx("strong",{children:"septasparktechnology@gmail.com"})," and we'll share a focused preview tailored for your use case."]}),w.jsxs("div",{className:"pt-2 space-y-1.5 text-sm text-[#5A4D46]",children:[w.jsxs("div",{children:[w.jsx("strong",{children:"Email:"})," ",w.jsx("a",{href:"mailto:septasparktechnology@gmail.com",className:"text-[#EA580C] hover:underline",children:"septasparktechnology@gmail.com"})]}),w.jsxs("div",{children:[w.jsx("strong",{children:"GitHub Hub:"})," ",w.jsx("a",{href:"https://github.com/SeptaSpark",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"github.com/SeptaSpark"})]}),w.jsxs("div",{children:[w.jsx("strong",{children:"Instagram:"})," ",w.jsx("a",{href:"https://www.instagram.com/septaspark/",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"@septaspark"})]}),w.jsxs("div",{children:[w.jsx("strong",{children:"LinkedIn:"})," ",w.jsx("a",{href:"https://www.linkedin.com/in/septaspark-undefined-a63b31459/",target:"_blank",rel:"noreferrer",className:"text-[#EA580C] hover:underline",children:"SeptaSpark on LinkedIn"})]})]}),w.jsxs("div",{className:"pt-2 flex items-center gap-3",children:[w.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark",className:"w-11 h-11 rounded-xl object-cover bg-[#090d16] border border-[#EED6C8]"}),w.jsxs("div",{className:"text-xs text-[#5A4D46] leading-snug",children:[w.jsx("strong",{className:"text-[#1F1D1B] block text-sm",children:"SeptaSpark Technologies"}),"Empowering a Smarter World with Intelligent Solutions"]})]})]}),w.jsx(Qi,{delay:100,className:"lg:col-span-7",children:w.jsx(ST,{presetScope:f,presetMessage:g})})]})}),w.jsx("footer",{className:"bg-white border-t border-[#F2E4DA] py-8",children:w.jsxs("div",{className:"max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B5E57]",children:[w.jsxs("div",{className:"flex items-center gap-2",children:[w.jsx("img",{src:"./septaspark-logo.jpg",alt:"SeptaSpark",className:"w-5 h-5 rounded-md object-cover bg-[#090d16]"}),w.jsx("span",{children:"© 2027 SeptaSpark Technologies"})]}),w.jsxs("div",{className:"flex flex-wrap items-center gap-5",children:[w.jsx("button",{type:"button",onClick:()=>P("services"),className:"hover:text-[#EA580C]",children:"Products"}),w.jsx("button",{type:"button",onClick:()=>P("showcase"),className:"hover:text-[#EA580C]",children:"Showcase"}),w.jsx("button",{type:"button",onClick:()=>P("live-demo"),className:"hover:text-[#EA580C]",children:"Live Demos"}),w.jsx("a",{href:"https://www.instagram.com/septaspark/",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"Instagram"}),w.jsx("a",{href:"https://www.linkedin.com/in/septaspark-undefined-a63b31459/",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"LinkedIn"}),w.jsx("a",{href:"https://github.com/SeptaSpark",target:"_blank",rel:"noreferrer",className:"hover:text-[#EA580C]",children:"SeptaSpark GitHub"}),w.jsx("a",{href:"mailto:septasparktechnology@gmail.com",className:"hover:text-[#EA580C]",children:"septasparktechnology@gmail.com"})]})]})}),u&&w.jsx("div",{className:"fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4",onClick:()=>h(null),children:w.jsxs("div",{className:"bg-white border border-[#F2D5C4] rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-5 relative",onClick:R=>R.stopPropagation(),children:[w.jsx("button",{type:"button",onClick:()=>h(null),"aria-label":"Close details",className:"absolute top-4 right-4 w-8 h-8 rounded-full bg-[#FFF3EB] hover:bg-[#FFE4D1] flex items-center justify-center text-[#1F1D1B]",children:w.jsx(hT,{className:"w-4 h-4"})}),w.jsxs("div",{className:"space-y-2 pr-8",children:[w.jsx("div",{className:"text-xs font-bold uppercase tracking-wider text-[#EA580C]",children:u.sourceLabel}),w.jsx("h3",{className:"text-2xl font-extrabold text-[#1F1D1B]",children:u.name}),w.jsx("div",{className:"text-xs font-semibold text-[#9A3412] bg-[#FFF3EB] px-3 py-1.5 rounded-lg inline-block",children:u.plainBenefit})]}),w.jsx("p",{className:"text-sm text-[#5A4D46] leading-relaxed",children:u.description}),w.jsxs("div",{className:"p-4 rounded-xl bg-[#FFF9F5] border border-[#F2DFD3] text-xs space-y-1.5",children:[w.jsx("div",{className:"font-bold text-[#1F1D1B]",children:"Key Outcome:"}),w.jsxs("div",{className:"flex items-center gap-1.5 text-emerald-700 font-semibold",children:[w.jsx(es,{className:"w-4 h-4 shrink-0"}),w.jsx("span",{children:u.realOutcome})]})]}),w.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[w.jsx("button",{type:"button",onClick:()=>x(u.id),className:"px-4 py-2.5 rounded-full bg-[#FFE8D9] hover:bg-[#EA580C] text-[#9A3412] hover:text-white text-xs font-bold transition-colors",children:"Try Live Sandbox"}),w.jsx("button",{type:"button",onClick:()=>y(u.name),className:"px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-bold transition-colors",children:"Build Similar for My Business"}),w.jsxs("a",{href:u.linkUrl,target:"_blank",rel:"noreferrer",className:"ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#5A4D46] hover:text-[#EA580C]",children:["External Link ",w.jsx(Tg,{className:"w-3.5 h-3.5"})]})]})]})})]})},ET=()=>w.jsxs(w.Fragment,{children:[w.jsx(b_,{}),w.jsxs(E_,{children:[w.jsx(Ed,{path:"/",element:w.jsx(MT,{})}),w.jsx(Ed,{path:"*",element:w.jsx(y_,{to:"/",replace:!0})})]})]});Dv.createRoot(document.getElementById("root")).render(w.jsx(Ng.StrictMode,{children:w.jsx(A_,{children:w.jsx(ET,{})})}));
