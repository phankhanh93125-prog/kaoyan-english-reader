var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},ne=Object.prototype.hasOwnProperty;function w(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function re(e,t){return w(e.type,t,e.props)}function T(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(T(o)&&(o=re(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function E(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ue=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function de(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,ue)}catch(e){ue(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function fe(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else de(fe.bind(null,e))}var pe={map:E,forEach:function(e,t,n){E(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return E(e,function(){t++}),t},toArray:function(e){return E(e,function(e){return e})||[]},only:function(e){if(!T(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=pe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=fe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ne.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return w(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ne.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return w(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=T,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=de,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,re());else{var t=n(l);t!==null&&ae(ee,t.startTime-e)}}}var te=!1,x=-1,S=5,C=-1;function ne(){return g?!0:!(e.unstable_now()-C<S)}function w(){if(g=!1,te){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&ne());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():te=!1}}}var re;if(typeof y==`function`)re=function(){y(w)};else if(typeof MessageChannel<`u`){var T=new MessageChannel,ie=T.port2;T.port1.onmessage=w,re=function(){ie.postMessage(null)}}else re=function(){_(w,0)};function ae(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,ae(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,re()))),r},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=n();function r(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(r(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(r(299));return l(e,t,null,n)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=i(),r=n(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function S(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ne(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var w=Object.assign,re=Symbol.for(`react.element`),T=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),E=Symbol.for(`react.context`),le=Symbol.for(`react.forward_ref`),ue=Symbol.for(`react.suspense`),de=Symbol.for(`react.suspense_list`),fe=Symbol.for(`react.memo`),pe=Symbol.for(`react.lazy`),me=Symbol.for(`react.activity`),he=Symbol.for(`react.legacy_hidden`),ge=Symbol.for(`react.memo_cache_sentinel`),_e=Symbol.for(`react.view_transition`),ve=Symbol.for(`react.recoverable`),ye=Symbol.iterator;function be(e){return typeof e!=`object`||!e?null:(e=ye&&e[ye]||e[`@@iterator`],typeof e==`function`?e:null)}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case se:return`Profiler`;case oe:return`StrictMode`;case ue:return`Suspense`;case de:return`SuspenseList`;case me:return`Activity`;case _e:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case E:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case le:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case fe:return t=e.displayName||null,t===null?Se(e.type)||`Memo`:t;case pe:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,D=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var ke=De(null),Ae=De(null),je=De(null),Me=De(null);function Ne(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(ke),k(ke,e)}function Pe(){Oe(ke),Oe(Ae),Oe(je)}function Fe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Ie(e){Ae.current===e&&(Oe(ke),Oe(Ae)),Me.current===e&&(Oe(Me),sh._currentValue=we)}var Le,Re;function ze(e){if(Le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||``,Re=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Le+e+Re}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ze(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze(`Lazy`);case 13:return e.child!==t&&t!==null?ze(`Suspense Fallback`):ze(`Suspense`);case 19:return ze(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return ze(`Activity`);case 30:return ze(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,at=null;function ot(e){if(typeof nt==`function`&&rt(e),at&&typeof at.setStrictMode==`function`)try{at.setStrictMode(it,e)}catch{}}var st=Math.clz32?Math.clz32:ut,ct=Math.log,lt=Math.LN2;function ut(e){return e>>>=0,e===0?32:31-(ct(e)/lt|0)|0}var dt=256,ft=262144,pt=4194304;function mt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ht(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=mt(n))):i=mt(o):i=mt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=mt(n))):i=mt(o)):i=mt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function gt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function _t(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-st(n),i=1<<r;t|=e[r],n&=~i}return t}function vt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function yt(){var e=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),e}function bt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function xt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function St(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-st(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-st(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function wt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-st(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Tt(e,t){var n=t&-t;return n=n&42?1:Et(n),(n&(e.suspendedLanes|t))===0?n:0}function Et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Dt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ot(){var e=O.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function kt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var At=Math.random().toString(36).slice(2),jt=`__reactFiber$`+At,Mt=`__reactProps$`+At,Nt=`__reactContainer$`+At,Pt=`__reactEvents$`+At,Ft=`__reactListeners$`+At,It=`__reactHandles$`+At,A=`__reactResources$`+At,Lt=`__reactMarker$`+At,Rt=`__reactLoad$`+At;function zt(e){delete e[jt],delete e[Mt],delete e[Ft],delete e[It]}function Bt(e){var t;if(t=e[jt])return t;for(var n=e.parentNode;n;){if(t=n[Nt]||n[jt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[jt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Vt(e){if(e=e[jt]||e[Nt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ht(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Ut(e){var t=e[A];return t||=e[A]={hoistableStyles:new Map,hoistableScripts:new Map},t}function j(e){e[Lt]=!0}function Wt(e){e[Rt]=void 0}var Gt=new Set,Kt={};function qt(e,t){Jt(e,t),Jt(e+`Capture`,t)}function Jt(e,t){for(Kt[e]=t,e=0;e<t.length;e++)Gt.add(t[e])}var Yt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Xt={},M={};function Zt(e){return We.call(M,e)?!0:We.call(Xt,e)?!1:Yt.test(e)?M[e]=!0:(Xt[e]=!0,!1)}var N=!1;function Qt(){var e=N;return N=!1,e}function $t(e,t,n){if(Zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function en(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function tn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function nn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function rn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function an(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function on(e){if(!e._valueTracker){var t=rn(e)?`checked`:`value`;e._valueTracker=an(e,t,``+e[t])}}function sn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=rn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var cn=/[\n"\\]/g;function ln(e){return e.replace(cn,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function un(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+nn(t)):e.value!==``+nn(t)&&(e.value=``+nn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):fn(e,nn(n)):o===`number`&&e.value==t?fn(e,nn(e.value)):fn(e,nn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+nn(s):e.removeAttribute(`name`)}function dn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){on(e);return}n=n==null?``:``+nn(n),t=t==null?n:``+nn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),on(e)}function fn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function pn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+nn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function mn(e,t,n){t!=null&&(t=``+nn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+nn(n)}function hn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Ce(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=nn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),on(e)}function gn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _n=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function vn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||_n.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function yn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,N=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(vn(e,i,r),N=!0)}else for(var a in t)t.hasOwnProperty(a)&&vn(e,a,t[a])}function bn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var xn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Sn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cn(e){return Sn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function wn(){}var Tn=null;function En(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Dn=null,On=null;function kn(e){var t=Vt(e);if(t&&(e=t.stateNode)){var n=e[Mt]||null;switch(e=t.stateNode,t.type){case`input`:if(un(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ln(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Mt]||null;if(!i)throw Error(s(90));un(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&sn(r)}break;case`textarea`:mn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&pn(e,!!n.multiple,t,!1)}}}var An=!1;function jn(e,t,n){if(An)return e(t,n);An=!0;try{return e(t)}finally{if(An=!1,(Dn!==null||On!==null)&&(zd(),Dn&&(t=Dn,e=On,On=Dn=null,kn(t),e)))for(t=0;t<e.length;t++)kn(e[t])}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Mt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pn=!1;if(Nn)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Pn=!0}}),window.addEventListener(`test`,Fn,Fn),window.removeEventListener(`test`,Fn,Fn)}catch{Pn=!1}var In=null,Ln=null,Rn=null;function zn(){if(Rn)return Rn;var e,t=Ln,n=t.length,r,i=`value`in In?In.value:In.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Rn=i.slice(e,1<r?1-r:void 0)}function Bn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vn(){return!0}function Hn(){return!1}function Un(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Vn:Hn,this.isPropagationStopped=Hn,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Vn)},persist:function(){},isPersistent:Vn}),t}var Wn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gn=Un(Wn),Kn=w({},Wn,{view:0,detail:0}),qn=Un(Kn),Jn,Yn,Xn,Zn=w({},Kn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Xn&&(Xn&&e.type===`mousemove`?(Jn=e.screenX-Xn.screenX,Yn=e.screenY-Xn.screenY):Yn=Jn=0,Xn=e),Jn)},movementY:function(e){return`movementY`in e?e.movementY:Yn}}),Qn=Un(Zn),$n=Un(w({},Zn,{dataTransfer:0})),er=Un(w({},Kn,{relatedTarget:0})),tr=Un(w({},Wn,{animationName:0,elapsedTime:0,pseudoElement:0})),nr=Un(w({},Wn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),rr=Un(w({},Wn,{data:0})),ir={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ar={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},or={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function sr(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=or[e])?!!t[e]:!1}function cr(){return sr}var lr=Un(w({},Kn,{key:function(e){if(e.key){var t=ir[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Bn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ar[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cr,charCode:function(e){return e.type===`keypress`?Bn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Bn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ur=Un(w({},Zn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),dr=Un(w({},Wn,{submitter:0})),fr=Un(w({},Kn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cr})),pr=Un(w({},Wn,{propertyName:0,elapsedTime:0,pseudoElement:0})),mr=Un(w({},Zn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),hr=Un(w({},Wn,{newState:0,oldState:0,source:0})),gr=[9,13,27,32],_r=Nn&&`CompositionEvent`in window,vr=null;Nn&&`documentMode`in document&&(vr=document.documentMode);var yr=Nn&&`TextEvent`in window&&!vr,br=Nn&&(!_r||vr&&8<vr&&11>=vr),xr=` `,Sr=!1;function Cr(e,t){switch(e){case`keyup`:return gr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function wr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Tr=!1;function Er(e,t){switch(e){case`compositionend`:return wr(t);case`keypress`:return t.which===32?(Sr=!0,xr):null;case`textInput`:return e=t.data,e===xr&&Sr?null:e;default:return null}}function Dr(e,t){if(Tr)return e===`compositionend`||!_r&&Cr(e,t)?(e=zn(),Rn=Ln=In=null,Tr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return br&&t.locale!==`ko`?null:t.data;default:return null}}var Or={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function kr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Or[e.type]:t===`textarea`}function Ar(e,t,n,r){Dn?On?On.push(r):On=[r]:Dn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Gn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var jr=null,Mr=null;function Nr(e){Vf(e,0)}function Pr(e){if(sn(Ht(e)))return e}function Fr(e,t){if(e===`change`)return t}var Ir=!1;if(Nn){var Lr;if(Nn){var Rr=`oninput`in document;if(!Rr){var zr=document.createElement(`div`);zr.setAttribute(`oninput`,`return;`),Rr=typeof zr.oninput==`function`}Lr=Rr}else Lr=!1;Ir=Lr&&(!document.documentMode||9<document.documentMode)}function Br(){jr&&(jr.detachEvent(`onpropertychange`,Vr),Mr=jr=null)}function Vr(e){if(e.propertyName===`value`&&Pr(Mr)){var t=[];Ar(t,Mr,e,En(e)),jn(Nr,t)}}function Hr(e,t,n){e===`focusin`?(Br(),jr=t,Mr=n,jr.attachEvent(`onpropertychange`,Vr)):e===`focusout`&&Br()}function Ur(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Pr(Mr)}function Wr(e,t){if(e===`click`)return Pr(t)}function Gr(e,t){if(e===`input`||e===`change`)return Pr(t)}function Kr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var qr=typeof Object.is==`function`?Object.is:Kr;function Jr(e,t){if(qr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!qr(e[i],t[i]))return!1}return!0}function Yr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Xr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Zr(e,t){var n=Xr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Xr(n)}}function Qr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Qr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $r(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Yr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Yr(e.document)}return t}function ei(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var ti=Nn&&`documentMode`in document&&11>=document.documentMode,ni=null,ri=null,ii=null,ai=!1;function oi(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ai||ni==null||ni!==Yr(r)||(r=ni,`selectionStart`in r&&ei(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ii&&Jr(ii,r)||(ii=r,r=Jf(ri,`onSelect`),0<r.length&&(t=new Gn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ni)))}function si(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ci={animationend:si(`Animation`,`AnimationEnd`),animationiteration:si(`Animation`,`AnimationIteration`),animationstart:si(`Animation`,`AnimationStart`),transitionrun:si(`Transition`,`TransitionRun`),transitionstart:si(`Transition`,`TransitionStart`),transitioncancel:si(`Transition`,`TransitionCancel`),transitionend:si(`Transition`,`TransitionEnd`)},li={},ui={};Nn&&(ui=document.createElement(`div`).style,`AnimationEvent`in window||(delete ci.animationend.animation,delete ci.animationiteration.animation,delete ci.animationstart.animation),`TransitionEvent`in window||delete ci.transitionend.transition);function di(e){if(li[e])return li[e];if(!ci[e])return e;var t=ci[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ui)return li[e]=t[n];return e}var fi=di(`animationend`),pi=di(`animationiteration`),mi=di(`animationstart`),hi=di(`transitionrun`),gi=di(`transitionstart`),_i=di(`transitioncancel`),vi=di(`transitionend`),yi=new Map,bi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);bi.push(`scrollEnd`);function xi(e,t){yi.set(e,t),qt(t,[e])}var Si=0;function Ci(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=Si++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function wi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ti(e,t){return e=wi(e),t=wi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ei=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Di=[],Oi=0,ki=0;function Ai(){for(var e=Oi,t=ki=Oi=0;t<e;){var n=Di[t];Di[t++]=null;var r=Di[t];Di[t++]=null;var i=Di[t];Di[t++]=null;var a=Di[t];if(Di[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Pi(n,i,a)}}function ji(e,t,n,r){Di[Oi++]=e,Di[Oi++]=t,Di[Oi++]=n,Di[Oi++]=r,ki|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Mi(e,t,n,r){return ji(e,t,n,r),Fi(e)}function Ni(e,t){return ji(e,null,null,t),Fi(e)}function Pi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-st(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Fi(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ii={};function Li(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ri(e,t,n,r){return new Li(e,t,n,r)}function zi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Bi(e,t){var n=e.alternate;return n===null?(n=Ri(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Vi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Hi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)zi(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case me:return e=Ri(31,n,t,i),e.elementType=me,e.lanes=a,e;case ae:return Ui(n.children,i,a,t);case oe:o=8,i|=24;break;case se:return e=Ri(12,n,t,i|2),e.elementType=se,e.lanes=a,e;case ue:return e=Ri(13,n,t,i),e.elementType=ue,e.lanes=a,e;case de:return e=Ri(19,n,t,i),e.elementType=de,e.lanes=a,e;case he:case _e:return e=i|32,e=Ri(30,n,t,e),e.elementType=_e,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case E:o=10;break e;case ce:o=9;break e;case le:o=11;break e;case fe:o=14;break e;case pe:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Ri(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Ui(e,t,n,r){return e=Ri(7,e,r,t),e.lanes=n,e}function Wi(e,t,n){return e=Ri(6,e,null,t),e.lanes=n,e}function Gi(e){var t=Ri(18,null,null,0);return t.stateNode=e,t}function Ki(e,t,n){return t=Ri(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var qi=new WeakMap;function Ji(e,t){if(typeof e==`object`&&e){var n=qi.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},qi.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Yi=[],Xi=0,Zi=null,Qi=0,$i=[],ea=0,ta=null,na=1,ra=``;function ia(e,t){Yi[Xi++]=Qi,Yi[Xi++]=Zi,Zi=e,Qi=t}function aa(e,t,n){$i[ea++]=na,$i[ea++]=ra,$i[ea++]=ta,ta=e;var r=na;e=ra;var i=32-st(r)-1;r&=~(1<<i),n+=1;var a=32-st(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,na=1<<32-st(t)+i|n<<i|r,ra=a+e}else na=1<<a|n<<i|r,ra=e}function oa(e){e.return!==null&&(ia(e,1),aa(e,1,0))}function sa(e){for(;e===Zi;)Zi=Yi[--Xi],Yi[Xi]=null,Qi=Yi[--Xi],Yi[Xi]=null;for(;e===ta;)ta=$i[--ea],$i[ea]=null,ra=$i[--ea],$i[ea]=null,na=$i[--ea],$i[ea]=null}function ca(e,t){$i[ea++]=na,$i[ea++]=ra,$i[ea++]=ta,na=t.id,ra=t.overflow,ta=e}var la=null,P=null,F=!1,ua=null,da=!1,fa=Error(s(519));function pa(e){throw ya(Ji(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),fa}function ma(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[jt]=e,t[Mt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),dn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),hn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=wn),t=!0):t=!1,t||pa(e,!0)}function ha(e){for(la=e.return;la;)switch(la.tag){case 5:case 31:case 13:da=!1;return;case 27:case 3:da=!0;return;default:la=la.return}}function ga(e){if(e!==la)return!1;if(!F)return ha(e),F=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&P&&pa(e),ha(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));P=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));P=dm(e)}else t===27?(t=P,Sp(e.type)?(e=um,um=null,P=e):P=t):P=la?lm(e.stateNode.nextSibling):null;return!0}function _a(){P=la=null,F=!1}function va(){var e=ua;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ua=null),e}function ya(e){ua===null?ua=[e]:ua.push(e)}var ba=De(null),xa=null,Sa=null;function Ca(e,t,n){k(ba,t._currentValue),t._currentValue=n}function wa(e){e._currentValue=ba.current,Oe(ba)}function Ta(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ea(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Ta(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ta(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Ta(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function Da(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;qr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===Me.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Ea(t,e,n,r),t.flags|=262144,e!==null}function Oa(e){for(e=e.firstContext;e!==null;){if(!qr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ka(e){xa=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Aa(e){return Ma(xa,e)}function ja(e,t){return xa===null&&ka(e),Ma(e,t)}function Ma(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Sa=Sa.next=t;return n}var Na=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Pa=t.unstable_scheduleCallback,Fa=t.unstable_NormalPriority,I={$$typeof:E,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ia(){return{controller:new Na,data:new Map,refCount:0}}function La(e){e.refCount--,e.refCount===0&&Pa(Fa,function(){e.controller.abort()})}function Ra(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var za=null;function Ba(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Va=null,Ha=0,Ua=0,Wa=null;function Ga(e,t){if(Va===null){var n=Va=[];Ha=0,Ua=Pf(),Wa={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ha++,t.then(Ka,Ka),t}function Ka(){if(--Ha===0&&(za=null,Va!==null)){Wa!==null&&(Wa.status=`fulfilled`);var e=Va;Va=null,Ua=0,Wa=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function qa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ja=D.S;D.S=function(e,t){if(gd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&Ga(e,t),za!==null)for(var n=bf;n!==null;)Ra(n,za),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ra(r,n),r=r.next;if(Ua!==0){r=za,r===null&&(r=za=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ja!==null&&Ja(e,t)};var Ya=De(null);function Xa(){var e=Ya.current;return e===null?G.pooledCache:e}function Za(e,t){t===null?k(Ya,Ya.current):k(Ya,t.pool)}function Qa(){var e=Xa();return e===null?null:{parent:I._currentValue,pool:e}}var $a=Error(s(460)),eo=Error(s(474)),to=Error(s(542)),no={then:function(){}};function ro(e){return e=e.status,e===`fulfilled`||e===`rejected`}function io(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wn,wn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,co(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(wn,wn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,co(e),e}throw oo=t,$a}}function ao(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(oo=e,$a):e}}var oo=null;function so(){if(oo===null)throw Error(s(459));var e=oo;return oo=null,e}function co(e){if(e===$a||e===to)throw Error(s(483))}var lo=null,uo=0;function fo(e){var t=uo;return uo+=1,lo===null&&(lo=[]),io(lo,e,t)}function po(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function mo(e,t){throw t.$$typeof===re?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function ho(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Bi(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Wi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===ae?(e=d(e,t,n.props.children,r,n.key),po(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===pe&&ao(a)===t.type)?(t=i(t,n.props),po(t,n),t.return=e,t):(t=Hi(n.type,n.key,n.props,null,e.mode,r),po(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ki(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Ui(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Wi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case T:return n=Hi(t.type,t.key,t.props,null,e.mode,n),po(n,t),n.return=e,n;case ie:return t=Ki(t,e.mode,n),t.return=e,t;case pe:return t=ao(t),f(e,t,n)}if(Ce(t)||be(t))return t=Ui(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,fo(t),n);if(t.$$typeof===E)return f(e,ja(e,t),n);mo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case T:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case pe:return n=ao(n),p(e,t,n,r)}if(Ce(n)||be(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,fo(n),r);if(n.$$typeof===E)return p(e,t,ja(e,n),r);mo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case T:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case pe:return r=ao(r),m(e,t,n,r,i)}if(Ce(r)||be(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,fo(r),i);if(r.$$typeof===E)return m(e,t,n,ja(t,r),i);mo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),F&&ia(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return F&&ia(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),F&&ia(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),F&&ia(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return F&&ia(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),F&&ia(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===ae&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case T:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===ae){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),po(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===pe&&ao(l)===r.type){n(e,r.sibling),c=i(r,a.props),po(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===ae?(c=Ui(a.props.children,e.mode,c,a.key),po(c,a),c.return=e,e=c):(c=Hi(a.type,a.key,a.props,null,e.mode,c),po(c,a),c.return=e,e=c)}return o(e);case ie:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ki(a,e.mode,c),c.return=e,e=c}return o(e);case pe:return a=ao(a),_(e,r,a,c)}if(Ce(a))return h(e,r,a,c);if(be(a)){if(l=be(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,fo(a),c);if(a.$$typeof===E)return _(e,r,ja(e,a),c);mo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Wi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{uo=0;var i=_(e,t,n,r);return lo=null,i}catch(t){if(t===$a||t===to)throw t;var a=Ri(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var go=ho(!0),_o=ho(!1),vo=!1;function yo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function xo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function So(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Fi(e),Pi(e,null,n),t}return ji(e,r,t,n),Fi(e)}function Co(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}function wo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var To=!1;function Eo(){if(To){var e=Wa;if(e!==null)throw e}}function Do(e,t,n,r){To=!1;var i=e.updateQueue;vo=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ua&&(To=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=w({},d,f);break e;case 2:vo=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Oo(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function ko(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Oo(n[e],t)}var Ao=De(null),jo=De(0);function Mo(e,t){e=od,k(jo,e),k(Ao,t),od=e|t.baseLanes}function No(){k(jo,od),k(Ao,Ao.current)}function Po(){od=jo.current,Oe(Ao),Oe(jo)}var Fo=De(null),Io=null;function Lo(e){var t=e.alternate;k(Ho,Ho.current&1),k(Fo,e),Io===null&&(t===null||Ao.current!==null||t.memoizedState!==null)&&(Io=e)}function Ro(e){k(Ho,Ho.current),k(Fo,e),Io===null&&(Io=e)}function zo(e){e.tag===22?(k(Ho,Ho.current),k(Fo,e),Io===null&&(Io=e)):Bo()}function Bo(){k(Ho,Ho.current),k(Fo,Fo.current)}function Vo(e){Oe(Fo),Io===e&&(Io=null),Oe(Ho)}var Ho=De(0);function Uo(e,t){k(Fo,Fo.current),k(Ho,t)}function Wo(e){Oe(Ho),Oe(Fo),Io===e&&(Io=null)}function Go(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ko=0,L=null,R=null,qo=null,Jo=!1,Yo=!1,Xo=!1,Zo=0,Qo=0,$o=null,es=0;function z(){throw Error(s(321))}function ts(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!qr(e[n],t[n]))return!1;return!0}function ns(e,t,n,r,i,a){return Ko=a,L=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?vc:yc,Xo=!1,a=n(r,i),Xo=!1,Yo&&(a=is(t,n,r,i)),rs(e),a}function rs(e){D.H=_c;var t=R!==null&&R.next!==null;if(Ko=0,qo=R=L=null,Jo=!1,Qo=0,$o=null,t)throw Error(s(300));e===null||Ic||(e=e.dependencies,e!==null&&Oa(e)&&(Ic=!0))}function is(e,t,n,r){L=e;var i=0;do{if(Yo&&($o=null),Qo=0,Yo=!1,25<=i)throw Error(s(301));if(i+=1,qo=R=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}D.H=bc,a=t(n,r)}while(Yo);return a}function as(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(R===null?null:R.memoizedState)!==e&&(L.flags|=1024),t}function os(){var e=Zo!==0;return Zo=0,e}function ss(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function cs(e){if(Jo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Jo=!1}Ko=0,qo=R=L=null,Yo=!1,Qo=Zo=0,$o=null}function ls(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return qo===null?L.memoizedState=qo=e:qo=qo.next=e,qo}function B(){if(R===null){var e=L.alternate;e=e===null?null:e.memoizedState}else e=R.next;var t=qo===null?L.memoizedState:qo.next;if(t!==null)qo=t,R=e;else{if(e===null)throw L.alternate===null?Error(s(467)):Error(s(310));R=e,e={memoizedState:R.memoizedState,baseState:R.baseState,baseQueue:R.baseQueue,queue:R.queue,next:null},qo===null?L.memoizedState=qo=e:qo=qo.next=e}return qo}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Qo;return Qo+=1,$o===null&&($o=[]),e=io($o,e,t),t=L,(qo===null?t.memoizedState:qo.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?vc:yc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===ve)return;if(e.$$typeof===E)return Aa(e)}throw Error(s(438,String(e)))}function ps(e){var t=null,n=L.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=L.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),L.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ge;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(B(),R,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ko&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ua&&(d=!0);else if((Ko&p)===p){u=u.next,p===Ua&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,L.lanes|=p,sd|=p;f=u.action,Xo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,L.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!qr(a,e.memoizedState)&&(Ic=!0,d&&(n=Wa,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=B(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);qr(a,t.memoizedState)||(Ic=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function vs(e,t,n){var r=L,i=B(),a=F;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!qr((R||i).memoizedState,n);if(o&&(i.memoizedState=n,Ic=!0),i=i.queue,Us(xs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||qo!==null&&!!(qo.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Ko&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=L.updateQueue,t===null?(t=us(),L.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!qr(e,n)}catch{return!0}}function Cs(e){var t=Ni(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=ls();if(typeof e==`function`){var n=e;if(e=n(),Xo){ot(!0);try{n()}finally{ot(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,R,typeof r==`function`?r:ms)}function Es(e,t,n,r,i){if(mc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};D.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Ds(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(F){var n=G.formState;if(n!==null){e:{var r=L;if(F){if(P){t:{for(var i=P,a=da;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){P=lm(i.nextSibling),r=i.data===`F!`;break e}}pa(r)}r=!1}r&&(t=n[0])}}return n=ls(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,L,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,L,!1,r.queue),r=ls(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,L,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(B(),R,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===$a?to:e}else r=t;t=B();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(L.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=B(),n=R;if(n!==null)return Fs(t,n,e);B(),t=t.memoizedState,n=B();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=L.updateQueue,t===null&&(t=us(),L.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return B().memoizedState}function Bs(e,t,n,r){var i=ls();L.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=B();r=r===void 0?null:r;var a=i.memoizedState.inst;R!==null&&r!==null&&ts(r,R.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(L.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){L.flags|=4;var t=L.updateQueue;if(t===null)t=us(),L.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=B().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&ts(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=B();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&ts(t,r[1]))return r[0];if(r=e(),Xo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Ko&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),L.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return qr(n,t)?n:Ao.current===null?!(Ko&106)||Ko&0x40000000&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),L.lanes|=e,sd|=e,t):(e=$s(e,n,r),qr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,pc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,qa(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(s(476));tc(e,ic(e).queue,t,we,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Aa(sh)}function sc(){return B().memoizedState}function cc(){return B().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=xo(n);var r=So(t,e,n);r!==null&&(Pd(r,t,n),Co(r,t,n)),t={cache:Ia()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Mi(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,qr(s,o))return ji(e,t,i,0),G===null&&Ai(),!1}catch{}if(n=Mi(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(s(479))}else t=Mi(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===L||t!==null&&t===L}function hc(e,t){Yo=Jo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,wt(e,n)}}var _c={readContext:Aa,use:fs,useCallback:z,useContext:z,useEffect:z,useImperativeHandle:z,useLayoutEffect:z,useInsertionEffect:z,useMemo:z,useReducer:z,useRef:z,useState:z,useDebugValue:z,useDeferredValue:z,useTransition:z,useSyncExternalStore:z,useId:z,useHostTransitionStatus:z,useFormState:z,useActionState:z,useOptimistic:z,useMemoCache:z,useCacheRefresh:z,useEffectEvent:z},vc={readContext:Aa,use:fs,useCallback:function(e,t){return ls().memoizedState=[e,t===void 0?null:t],e},useContext:Aa,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=ls();t=t===void 0?null:t;var r=e();if(Xo){ot(!0);try{e()}finally{ot(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ls();if(n!==void 0){var i=n(t);if(Xo){ot(!0);try{n(t)}finally{ot(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,L,e),[r.memoizedState,e]},useRef:function(e){var t=ls();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,L,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(ls(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,L,e.queue,!0,!1),ls().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=L,i=ls();if(F){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||ys(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Hs(xs.bind(null,r,a,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,a,n,t),null),n},useId:function(){var e=ls(),t=G.identifierPrefix;if(F){var n=ra,r=na;n=(r&~(1<<32-st(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Zo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=es++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=ls();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,L,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return ls().memoizedState=lc.bind(null,L)},useEffectEvent:function(e){var t=ls(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Aa,use:fs,useCallback:Zs,useContext:Aa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(B(),R.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=B().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(B(),R,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Aa,use:fs,useCallback:Zs,useContext:Aa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=B();return R===null?$s(n,e,t):ec(n,R.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=B().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=B();return R===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,R,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:w({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=xo(r);i.payload=t,n!=null&&(i.callback=n),t=So(e,i,r),t!==null&&(Pd(t,e,r),Co(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=xo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=So(e,i,r),t!==null&&(Pd(t,e,r),Co(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=xo(n);r.tag=2,t!=null&&(r.callback=t),t=So(e,r,n),t!==null&&(Pd(t,e,n),Co(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Jr(n,r)||!Jr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=w({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){Ei(e)}function Dc(e){console.error(e)}function Oc(e){Ei(e)}function kc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=xo(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=xo(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Da(t,n,i,!0),n=Fo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Io===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===no?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===no?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(F)return t=Fo.current,t===null?(r!==fa&&(t=Error(s(423),{cause:r}),ya(Ji(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Ji(r,n),i=jc(e.stateNode,r,i),wo(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==fa&&(e=Error(s(422),{cause:r}),ya(Ji(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Ji(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Ji(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=jc(n.stateNode,r,e),wo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Mc(i),Nc(i,e,n,r),wo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(s(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?_o(t,null,n,r):go(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ka(t),r=ns(e,t,n,o,a,i),s=os(),e!==null&&!Ic?(ss(e,t,i),fl(e,t,i)):(F&&s&&oa(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!zi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Hi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Jr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Bi(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Jr(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Za(t,a===null?null:a.cachePool),a===null?No():Mo(t,a),zo(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Za(t,null),No(),Bo()):(Za(t,a.cachePool),Mo(t,a),Bo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Xa();return a=a===null?null:{parent:I._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Za(t,null),No(),zo(t),e!==null&&Da(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return go(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Vo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(F){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Ro(t),(e=P)?(e=am(e,da),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta===null?null:{id:na,overflow:ra},retryLane:536870912,hydrationErrors:null},n=Gi(e),n.return=t,t.child=n,la=t,P=null)):e=null,e===null)throw pa(t);return t.lanes=536870912,null}return Wc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Ro(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Ic||Da(e,t,n,!1),i=(n&e.childLanes)!==0,Ic||i){if(Ao.current===null){if(r=G,r!==null&&(o=Tt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Ni(e,o),Pd(r,e,o),Fc;Kd()}t=Gc(e,t,n)}else e=a.treeContext,P=lm(o.nextSibling),la=t,F=!0,ua=null,da=!1,e!==null&&ca(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Bi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return ka(t),n=ns(e,t,n,r,void 0,i),r=os(),e!==null&&!Ic?(ss(e,t,i),fl(e,t,i)):(F&&r&&oa(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return ka(t),t.updateQueue=null,n=is(t,r,n,i),rs(e),r=os(),e!==null&&!Ic?(ss(e,t,a),fl(e,t,a)):(F&&r&&oa(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(ka(t),t.stateNode===null){var a=Ii,o=n.contextType;typeof o==`object`&&o&&(a=Aa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},yo(t),o=n.contextType,a.context=typeof o==`object`&&o?Aa(o):Ii,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Do(t,r,a,i),Eo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ii,typeof u==`object`&&u&&(o=Aa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),vo=!1;var f=t.memoizedState;a.state=f,Do(t,r,a,i),Eo(),l=t.memoizedState,s||f!==l||vo?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=vo||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,bo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ii,typeof l==`object`&&l&&(c=Aa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),vo=!1,f=t.memoizedState,a.state=f,Do(t,r,a,i),Eo();var p=t.memoizedState;o!==d||f!==p||vo||e!==null&&e.dependencies!==null&&Oa(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=vo||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Oa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=go(t,e.child,null,i),t.child=go(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return _a(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:Qa()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Ho.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(F){if(i?Lo(t):Bo(),(e=P)?(e=am(e,da),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ta===null?null:{id:na,overflow:ra},retryLane:536870912,hydrationErrors:null},n=Gi(e),n.return=t,t.child=n,la=t,P=null)):e=null,e===null)throw pa(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Bo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Ui(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Lo(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(Bo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Bi(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ui(i,a,n,null),i.flags|=2):i=Bi(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=Qa():(s=I._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Lo(t),n=e.child,e=n.sibling,n=Bi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Ri(22,e,null,t),e.lanes=0,e}function il(e,t,n){return go(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Lo(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(Bo(),a=i.fallback,o=t.mode,i=rl({mode:`visible`,children:i.children},o),a=Ui(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,go(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(Bo(),t.child=e.child,t.flags|=128,null);if(Lo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,ya({value:i,source:null,stack:null})),il(e,t,c)}if(Ic||Da(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(Ao.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=Tt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ni(e,i),Pd(r,e,i),Fc;return om(a)||Kd(),il(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,P=lm(a.nextSibling),la=t,F=!0,ua=null,da=!1,e!==null&&ca(t,e),t=nl(t,i.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ta(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Go(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Ho.current;if(t.flags&128)return Uo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Uo(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=F?Qi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Go(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return Ca(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Da(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Bi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Bi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Oa(e)))}function ml(e,t,n){switch(t.tag){case 3:Ne(t,t.stateNode.containerInfo),Ca(t,I,e.memoizedState.cache),_a();break;case 27:case 5:Fe(t);break;case 4:Ne(t,t.stateNode.containerInfo);break;case 10:Ca(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ro(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Lo(t),t.flags|=128,null;r=Da(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Lo(t),e=fl(e,t,n),e===null?null:e.sibling)}Lo(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Da(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Uo(t,Ho.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:Ca(t,I,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,F&&t.flags&1048576&&aa(t,Qi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ao(t.elementType),t.type=e,typeof e==`function`)zi(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===le){t.tag=11,t=Rc(null,t,e,r,n);break e}if(i===fe){t.tag=14,t=zc(null,t,e,r,n);break e}if(i===E){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=Se(e)||e,Error(s(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Tc(r,t.pendingProps),Xc(e,t,r,i,n);case 3:e:{if(Ne(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,bo(e,t),Do(t,r,null,n);var o=t.memoizedState;if(r=o.cache,Ca(t,I,r),r!==a.cache&&Ea(t,[I],n,!0),Eo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==i){i=Ji(Error(s(424)),t),ya(i),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,P=lm(e.firstChild),la=t,F=!0,ua=null,da=!0,n=_o(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(_a(),r===i){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:F||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&F&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),la=t,da=!0,i=P,Sp(t.type)?(um=i,P=lm(r.firstChild)):P=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&F&&((i=r=P)&&(r=rm(r,t.type,t.pendingProps,da),r===null?i=!1:(t.stateNode=r,la=t,P=lm(r.firstChild),da=!1,i=!0)),i||pa(t)),Fe(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=ns(e,t,as,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&F&&((e=n=P)&&(n=im(n,t.pendingProps,da),n===null?e=!1:(t.stateNode=n,la=t,P=null,e=!0)),e||pa(t)),null;case 13:return tl(e,t,n);case 4:return Ne(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=go(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ka(t),i=Aa(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return ka(t),r=Aa(I),e===null?(i=Xa(),i===null&&(i=G,a=Ia(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},yo(t),Ca(t,I,i)):((e.lanes&n)!==0&&(bo(e,t),Do(t,null,null,n),Eo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,Ca(t,I,r),r!==i.cache&&Ea(t,[I],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),Ca(t,I,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:F&&oa(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw oo=no,eo}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw oo=no,eo}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:yt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!F)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(sa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),wa(I),Pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ga(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,va())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(gl(t),a===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,a)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(Ie(t),n=je.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=ke.current,ga(t)?ma(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Ie(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=ke.current,ga(t))ma(t,a);else{var o=lp(je.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[jt]=t,a[Mt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=je.current,ga(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=la,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[jt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||pa(t,!0)}else e=lp(e).createTextNode(r),e[jt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ga(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[jt]=t}else _a(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=va(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Vo(t),t):(Vo(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ga(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[jt]=t}else _a(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=va(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Vo(t),t):(Vo(t),null)}return Vo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return Pe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return wa(t.type),V(t),null;case 19:if(Wo(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Go(e),a!==null){for(t.flags|=128,bl(r,!1),e=a.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Vi(n,e),n=n.sibling;return Uo(t,Ho.current&1|2),F&&ia(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Go(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!F)return V(t),null}else 2*Ye()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,a=Ho.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||F?Uo(t,a):(n=a,k(Fo,t),k(Ho,n),Io===null&&(Io=t)),F&&ia(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Vo(t),Po(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Ya),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),wa(I),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function Sl(e,t){switch(sa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return wa(I),Pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ie(t),null;case 31:if(t.memoizedState!==null){if(Vo(t),t.alternate===null)throw Error(s(340));_a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Vo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));_a()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Wo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pe(),null;case 10:return wa(t.type),null;case 22:case 23:return Vo(t),Po(),e!==null&&Oe(Ya),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return wa(I),null;default:return null}}function Cl(e,t){switch(sa(t),t.tag){case 3:wa(I),Pe();break;case 26:case 27:case 5:Ie(t);break;case 4:Pe();break;case 31:t.memoizedState!==null&&Vo(t);break;case 13:Vo(t);break;case 19:Wo(t);break;case 10:wa(t.type);break;case 22:case 23:Vo(t),Po(),e!==null&&Oe(Ya);break;case 24:wa(I)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ko(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=Ci(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Mt]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wn)),Al(e,r),N=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),N=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[jt]=e,t[Mt]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Ti(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=Ci(r,n),a=Ti(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ti(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ti(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ci(t,e.stateNode);t=Ti(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=Ci(n,r),a=Ti(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=$r(e),ei(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Tc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=Ci(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Ti(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{ko(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,N=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&zt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(at&&typeof at.onCommitFiberUnmount==`function`)try{at.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),N=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Lt]||r[jt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[jt]=e,j(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[jt]=e,j(r),t=r}e.stateNode=t}}else su||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{gn(t,``),N=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,N=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(N=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),N=!1;break;case 4:i=cu,cu=su,r=Qt(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,N&&pu&&(mu=!0),N=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ye()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||su||H||(t=o||H,n=su,r=H,su=a||su,H=t,Ru(e,2),su=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=Qt(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&Ti(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&N&&(e.flags|=4),pu=a,N=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Nl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(gn(l,``),n.flags&=-33),Bl(e,Rl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=Ci(a,o),o=Ci(n.memoizedProps,o);var s=Ti(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Oo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&La(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&La(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&La(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:La(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Aa(I),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Aa(I).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:D.T===null?Ot():Pf()}function Md(){if(ud===0){if(!(q&536870912)||F){var e=ft;ft<<=1,!(ft&3932160)&&(ft=262144),ud=e}else ud=536870912}return e=Fo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(Ci(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),xt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||gt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ye(),10<i)){if(Rd(r,t,ud,!rd),ht(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ye():(a&4194048)===a?gd-Ye():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!qr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=_t(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-st(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Ct(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,Sa=xa=null,cs(e),lo=null,uo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Bi(e.current,null),q=t,J=0,nd=null,rd=!1,id=gt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=_t(e,t),Ai(),n}function Hd(e,t){L=null,D.H=_c,t===$a||t===to?(t=so(),J=3):t===eo?(t=so(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,Ji(t,e.current)))}function Ud(){var e=Fo.current;return e===null?!0:(q&4194048)===q?Io===null:(q&62914560)===q||q&536870912?e===Io:!1}function Wd(){var e=D.H;return D.H=_c,e===null?_c:e}function Gd(){var e=D.A;return D.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Fo.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Fo.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,Sa=xa=null,W=r,D.H=i,D.A=a,K===null&&(G=null,q=0,Ai()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ye()+500,Vd(e,t)):id=gt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(ro(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:ro(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return Sa=xa=null,D.H=r,D.A=i,W=n,K===null?(G=null,q=0,Ai(),Y):0}function Xd(){for(;K!==null&&!qe();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:cs(t);var r=t;r===la&&(F?(ha(r),r.tag===5&&r.stateNode!=null&&(P=r.stateNode)):(ha(r),F=!0));default:Cl(n,t),t=K=Vi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){Sa=xa=null,cs(t),lo=null,uo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,Ji(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,Ji(n,e.current)),K=null;return}t.flags&32768?(F||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Fo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=ki,St(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ba(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf($e,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,O.p=i,D.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=$r(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Qr(s.ownerDocument.documentElement,s)){if(c!==null&&ei(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Zr(s,h),v=Zr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,O.p=i,D.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,O.p=r,D.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Je();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Dt(r),n=n.stateNode,at&&typeof at.onCommitFiberRoot==`function`)try{at.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,La(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Dt(Sd),r=D.T,i=O.p;try{O.p=32>n?32:n,D.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),at&&typeof at.onPostCommitFiberRoot==`function`)try{at.onPostCommitFiberRoot(it,a)}catch{}return!0}finally{O.p=i,D.T=r,uf(e,t)}}function pf(e,t,n){t=Ji(n,t),t=jc(e.stateNode,t,2),e=So(e,t,2),e!==null&&(xt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Ji(n,e),n=Mc(2),r=So(t,n,2),r!==null&&(Nc(n,r,t,e),xt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ye()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=yt()),e=Ni(e,t),e!==null&&(xt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ge(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-st(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ht(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||gt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ye(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-st(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=vt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ht(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||gt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),Dt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=jf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ht(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?Ge(Ze,Of):kf()})}function Pf(){if(Tf===0){var e=Ua;e===0&&(e=dt,dt<<=1,!(dt&261888)&&(dt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:Cn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Mt]||null).action),o=r.submitter;o&&(t=(t=o[Mt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Gn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<bi.length;Lf++){var Rf=bi[Lf];xi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}xi(fi,`onAnimationEnd`),xi(pi,`onAnimationIteration`),xi(mi,`onAnimationStart`),xi(`dblclick`,`onDoubleClick`),xi(`focusin`,`onFocus`),xi(`focusout`,`onBlur`),xi(hi,`onTransitionRun`),xi(gi,`onTransitionStart`),xi(_i,`onTransitionCancel`),xi(vi,`onTransitionEnd`),Jt(`onMouseEnter`,[`mouseout`,`mouseover`]),Jt(`onMouseLeave`,[`mouseout`,`mouseover`]),Jt(`onPointerEnter`,[`pointerout`,`pointerover`]),Jt(`onPointerLeave`,[`pointerout`,`pointerover`]),qt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),qt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),qt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),qt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ei(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Pt];n===void 0&&(n=t[Pt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Gt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Pn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Bt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}jn(function(){var r=a,i=En(n),o=[];e:{var s=yi.get(e);if(s!==void 0){var c=Gn,u=e;switch(e){case`keypress`:if(Bn(n)===0)break e;case`keydown`:case`keyup`:c=lr;break;case`focusin`:u=`focus`,c=er;break;case`focusout`:u=`blur`,c=er;break;case`beforeblur`:case`afterblur`:c=er;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Qn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=$n;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=fr;break;case fi:case pi:case mi:c=tr;break;case vi:c=pr;break;case`scroll`:case`scrollend`:c=qn;break;case`wheel`:c=mr;break;case`copy`:case`cut`:case`paste`:c=nr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=ur;break;case`submit`:c=dr;break;case`toggle`:case`beforetoggle`:c=hr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Mn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==Tn&&(u=n.relatedTarget||n.fromElement)&&(Bt(u)||u[Nt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Bt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Qn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ur,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ht(s),h=c==null?u:Ht(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Bt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?ne(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ht(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Fr;else if(kr(s)){if(Ir)_=Gr;else{_=Ur;var v=Hr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&bn(r.elementType)&&(_=Fr):_=Wr;if(_&&=_(e,r)){Ar(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ht(r):window,e){case`focusin`:(kr(v)||v.contentEditable===`true`)&&(ni=v,ri=r,ii=null);break;case`focusout`:ii=ri=ni=null;break;case`mousedown`:ai=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ai=!1,oi(o,n,i);break;case`selectionchange`:if(ti)break;case`keydown`:case`keyup`:oi(o,n,i)}var y;if(_r)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Tr?Cr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(br&&n.locale!==`ko`&&(Tr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Tr&&(y=zn()):(In=i,Ln=`value`in In?In.value:In.textContent,Tr=!0)),v=Jf(r,b),0<v.length&&(b=new rr(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=wr(n),y!==null&&(b.data=y)))),(y=yr?Er(e,n):Dr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new rr(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Mn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Mn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Mn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Mn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&gn(e,``+r);else return;break;case`className`:en(e,`class`,r);break;case`tabIndex`:en(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:en(e,n,r);break;case`style`:yn(e,r,a);return;case`data`:if(t!==`object`){en(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=Cn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=wn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=Cn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),$t(e,`popover`,r);break;case`xlinkActuate`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:tn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:tn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:$t(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=xn.get(n)||n,$t(e,n,r);else return}N=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:yn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)gn(e,r);else if(typeof r==`number`||typeof r==`bigint`)gn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=wn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Kt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Mt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}N=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):$t(e,n,r)}return}N=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}dn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&pn(e,!!r,n,!0):pn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}hn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(bn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(N=!0),a=m;break;case`name`:m!==f&&(N=!0),i=m;break;case`checked`:m!==f&&(N=!0),u=m;break;case`defaultChecked`:m!==f&&(N=!0),d=m;break;case`value`:m!==f&&(N=!0),o=m;break;case`defaultValue`:m!==f&&(N=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}un(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(N=!0),p=a;break;case`defaultValue`:a!==l&&(N=!0),c=a;break;case`multiple`:a!==l&&(N=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?pn(e,!!n,n?[]:``,!1):pn(e,!!n,t,!0)):pn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(N=!0),p=i;break;case`defaultValue`:i!==a&&(N=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}mn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(N=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(bn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[jt]=r,n[Mt]=t,np(n,e,t),j(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Lt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:w({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Bt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=ne(n,a,C),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=ne(r,a,C),t===null?t=!1:(h(t,!0,S,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),zt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Lt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===wn&&(e.onclick=null),zt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);zt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=O.d;O.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Vt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=ln(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),j(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+ln(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ln(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ln(n.imageSizes)+`"]`)):i+=`[href="`+ln(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=w({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Rt]=!0,o.onload=o.onerror=function(){Wt(o)}),j(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ln(r)+`"][href="`+ln(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=w({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),j(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ut(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=w({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);j(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),j(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ut(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=w({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),j(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=je.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ut(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Ut(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ut(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+ln(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return w({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Rt]){r.loading=1;return}}else t=e.createElement(`link`),t[Rt]=!0,t.onload=t.onerror=Wt.bind(null,t),np(t,`link`,n),j(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+ln(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ln(n.href)+`"]`);if(r)return t.instance=r,j(r),r;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),j(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,j(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),j(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,j(i),i):(r=n,(i=vm.get(a))&&(r=w({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),j(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Lt]||a[jt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,j(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),j(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:E,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=bt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bt(0),this.hiddenUpdates=bt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ri(3,null,null,t),e.current=a,a.stateNode=e,t=Ia(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},yo(a),e}function uh(e){return e?(e=Ii,e):Ii}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=xo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=So(e,r,t),n!==null&&(Pd(n,e,t),Co(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ni(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=Et(t);var n=Ni(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Vt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=mt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-st(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ye()+500,Df(0,!1))}}break;case 31:case 13:s=Ni(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=En(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Bt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Vt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Bt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,kt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Tn=r,n.target.dispatchEvent(r),Tn=null}else return t=Vt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Vt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Mt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Mt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Nt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ot();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),at=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Ec,a=Dc,o=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Nt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=n(),u=c(),d=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function f(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:d(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var p=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},m=e=>{let t=p(e);return t.charAt(0).toUpperCase()+t.slice(1)},h=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},g={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function _(e){return e!=null}function v(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??g.width,a=e.size??e.height??g.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?h(...c):h(`lucide`,...s,...c),u=t.strokeWidth??g[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??g.width)/Number(t.size??t.width??g.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(g).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&_(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&_(t.width)&&{[r(`width`)]:t.width},...`height`in t&&_(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function y(e,t={}){return v(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var b=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},ee=(0,l.createContext)({}),te=()=>(0,l.useContext)(ee),x=(0,l.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:u=[],icon:d={node:u,aliases:[],size:24},...f},p)=>{let{size:m=24,strokeWidth:g=2,absoluteStrokeWidth:_=!1,nonScalingStroke:v=!1,color:ee=`currentColor`,className:x=``}=te()??{},S=!!c||b(f),[C,ne,w=[]]=y(d,{color:e??ee,width:n??t??m,height:r??t??m,strokeWidth:i??g,absoluteStrokeWidth:a??_,nonScalingStroke:o??v,className:h(x,s),hasA11yProp:S,attributes:f});return(0,l.createElement)(C,{ref:p,...ne},[...w.map(([e,t])=>(0,l.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function S(e,t=[],n=[]){let r=typeof e==`string`?f(e,t,n):e,i=(0,l.forwardRef)(({className:e,...t},n)=>(0,l.createElement)(x,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=m(r.name)),i}var C={name:`archive`,size:24,node:[[`rect`,{width:`20`,height:`5`,x:`2`,y:`3`,rx:`1`,key:`1wp1u1`}],[`path`,{d:`M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,key:`1s80jp`}],[`path`,{d:`M10 12h4`,key:`a56b0p`}]]};C.node;var ne=S(C),w={name:`arrow-left-right`,size:24,node:[[`path`,{d:`M8 3 4 7l4 4`,key:`9rb6wj`}],[`path`,{d:`M4 7h16`,key:`6tx8e3`}],[`path`,{d:`m16 21 4-4-4-4`,key:`siv7j2`}],[`path`,{d:`M20 17H4`,key:`h6l3hr`}]]};w.node;var re=S(w),T={name:`book-bookmark`,size:24,node:[[`path`,{d:`M10 2v7.751a.25.25 0 00.407.195l2.28-1.834a.5.5 0 01.627 0l2.28 1.834A.25.25 0 0016 9.751V2`,key:`x9x4jl`}],[`path`,{d:`M4 19.5v-15A2.5 2.5 0 016.5 2H19a1 1 0 011 1v18a1 1 0 01-1 1H6.5a1 1 0 010-5H20`,key:`1889un`}]],aliases:[`book-marked`]};T.node;var ie=S(T),ae={name:`book-open-text`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M16 13h2`,key:`weia3s`}],[`path`,{d:`M16 9h2`,key:`1n7gjm`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}],[`path`,{d:`M6 13h2`,key:`1cckiz`}],[`path`,{d:`M6 9h2`,key:`1k7j9f`}]]};ae.node;var oe=S(ae),se={name:`book-open`,size:24,node:[[`path`,{d:`M12 5v16`,key:`1f6ucr`}],[`path`,{d:`M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z`,key:`1fyvmf`}]]};se.node;var ce=S(se),E={name:`bookmark-check`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}],[`path`,{d:`m9 10 2 2 4-4`,key:`1gnqz4`}]]};E.node;var le=S(E),ue={name:`bookmark`,size:24,node:[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,key:`oz39mx`}]]};ue.node;var de=S(ue),fe={name:`calendar-check-2`,size:24,node:[[`path`,{d:`M 19 3 L 5 3`,key:`1xn3iy`}],[`path`,{d:`M 21 13 L 21 5`,key:`102s58`}],[`path`,{d:`M 21 5 A2 2 0 0 0 19 3`,key:`1xylja`}],[`path`,{d:`M 3 19 A2 2 0 0 0 5 21`,key:`19jxbv`}],[`path`,{d:`M 3 5 L 3 19`,key:`1yylhw`}],[`path`,{d:`M 5 3 A2 2 0 0 0 3 5`,key:`164twa`}],[`path`,{d:`m16 19 2 2 4-4`,key:`1b14m6`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M5 21 L12.5 21`,key:`1n38e0`}],[`path`,{d:`M8 2v3`,key:`1ioesn`}]]};fe.node;var pe=S(fe),me={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};me.node;var he=S(me),ge={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};ge.node;var _e=S(ge),ve={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};ve.node;var ye=S(ve),be={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};be.node;var xe=S(be),Se={name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]};Se.node;var Ce=S(Se),D={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};D.node;var O=S(D),we={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};we.node;var Te=S(we),Ee={name:`circle`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]};Ee.node;var De=S(Ee),Oe={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]};Oe.node;var k=S(Oe),ke={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};ke.node;var Ae=S(ke),je={name:`external-link`,size:24,node:[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]};je.node;var Me=S(je),Ne={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};Ne.node;var Pe=S(Ne),Fe={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};Fe.node;var Ie=S(Fe),Le={name:`file-text`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]};Le.node;var Re=S(Le),ze={name:`globe`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]};ze.node;var Be=S(ze),Ve={name:`languages`,size:24,node:[[`path`,{d:`m5 8 6 6`,key:`1wu5hv`}],[`path`,{d:`m4 14 6-6 2-3`,key:`1k1g8d`}],[`path`,{d:`M2 5h12`,key:`or177f`}],[`path`,{d:`M7 2h1`,key:`1t2jsx`}],[`path`,{d:`m22 22-5-10-5 10`,key:`don7ne`}],[`path`,{d:`M14 18h6`,key:`1m8k6r`}]]};Ve.node;var He=S(Ve),Ue={name:`layers`,size:24,node:[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]],aliases:[`layers-3`]};Ue.node;var We=S(Ue),Ge={name:`lightbulb`,size:24,node:[[`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`,key:`1gvzjb`}],[`path`,{d:`M9 18h6`,key:`x1upvd`}],[`path`,{d:`M10 22h4`,key:`ceow96`}]]};Ge.node;var Ke=S(Ge),qe={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};qe.node;var Je=S(qe),Ye={name:`moon`,size:24,node:[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]};Ye.node;var Xe=S(Ye),Ze={name:`panel-left`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M9 3v18`,key:`fh3hqa`}]],aliases:[`sidebar`]};Ze.node;var Qe=S(Ze),$e={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};$e.node;var et=S($e),tt={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};tt.node;var nt=S(tt),rt={name:`radar`,size:24,node:[[`path`,{d:`M19.07 4.93A10 10 0 0 0 6.99 3.34`,key:`z3du51`}],[`path`,{d:`M4 6h.01`,key:`oypzma`}],[`path`,{d:`M2.29 9.62A10 10 0 1 0 21.31 8.35`,key:`qzzz0`}],[`path`,{d:`M16.24 7.76A6 6 0 1 0 8.23 16.67`,key:`1yjesh`}],[`path`,{d:`M12 18h.01`,key:`mhygvu`}],[`path`,{d:`M17.99 11.66A6 6 0 0 1 15.77 16.67`,key:`1u2y91`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}],[`path`,{d:`m13.41 10.59 5.66-5.66`,key:`mhq4k0`}]]};rt.node;var it=S(rt),at={name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]};at.node;var ot=S(at),st={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};st.node;var ct=S(st),lt={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};lt.node;var ut=S(lt),dt={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};dt.node;var ft=S(dt),pt={name:`sun`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]};pt.node;var mt=S(pt),ht={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]};ht.node;var gt=S(ht),_t={name:`volume-2`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,key:`uqj9uw`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`,key:`1q6k2b`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`,key:`ijwkga`}]]};_t.node;var vt=S(_t),yt={name:`waves-horizontal`,size:24,node:[[`path`,{d:`M2 12q2.5 2 5 0t5 0 5 0 5 0`,key:`8ddzzs`}],[`path`,{d:`M2 19q2.5 2 5 0t5 0 5 0 5 0`,key:`1wj4st`}],[`path`,{d:`M2 5q2.5 2 5 0t5 0 5 0 5 0`,key:`69x50u`}]],aliases:[`waves`]};yt.node;var bt=S(yt),xt={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};xt.node;var St=S(xt),Ct={contrast:{shortLabel:`转折/让步`,tag:`逻辑：转折/让步`,description:`语意反转、让步退守或对比切分处，常为段落真正重心所在`,cssClass:`radar-contrast`},boundary:{shortLabel:`程度/范围`,tag:`边界：程度/范围限制`,description:`限定幅度的词项，决定选项中绝对化与温和表述的正误边界`,cssClass:`radar-boundary`},attitude:{shortLabel:`作者态度`,tag:`态度：怀疑/否定/肯定`,description:`体现作者评价立场、质疑、警示或认可的倾向词`,cssClass:`radar-attitude`},causality:{shortLabel:`因果推论`,tag:`逻辑：因果推论`,description:`标明成因、触发机制、后果与推论链条的连接枢纽`,cssClass:`radar-causality`}},wt=[{pattern:`on the contrary`,category:`contrast`},{pattern:`in spite of`,category:`contrast`},{pattern:`by contrast`,category:`contrast`},{pattern:`in contrast`,category:`contrast`},{pattern:`rather than`,category:`contrast`},{pattern:`even though`,category:`contrast`},{pattern:`even so`,category:`contrast`},{pattern:`at odds with`,category:`contrast`},{pattern:`as opposed to`,category:`contrast`},{pattern:`contrary to`,category:`contrast`},{pattern:`however`,category:`contrast`},{pattern:`yet`,category:`contrast`},{pattern:`nonetheless`,category:`contrast`},{pattern:`nevertheless`,category:`contrast`},{pattern:`albeit`,category:`contrast`},{pattern:`whereas`,category:`contrast`},{pattern:`notwithstanding`,category:`contrast`},{pattern:`although`,category:`contrast`},{pattern:`though`,category:`contrast`},{pattern:`despite`,category:`contrast`},{pattern:`conversely`,category:`contrast`},{pattern:`instead`,category:`contrast`},{pattern:`while`,category:`contrast`},{pattern:`unlike`,category:`contrast`},{pattern:`otherwise`,category:`contrast`},{pattern:`by no means`,category:`boundary`},{pattern:`little more than`,category:`boundary`},{pattern:`nothing short of`,category:`boundary`},{pattern:`far from`,category:`boundary`},{pattern:`at best`,category:`boundary`},{pattern:`at most`,category:`boundary`},{pattern:`at least`,category:`boundary`},{pattern:`in part`,category:`boundary`},{pattern:`barely`,category:`boundary`},{pattern:`merely`,category:`boundary`},{pattern:`scarcely`,category:`boundary`},{pattern:`hardly`,category:`boundary`},{pattern:`largely`,category:`boundary`},{pattern:`virtually`,category:`boundary`},{pattern:`exclusively`,category:`boundary`},{pattern:`solely`,category:`boundary`},{pattern:`rarely`,category:`boundary`},{pattern:`seldom`,category:`boundary`},{pattern:`scant`,category:`boundary`},{pattern:`predominantly`,category:`boundary`},{pattern:`overwhelmingly`,category:`boundary`},{pattern:`marginally`,category:`boundary`},{pattern:`modestly`,category:`boundary`},{pattern:`partially`,category:`boundary`},{pattern:`partial`,category:`boundary`},{pattern:`strictly`,category:`boundary`},{pattern:`utterly`,category:`boundary`},{pattern:`entirely`,category:`boundary`},{pattern:`wholesale`,category:`boundary`},{pattern:`chiefly`,category:`boundary`},{pattern:`primarily`,category:`boundary`},{pattern:`narrow`,category:`boundary`},{pattern:`finite`,category:`boundary`},{pattern:`mere`,category:`boundary`},{pattern:`only`,category:`boundary`},{pattern:`never`,category:`boundary`},{pattern:`inevitably`,category:`boundary`},{pattern:`undeniably`,category:`boundary`},{pattern:`fall short of`,category:`attitude`,subTag:`否定/批评`},{pattern:`skeptical`,category:`attitude`,subTag:`怀疑`},{pattern:`sceptical`,category:`attitude`,subTag:`怀疑`},{pattern:`skepticism`,category:`attitude`,subTag:`怀疑`},{pattern:`dubious`,category:`attitude`,subTag:`怀疑`},{pattern:`questionable`,category:`attitude`,subTag:`怀疑`},{pattern:`overlook`,category:`attitude`,subTag:`批评/忽略`},{pattern:`undermine`,category:`attitude`,subTag:`否定/削弱`},{pattern:`flawed`,category:`attitude`,subTag:`否定/缺陷`},{pattern:`flaw`,category:`attitude`,subTag:`否定/缺陷`},{pattern:`misguided`,category:`attitude`,subTag:`否定/误导`},{pattern:`unwarranted`,category:`attitude`,subTag:`否定/缺乏依据`},{pattern:`unfounded`,category:`attitude`,subTag:`否定/无根据`},{pattern:`fallacy`,category:`attitude`,subTag:`否定/谬误`},{pattern:`illusion`,category:`attitude`,subTag:`否定/幻觉`},{pattern:`myth`,category:`attitude`,subTag:`否定/迷思`},{pattern:`naive`,category:`attitude`,subTag:`批评/天真`},{pattern:`short-sighted`,category:`attitude`,subTag:`批评/短视`},{pattern:`exaggerate`,category:`attitude`,subTag:`批评/夸大`},{pattern:`overstate`,category:`attitude`,subTag:`批评/夸大`},{pattern:`underestimate`,category:`attitude`,subTag:`批评/低估`},{pattern:`dismiss`,category:`attitude`,subTag:`否定/轻视`},{pattern:`caution`,category:`attitude`,subTag:`审慎/警示`},{pattern:`warn`,category:`attitude`,subTag:`警示`},{pattern:`troubling`,category:`attitude`,subTag:`担忧`},{pattern:`alarming`,category:`attitude`,subTag:`警示`},{pattern:`fragility`,category:`attitude`,subTag:`负面/脆弱`},{pattern:`fragile`,category:`attitude`,subTag:`负面/脆弱`},{pattern:`vulnerable`,category:`attitude`,subTag:`负面/脆弱`},{pattern:`precarious`,category:`attitude`,subTag:`负面/不稳`},{pattern:`tenuous`,category:`attitude`,subTag:`怀疑/薄弱`},{pattern:`superficial`,category:`attitude`,subTag:`批评/肤浅`},{pattern:`complacency`,category:`attitude`,subTag:`批评/自满`},{pattern:`pernicious`,category:`attitude`,subTag:`否定/有害`},{pattern:`ironically`,category:`attitude`,subTag:`讽刺/反思`},{pattern:`paradoxically`,category:`attitude`,subTag:`反讽/悖论`},{pattern:`regrettably`,category:`attitude`,subTag:`遗憾`},{pattern:`hail`,category:`attitude`,subTag:`肯定/盛赞`},{pattern:`plausible`,category:`attitude`,subTag:`肯定/合理`},{pattern:`warrant`,category:`attitude`,subTag:`肯定/合理化`},{pattern:`compelling`,category:`attitude`,subTag:`肯定/有说服力`},{pattern:`convincing`,category:`attitude`,subTag:`肯定/可信`},{pattern:`credible`,category:`attitude`,subTag:`肯定/可信`},{pattern:`endorse`,category:`attitude`,subTag:`肯定/支持`},{pattern:`advocate`,category:`attitude`,subTag:`肯定/倡导`},{pattern:`promising`,category:`attitude`,subTag:`肯定/有前景`},{pattern:`prudent`,category:`attitude`,subTag:`肯定/审慎`},{pattern:`vital`,category:`attitude`,subTag:`强调/关键`},{pattern:`crucially`,category:`attitude`,subTag:`强调/关键`},{pattern:`notably`,category:`attitude`,subTag:`强调/值得注意`},{pattern:`profound`,category:`attitude`,subTag:`肯定/深远`},{pattern:`benign`,category:`attitude`,subTag:`温和/无害`},{pattern:`sound`,category:`attitude`,subTag:`肯定/稳妥`},{pattern:`valid`,category:`attitude`,subTag:`肯定/有效`},{pattern:`rightly`,category:`attitude`,subTag:`认同/有理`},{pattern:`give rise to`,category:`causality`},{pattern:`in light of`,category:`causality`},{pattern:`as a result`,category:`causality`},{pattern:`by virtue of`,category:`causality`},{pattern:`stem from`,category:`causality`},{pattern:`account for`,category:`causality`},{pattern:`attribute to`,category:`causality`},{pattern:`lead to`,category:`causality`},{pattern:`result in`,category:`causality`},{pattern:`result from`,category:`causality`},{pattern:`owing to`,category:`causality`},{pattern:`due to`,category:`causality`},{pattern:`because of`,category:`causality`},{pattern:`hinge on`,category:`causality`},{pattern:`hence`,category:`causality`},{pattern:`thereby`,category:`causality`},{pattern:`therefore`,category:`causality`},{pattern:`thus`,category:`causality`},{pattern:`consequently`,category:`causality`},{pattern:`accordingly`,category:`causality`},{pattern:`trigger`,category:`causality`},{pattern:`induce`,category:`causality`},{pattern:`yield`,category:`causality`},{pattern:`provoke`,category:`causality`},{pattern:`prompt`,category:`causality`},{pattern:`foster`,category:`causality`},{pattern:`breed`,category:`causality`},{pattern:`entail`,category:`causality`},{pattern:`because`,category:`causality`}],Tt=[[`account for`,`解释……的原因；占（比例、份额）`,`explain; make up a share of`,`高频考点：既可表因果解释，也可表数据占比`],[`in light of`,`鉴于；考虑到；根据`,`considering; taking into account`,`引出判断依据或背景前提`],[`in the light of`,`鉴于；考虑到；按照`,`in view of; considering`],[`attribute to`,`把……归因于；认为是……的结果`,`credit to; regard as caused by`,`常用于被动 be attributed to`],[`be attributed to`,`归因于；由……引起`,`be caused by; be credited to`],[`be subject to`,`易受……影响的；须服从/受制于……`,`liable to; governed by; exposed to`,`高频熟词僻义搭配`],[`subject to`,`受……支配；以……为条件；易遭受`,`dependent on; exposed to`],[`give rise to`,`引起；导致；催生`,`cause; bring about; trigger`],[`at the expense of`,`以牺牲……为代价`,`at the cost of; harming`],[`by no means`,`绝不；丝毫不`,`not at all; in no way`,`强否定边界标记`],[`in terms of`,`就……而言；在……方面`,`regarding; with respect to`],[`in the wake of`,`紧随……之后；作为……的后果`,`following; as an aftermath of`],[`give way to`,`让位于；被……取代；屈服于`,`yield to; be replaced by`],[`stem from`,`源于；由……造成`,`originate from; arise from`],[`hinge on`,`取决于；以……为关键`,`depend crucially on`],[`hinge upon`,`取决于；以……为核心前提`,`depend entirely on`],[`at odds with`,`与……不一致；与……相冲突`,`in conflict with; inconsistent with`],[`fall short of`,`未达到；辜负；不及`,`fail to reach; be insufficient for`],[`on the grounds that`,`基于……的理由；因为`,`for the reason that`],[`on the ground of`,`基于……理由`,`because of; on the basis of`],[`by virtue of`,`凭借；由于；依靠`,`because of; through the power of`],[`take into account`,`把……纳入考虑；顾及`,`consider; factor in`],[`take account of`,`考虑到；顾及`,`consider; allow for`],[`take for granted`,`想当然地认为；视作理所当然`,`assume without questioning`],[`pave the way for`,`为……铺平道路；创造条件`,`prepare for; make possible`],[`at the mercy of`,`任由……摆布；受……支配`,`completely controlled by; vulnerable to`],[`in favor of`,`支持；赞成；有利于`,`supporting; preferring`],[`in favour of`,`支持；赞成；有利于`,`supporting; preferring`],[`contrary to`,`与……相反；违背`,`opposite to; against`],[`on the contrary`,`恰恰相反`,`quite the opposite`],[`regardless of`,`不管；不顾；无论`,`without being affected by`],[`prior to`,`在……之前；先于`,`before; earlier than`],[`as opposed to`,`与……相对；而不是`,`rather than; in contrast with`],[`in conjunction with`,`与……结合；协同`,`together with; alongside`],[`rather than`,`而不是；宁愿……也不`,`instead of; not`],[`other than`,`除了……之外；不同于`,`except for; apart from`],[`more than`,`超过；不仅仅是`,`exceeding; beyond merely`],[`no more than`,`仅仅；只不过`,`only; merely`],[`not more than`,`至多；不超过`,`at most`],[`less than`,`少于；决不；远非`,`fewer than; far from`],[`nothing short of`,`简直就是；不亚于`,`equal to; nothing less than`],[`little more than`,`只不过是；充其量只是`,`barely more than; merely`],[`far from`,`远非；绝不；离……还很远`,`not at all; nowhere near`],[`at best`,`充其量；至多`,`under the best view; no better than`,`边界限定高频短语`],[`at worst`,`在最坏情况下；至坏`,`under the worst outcome`],[`at least`,`至少；起码`,`not less than`],[`at most`,`至多；最多`,`not more than`],[`at large`,`普遍地；整体上；逍遥法外`,`as a whole; in general; uncaptured`],[`at stake`,`处于危险中；攸关成败`,`at risk; on the line`],[`at random`,`随机地；任意地`,`by chance; without pattern`],[`at length`,`详尽地；最终`,`in detail; eventually`],[`at ease`,`自在；安心；从容`,`relaxed; comfortable`],[`at hand`,`在手边；即将到来`,`nearby; imminent`],[`at issue`,`正在争论中的；关键所在`,`under debate; in question`],[`at a loss`,`不知所措；亏损`,`confused; losing money`],[`at first glance`,`乍一看；初看之下`,`on initial inspection`],[`in contrast`,`相比之下；截然不同`,`by comparison; differently`],[`by contrast`,`与之相对；相比之下`,`in stark comparison`],[`in spite of`,`尽管；不顾`,`despite; regardless of`],[`in response to`,`作为对……的回应；响应`,`replying to; reacting to`],[`in addition to`,`除……之外（还）`,`besides; as well as`],[`in accordance with`,`依照；符合；与……一致`,`consistent with; following`],[`in line with`,`与……一致；符合`,`aligned with; matching`],[`in keeping with`,`与……相协调；符合`,`consistent with`],[`in proportion to`,`与……成比例；按……比例`,`relative to; matching the scale of`],[`in relation to`,`关于；与……相比`,`concerning; compared with`],[`in regard to`,`关于；就……而言`,`regarding; about`],[`with regard to`,`关于；至于`,`concerning; respecting`],[`with respect to`,`关于；在……方面`,`regarding; in terms of`],[`in comparison with`,`与……相比`,`compared to`],[`in return for`,`作为对……的回报`,`in exchange for`],[`in exchange for`,`作为……的交换`,`traded for`],[`in quest of`,`寻求；探索`,`searching for`],[`in pursuit of`,`追求；追寻`,`striving for; chasing`],[`in search of`,`寻找；搜寻`,`looking for`],[`in need of`,`需要`,`requiring`],[`in charge of`,`负责；掌管`,`responsible for`],[`in possession of`,`拥有；占有`,`owning; holding`],[`in control of`,`控制；掌控`,`directing; managing`],[`in defense of`,`为……辩护；保卫`,`defending; supporting`],[`in support of`,`支持；拥护`,`backing; advocating`],[`in place of`,`代替；取代`,`instead of`],[`in case of`,`如果发生；万一`,`in the event of`],[`in the event of`,`如果发生；倘若`,`should something occur`],[`in the face of`,`面对（困难、压力等）`,`confronting; despite`],[`in the midst of`,`在……之中；正值……之际`,`during; surrounded by`],[`in the course of`,`在……过程中`,`during; over the span of`],[`in the long run`,`从长远来看`,`over time; ultimately`],[`in the short run`,`在短期内`,`in the near term`],[`in the long term`,`从长期来看`,`over the long horizon`],[`in the first place`,`首先；起初；本来`,`originally; to begin with`],[`in the final analysis`,`归根结底；说到底`,`ultimately; all things considered`],[`in essence`,`本质上；实质上`,`fundamentally; basically`],[`in principle`,`原则上；大体上`,`theoretically; in general`],[`in practice`,`在实践中；实际上`,`in actual operation`],[`in effect`,`实际上；生效中`,`virtually; in force`],[`in fact`,`事实上；其实`,`actually; in reality`],[`in particular`,`尤其；特别`,`especially; specifically`],[`in general`,`总的来说；普遍地`,`broadly; overall`],[`in part`,`部分地；在一定程度上`,`partially; to some degree`],[`in turn`,`反过来；依次；转而`,`consequently; sequentially`],[`in vain`,`徒劳；白费力气`,`without success; fruitlessly`],[`in advance`,`提前；预先`,`ahead of time`],[`in brief`,`简言之；简要地说`,`briefly; to summarize`],[`in short`,`简而言之；总之`,`in summary; briefly`],[`in sum`,`总而言之；概括地说`,`to sum up`],[`in full`,`完全地；足额地`,`completely; without omission`],[`in detail`,`详细地`,`thoroughly`],[`in person`,`亲自；当面`,`physically present`],[`in private`,`私下里；秘密地`,`privately`],[`in public`,`公开地；当众`,`openly`],[`in theory`,`理论上`,`conceptually`],[`in doubt`,`不确定；存疑`,`uncertain; questionable`],[`in jeopardy`,`处于危险/岌岌可危之中`,`at serious risk`],[`in decline`,`处于衰退中；走下坡路`,`decreasing; weakening`],[`in force`,`生效；有效；大批出动`,`active; legally binding`],[`in store`,`即将到来；蓄势待发`,`waiting ahead; upcoming`],[`on behalf of`,`代表；为了……的利益`,`representing`],[`on the basis of`,`基于；根据`,`founded upon; using`],[`on the verge of`,`濒临；接近于`,`about to; on the brink of`],[`on the brink of`,`处于……的边缘`,`very close to`],[`on the whole`,`总体而言；大体上`,`overall; generally`],[`on average`,`平均而言`,`typically; on mean`],[`on purpose`,`故意地；有意地`,`intentionally`],[`on track`,`步入正轨；按计划推进`,`progressing as planned`],[`on paper`,`在纸面上；理论上（未必落地）`,`in theory only; nominally`],[`on occasion`,`偶尔；有时`,`sometimes; periodically`],[`on top of`,`除……之外；掌控局面`,`in addition to; in control of`],[`on account of`,`由于；因为`,`because of`],[`by means of`,`借助；通过……手段`,`using; via`],[`by way of`,`经由；通过；作为……方式`,`via; as a form of`],[`by accident`,`偶然；意外地`,`unintentionally; by chance`],[`by chance`,`偶然；碰巧`,`accidentally; randomly`],[`by design`,`蓄意地；刻意安排地`,`intentionally; by plan`],[`by far`,`迄今为止；明显最……`,`by a wide margin`],[`by and large`,`总体上；大体说来`,`generally; for the most part`],[`for the sake of`,`为了……的缘故`,`for the benefit of`],[`for fear of`,`唯恐；以免`,`to avoid the risk of`],[`for good`,`永久地；一劳永逸地`,`permanently`],[`for instance`,`例如`,`for example`],[`for the most part`,`在很大程度上；多半`,`mostly; largely`],[`for all`,`尽管；虽然`,`despite; notwithstanding`],[`out of the question`,`不可能；无从谈起`,`impossible; ruled out`],[`out of proportion`,`不成比例；过于夸大`,`excessive; unbalanced`],[`out of place`,`格格不入；不得体`,`unsuitable; awkward`],[`out of date`,`过时的；落伍的`,`obsolete; outdated`],[`out of touch`,`脱节；失去联系`,`disconnected; unaware`],[`out of reach`,`触不可及；超出范围`,`unattainable`],[`under pressure`,`处于压力之下`,`facing strain or urgency`],[`under threat`,`受到威胁`,`endangered`],[`under scrutiny`,`受到严密审视`,`being closely examined`],[`under way`,`正在进行中`,`in progress`],[`with the exception of`,`除……之外`,`excluding; apart from`],[`with a view to`,`着眼于；旨在`,`with the aim of`],[`with an eye to`,`着眼于；盘算着`,`aiming toward`],[`beyond doubt`,`毫无疑问；确定无疑`,`certainly; undeniably`],[`beyond measure`,`难以估量；极其`,`immeasurably`],[`beyond reach`,`遥不可及`,`out of grasp`],[`beyond recognition`,`面目全非；无法辨认`,`completely altered`],[`above all`,`最重要的是；首先`,`most importantly`],[`after all`,`毕竟；终究`,`nevertheless; in the end`],[`all in all`,`总而言之；总的来看`,`altogether; overall`],[`as a whole`,`作为一个整体；总体上`,`entirely; collectively`],[`as a rule`,`通常；一般说来`,`generally; normally`],[`as a result`,`结果；因此`,`consequently`],[`as a result of`,`由于……的结果`,`because of`],[`as a matter of fact`,`事实上；其实`,`actually`],[`as far as`,`就……而言；远至`,`to the extent that`],[`as long as`,`只要；长达`,`provided that`],[`as well as`,`以及；除……之外还`,`in addition to`],[`even so`,`即便如此`,`nevertheless; still`],[`even though`,`尽管；虽然`,`although`],[`even if`,`即使；纵然`,`whether or not`],[`sooner or later`,`迟早；总有一天`,`eventually`],[`time and again`,`一再；屡次`,`repeatedly`],[`now and then`,`时不时地；偶尔`,`occasionally`],[`once and for all`,`一劳永逸地；彻底地`,`decisively; permanently`],[`by the same token`,`出于同样原因；同样地`,`for the same reason`],[`to some extent`,`在一定程度上`,`partially`],[`to a large extent`,`在很大程度上`,`largely; mostly`],[`to a degree`,`在某种程度上`,`somewhat`],[`to the extent that`,`到……的程度；只要`,`insofar as`],[`to the contrary`,`相反地`,`indicating the opposite`],[`to the point`,`切中要害；中肯`,`relevant; concise`],[`up to`,`多达；取决于；胜任`,`as much as; depending on`],[`due to`,`由于；归因于`,`caused by; because of`],[`owing to`,`由于；因为`,`because of`],[`thanks to`,`多亏；由于`,`because of; aided by`],[`according to`,`根据；按照`,`as stated by; following`],[`apart from`,`除……之外`,`besides; except for`],[`aside from`,`除……之外`,`apart from`],[`instead of`,`代替；而不是`,`in place of`],[`ahead of`,`领先于；在……之前`,`before; surpassing`],[`short of`,`缺乏；不足；除非达到`,`lacking; less than`],[`bring about`,`导致；引发；促成`,`cause to happen; produce`],[`bring up`,`提出（议题）；抚养`,`raise a topic; rear`],[`bring forward`,`提出；提前`,`propose; move earlier`],[`bring down`,`降低；推翻`,`reduce; topple`],[`bring into play`,`使发挥作用；调动`,`activate; put into effect`],[`carry out`,`执行；实施；开展`,`execute; conduct`],[`carry on`,`继续；坚持`,`continue`],[`carry over`,`延续；结转`,`extend into a later period`],[`come about`,`发生；产生`,`happen; occur`],[`come across`,`偶遇；给人的印象是`,`encounter; seem`],[`come down to`,`归结为；实质上是`,`boil down to; amount to`],[`come into being`,`形成；诞生`,`begin to exist`],[`come into effect`,`生效；开始实施`,`take effect`],[`come to terms with`,`接受（现实）；与……妥协`,`accept; reconcile with`],[`come up with`,`提出；想出（方案、想法）`,`devise; produce`],[`cope with`,`应对；妥善处理`,`deal effectively with`],[`deal with`,`处理；涉及；应对`,`handle; address`],[`do away with`,`废除；消除`,`abolish; eliminate`],[`draw on`,`利用；借鉴；动用`,`make use of; rely on`],[`draw upon`,`借助；汲取`,`tap into; utilize`],[`draw a distinction`,`做出区分；划清界限`,`differentiate clearly`],[`end up`,`最终成为；以……告终`,`ultimately become or arrive at`],[`engage in`,`参与；从事`,`participate in; undertake`],[`figure out`,`弄清楚；想出`,`understand; solve`],[`find fault with`,`挑剔；指责`,`criticize; complain about`],[`focus on`,`聚焦于；专注于`,`concentrate on`],[`get rid of`,`摆脱；消除`,`eliminate; discard`],[`get across`,`传达清楚；使理解`,`communicate clearly`],[`give in`,`屈服；让步`,`surrender; yield`],[`give up`,`放弃；戒除`,`abandon; cease`],[`give off`,`散发；放出`,`emit; release`],[`go through`,`经历；仔细检查；通过`,`experience; examine`],[`go beyond`,`超越；超出……范围`,`exceed; surpass`],[`hold back`,`抑制；阻拦；隐瞒`,`restrain; withhold`],[`hold up`,`阻碍；耽搁；经得起检验`,`delay; remain valid`],[`keep pace with`,`与……并驾齐驱；跟上`,`stay level with`],[`keep up with`,`跟上；保持同步`,`stay abreast of`],[`keep track of`,`追踪；记录；掌握动态`,`monitor; follow`],[`lay off`,`解雇；裁员`,`dismiss from work`],[`lay out`,`阐述；规划；展示`,`present clearly; arrange`],[`lead to`,`导致；通向`,`cause; result in`],[`leave out`,`遗漏；排除`,`omit; exclude`],[`live up to`,`不辜负；符合（期望、标准）`,`fulfill; meet expectations`],[`look into`,`调查；研究`,`investigate; examine`],[`look down on`,`轻视；看不起`,`despise; regard as inferior`],[`look forward to`,`期待；盼望`,`anticipate eagerly`],[`make sense`,`有道理；讲得通`,`be logical; be intelligible`],[`make sense of`,`理解；弄懂`,`comprehend; interpret`],[`make up for`,`弥补；补偿`,`compensate for`],[`make use of`,`利用；使用`,`utilize`],[`make way for`,`为……让路`,`clear space for; yield to`],[`pay off`,`奏效；得到回报；还清`,`succeed; yield reward; repay`],[`phase out`,`逐步淘汰；分阶段退出`,`gradually discontinue`],[`point out`,`指出；指明`,`indicate; highlight`],[`put forward`,`提出（观点、建议）`,`propose; advance`],[`put off`,`推迟；拖延；使反感`,`postpone; deter`],[`put up with`,`容忍；忍受`,`tolerate; endure`],[`refer to`,`提及；指的是；查阅`,`mention; denote; consult`],[`rely on`,`依赖；依靠`,`depend on`],[`rely upon`,`依赖；指望`,`depend upon`],[`resort to`,`诉诸；求助于（常指无奈之举）`,`turn to as a last option`],[`result in`,`导致；造成（后接结果）`,`cause; produce`],[`result from`,`源于；因……而起（后接原因）`,`arise from`],[`rule out`,`排除……的可能性`,`exclude; eliminate as impossible`],[`run into`,`遇到（困难）；撞上`,`encounter; collide with`],[`run out of`,`用完；耗尽`,`exhaust the supply of`],[`scale back`,`缩减；削减规模`,`reduce in scope`],[`set aside`,`搁置；留出；拨出`,`put off; reserve`],[`set off`,`引发；触发；出发`,`trigger; start`],[`set out`,`着手；动身；阐明`,`begin; aim; state clearly`],[`set up`,`建立；创立；安排`,`establish; arrange`],[`shed light on`,`阐明；使……更清楚`,`clarify; illuminate`],[`single out`,`单独挑出；特别选中`,`select specifically`],[`sort out`,`理清；解决；分类`,`resolve; organize`],[`speak of`,`提及；显示；证明`,`mention; indicate`],[`stand for`,`代表；主张；容忍`,`represent; support`],[`stand out`,`突出；显眼；出众`,`be conspicuous; excel`],[`stick to`,`坚持；信守`,`adhere to; persist in`],[`strip out`,`剥离；剔除`,`remove; eliminate`],[`subscribe to`,`认同；赞同（观点）；订阅`,`endorse; agree with; sign up for`],[`sum up`,`总结；概括`,`summarize`],[`take on`,`承担；呈现；雇佣`,`assume; acquire; hire`],[`take over`,`接管；占主导`,`assume control of`],[`take up`,`占据（时间/空间）；开始从事`,`occupy; begin`],[`take advantage of`,`利用；占……的便宜`,`make use of; exploit`],[`take a toll on`,`对……造成损害/消耗`,`harm; extract a heavy cost from`],[`take its toll`,`造成损失；产生负面消耗`,`cause harm over time`],[`tap into`,`开发利用；接入`,`draw upon; harness`],[`think twice`,`三思；慎重考虑`,`reconsider carefully`],[`throw light on`,`阐明；揭示`,`clarify; explain`],[`trace back to`,`追溯到`,`originate in; date back to`],[`turn out`,`结果是；证明是；生产`,`prove to be; produce`],[`turn down`,`拒绝；调低`,`reject; lower`],[`turn to`,`求助于；转向`,`resort to; shift toward`],[`wear off`,`逐渐消退；减弱`,`fade away; diminish`],[`weigh against`,`与……权衡对比`,`balance in comparison with`],[`wipe out`,`彻底摧毁；抹去`,`destroy completely; eradicate`],[`work out`,`解决；制定出；奏效`,`solve; devise; succeed`],[`carve out`,`开辟出；留出；赢得`,`create through effort; reserve`],[`lock away`,`锁存；封存`,`store securely; sequester`],[`defer to`,`听从；尊重并顺从`,`yield to the judgment of`],[`break stride`,`乱了阵脚；停顿`,`lose rhythm or momentum`],[`be prone to`,`易于……的；有……倾向的`,`likely to suffer from or do`],[`prone to`,`易于；倾向于`,`susceptible to; inclined to`],[`be bound to`,`注定；必然会`,`certain to; inevitable to`],[`be apt to`,`易于；往往会`,`inclined to; likely to`],[`be reluctant to`,`不情愿；勉强`,`unwilling to; hesitant to`],[`reluctant to`,`不情愿；不乐意`,`unwilling to`],[`be inclined to`,`倾向于；有意于`,`tending to; disposed to`],[`be conducive to`,`有助于；有益于`,`helpful in producing`],[`conducive to`,`有助于；利于`,`favorable to`],[`be immune to`,`免受……影响的；免疫的`,`unaffected by; resistant to`],[`be vulnerable to`,`易受……伤害的；脆弱的`,`exposed to; easily harmed by`],[`vulnerable to`,`易受……冲击的`,`susceptible to`],[`be susceptible to`,`易受……影响的；敏感的`,`easily affected by`],[`be compatible with`,`与……兼容；与……相容`,`able to coexist with`],[`be consistent with`,`与……一致；相符`,`in agreement with`],[`be obsessed with`,`痴迷于；受……困扰`,`preoccupied with`],[`be derived from`,`源自于；从……派生`,`obtained or originating from`],[`be committed to`,`致力于；坚定投入于`,`dedicated to`],[`be devoted to`,`献身于；专用于`,`dedicated to`],[`be accustomed to`,`习惯于`,`used to; familiar with`],[`accustomed to`,`习惯于`,`familiar with`],[`be opposed to`,`反对`,`against`],[`be entitled to`,`有权享有；有资格`,`have the right to`],[`be obliged to`,`被迫；有义务`,`required to; indebted to`],[`be capable of`,`有能力……的`,`able to`],[`capable of`,`能够；有能力`,`able to`],[`be aware of`,`意识到；知晓`,`conscious of`],[`be skeptical of`,`对……持怀疑态度`,`doubtful about`],[`skeptical of`,`怀疑……的`,`doubtful of`],[`be critical of`,`批评……的；对……持审慎态度的`,`disapproving of`],[`be indicative of`,`表明；预示`,`suggesting; pointing to`],[`be characteristic of`,`是……特有的；典型的`,`typical of`],[`be independent of`,`独立于；不受……影响`,`free from the control of`],[`be worthy of`,`值得……的；配得上`,`deserving of`],[`worthy of`,`值得的`,`meriting`],[`be synonymous with`,`与……同义；等同于`,`closely associated with; equivalent to`],[`be skewed toward`,`偏向于；向……倾斜`,`biased in favor of`],[`skewed toward`,`向……倾斜；偏向`,`tilted toward`],[`be rooted in`,`植根于；源于`,`firmly based in`],[`be embedded in`,`嵌入；深深植根于`,`firmly fixed within`],[`be locked in`,`被锁定在；深陷于`,`trapped or fixed in`],[`be woven into`,`融入；交织进`,`integrated into`],[`in a matter of`,`仅仅在……（时间）之内`,`within the brief span of`],[`a growing body of`,`越来越多的（证据、研究等）`,`an increasing collection of`],[`a vast share of`,`很大一部分`,`a large proportion of`],[`after the fact`,`事后；在事情发生之后`,`retrospectively; afterward`],[`for a fortnight`,`持续两周`,`for two weeks`],[`margin for error`,`容错空间；出错余地`,`room for mistakes`],[`in fair weather`,`在顺境中；风平浪静时`,`during favorable conditions`],[`weather the storm`,`经受住风暴；渡过难关`,`survive a severe crisis`]].map(([e,t,n,r])=>({phrase:e,zh:t,en:n,note:r})),Et=new Map(Tt.map(e=>[e.phrase.toLowerCase(),e])),Dt=`abandon|放弃；抛弃||leave,quit,give up
abide|遵守；忍受||follow,endure,accept
ability|能力；才能||skill,power,capacity
abnormal|反常的；异常的||unusual,odd,strange
abolish|废除；取消||end,cancel,ban
abrupt|突然的；唐突的||sudden,sharp,blunt
absence|缺席；缺乏||lack,gap,missing
absent|缺席的；心不在焉的||missing,away,lacking
absolute|绝对的；完全的||total,complete,pure
absorb|吸收；承担（成本）；吸引|承担（费用）；全神贯注|soak up,take in,bear
abstract|抽象的；摘要|提炼；摘要|general,summary,concept
absurd|荒谬的；可笑的||silly,foolish,wild
abundance|丰富；充裕||plenty,wealth,surplus
abundant|丰富的；充裕的||plentiful,rich,ample
abuse|滥用；虐待；辱骂||misuse,harm,mistreat
academic|学术的；学院的||scholarly,school,theoretical
accelerate|加速；促进||speed up,quicken,boost
accent|口音；重音；强调|强调，着重|tone,stress,focus
accept|接受；认可||take,agree,receive
acceptable|可接受的；合意的||okay,fair,suitable
access|通道；获取机会；访问||entry,reach,use
accessible|易接近的；易懂的||open,clear,reachable
accident|意外；事故||crash,chance,mishap
acclaim|盛赞；喝彩||praise,cheer,applaud
accommodate|容纳；适应；调解|适应；提供便利|house,fit,adjust
accompany|陪伴；伴随||join,follow,go with
accomplish|完成；实现||achieve,finish,complete
accord|一致；协议；给予|赋予，给予|agree,match,grant
accordance|一致；依照||agreement,harmony
accordingly|因此；相应地||so,therefore,suitably
account|账目；解释；占比|说明原因；占份额|report,explain,share
accountability|问责制；责任归属||responsibility,answerability
accountable|负有责任的；须作交代的||responsible,answerable
accumulate|积累；积聚||gather,build up,collect
accuracy|准确性；精确度||exactness,precision
accurate|准确的；精确的||exact,correct,true
accuse|指责；控告||blame,charge,fault
accustom|使习惯于||familiarize,adapt
accustomed|习惯的；惯常的||used to,familiar
achieve|实现；达到||reach,gain,accomplish
acknowledge|承认；致谢||admit,recognize,accept
acquaint|使熟悉；使了解||inform,introduce
acquire|获得；习得||gain,get,obtain
acquisition|获得；收购||purchase,gain,takeover
activate|激活；启动||start,trigger,turn on
active|活跃的；积极的||lively,busy,engaged
activist|激进分子；积极推动者||campaigner,advocate
actual|实际的；真实的||real,true,genuine
acute|剧烈的；敏锐的；急性的||sharp,severe,keen
adapt|适应；改编||adjust,fit,modify
addict|上瘾者；使沉迷||hook,depend on
addition|增加；附加物||extra,plus,increase
additional|额外的；附加的||extra,added,more
address|地址；演讲；处理应对|处理，着手解决；演说|tackle,handle,speak to
adequate|充足的；胜任的||enough,sufficient,fair
adhere|坚持；遵守；粘附||stick,follow,cling
adjacent|邻近的；毗连的||nearby,next to,close
adjust|调整；适应||adapt,change,tune
administer|管理；施行；给予||manage,run,apply
administration|行政；管理；政府||management,government
admire|钦佩；赞赏||respect,praise,value
admission|准入；承认；入场费||entry,confession
admit|承认；准许进入||accept,confess,allow
adolescent|青少年；青春期的||teenager,youth
adopt|采纳；收养||choose,take up,accept
adore|崇敬；极喜爱||love,admire,cherish
adult|成年人；成熟的||grown-up,mature
advance|推进；进展；提前|提出（观点）；预付|progress,move forward,propose
advanced|先进的；高阶的||modern,ahead,complex
advantage|优势；有利条件||benefit,edge,gain
advent|到来；出现||arrival,start,coming
adventure|冒险；奇遇||risk,journey,quest
adverse|不利的；逆向的||harmful,hostile,negative
adversity|逆境；困境||hardship,trouble,misfortune
advertise|做广告；宣扬||promote,publicize,announce
advice|建议；忠告||tip,guidance,counsel
advise|建议；劝告||suggest,guide,recommend
advocate|倡导；拥护者||support,promote,champion
aesthetic|审美的；美学的||artistic,visual,tasteful
affair|事务；事件||matter,business,event
affect|影响；感动；假装|假装；使染病|influence,shape,impact
affection|喜爱；感情||fondness,love,warmth
affiliate|使隶属；分支机构||link,connect,partner
affirm|断言；肯定||confirm,state,uphold
afflict|折磨；困扰||trouble,plague,burden
affluent|富裕的；丰裕的||wealthy,rich,prosperous
afford|负担得起；提供|提供，给予（机会等）|pay for,provide,offer
agency|自主权；能动性；代理机构|能动性，自主行动力|power,control,bureau
agenda|议程；待办事项||plan,schedule,program
agent|代理人；动因；介质||actor,driver,representative
aggravate|加剧；恶化；激怒||worsen,intensify,deepen
aggregate|总计；聚合；总体的||total,combined,collect
aggressive|激进的；好斗的；有进取心的||forceful,bold,hostile
agitate|鼓动；搅动；使焦虑||stir up,upset,campaign
agree|同意；一致||accept,match,consent
agriculture|农业；农艺||farming,cultivation
aid|援助；帮助||help,support,assist
aim|目标；瞄准||goal,target,purpose
air|空气；神态；公开表达|公开宣扬，发表意见|atmosphere,manner,voice
alarm|警报；惊恐||warning,fear,alert
alarming|令人担忧的；惊人的||worrying,shocking,scary
albeit|尽管；虽然||although,though,even if
alert|警觉的；提醒||watchful,warn,aware
algorithm|算法||rule set,formula,program
algorithmic|算法的；由算法驱动的||automated,rule-based
alien|外国的；陌生的；格格不入的||foreign,strange,unfamiliar
alienate|使疏远；使离间||distance,isolate,estrange
align|对齐；保持一致；结盟||match,line up,agree
alike|相似的；同样地||similar,equal,same
alive|活着的；有活力的||living,active,vital
allay|减轻；缓和||ease,calm,reduce
allege|声称；断言（未经证实）||claim,assert,state
alleviate|缓解；减轻||ease,relieve,lessen
alliance|联盟；结盟||union,partnership,pact
allocate|分配；拨给||assign,share out,set aside
allow|允许；留出余地|考虑，留出（余地）|permit,let,grant
alloy|合金；使混杂||blend,mix,combine
allude|暗指；间接提及||hint at,refer to,suggest
allure|诱惑力；吸引||charm,appeal,tempt
ally|盟友；结盟||partner,friend,unite
alone|独自的；仅仅||solo,only,single
alongside|在……旁边；与……并行||beside,together with
alter|改变；修改||change,shift,modify
alternate|交替；轮流；替代的||take turns,rotate,switch
alternative|替代方案；可供选择的||option,choice,substitute
altitude|海拔；高度||height,elevation
altruism|利他主义；无私||selflessness,generosity
amateur|业余爱好者；非专业的||non-pro,hobbyist
amaze|使惊叹；使吃惊||astonish,surprise,stun
ambiguous|模棱两可的；含糊的||unclear,vague,uncertain
ambition|抱负；野心||goal,drive,desire
ambitious|有抱负的；宏大的||bold,driven,grand
ambivalent|矛盾的；摇摆不定的||mixed,unsure,torn
amend|修订；修正||revise,fix,improve
amiable|和蔼可亲的||friendly,warm,pleasant
amicable|友善的；和平解决的||friendly,peaceful,civil
amid|在……之中||among,during,within
amnesty|大赦；赦免||pardon,forgiveness
amount|数量；总计；等同于|相当于，实质上是|sum,total,equal
ample|充足的；宽敞的||plenty,enough,generous
amplify|放大；详述||boost,enlarge,expand
analogy|类比；比拟||comparison,parallel
analyse|分析；剖析||examine,study,break down
analysis|分析；解析||study,review,breakdown
ancestor|祖先；原型||forefather,origin
anchor|锚；固定；主持|扎根，依托；主持人|fix,ground,secure
ancient|古老的；远古的||old,early,aged
anecdote|轶事；趣闻||story,tale,account
anger|愤怒；激怒||rage,fury,upset
angle|角度；视角||viewpoint,corner,slant
anguish|极度痛苦；煎熬||agony,distress,pain
animate|赋予生气；活跃的||lively,energize,inspire
animosity|敌意；憎恨||hostility,hatred,ill will
annex|兼并；附加；附楼||attach,seize,add
announce|宣布；宣告||declare,state,report
annoy|惹恼；打扰||bother,irritate,vex
annual|年度的；每年的||yearly,once a year
anonymous|匿名的；无名的||unnamed,unknown
antagonist|对手；反对者||opponent,rival,enemy
anticipate|预期；预料；先于……行动||expect,foresee,predict
antique|古董；古老的||ancient,vintage,old
anxiety|焦虑；担忧||worry,unease,stress
anxious|焦虑的；渴望的||worried,eager,uneasy
apart|分开；相距；除……之外||separate,away,aside
apathy|冷漠；漠不关心||indifference,lack of care
apology|道歉；辩护||regret,excuse
appall|使惊骇；使震惊||shock,horrify,dismay
apparatus|器械；机构；体制||equipment,system,machinery
apparent|显而易见的；表面上的|表面上看似如此的|clear,obvious,seeming
appeal|吸引力；呼吁；上诉|诉诸；引起共鸣|attract,plea,call for
appear|出现；似乎||seem,show up,emerge
appearance|外貌；出现||look,arrival,form
appease|安抚；姑息||calm,soothe,placate
appendix|附录；阑尾||addition,supplement
appetite|胃口；欲望||hunger,desire,craving
applaud|鼓掌；赞许||clap,praise,cheer
appliance|电器；器具||device,tool,machine
applicable|适用的；合适的||relevant,usable,fitting
applicant|申请者；候选人||candidate,seeker
application|申请；应用；专注||use,request,effort
apply|应用；申请；适用||use,request,fit
appoint|任命；指定||name,assign,choose
appraise|评价；估价||assess,value,judge
appreciate|赏识；理解；增值|意识到；增值|value,understand,rise in value
apprehension|忧虑；理解；逮捕||worry,fear,grasp
approach|方法；接近；着手处理||method,way,near
appropriate|恰当的；拨出占用|挪用，拨款专用于|fitting,suitable,assign
approval|认可；批准||consent,praise,support
approve|批准；赞成||endorse,accept,okay
approximate|近似的；接近||rough,near,close to
apt|易于……的；恰当的||likely,fitting,prone
aptitude|天资；倾向||talent,skill,gift
arbitrary|武断的；任意的||random,unfair,capricious
arbiter|裁决者；权威评判人||judge,decider,umpire
arbitrate|仲裁；公断||judge,settle,mediate
architect|建筑师；缔造者|总设计师，缔造者|designer,creator,builder
archive|档案；文献库；归档||record,store,vault
arduous|艰巨的；费力的||hard,tough,demanding
arena|竞技场；领域||field,stage,sphere
argue|争论；主张||claim,debate,contend
argument|论点；争论||case,reason,dispute
arise|出现；起因于||emerge,occur,stem from
arithmetic|算术；计算||math,calculation
arm|手臂；武装；分支部门|配备，武装；机构分支|equip,branch,weapon
arouse|唤起；激起||spark,stir,awaken
arrange|安排；整理||plan,order,organize
array|大批；阵列；排列||range,lineup,display
arrest|逮捕；阻止；吸引（注意）|遏制，阻挡；吸引注意|stop,halt,capture
arrive|抵达；达成（结论）||reach,come,attain
arrogant|傲慢的；自大的||proud,haughty,vain
article|文章；条款；物品|条款；物件|piece,essay,clause
articulate|清晰表达；口齿伶俐的||express,clear,fluent
artifact|人工制品；史前器物||object,relic,craft
artificial|人工的；人造的；做作的||man-made,fake,synthetic
artisan|工匠；手艺人||craftsman,maker
ascend|上升；攀登||rise,climb,go up
ascertain|查明；弄清||find out,verify,confirm
ascribe|归因于；归功于||attribute,credit,assign
ashamed|羞愧的；惭愧的||guilty,embarrassed
aside|在旁边；除……之外||apart,away,beside
aspect|方面；面貌||side,feature,angle
aspire|渴望；立志||aim,hope,strive
assault|袭击；猛烈抨击||attack,strike,hit
assemble|组装；聚集||gather,build,put together
assembly|组装；集会；议会||gathering,making,council
assert|断言；主张；维护（权利）||state,claim,insist
assess|评估；估算||evaluate,judge,rate
asset|资产；宝贵财富；优势||resource,strength,holding
assign|分配；指派；归因于||give,allocate,name
assimilate|同化；吸收理解||absorb,blend in,digest
assist|协助；帮助||help,aid,support
associate|关联；同事；交往||link,connect,partner
assume|假定；承担（责任）；呈现|承担，接管；呈现|suppose,take on,adopt
assumption|假设；前提；承担||premise,belief,guess
assurance|保证；确信||promise,confidence
assure|向……保证；确保||promise,ensure,reassure
astonish|使震惊；使大惊||amaze,shock,surprise
astound|使震惊；使大吃一惊||stun,amaze,shock
asylum|庇护；收容所||refuge,shelter,safety
atmosphere|大气；氛围||air,mood,tone
attach|附着；重视；依恋||link,fasten,tie
attain|达到；获得||reach,achieve,gain
attempt|尝试；企图||try,effort,seek
attend|出席；照料；专心于|处理，照料|join,care for,pay attention
attention|注意力；关注||focus,notice,care
attitude|态度；立场||stance,view,outlook
attorney|律师；代理人||lawyer,counsel
attract|吸引；引起||draw,pull,appeal to
attribute|把……归因于；属性特征||credit to,trait,feature
auction|拍卖||public sale,bid
audible|可听见的||hearable,clear
audience|受众；观众；听众||listeners,readers,viewers
audit|审计；核查；旁听||inspect,check,review
augment|增大；扩充||boost,add to,increase
authentic|真实的；可信的；正宗的||genuine,real,true
author|作者；缔造者||writer,creator
authority|权威；官方机构；裁量权||power,official,expert
authorize|授权；批准||approve,permit,allow
automate|使自动化||mechanize,run by machine
automated|自动化的||automatic,machine-run
automatic|自动的；本能的||self-acting,reflex
autonomous|自主的；自治的||independent,self-governing
autonomy|自主权；自治||independence,self-rule
available|可用的；可获得的||ready,open,accessible
avenue|大道；途径；手段|途径，办法|path,way,street
average|平均；普通；一般的||mean,typical,ordinary
averse|反对的；不愿意的||opposed,reluctant,against
avert|避免；转移（目光）||prevent,avoid,turn away
avoid|避免；规避||evade,dodge,steer clear
await|等待；期待||wait for,expect
awake|醒着的；唤起||alert,wake,conscious
award|奖励；授予||prize,grant,give
aware|意识到的；知晓的||conscious,mindful,informed
awkward|尴尬的；笨拙的||clumsy,uneasy,tricky
axis|轴线；核心枢纽||centerline,core,pivot
back|支持；后退；背书|支持，资助|support,fund,behind
backdrop|背景；幕布||background,setting
backup|备份；后备支持||reserve,spare,support
baffle|使困惑；难住||puzzle,confuse,stump
bail|保释；纾困救助||rescue,release,bond
balance|平衡；余额；权衡||steady,weigh,remainder
ban|禁止；禁令||forbid,bar,outlaw
bankrupt|破产的；彻底匮乏的||broke,ruined,insolvent
banner|横幅；旗帜||flag,sign,headline
bare|赤裸的；仅有的；揭露||naked,basic,expose
barely|几乎不；仅仅；勉强||hardly,scarcely,just
bargain|便宜货；交易；讨价还价||deal,cheap buy,negotiate
barren|贫瘠的；无结果的||empty,dry,unproductive
barrier|障碍；壁垒||wall,block,hurdle
base|基础；以……为据；卑劣的||basis,ground,root
basic|基础的；根本的||core,simple,key
basis|基础；依据||ground,base,foundation
batch|一批；一组||group,set,lot
battery|电池；一系列|一系列，一整套|power cell,series,set
battle|战役；奋力抗争||fight,struggle,clash
bear|忍受；承担；带有；生育|承受，怀有，结出|carry,endure,hold,yield
bearing|关系；举止；方位|相关性，影响|relevance,manner,direction
beat|击败；跳动；胜过||defeat,strike,outdo
become|成为；适合|相称，适合|turn into,grow,suit
behalf|代表；利益||side,part,interest
behave|表现；举止||act,conduct,perform
behavior|行为；表现||conduct,action,manner
belief|信念；看法||faith,view,conviction
believe|相信；认为||trust,hold,think
belittle|贬低；轻视||downplay,mock,minimize
belong|属于；归属||fit in,pertain
belonging|归属感；财物||kinship,acceptance
below|在下方；低于||under,beneath,lower
benchmark|基准；标杆||standard,yardstick
beneath|在……之下；不配||under,below,unworthy
beneficial|有益的；有利的||helpful,useful,good
beneficiary|受益者||recipient,gainer
benefit|益处；受益；福利||gain,help,profit
benevolent|仁慈的；善意的||kind,caring,generous
benign|温和的；无害的；良性的||harmless,mild,kind
beset|困扰；包围||plague,trouble,surround
beside|在……旁边；与……相比||next to,near
besides|除……之外；而且||also,apart from,plus
bet|打赌；确信||wager,risk,expect
betray|背叛；流露出|无意中流露，暴露|deceive,reveal,expose
better|更好的；改善||superior,improve
bewilder|使迷惑；使不知所措||confuse,puzzle,baffle
beyond|超出；超越；除……之外||past,above,outside
bias|偏见；偏向；使有偏见||prejudice,slant,lean
bid|出价；试图；努力争取|努力争取，企图|offer,attempt,try
bilateral|双边的||two-sided,mutual
bill|法案；账单；纸币|法案；宣传|law draft,invoice,note
billion|十亿||thousand million
bind|捆绑；约束；使有义务||tie,commit,restrict
binding|有约束力的||mandatory,enforced
biodiversity|生物多样性||life variety,eco-richness
biography|传记||life story,memoir
biology|生物学||life science
biomass|生物量||organic mass,plant mass
bitter|苦的；激烈的；怨恨的||harsh,sharp,resentful
bizarre|奇异的；离奇的||weird,odd,strange
blame|责备；归咎于||fault,accuse,hold liable
blank|空白的；茫然的||empty,clear,vacant
blast|爆炸；猛烈抨击|严厉批评|explosion,slam,criticize
blatant|公然的；明目张胆的||obvious,shameless,open
bleak|暗淡的；凄凉的||grim,gloomy,cold
blend|混合；融合||mix,merge,combine
bless|祝福；赋予||favor,grant,grace
blight|病害；枯萎；摧毁||disease,ruin,damage
blind|盲目的；盲区||sightless,unaware
block|阻挡；街区；障碍||stop,hinder,bar
bloom|开花；兴旺||flourish,thrive,blossom
blossom|开花；蓬勃发展||bloom,grow,thrive
blow|打击；吹；一击||hit,shock,strike
blueprint|蓝图；规划方案||plan,design,outline
blunt|直率的；钝的；削弱|钝化，减弱|frank,dull,soften
blur|模糊；使界限不清||cloud,dim,fade
blush|脸红；羞愧||flush,redden
board|董事会；木板；登机|董事会；食宿|panel,committee,plank
boardroom|董事会会议室；高层决策圈||executive room,leadership
boast|自夸；拥有（值得骄傲之物）|引以为傲地拥有|brag,possess,feature
body|身体；主体；大量|大量（证据）；机构团体|group,mass,core
bog|沼泽；陷入泥潭||marsh,swamp,stick
bold|大胆的；醒目的||brave,daring,clear
bolster|支撑；巩固；加强||boost,support,prop up
bond|纽带；债券；结合||tie,link,security
bonus|奖金；额外好处||reward,extra,perk
book|书；预订；登记|预订；记录在案|reserve,record,volume
boom|繁荣；激增||surge,flourish,growth
boost|推动；提升；提振||lift,raise,promote
border|边界；毗邻；接近||edge,limit,margin
bore|使厌烦；忍受（bear过去式）||tire,weary,drill
boredom|无聊；倦怠||dullness,weariness
borrow|借入；借鉴||take on loan,adopt
both|两者都||two,pair
bother|打扰；费心||trouble,annoy,care
bottle|瓶子；压抑（情绪）||contain,hold back
bottom|底部；根源||base,foot,lowest part
bounce|弹跳；反弹恢复||rebound,spring,recover
bound|必定的；有边界的；束缚|注定；以……为界|certain,tied,limit
boundary|边界；分界线||limit,border,edge
boycott|抵制；联合拒绝||reject,ban,shun
brace|支撑；做好防备||prepare,steady,support
brain|大脑；智囊||mind,intellect
branch|分支；部门；分叉||division,wing,offshoot
brand|品牌；打上烙印|给……贴标签|label,mark,trademark
breach|违反；缺口；破坏||break,gap,violate
break|打破；中断；突破||split,pause,shatter
breakdown|崩溃；故障；分类细目||collapse,failure,analysis
breakthrough|重大突破||advance,leap,discovery
breath|呼吸；气息||air,pause,life
breathe|呼吸；注入（活力）||inhale,live,infuse
breed|孕育；导致；品种|引发，滋生|cause,foster,raise
brevity|简洁；短暂||briefness,shortness
bribe|贿赂；行贿||pay off,corrupt
bridge|桥梁；弥合（鸿沟）|消除分歧，弥合差距|span,connect,close a gap
brief|简短的；概要；向……作简报||short,concise,inform
bright|明亮的；聪慧的；乐观的||clear,smart,hopeful
brilliant|杰出的；光辉的||bright,smart,superb
brim|边缘；盈满||edge,overflow,full
bring|带来；引起||cause,carry,fetch
brink|边缘；临界点||edge,verge,border
brisk|轻快的；兴隆的||quick,lively,active
broad|宽广的；广泛的；概括的||wide,general,full
broadcast|广播；传播||air,spread,send out
broaden|拓宽；扩大||widen,expand,stretch
broker|经纪人；斡旋促成|斡旋，促成协议|mediate,arrange,dealer
bronze|青铜||copper alloy
brood|沉思；忧虑；一窝||dwell on,worry,ponder
browse|浏览；吃草||scan,look through
bruise|瘀伤；挫伤||hurt,mark,injure
brunt|主要冲击；首当其冲||full force,impact
brutal|残酷的；严酷的||harsh,cruel,fierce
bubble|泡沫；冒泡||foam,surge,fragile boom
buck|美元；抵制；反抗|反抗，逆势而行|resist,oppose,dollar
budget|预算；精打细算||plan funds,spending plan
buffer|缓冲；缓冲物；保护||cushion,shield,pad
bug|虫子；故障；烦扰||flaw,glitch,bother
build|建造；建立；增强||construct,make,grow
bulk|大部分；庞大体积||mass,majority,size
bulky|庞大的；笨重的||large,heavy,clumsy
bulletin|公报；简讯||notice,report,update
bully|欺凌；霸凌者||intimidate,harass
bump|碰撞；颠簸；提高||hit,knock,raise
bunch|一束；一群||group,cluster,lot
bundle|一捆；捆绑打包||pack,group,tie together
burden|负担；重担；使负重||load,weight,strain
bureau|局；办事机构||office,agency,department
bureaucracy|官僚体制；繁文缛节||red tape,officialdom
burgeon|迅速增长；萌芽发展||grow fast,bloom,surge
burn|燃烧；消耗||fire,scorch,consume
burst|爆发；破裂||erupt,break,surge
bury|埋藏；掩盖||hide,cover,sink
business|商业；企业；事务||trade,firm,matter
bust|破产；萧条；打击||crash,slump,fail
busy|忙碌的；占线的||active,occupied,full
buy|购买；相信（某说法）|相信，接受某种观点|purchase,accept,believe
buyback|股票回购||share repurchase
bypass|绕过；避开；旁路||skip,avoid,go around
cabin|小屋；机舱||hut,cottage,room
cabinet|内阁；陈列柜||council,cupboard
cable|电缆；电报||wire,line,cord
calculate|计算；估算；盘算||compute,figure,estimate
calendar|日历；日程表||schedule,datebook
caliber|才干；水准；口径||quality,level,ability
call|呼唤；称作；要求||name,demand,summon
calm|平静的；镇静；使平静||quiet,steady,soothe
campaign|运动；竞选；战役||drive,push,effort
campus|校园||university grounds
cancel|取消；抵消||call off,void,offset
cancer|癌症；毒瘤||tumor,blight
candid|坦率的；直言不讳的||frank,honest,open
candidate|候选人；申请者||applicant,contender
canopy|树冠；天篷||cover,roof,leaf layer
canvas|画布；帆布||cloth,backdrop
canvass|拉票；细查民意||poll,solicit,survey
cap|上限；帽子；限制|封顶，设上限|limit,top,ceiling
capability|能力；性能||ability,power,skill
capable|有能力的；胜任的||able,skilled,fit
capacity|容量；产能；身份能力|能力；身份资格|ability,volume,role
capital|资本；首都；首要的||funds,wealth,main
capitalism|资本主义||free-market system
capitalize|利用；资本化；大写||profit from,use,fund
capsule|胶囊；简缩；太空舱||pod,summary,case
caption|说明文字；标题||label,title,legend
captive|被俘的；受控的||trapped,held,confined
capture|捕获；刻画；夺取|捕捉，准确呈现|catch,seize,record
carbon|碳；碳排放||element C,emissions
cardinal|首要的；基本的||key,chief,main
care|关心；照料；谨慎||concern,tend,caution
career|职业生涯；历程||job path,profession
careful|谨慎的；细心的||cautious,thorough
careless|粗心的；漫不经心的||sloppy,heedless
cargo|货物||freight,load,goods
caricature|讽刺漫画；夸张描绘||parody,satire
carnage|大屠杀；惨重伤亡||slaughter,massacre
carrier|承运商；载体；航母||transporter,host
carry|携带；承载；实施|具有；通过（议案）|hold,bear,conduct
cartel|卡特尔；价格同盟||monopoly group,trust
carve|雕刻；开辟；切分||cut,shape,create
cascade|级联；倾泻；连锁反应||waterfall,chain reaction
case|案例；情况；论据|理由，论据；案件|example,instance,argument
cash|现金；兑现||money,currency,redeem
cast|投射；抛；选派演员|投下（阴影/怀疑）；塑造|throw,shed,shape
casual|随意的；偶然的；临时的||relaxed,chance,informal
casualty|伤亡人员；受害者||victim,loss
catalog|目录；编目||list,index,record
catalyst|催化剂；促成因素||trigger,spark,driver
catastrophe|大灾难；惨败||disaster,calamity,ruin
catch|抓住；领会；隐患|隐含的问题，圈套|grab,grasp,trap
category|类别；范畴||class,group,type
cater|迎合；满足需要||serve,satisfy,supply
cause|原因；事业；导致|事业，理想|reason,trigger,ideal
caution|谨慎；警示；告诫||care,warn,prudence
cautious|谨慎的；小心的||careful,wary,prudent
cave|洞穴；屈服（cave in）||cavern,give in
cease|停止；终止||stop,end,halt
ceiling|上限；天花板||cap,limit,top
celebrate|庆祝；赞颂||honor,praise,mark
celebrity|名人；声誉||star,fame,public figure
cell|细胞；电池；小室||unit,battery,room
cement|水泥；巩固（关系/地位）|巩固，加强|bond,solidify,strengthen
censor|审查；审查员||ban,filter,edit out
census|人口普查||headcount,survey
center|中心；聚焦于||core,hub,focus
central|核心的；中央的||key,main,core
century|世纪；百年||hundred years,era
ceremony|仪式；典礼||ritual,event,rite
certain|确定的；某一个||sure,definite,some
certainty|确定性；必然的事||sureness,fact
certificate|证书；证明||diploma,license,proof
certify|证明；认证||verify,confirm,license
chain|链条；连锁；束缚||link,series,network
chair|椅子；主持；主席|主持会议；系主任|lead,head,seat
challenge|挑战；质疑||question,test,dispute
chamber|室；议院；商会||hall,room,assembly
champion|冠军；拥护；大力倡导|捍卫，倡导|support,defend,winner
chance|机会；偶然性；冒险||luck,odds,risk
channel|渠道；海峡；引导疏导|引导，把……导向|route,direct,guide
chaos|混乱；无序||disorder,turmoil,mess
chaotic|混乱的；无秩序的||messy,disorderly,wild
chapter|章节；时期||section,phase,part
character|性格；品格；角色；字||nature,trait,figure
characteristic|特征；特有的||trait,typical,mark
characterize|刻画；以……为特征||define,mark,describe
charge|收费；指控；负责；充电||fee,accuse,lead,power
charity|慈善；宽容||giving,aid,kindness
charm|魅力；吸引||appeal,grace,delight
chart|图表；规划绘制||map,graph,plan
charter|宪章；特许状；包租||code,grant,hire
chase|追逐；追求||pursue,hunt,follow
cheap|便宜的；低劣的||low-cost,poor
cheat|欺骗；作弊||trick,deceive,fraud
check|检查；遏制；支票|遏制，阻挡，抑制|curb,halt,verify,inspect
cheer|欢呼；鼓舞||applaud,lift,encourage
cherish|珍视；怀有（希望）||value,treasure,hold dear
chief|首要的；首领||main,head,primary
chiefly|主要地；首要地||mainly,mostly,largely
childhood|童年||early years,youth
chill|寒冷；使降温；震慑||cold,cool,dampen
chip|芯片；碎屑；削弱||wafer,piece,erode
choice|选择；精选的||option,pick,select
choke|窒息；堵塞；扼杀||block,clog,stifle
chokepoint|咽喉要道；瓶颈||bottleneck,narrow pass
choose|选择；决定||pick,select,opt
chronic|长期的；慢性的；根深蒂固的||long-term,persistent
chronicle|编年史；记录||record,history,log
chunk|大块；意群组块||block,piece,unit
circle|圆圈；圈子；环绕||ring,group,loop
circuit|电路；巡回||loop,path,tour
circulate|流通；传播；循环||spread,flow,move around
circulation|流通；发行量；循环||flow,spread,readership
circumstance|情况；境遇；环境||condition,situation,context
cite|引用；举出；传唤||quote,mention,name
citizen|公民；市民||resident,member,national
civic|公民的；市政的||public,civil,urban
civil|公民的；民用的；文明礼貌的||public,polite,non-military
civilian|平民；民用的||non-soldier,citizen
civilization|文明；文明社会||culture,society
claim|声称；索取；夺去（生命）|夺去生命；主张权利|assert,demand,take
clamp|夹紧；严厉限制||grip,curb,tighten
clarify|阐明；澄清||explain,clear up,shed light
clarity|清晰；明晰||clearness,plainness
clash|冲突；碰撞；抵触||conflict,collide,disagree
class|阶级；类别；课||group,rank,type
classic|经典的；典型的||timeless,standard,model
classify|分类；归类||sort,group,categorize
clause|条款；从句单位||term,item,section
clean|干净的；彻底的；清理||pure,neat,clear
clear|清晰的；清除；畅通|放行；净赚；畅通|plain,remove,open,free
clergy|神职人员||priests,ministers
clerk|职员；文员||office worker,staff
clever|聪明的；巧妙的||smart,sharp,bright
client|客户；委托人||customer,patron
cliff|悬崖；陡降||bluff,steep drop
climate|气候；风气；氛围|社会风气，大环境|weather,mood,environment
climax|高潮；顶点||peak,height,culmination
climb|攀登；上升||rise,go up,scale
cling|紧抓；坚守；依恋||hold tight,stick,adhere
clinic|诊所；临床教学||medical center,practice
clinical|临床的；冷静客观的|冷静不带感情的|medical,detached,objective
clinician|临床医生||doctor,practitioner
clip|剪辑；修剪；夹子||cut,trim,snippet
cloak|斗篷；掩盖||hide,mask,cover
clock|时钟；记录时间||timer,measure
clog|堵塞；阻塞||block,jam,choke
clone|克隆；复制品||copy,duplicate
close|关闭；接近；严密的||shut,near,tight
closure|关闭；了结||end,shutting,resolution
cloth|布料；织物||fabric,textile
cloud|云；使模糊；蒙上阴影|使蒙上阴影，令生疑|blur,shadow,darken
clue|线索；提示||hint,lead,sign
clumsy|笨拙的；不得体的||awkward,unskilled
cluster|集群；聚集||group,bunch,gather
clutch|紧抓；掌控||grab,grip,hold
coach|教练；辅导；长途车||trainer,guide,mentor
coal|煤炭||fossil fuel
coalition|联盟；联合阵营||alliance,bloc,union
coarse|粗糙的；粗俗的||rough,crude,harsh
coast|海岸；轻松滑行||shore,glide
coat|外套；覆盖一层||cover,layer,shell
coax|哄劝；耐心引导||persuade,urge,gently guide
code|代码；规范；法典；编码||rules,law,system,cipher
codify|将……编成法典；固化成规||systematize,fix into rules
coerce|强迫；胁迫||force,compel,pressure
coexist|共存；并存||live together,share space
cognitive|认知的；思维的||mental,thinking,brain
cohere|连贯；凝聚一致||stick together,fit,align
coherent|连贯的；有条理的||logical,clear,unified
cohesion|凝聚力；结合力||unity,bond,sticking together
cohort|一群人；同龄群体||group,generation,band
coin|硬币；创造（新词）|造词，首创|invent,mint,currency
coincide|巧合；同时发生；相符||match,overlap,align
coincidence|巧合；一致||chance match,overlap
cold|寒冷的；冷漠的||chilly,distant,unfeeling
collaborate|合作；协作||work together,team up
collapse|崩溃；坍塌；暴跌||fall,fail,cave in
collar|衣领；抓住||neckband,catch
collateral|附带的；并行的；抵押品||side,secondary,security
colleague|同事；同行||coworker,peer,associate
collect|收集；聚拢；领取||gather,amass,pick up
collective|集体的；共同的||shared,group,joint
collide|碰撞；剧烈冲突||crash,clash,hit
collision|碰撞；冲突||crash,clash,impact
collude|勾结；串通||conspire,plot,scheme
colony|殖民地；聚居群落||settlement,group
color|颜色；渲染影响|渲染，带偏见地影响|tint,bias,influence
column|专栏；圆柱；纵列||pillar,article,row
combat|战斗；与……作斗争||fight,battle,oppose
combine|结合；联合||merge,mix,unite
come|来；成为；达到||arrive,reach,occur
comedy|喜剧||humor,light play
comfort|安慰；舒适||ease,soothe,relief
command|命令；掌控；赢得|掌控；赢得（尊重等）|order,control,earn
commemorate|纪念；缅怀||honor,mark,remember
commence|开始；着手||begin,start,launch
commend|称赞；推荐||praise,applaud,credit
comment|评论；意见||remark,note,view
commerce|商业；贸易||trade,business,exchange
commercial|商业的；营利的||business,for-profit,trade
commission|委员会；委托；佣金||panel,order,fee
commit|承诺；投入；犯（错/罪）||pledge,dedicate,carry out
commitment|承诺；投入；义务||pledge,dedication,duty
committee|委员会||panel,board,council
commodity|商品；日用品||goods,product,staple
common|常见的；共同的；普通的||usual,shared,ordinary
commonplace|司空见惯的；寻常的||ordinary,everyday,routine
commune|交流；公社||connect,share,group
communicate|沟通；传达||convey,talk,share
community|社区；群体；界||group,public,society
commute|通勤；减刑||travel to work,reduce
compact|紧凑的；契约；压紧||tight,small,pact
companion|同伴；指南||partner,mate,guide
company|公司；陪伴||firm,business,presence
comparable|可比较的；相当的||similar,matching,equal
comparative|比较的；相对的||relative,compared
compare|比较；比作||contrast,weigh,liken
compartment|隔间；划分||section,box,slot
compass|指南针；范围||guide,scope,range
compassion|同情；怜悯||empathy,pity,care
compatible|兼容的；相容的||matching,fitting,in harmony
compel|迫使；强迫||force,drive,make
compelling|有说服力的；引人注目的||convincing,powerful,strong
compensate|补偿；弥补||make up for,repay,offset
compete|竞争；角逐||rival,vie,contest
competent|胜任的；有能力的||capable,skilled,able
competition|竞争；竞赛||rivalry,contest,race
competitive|有竞争力的；竞争激烈的||strong,rival,keen
compile|汇编；整理收集||gather,collect,assemble
complacency|自满；掉以轻心||self-satisfaction,smugness
complacent|自满的；得过且过的||smug,overconfident,unwary
complain|抱怨；投诉||protest,grumble,object
complement|补充；相辅相成||complete,enhance,pair
complete|完整的；完成；彻底的||full,finish,total
complex|复杂的；综合体；情结||intricate,complicated
complexity|复杂性；错综复杂||intricacy,depth
compliance|合规；顺从||obedience,following rules
complicate|使复杂化||tangle,worsen,make harder
complicity|共谋；串通||involvement,collusion
compliment|赞美；致意||praise,flatter,tribute
comply|遵守；服从||obey,follow,conform
component|组成部分；零部件||part,element,piece
compose|构成；创作；使镇静||make up,write,calm
composite|合成的；复合的||blended,mixed,combined
compound|化合物；复合的；加剧|使雪上加霜，加剧|mix,worsen,add to
comprehend|理解；领会||understand,grasp,take in
comprehensive|全面的；综合的||thorough,broad,complete
compress|压缩；精简||squeeze,shrink,pack
comprise|包含；由……组成||include,consist of,contain
compromise|妥协；折中；危及损害|损害，危及（安全/原则）|settle,yield,endanger
compulsory|强制的；必修的||mandatory,required
computation|计算；演算||calculation,processing
computational|计算的；算力的||computing,algorithmic
compute|计算；估算||calculate,figure
conceal|隐藏；隐瞒||hide,cover,mask
concede|承认；让步||admit,yield,grant
conceive|构想；怀孕；设想||imagine,form,devise
concentrate|集中；专注；浓缩||focus,gather,pack
concentration|集中度；专注||focus,clustering,density
concept|概念；观念||idea,notion,thought
conception|构想；理解；起源||idea,view,origin
concern|关切；涉及；担忧；企业|企业，商行；利害关系|worry,matter,involve,firm
concert|音乐会；一致协调||harmony,union,show
concerted|协同一致的；齐心协力的||joint,united,combined
concession|让步；特许权||compromise,grant
concise|简明扼要的||brief,short,crisp
conclude|得出结论；结束||decide,end,infer
conclusion|结论；结局||result,verdict,end
conclusive|决定性的；确凿的||decisive,final,firm
concrete|具体的；混凝土||real,solid,specific
concur|一致同意；同时发生||agree,match,coincide
condemn|谴责；判刑；迫使陷入||blame,criticize,doom
condense|浓缩；精简||shorten,pack,distill
condition|条件；状况；制约|训练，使适应；制约|state,term,shape
conducive|有助于……的；有益的||helpful,favorable
conduct|实施；行为；引导||carry out,behavior,lead
confer|授予；商议||grant,award,discuss
conference|会议；商讨||meeting,summit,talk
confess|坦白；承认||admit,own up,reveal
confidence|信心；信任；机密||trust,belief,secret
confident|自信的；确信的||sure,bold,certain
confidential|机密的；保密的||secret,private,trusted
confine|限制；局限于||limit,restrict,trap
confirm|证实；确认||verify,prove,back up
conflict|冲突；矛盾；抵触||clash,dispute,oppose
conform|顺从；符合；从众||obey,match,follow
confront|直面；对抗；使面对||face,meet,challenge
confuse|混淆；使困惑||mix up,puzzle,blur
congest|使拥堵；塞满||jam,crowd,clog
congestion|拥堵；充血||jam,crowding,gridlock
congratulate|祝贺；赞许||praise,applaud
congregate|聚集；汇集||gather,assemble,meet
congress|国会；代表大会||parliament,assembly
conjunction|结合；协同；连接||union,link,combination
connect|连接；联系||link,join,tie
connectivity|连通性；互联||connection,access,network
conquer|征服；克服||defeat,overcome,win
conscience|良知；良心||moral sense,guilt
conscious|有意识的；自觉的||aware,awake,mindful
consensus|共识；一致意见||agreement,unity,harmony
consent|同意；准许||agree,approval,permission
consequence|后果；重要性|重要性，分量|result,outcome,importance
consequent|随之发生的；作为结果的||resulting,following
consequently|因此；结果||therefore,so,thus
conservation|生态保护；节约||preservation,saving
conservative|保守的；审慎的||traditional,cautious
conserve|保护；节省||save,preserve,guard
consider|考虑；认为||think over,weigh,regard
considerable|相当大的；可观的||large,notable,marked
considerate|体贴的；周到的||thoughtful,kind
consideration|考虑；体谅；报酬||thought,factor,care
consist|由……组成；在于||be made of,lie in
consistent|一致的；始终如一的||steady,matching,uniform
console|安慰；控制台||comfort,soothe,panel
consolidate|整合；巩固||merge,strengthen,unite
conspicuous|显眼的；引人注目的||obvious,clear,visible
conspiracy|阴谋；共谋||plot,scheme,collusion
conspire|合谋；共同促成||plot,combine,work together
constant|持续的；恒定的||steady,ongoing,fixed
constitute|构成；组成；成立||form,make up,establish
constitution|宪法；构成；体质||charter,makeup,structure
constrain|约束；限制||limit,restrict,hold back
constraint|制约因素；限制||limit,restraint,curb
construct|构建；建造||build,form,create
constructive|建设性的；有益的||helpful,positive,useful
consult|咨询；查阅；商量||ask,check,confer
consume|消费；消耗；吞噬||use up,eat,absorb
consumer|消费者；用户||buyer,user,customer
consumption|消费；消耗量||use,spending,intake
contact|接触；联系||touch,reach,link
contagious|有传染性的；易蔓延的||catching,spreading
contain|包含；遏制；控制|遏制，控制局势|hold,include,curb
contaminate|污染；玷污||pollute,taint,spoil
contemplate|沉思；盘算；考虑||ponder,think over,consider
contemporary|当代的；同时代的||modern,current,present
contempt|轻蔑；鄙视||scorn,disdain
contend|主张；竞争；应对||argue,compete,deal with
content|内容；满足的；使满足|满足的；含量|material,pleased,substance
contention|争论；论点||dispute,claim,debate
contentious|有争议的；引起争论的||disputed,heated,debatable
contest|竞赛；质疑；申诉|质疑，对……提出异议|challenge,dispute,match
context|语境；背景||setting,background,frame
continent|大陆；大洲||landmass,mainland
contingent|视情况而定的；代表团||dependent,conditional,group
continual|频繁持续的；不断的||repeated,ongoing
continue|继续；延续||go on,keep,last
continuity|连续性；连贯||flow,persistence
continuous|连续不断的||unbroken,steady,ongoing
contract|合同；收缩；感染|收缩，缩减；染上|deal,shrink,catch
contradict|反驳；与……矛盾||oppose,deny,clash with
contradiction|矛盾；反驳||clash,paradox,conflict
contrary|相反的；对立面||opposite,against,reverse
contrast|对比；反差||compare,difference,gap
contribute|贡献；促成；投稿||give,add to,cause
contribution|贡献；促成作用||input,share,role
contrive|设法做到；图谋；发明||devise,manage,invent
control|控制；克制；对照||manage,check,govern
controversial|有争议的||disputed,debated
controversy|争议；争论||debate,dispute,row
convene|召集；集会||gather,summon,meet
convenient|方便的；便利的||handy,easy,nearby
convention|惯例；公约；大会||custom,norm,meeting
conventional|传统的；常规的||standard,usual,normal
converge|汇聚；趋同||meet,merge,come together
converse|交谈；相反的||talk,opposite,reverse
conversely|相反地；反过来说||on the other hand,in reverse
convert|转化；转变||turn,change,switch
convey|传达；运送||express,carry,pass on
convict|宣判有罪；罪犯||find guilty,prisoner
conviction|信念；定罪|坚定的信念|firm belief,guilt verdict
convince|说服；使确信||persuade,assure,win over
convincing|令人信服的||persuasive,strong,solid
cooperate|合作；配合||work together,assist
coordinate|协调；配合；坐标||align,organize,sync
cope|应对；妥善处理||handle,manage,deal with
copy|复制；副本||duplicate,model,print
core|核心；要点||heart,center,key
corporate|企业的；法人的；公司的||company,business,firm
corporation|大公司；法人团体||company,firm,enterprise
correct|正确的；纠正||right,fix,accurate
correlate|相互关联；相关||link,connect,match
correspond|对应；符合；通信||match,align,write to
corridor|走廊；通道||passage,hall,lane
corroborate|证实；佐证||confirm,back up,verify
corrode|腐蚀；侵蚀||eat away,erode,rust
corrupt|腐败的；腐蚀；破坏||dishonest,taint,spoil
cost|成本；代价；使付出代价||price,expense,toll
costly|昂贵的；代价高昂的||expensive,dear,steep
council|委员会；议会||board,panel,body
counsel|忠告；律师；劝告||advice,lawyer,guide
count|计数；重要；算作|有分量，算数|matter,tally,number
counter|反击；抵消；柜台；相反的||oppose,offset,reply
counteract|抵消；中和||offset,neutralize,check
counterpart|对应方；同行||peer,match,equivalent
countless|数不清的||endless,numerous,many
country|国家；乡村||nation,land,rural area
county|县；郡||district,region
couple|一对；结合；连接||pair,link,join
courage|勇气；胆量||bravery,nerve,grit
course|进程；课程；航线；一道菜||path,process,class
court|法庭；招致；讨好|招致（风险）；讨好追求|tribunal,invite,seek
courtesy|礼貌；惠赠||politeness,favor
cover|覆盖；报道；涵盖；足以支付|报道；支付；涵盖|hide,include,report,pay for
coverage|报道；覆盖范围||reporting,scope,reach
covert|隐蔽的；暗中的||hidden,secret,unseen
craft|手艺；精心制作；船只||skill,shape,make
cram|塞满；突击备考||pack,stuff,jam
crash|撞击；暴跌；崩溃||smash,plunge,fail
crave|渴望；迫切需要||long for,desire,want
crawl|爬行；缓慢前行||creep,inch,move slowly
crazy|疯狂的；痴迷的||wild,mad,obsessed
create|创造；引起||make,build,produce
creative|有创造力的||inventive,original
creativity|创造力||imagination,originality
creature|生物；产物||being,animal,creation
credential|凭证；资历||proof,qualification
credible|可信的；可靠的||believable,trustworthy
credit|信用；归功于；赞誉；学分|归功于；相信|trust,praise,attribute
creed|信条；信念||belief,doctrine,code
creep|悄悄蔓延；爬行||crawl,sneak,spread slowly
crew|全体成员；机组||team,staff,group
crime|犯罪；罪行||offense,wrongdoing
criminal|罪犯；刑事的||offender,illegal
crisis|危机；紧要关头||emergency,turning point
crisp|清脆的；利落的；简明清晰的||sharp,clear,fresh
criterion|评判标准（复数 criteria）||standard,measure,rule
critic|批评者；评论家||reviewer,opponent
critical|关键的；审慎批评的；危急的||vital,crucial,fault-finding
criticism|批评；评论||blame,review,critique
criticize|批评；评判||fault,blame,judge
critique|评论；剖析批判||review,analysis,assess
crop|农作物；一批；突然出现||harvest,yield,batch
cross|交叉；跨过；恼火的||pass over,intersect,angry
crowd|人群；拥挤||throng,pack,fill
crown|王冠；加冕；使圆满||top,peak,reward
crucial|至关重要的||vital,key,critical
crude|粗糙的；原始的；粗略的||rough,raw,basic
cruel|残酷的；冷酷的||harsh,brutal,mean
cruise|巡航；平稳行进||sail,glide,coast
crumble|崩塌；碎裂；瓦解||collapse,fall apart,decay
crunch|紧缩；危机时刻；嘎吱声||squeeze,crisis,pinch
crush|压碎；镇压；挫败||smash,defeat,press
crux|核心症结；关键点||core,heart,key point
crystal|水晶；清晰的||clear,pure,glass
cue|提示；信号||signal,hint,prompt
culminate|达到顶点；以……告终||peak,end in,climax
culprit|罪魁祸首；肇事者||cause,offender,source
cult|崇拜；小众狂热||sect,craze,devotion
cultivate|培养；耕作；培育||grow,foster,farm
culture|文化；培养物||way of life,arts,norms
cumbersome|笨重的；繁琐的||clumsy,heavy,awkward
cumulative|累积的；渐增的||building up,growing
cunning|狡猾的；灵巧的||crafty,sly,clever
curb|遏制；控制；路缘||check,limit,restrain
cure|治愈；解决对策||heal,fix,remedy
curiosity|好奇心；新奇事物|稀奇物，新鲜事物|wonder,interest,novelty
curious|好奇的；奇特的||eager to know,odd
currency|货币；流传；通用性|流传，流行程度|money,spread,acceptance
current|当前的；水流；潮流||present,flow,trend
curriculum|课程体系||syllabus,course plan
curse|诅咒；祸根||bane,plague,hex
curtail|削减；缩短；限制||cut back,limit,reduce
cushion|缓冲；减轻冲击；垫子|起缓冲作用，减轻打击|soften,buffer,pad
custody|监护权；拘留||care,guard,detention
custom|习俗；惯例；定制的||habit,tradition,tailored
customary|惯常的；习俗的||usual,normal,habitual
customer|顾客；客户||buyer,client,shopper
cut|削减；切分；份额||trim,slash,share
cycle|周期；循环||loop,round,phase
cynical|愤世嫉俗的；怀疑动机的||skeptical,distrustful`,Ot=`daily|日常的；每日||everyday,regular
damage|损害；破坏；赔偿金||harm,hurt,loss
damp|潮湿的；抑制（热情）|泼冷水，挫伤|moist,curb,cool
dampen|抑制；减弱；弄湿||lessen,cool,weaken
danger|危险；风险||risk,threat,hazard
dare|敢于；挑战||risk,venture,challenge
dark|黑暗的；隐秘的；悲观的||dim,bleak,gloomy
data|数据；资料||facts,figures,info
dataset|数据集||data collection
date|日期；追溯到；过时||time,belong to,age
daunt|使气馁；威慑||scare,deter,intimidate
dawn|黎明；开始浮现|开始明白，萌芽|daybreak,start,emerge
dazzle|使目眩；使惊叹||amaze,blind,impress
dead|死的；彻底的；停滞的||lifeless,total,stale
deadline|截止期限||due date,time limit
deadlock|僵局；停滞||stalemate,standstill
deadly|致命的；极度的||fatal,lethal,severe
deal|交易；处理；分配||trade,handle,agreement
dearth|缺乏；稀缺||shortage,lack,scarcity
debate|辩论；争论；仔细考虑||argue,discuss,dispute
debris|碎片；残骸||ruins,wreckage,bits
debt|债务；人情||owe,liability,loan
decade|十年||ten years
decarbonization|脱碳；去碳化||cutting carbon,green shift
decay|腐朽；衰败||rot,decline,fade
deceive|欺骗；误导||trick,mislead,fool
decent|体面的；像样的；正派的||fair,proper,respectable
deception|欺骗；骗局||trick,fraud,deceit
decide|决定；裁决||choose,settle,rule
decisive|决定性的；果断的||key,firm,conclusive
deck|甲板；一副牌||floor,pack
declare|声明；宣布；申报||state,announce,proclaim
decline|衰退；下降；婉拒||drop,fall,refuse
decode|解码；破译||decipher,read,crack
decorate|装饰；点缀||adorn,trim,dress up
decrease|减少；下降||drop,lessen,fall
decree|法令；裁定||order,ruling,edict
dedicate|致力于；奉献||devote,commit,give
deduce|推断；演绎||infer,conclude,reason
deduct|扣除；减去||subtract,take off
deed|行为；契约||act,action,document
deem|认为；视作||consider,judge,view
deep|深的；深刻的；浓厚的||profound,intense,far
deepen|加深；加剧||worsen,grow,intensify
default|默认；违约；缺席||standard,fail to pay
defeat|击败；挫败；失败||beat,crush,loss
defect|缺陷；瑕疵；叛逃||flaw,fault,desert
defective|有缺陷的；不完善的||flawed,faulty,broken
defend|保卫；为……辩护||protect,guard,justify
defense|防御；辩护||shield,guard,case
defer|听从；顺从；推迟|尊重并听从|yield to,put off,delay
defiance|违抗；藐视||resistance,rebellion
deficiency|缺乏；不足；缺陷||shortage,lack,flaw
deficit|赤字；逆差；不足||shortfall,gap,loss
define|定义；界定；刻画||explain,mark,set limits
definite|明确的；确切的||clear,fixed,certain
definitive|权威的；最终决定性的||final,best,conclusive
deflect|转移；使偏斜；规避||turn aside,dodge,ward off
deform|使变形；扭曲||warp,distort,twist
defy|违抗；公然挑战；使无法|难以（描述/相信）|resist,challenge,escape
degrade|退化；降级；贬低||worsen,weaken,lower
degree|程度；学位；度||level,extent,rank
delay|推迟；延误||put off,slow,hold up
delegate|委派；授权；代表||assign,hand over,envoy
delete|删除；删去||remove,erase,cut
deliberate|深思熟虑的；蓄意的；仔细考虑||planned,careful,weigh
deliberately|故意地；审慎地||on purpose,carefully
delicate|微妙的；脆弱的；精巧的||fragile,subtle,fine
delight|欣喜；使高兴||joy,please,pleasure
deliver|交付；发表（演讲）；兑现|兑现承诺；发表|bring,give,fulfill
delivery|交付；递送；表达方式||handoff,supply,style
delude|迷惑；欺骗||fool,mislead,trick
deluge|洪水；涌入||flood,surge,wave
demand|需求；要求；需要||need,require,call for
demanding|要求苛刻的；费力的||tough,hard,strict
democracy|民主；民主制度||self-rule,people power
democratic|民主的；平等的||elected,open,equal
demographic|人口结构的；人口统计的||population,age-group
demolish|拆除；彻底驳倒||destroy,tear down,refute
demonstrate|证明；展示；示威||show,prove,display
denial|否认；拒绝||refusal,rejection
denote|表示；意味着||mean,signify,mark
denounce|公开抨击；谴责||condemn,slam,attack
dense|稠密的；密集的||thick,packed,crowded
density|密度；稠密程度||thickness,crowding
dent|凹痕；削弱；产生影响||mark,weaken,reduce
deny|否认；拒绝给予||reject,refuse,dispute
depart|离开；偏离（常轨）||leave,diverge,go
department|部门；系||unit,office,division
departure|离开；背离；新起点||exit,shift,deviation
depend|依赖；取决于||rely on,hinge on
dependency|依赖性；依存关系||reliance,addiction
dependent|依赖的；视……而定的||reliant,conditional
depict|描绘；刻画||show,portray,describe
deplete|耗尽；使枯竭||drain,use up,exhaust
deplore|强烈谴责；痛惜||condemn,lament,regret
deploy|部署；调动运用||use,place,roll out
deposit|存款；沉淀；押金||put down,layer,stake
depress|使低迷；压抑；使贬值||lower,sadden,weaken
depression|萧条；抑郁；低洼||slump,gloom,dip
deprive|剥夺；使丧失||strip,deny,rob of
depth|深度；深刻||deepness,richness
deputy|副手；代表||second,assistant,aide
derail|脱轨；使受挫||disrupt,ruin,throw off
derive|源自；推导获得||stem from,draw,get
descend|下降；源自；降临||drop,fall,come from
describe|描述；形容||detail,portray,explain
description|描述；种类||account,picture,type
desert|沙漠；抛弃；应得赏罚|抛弃；离弃|abandon,leave,wasteland
deserve|值得；应得||earn,merit,warrant
design|设计；意图；构思|意图，企图|plan,shape,aim
designate|指定；委派；标明||name,assign,mark
desirable|令人向往的；可取的||wanted,appealing,good
desire|渴望；欲望||wish,want,longing
despair|绝望；丧失信心||hopelessness,gloom
desperate|绝望的；孤注一掷的；迫切的||urgent,frantic,dire
despise|鄙视；轻视||scorn,hate,look down on
despite|尽管；不管||in spite of,even with
destination|目的地；终点||goal,target,end point
destiny|命运；定数||fate,future,lot
destroy|摧毁；破坏||ruin,wreck,wipe out
destruction|破坏；毁灭||ruin,damage,loss
detach|分离；拆下；超然||separate,unhook,distance
detached|超然的；客观冷静的||neutral,aloof,separate
detail|细节；详述||point,part,specify
detain|拘留；耽搁||hold,keep,delay
detect|检测；察觉；发现||spot,find,sense
detection|检测；侦察||finding,spotting
deter|威慑；阻止；使打消念头||stop,discourage,prevent
deteriorate|恶化；退化||worsen,decline,decay
determine|决定；查明；测定||decide,find out,set
determined|坚定的；决意的||firm,set,resolved
detrimental|有害的；不利的||harmful,damaging,bad
devastate|彻底摧毁；使震惊||ruin,wreck,shatter
develop|发展；开发；患（病）||grow,build,evolve
device|设备；装置；手段策略|策略，手法|tool,gadget,method
devise|设计；想出；发明||invent,plan,work out
devoid|完全缺乏的||lacking,empty of,free of
devote|投入；献身于||dedicate,give,commit
devour|吞食；如饥似渴地读||eat up,consume,absorb
diagnose|诊断；判断症结||identify,detect,spot
diagram|示意图；图表||chart,drawing,sketch
dialect|方言||local speech,accent
dialogue|对话；沟通||talk,exchange,discussion
diameter|直径||width across
dictate|口述；支配；左右|决定，左右，支配|command,drive,shape
diction|措辞；用语||wording,phrasing
dictionary|词典；字典||lexicon,wordbook
differ|不同；有分歧||vary,disagree,diverge
difference|差异；分歧||gap,contrast,dispute
different|不同的；各异的||distinct,varied,unlike
differentiate|区分；区别对待||tell apart,distinguish
difficult|困难的；棘手的||hard,tough,tricky
diffuse|扩散；弥漫；分散的||spread,scatter,broad
digest|消化；领会；文摘||absorb,grasp,summary
digital|数字的；数码的||electronic,online,cyber
dignity|尊严；庄重||honor,worth,pride
dilemma|困境；两难抉择||predicament,bind,jam
diligent|勤勉的；用功的||hardworking,careful
dilute|稀释；削弱||weaken,thin,water down
dim|昏暗的；模糊的；使暗淡||faint,weak,fade
dimension|维度；规模；方面||aspect,size,scale
diminish|削弱；减少；贬低||lessen,shrink,weaken
dine|进餐；宴请||eat,feast
dip|下降；蘸；短暂下跌||drop,sink,decline
diplomacy|外交；圆滑手腕||foreign policy,tact
diplomatic|外交的；婉转得体的||tactful,official,polite
dire|极其严重的；可怕的||grave,severe,urgent
direct|直接的；引导；指导；导演||straight,guide,lead
direction|方向；指导；趋势||way,trend,guidance
directly|直接地；立即；正好||straight,right away
director|主管；导演；理事||head,leader,manager
dirty|肮脏的；卑劣的||unclean,foul,unfair
disable|使伤残；使失效||cripple,turn off,block
disadvantage|劣势；不利条件||drawback,flaw,handicap
disagree|不同意；不一致||differ,object,clash
disappear|消失；失踪||vanish,fade,go away
disappoint|使失望；令落空||let down,fail,dismay
disaster|灾难；彻底失败||catastrophe,ruin,crisis
disastrous|灾难性的；惨重的||terrible,fatal,ruinous
discard|丢弃；抛弃||throw away,drop,dump
discern|辨别；洞察；看清||spot,detect,distinguish
discharge|排放；释放；履行（职责）|履行职责；解雇|release,emit,fulfill
discipline|纪律；学科；自律训练||order,field,self-control
disclose|披露；揭露||reveal,expose,open up
disconnect|断开；脱节||cut off,separate,split
discontent|不满；怨气||unrest,unhappiness
discount|折扣；低估；不予采信|不予重视，低估|cut price,dismiss,ignore
discourage|劝阻；使气馁||deter,dampen,dissuade
discourse|话语；论述；交流||talk,debate,writing
discover|发现；发掘||find,uncover,spot
discredit|使丧失信誉；质疑||disprove,tarnish,doubt
discreet|审慎的；低调的||careful,tactful,quiet
discrepancy|差异；不符；出入||gap,mismatch,conflict
discrete|离散的；各自独立的||separate,distinct
discretion|审慎；自主裁量权||judgment,choice,care
discriminate|歧视；辨别区分||bias against,tell apart
discuss|讨论；论述||talk over,debate,examine
disease|疾病；弊病||illness,sickness,blight
disguise|伪装；掩饰||mask,hide,cover up
disgust|厌恶；使反感||revulsion,sicken,repel
dishonest|不诚实的||false,deceitful
disillusion|使醒悟；打破幻想||let down,wake up
disintegrate|瓦解；解体||fall apart,crumble
dislike|不喜欢；厌恶||distaste,hate,shun
dismantle|拆除；逐步废除||take apart,undo,strip
dismay|沮丧；惊愕||shock,upset,alarm
dismiss|轻视；驳回；解雇||reject,ignore,fire
disorder|混乱；失调||chaos,mess,illness
disparate|迥然不同的||unlike,varied,diverse
disparity|差距；不平等||gap,inequality,divide
dispatch|派遣；发送；迅速处理||send,ship,handle quickly
dispel|驱散；消除（疑虑）||clear away,banish,end
dispense|分发；免除（dispense with）||hand out,do without
disperse|驱散；分散||scatter,spread,break up
displace|取代；使流离失所||replace,uproot,shift
display|展示；显露||show,exhibit,present
displease|使不快||upset,annoy
disposal|处理；支配权||removal,use,control
dispose|处理；安排；使倾向于||discard,incline,arrange
disproportionate|不成比例的；过度的||uneven,excessive,skewed
dispute|争议；质疑；争执||debate,question,clash
disregard|漠视；无视||ignore,neglect,overlook
disrupt|打乱；中断；颠覆||upset,break,disturb
disruption|中断；扰乱；颠覆||break,upset,turmoil
dissatisfy|使不满||displease,fail to please
dissect|剖析；解剖||analyze,cut open,examine
disseminate|传播；散布||spread,circulate,share
dissent|异议；不同意||disagree,protest,oppose
dissolve|溶解；解散；瓦解||melt,break up,fade
distance|距离；疏远||gap,space,keep away
distant|遥远的；疏离的||far,remote,cool
distill|提炼；蒸馏||extract,refine,condense
distinct|截然不同的；清晰的||clear,separate,unique
distinction|区分；差别；卓越||difference,merit,honor
distinctive|独特的；有特色的||unique,special,marked
distinguish|区分；辨别；使出众||tell apart,spot,set apart
distort|歪曲；扭曲||twist,warp,skew
distract|分散注意力；使分心||divert,sidetrack,pull away
distress|痛苦；困境；危难||pain,worry,hardship
distribute|分配；分布；分销||spread,share,hand out
district|地区；行政区||area,zone,region
distrust|不信任；怀疑||doubt,suspect,mistrust
disturb|打扰；扰乱；使不安||upset,bother,disrupt
ditch|沟渠；抛弃放弃|丢弃，放弃|drop,abandon,trench
diverge|偏离；分叉；产生分歧||branch off,differ,stray
diverse|多样的；多元的||varied,mixed,different
diversify|使多元化；分散（风险）||vary,broaden,spread out
diversion|转移；消遣；绕行||shift,distraction,detour
diversity|多样性；多元||variety,range,mix
divert|转移；使转向||shift,redirect,turn aside
divide|划分；分裂；鸿沟||split,separate,gap
dividend|股息；红利；回报||payout,bonus,reward
divine|神圣的；极好的；预测||holy,heavenly,guess
division|划分；部门；分歧||split,unit,gap
divorce|离婚；使脱离||split,separate,cut off
dizzy|头晕的；令人眼花缭乱的||giddy,spinning,fast
docile|温顺的；易驾驭的||obedient,tame,gentle
dock|码头；削减（工资）||port,cut,trim
doctrine|学说；信条；教义||belief,creed,principle
document|文献；文件；记录佐证|用文件记录，证实|record,paper,prove
documentation|书面说明；证明文件||records,paperwork,proof
dodge|躲避；回避||evade,avoid,sidestep
dogma|教条；僵化信条||creed,rigid belief
domain|领域；领地||field,realm,area
domestic|国内的；家庭的；驯养的||home,local,internal
dominant|占主导的；支配性的||leading,main,controlling
dominate|主导；支配；俯瞰||rule,control,lead
donate|捐赠；捐献||give,contribute
doom|厄运；注定失败||fate,ruin,condemn
dormant|休眠的；蛰伏的||sleeping,inactive,idle
dose|剂量；一剂||amount,portion,measure
dot|点；星罗棋布||spot,mark,scatter
double|双倍的；加倍；兼作||twice,fold,dual
doubt|怀疑；疑虑||question,unsure,distrust
doubtful|令人怀疑的；不确定的||dubious,uncertain,unsure
downfall|垮台；衰败||ruin,collapse,fall
downgrade|降级；贬低||lower,demote,reduce
downplay|淡化；轻描淡写||minimize,play down
downside|缺点；不利一面||drawback,flaw,risk
downturn|低迷；下行||slump,drop,decline
doze|打盹；小睡||nap,sleep lightly
draft|草稿；起草；征召||outline,sketch,draw up
drag|拖累；拖拽；缓慢推进||pull,hold back,lag
drain|排干；消耗；流失||empty,sap,exhaust
drama|戏剧；剧烈波折||play,tension,event
dramatic|剧烈的；戏剧性的；引人注目的||sharp,striking,bold
drastic|激烈的；大刀阔斧的||extreme,severe,sharp
draw|吸引；拉；得出；绘制|得出（结论）；吸取|pull,attract,derive,make
drawback|缺点；弊端||flaw,downside,problem
dread|畏惧；担忧||fear,terror,worry
dream|梦想；构想||vision,hope,ideal
dreary|沉闷的；阴郁的||dull,bleak,gloomy
drench|浸透；湿透||soak,wet,flood
drift|漂流；偏移；大意|主旨大意；不知不觉偏向|float,wander,trend,gist
drill|钻孔；反复训练||bore,train,practice
drive|驱动；推动；驱使；动力|内在动力；推行|push,power,urge,steer
drop|下降；放弃；滴||fall,quit,dip
drought|干旱；长期缺乏||dry spell,shortage
drown|淹没；溺水||flood,sink,overwhelm
drug|药物；毒品||medicine,remedy
dry|干燥的；枯燥的||arid,dull,plain
dual|双重的；二元的||double,twofold
dub|给……起绰号；配音||name,call,label
dubious|令人存疑的；靠不住的||doubtful,shady,unsure
due|应得的；到期的；由于||owed,expected,proper
dull|枯燥的；迟钝的；使变钝||boring,blunt,dim
dump|倾倒；抛售；抛弃||drop,unload,discard
duplicate|复制；重复的；副本||copy,repeat,clone
durable|持久的；耐用的||lasting,tough,sturdy
duration|持续时间||span,length,period
during|在……期间||throughout,in,amid
dusk|黄昏；暮色||twilight,evening
dust|灰尘；拂去||powder,dirt,wipe
duty|职责；义务；关税||task,obligation,tax
dwarf|矮人；使相形见绌|使显得渺小|overshadow,tiny,outsize
dwell|居住；老是想着（dwell on）||live,linger,focus on
dwindle|逐渐缩小；减少||shrink,fade,decline
dynamic|动态的；充满活力的；动力学||active,changing,force
dynasty|王朝；家族统治||reign,lineage,era
eager|渴望的；热切的||keen,anxious,ready
earn|赚取；赢得；应得||gain,win,merit
earnest|认真的；诚挚的||serious,sincere,keen
earth|地球；泥土；陆地||world,soil,ground
ease|缓解；轻松；从容||relieve,calm,comfort
easy|容易的；安逸的||simple,mild,light
eccentric|古怪的；偏离常规的||odd,quirky,unusual
echo|回响；呼应；附和||repeat,mirror,ring
eclipse|日食；使黯然失色|超越，使相形见绌|overshadow,outshine,dim
ecology|生态学；生态||nature system,environment
economic|经济的；有利可图的||financial,business,trade
economical|节俭的；划算的||thrifty,cheap,saving
economist|经济学家||market analyst
economy|经济；节约||market,finance,saving
ecosystem|生态系统||nature network,habitat
edge|边缘；优势；略胜|优势，锋芒|border,advantage,margin
edit|编辑；修改||revise,cut,polish
edition|版本；版次||version,issue,print
educate|教育；培养||teach,train,school
effect|效果；影响；促使实现|实现，促成|result,impact,bring about
effective|有效的；生效的||working,strong,useful
efficiency|效率；效能||speed,output,productivity
efficient|高效的；省力的||capable,lean,productive
effort|努力；尝试||try,work,strain
effortless|毫不费力的；轻松的||easy,smooth,simple
ego|自我；自尊||self,pride,identity
elaborate|详尽的；精密的；详细阐述||detailed,explain,complex
elapse|（时间）流逝||pass,slip by,go by
elastic|有弹性的；灵活的||flexible,stretchy
elate|使兴高采烈||thrill,lift,cheer
elder|年长的；长辈||older,senior
elect|选举；选择||vote,choose,pick
electric|电的；令人激动的||powered,thrilling
electronic|电子的||digital,wired
elegant|优雅的；精炼的||graceful,neat,refined
element|元素；要素；基本原理||part,factor,component
elementary|初级的；基本的||basic,simple,early
elevate|抬升；提高；提拔||lift,raise,boost
elicit|引出；诱发；探出||draw out,evoke,spark
eligible|有资格的；合格的||qualified,fit,entitled
eliminate|消除；淘汰||remove,wipe out,end
elite|精英；上层群体||top group,best,select
eloquent|雄辩的；有说服力的||fluent,moving,expressive
elsewhere|在别处||somewhere else,abroad
elude|逃避；使困惑；难以企及||evade,escape,baffle
elusive|难以捉摸的；难实现的||hard to catch,vague
emanate|散发；源于||come from,flow,stem
embargo|禁运；封锁||ban,blockade,halt
embark|着手；登船||begin,start,launch
embarrass|使尴尬；使困窘||shame,awkward,fluster
embed|嵌入；深深植根于||fix in,plant,root
embody|体现；具体代表||represent,express,contain
embrace|拥抱；欣然接受；涵盖||welcome,adopt,include
emerge|浮现；兴起；暴露||appear,rise,surface
emergency|紧急情况；突发事件||crisis,urgent need
eminent|杰出的；显赫的||famous,noted,top
emission|排放；排放物||release,output,exhaust
emit|排放；发出||give off,release,send out
emotion|情绪；情感||feeling,passion,mood
emotional|情绪的；感性的||feeling,moved,heated
empathy|同理心；共情||understanding,compassion
emperor|皇帝||ruler,monarch
emphasis|强调；重点||focus,stress,weight
emphasize|强调；着重||stress,highlight,underline
empire|帝国；庞大商业集团||realm,domain,conglomerate
empirical|实证的；以经验观察为据的||observed,tested,factual
employ|雇佣；采用；使用|采用，运用（方法）|hire,use,apply
employee|雇员；员工||worker,staff
employer|雇主；用人单位||boss,firm
employment|就业；雇佣；使用||work,jobs,use
empower|赋能；授权||enable,grant power,lift
empty|空的；空洞的；清空||vacant,hollow,drain
emulate|效仿；努力赶超||copy,match,imitate
enable|使能够；赋能||allow,let,empower
enact|颁布；制定（法律）；上演||pass,make law,perform
enclose|围住；附上||surround,shut in,include
encompass|涵盖；包含||include,cover,span
encounter|遭遇；偶遇||meet,face,run into
encourage|鼓励；促进||urge,boost,cheer
encroach|侵占；蚕食||intrude,invade,eat into
end|结束；目的；末端|目标，目的|finish,goal,tip
endanger|危及；使处于险境||threaten,risk,harm
endeavor|努力；竭力尝试||effort,try,strive
endless|无尽的；没完没了的||infinite,nonstop,vast
endorse|赞同；背书；支持||support,back,approve
endow|赋予；资助；捐赠||grant,give,fund
endurance|耐力；持久力||stamina,strength,staying power
endure|忍受；持久存在||last,bear,survive
enemy|敌人；危害物||foe,rival,opponent
energetic|精力充沛的||lively,active,vigorous
energy|能量；精力；能源||power,vigor,fuel
enforce|强制执行；实施||carry out,impose,apply
enforceable|可依法强制执行的||binding,valid,actionable
engage|参与；吸引；雇佣；交战||involve,join,hold,occupy
engagement|参与度；投入；约定||involvement,bond,date
engine|引擎；发动机；驱动力||motor,driver,force
engineer|工程师；精心策划设计|策划，设计操控|builder,design,craft
enhance|增强；提升||boost,improve,raise
enigma|谜；难以理解之事||mystery,puzzle,riddle
enjoy|享受；享有（权利/优势）|享有，拥有|like,have,possess
enlarge|扩大；放大||expand,grow,widen
enlighten|启发；开导||inform,educate,clarify
enlist|招募；争取（支持）||recruit,gain,join
enormous|庞大的；巨大的||huge,vast,massive
enough|足够的；充分||ample,sufficient,plenty
enquire|询问；调查||ask,inquire,probe
enrich|充实；使丰富||enhance,improve,boost
enroll|注册；招收||register,join,sign up
ensue|紧接着发生；随之而来||follow,result,occur next
ensure|确保；保证||make sure,guarantee,secure
entail|牵涉；必然带来；需要||involve,require,bring
enter|进入；加入；登记||go in,join,record
enterprise|企业；事业；进取心||firm,venture,project
entertain|娱乐；怀有（想法）；款待|怀有，考虑（观点）|amuse,hold,consider,host
enthusiasm|热情；热忱||zeal,passion,eagerness
entice|诱惑；吸引||tempt,lure,draw
entire|全部的；整个的||whole,full,total
entirely|完全地；彻底地||fully,wholly,totally
entitle|使有权享有；给……定名||qualify,grant right,name
entity|实体；独立存在物||unit,body,being
entrance|入口；入场；使着迷||entry,door,charm
entrench|使根深蒂固；确立||root,fix,embed
entrenched|根深蒂固的；难以动摇的||deep-rooted,fixed,firm
entrepreneur|创业者；企业家||founder,business builder
entrust|委托；托付||trust,hand over,assign
entry|进入；词条；条目||entrance,item,record
enumerate|列举；逐一列出||list,count,name
envelope|信封；包裹层||cover,wrapper,shell
environment|环境；周边状况||surroundings,setting,nature
envision|设想；展望||imagine,picture,foresee
envy|嫉妒；羡慕||jealousy,covet
ephemeral|短暂的；转瞬即逝的||brief,fleeting,short-lived
epic|史诗般的；宏大的||grand,heroic,huge
epidemic|流行病；迅速蔓延||outbreak,plague,wave
episode|片段；插曲；一集||event,part,chapter
equal|平等的；等于；匹敌||same,match,even
equality|平等；均等||fairness,parity,balance
equate|等同；视作一致||liken,match,treat as equal
equation|等式；综合局势||formula,balance,mix
equilibrium|平衡；均衡状态||balance,stability,poise
equip|配备；使具备能力||supply,arm,prepare
equipment|设备；装备||gear,tools,machinery
equity|公平；公正；股权||fairness,justice,shares
equivalent|等价物；等同的||equal,match,same
era|时代；纪元||age,period,epoch
eradicate|根除；彻底消除||wipe out,eliminate,uproot
erase|抹去；擦除||wipe,delete,remove
erect|竖立；建造；直立的||build,raise,upright
erode|侵蚀；逐渐削弱||wear away,weaken,undermine
erosion|侵蚀；削弱；流失||wearing away,decline
err|犯错；偏离||mistake,slip,stray
erratic|反复无常的；不稳定的||uneven,wild,unsteady
error|错误；误差||mistake,flaw,slip
erupt|爆发；喷发||burst,break out,explode
escalate|逐步升级；加剧||rise,intensify,grow
escape|逃离；避开；被遗忘||flee,avoid,elude
escort|护送；陪同||guard,guide,accompany
especially|尤其；特别||mainly,above all,notably
essence|本质；精髓||core,heart,nature
essential|必不可少的；本质的||vital,key,core
establish|建立；确立；证实|证实，确认|set up,found,prove
estate|地产；庄园；阶层||property,land,wealth
esteem|尊重；敬重||respect,regard,value
estimate|估算；评价||guess,gauge,assess
eternal|永恒的；没完没了的||endless,lasting,forever
ethic|伦理；道德准则||moral,code,value
ethical|合乎伦理的；道德的||moral,right,principled
ethics|伦理；道德规范||morals,principles
ethnic|族群的；民族的||cultural,racial,tribal
ethos|精神气质；风气||spirit,character,culture
etiquette|礼仪；规范||manners,rules,protocol
evacuate|撤离；疏散||clear out,leave,empty
evade|规避；逃避||avoid,dodge,elude
evaluate|评估；评价||assess,judge,rate
evaluative|评价性的；评估的||judging,rating,assessing
evaporate|蒸发；消失殆尽||vanish,dry up,fade
even|平坦的；均等的；甚至||level,equal,still
event|事件；活动；结果||happening,case,outcome
eventual|最终的；结局的||final,ultimate,later
eventually|最终；终于||finally,in the end,at last
ever|曾经；永远；不断||always,at any time
everlasting|永恒的；持久的||endless,lasting
every|每一个的||each,all
everywhere|到处；处处||all around,ubiquitous
evidence|证据；迹象；证明||proof,sign,data
evident|明显的；显而易见的||clear,obvious,plain
evil|邪恶的；祸害||bad,wicked,harm
evoke|唤起；引起||stir up,recall,spark
evolution|演化；演变；进化||growth,change,development
evolve|演化；逐步发展||develop,grow,adapt
exact|精确的；严苛要求|强行索取，要求|precise,strict,demand
exaggerate|夸大；夸张||overstate,stretch,inflate
exam|考试；检验||test,check
examine|检查；审查；剖析||inspect,study,test
example|例子；榜样||case,sample,model
exasperate|激怒；使恼火||anger,annoy,vex
exceed|超过；超越||surpass,go past,top
excel|擅长；胜过||shine,outdo,stand out
excellent|优秀的；卓越的||superb,great,top
except|除……之外；反对||apart from,but,bar
exception|例外；反对||outlier,exclusion
excess|过量；过度||surplus,too much,extra
excessive|过度的；过分的||too much,extreme,undue
exchange|交换；交流；交易所||trade,swap,switch
excite|激发；使兴奋||thrill,spark,stir
exclude|排除；排斥||leave out,bar,shut out
exclusion|排斥；排除在外||shutting out,omission
exclusive|排他的；专有的；独家的||sole,only,private
exclusively|排他地；仅仅；专门地||only,solely,purely
excuse|借口；原谅；免除||reason,forgive,exempt
execute|执行；处决；完成||carry out,run,do
executive|执行的；行政的；企业高管||manager,leader,ruling
exemplary|典范的；堪为楷模的||model,ideal,prime
exemplify|例证；成为……的典范||show,illustrate,embody
exempt|豁免的；免除||free from,excuse,spare
exercise|锻炼；行使（权力）；运用|行使，运用|use,apply,practice
exert|施加（影响/压力）；竭力||apply,use,push
exhaust|耗尽；使精疲力竭；废气||drain,tire out,use up
exhaustive|详尽无遗的；彻底的||thorough,complete,full
exhibit|展现；展览；展品||show,display,present
exile|流放；放逐||banish,expel,outcast
exist|存在；生存||live,be,remain
existence|存在；生活状态||being,life,presence
exit|退出；出口||leave,way out,depart
exodus|大批离去；涌出||mass exit,flight
exotic|异国的；奇异的||foreign,unusual,rare
expand|扩张；扩大；详述||grow,widen,stretch
expanse|广阔区域||wide area,stretch
expect|预期；期望；要求||await,count on,predict
expedite|加快；促进||speed up,hasten,boost
expedition|远征；考察||trip,journey,quest
expel|驱逐；开除；排出||drive out,banish,eject
expend|花费；消耗||spend,use up,pay out
expenditure|开支；支出；消耗||spending,cost,outlay
expense|费用；代价||cost,price,toll
expensive|昂贵的；代价高的||costly,dear,pricey
experience|经验；经历；亲历||undergo,skill,event
experiment|实验；尝试||test,trial,try out
experimental|实验性的；试行的||trial,testing,new
expert|专家；熟练的||specialist,skilled,pro
expertise|专业知识；专长||skill,know-how,mastery
expire|到期；失效；断气||end,run out,lapse
explain|解释；说明||clarify,account for,tell
explanation|解释；说明||reason,account,answer
explicit|明确的；直白的||clear,plain,direct
explode|爆炸；激增；驳倒||burst,surge,blow up
exploit|开发利用；剥削；功绩|充分利用；剥削|use,tap,abuse,feat
explore|探索；探讨||search,probe,study
export|出口；输出||ship out,sell abroad
expose|暴露；揭露；使接触||reveal,uncover,subject to
exposure|暴露；曝光；风险敞口|风险暴露，曝光度|contact,risk,visibility
express|表达；明确的；特快||state,voice,clear
expression|表达；表情；措辞||phrase,look,voice
exquisite|精致的；敏锐的||fine,delicate,keen
extend|延伸；扩大；提供（帮助）||stretch,widen,offer
extension|延伸；延期；扩展||stretch,addition,extra time
extensive|广泛的；大规模的||broad,wide,large
extent|程度；范围||degree,scope,reach
exterior|外部的；外表||outer,outside,surface
external|外部的；外在的||outside,outer,foreign
extinct|灭绝的；消亡的||wiped out,gone,dead
extinguish|扑灭；消除||put out,end,quench
extort|勒索；强取||squeeze out,force
extra|额外的；另外的||added,spare,more
extract|提取；开采；摘录||pull out,mine,draw
extraction|开采；提取||mining,pulling out
extraordinary|非凡的；异乎寻常的||remarkable,rare,amazing
extravagant|奢侈的；过度的||lavish,wasteful,wild
extreme|极端的；极度的||severe,far,intense
eye|眼睛；注视；看待||watch,view,look
fabric|织物；结构；社会肌理|肌理，基本结构|cloth,structure,framework
fabricate|捏造；制造||make up,invent,build
face|面对；脸面；表面||confront,meet,front
facet|侧面；方面||aspect,side,angle
facilitate|促进；使便利||ease,aid,help along
facility|设施；场所；灵巧||center,plant,ease
fact|事实；真相||truth,reality,detail
factor|因素；要素||element,cause,driver
factory|工厂；制造厂||plant,mill,works
faculty|能力；院系；全体教员|天赋能力；学院|ability,staff,school
fade|褪色；逐渐消失||dim,weaken,vanish
fail|失败；未能；衰退||miss,fall short,break down
failure|失败；故障；未能做到||loss,flaw,breakdown
faint|微弱的；模糊的；晕倒||weak,dim,slight
fair|公平的；晴朗的；相当的；集市|顺风的；集市|just,clear,moderate,expo
fairly|相当地；公正地||quite,justly,rather
faith|信念；信任；信仰||trust,belief,creed
faithful|忠实的；如实的||loyal,true,accurate
fake|假的；伪造||false,phony,forge
fall|落下；下降；沦陷||drop,decline,slip
fallacy|谬误；错误观念||false belief,myth,error
fallible|易犯错的；难免失误的||imperfect,error-prone
false|虚假的；错误的||untrue,fake,wrong
falter|动摇；蹒跚；衰退||waver,stumble,weaken
fame|名声；声望||renown,repute,glory
familiar|熟悉的；常见的||known,common,close
family|家庭；词族；科属||kin,group,set
famine|饥荒；极度匮乏||starvation,shortage
famous|著名的；出名的||well-known,noted
fan|风扇；爱好者；煽动|煽起，助长|lover,stir up,fuel
fancy|想象；喜爱；精致昂贵的||imagine,like,ornate
fantasy|幻想；空想||dream,illusion,daydream
far|远的；远非；大大地||distant,much,remote
fare|车费；进展状况|表现，应对状况|fee,do,get along
farm|农场；耕种||grow,cultivate,land
farther|更远；进一步||further,beyond
fascinate|使着迷；吸引||captivate,charm,hold
fashion|时尚；方式；塑造|塑造，打造；方式|style,way,shape,make
fast|快的；稳固的；禁食|牢固的；紧握|quick,firm,tight
fasten|系紧；固定；集中（注意）||fix,tie,lock
fat|脂肪；肥厚的；冗余|冗余成本，多余开销|thick,excess,plump
fatal|致命的；毁灭性的||deadly,ruinous,mortal
fate|命运；结局||destiny,lot,outcome
fatigue|疲劳；倦怠||tiredness,weariness
fault|过错；缺陷；挑剔||flaw,blame,defect
favor|偏爱；支持；恩惠||prefer,support,help
favorable|有利的；赞成的||positive,helpful,good
favorite|最喜爱的||preferred,best-loved
fear|恐惧；担忧||dread,worry,afraid
feasible|可行的；行得通的||workable,practical,viable
feast|盛宴；尽情享受||banquet,delight
feat|壮举；功绩||achievement,deed
feature|特征；以……为特色；特写||trait,highlight,include
federal|联邦的||national,central
federation|联邦；联合会||union,league,alliance
fee|费用；酬金||charge,cost,payment
feeble|微弱的；无力的||weak,faint,frail
feed|喂养；供给；信息流||supply,fuel,nourish
feedback|反馈；回馈意见||response,reaction,input
feel|感觉；认为；摸||sense,think,touch
feeling|感受；情感；看法||sense,emotion,view
fellow|同伴；同事；研究员||peer,mate,member
female|女性的；雌性的||woman,feminine
fence|篱笆；围栏；回避表态||barrier,wall,hedge
fend|抵挡；照料（fend for）||ward off,manage
ferment|发酵；动荡酝酿||brew,unrest,stir
ferocious|凶猛的；激烈的||fierce,wild,savage
fertile|肥沃的；多产的；富于想象的||rich,fruitful,productive
fervor|热忱；激情||passion,zeal,heat
festival|节日；盛会||feast,celebration
fetch|取来；卖得（好价钱）||bring,get,sell for
feud|世仇；长期争斗||clash,dispute,rivalry
fever|发烧；狂热||heat,craze,frenzy
few|很少的；几乎没有||scant,rare,not many
fiber|纤维；品格韧性||thread,core,strength
fickle|反复无常的；善变的||changeable,unstable
fiction|虚构；小说||story,invention,myth
fidelity|忠实；保真度；忠诚||loyalty,accuracy,truth
field|领域；田野；实地||area,domain,ground
fierce|猛烈的；激烈的；凶猛的||intense,strong,harsh
fight|战斗；抗争；反对||battle,struggle,oppose
figure|数字；人物；形象；领悟|领悟，估量；核心人物|number,person,shape,grasp
file|文件；档案；提交（诉讼）|正式提出，归档|record,submit,line
fill|填满；充任；满足||pack,occupy,meet
filter|过滤；筛选；滤网||screen,strain,sift
final|最终的；决定性的||last,end,conclusive
finance|金融；财政；提供资金||fund,money,back
financial|金融的；财务的||money,fiscal,economic
find|发现；裁定；认为||spot,discover,judge
finding|研究发现；调查结论||result,discovery,verdict
fine|精细的；良好的；罚款|罚款；精微的|good,thin,penalty,subtle
finger|手指；指认||digit,point out
finish|完成；结束；润饰||end,complete,polish
finite|有限的；有穷的||limited,bounded
fire|火；开除；激发|解雇；激发热情|flame,dismiss,spark
firm|稳固的；坚定的；公司商行||solid,company,steady
first|第一；起初；首要||initial,top,earliest
fiscal|财政的；税务的||tax,budget,financial
fit|适合；合身；健康的；阵发||suit,match,healthy
fix|固定；修复；困境||mend,set,fasten
fixture|固定装置；常驻事物||fixed part,staple
flag|旗帜；标记；衰退减弱|衰退，势头减弱；标出|banner,mark,weaken,droop
flagrant|公然的；骇人听闻的||blatant,open,shocking
flagship|旗舰；王牌产品||leading,premier,top
flame|火焰；激怒||fire,blaze,spark
flank|侧面；位于……两侧||side,border,edge
flare|闪耀；突然爆发||blaze,erupt,burst
flash|闪光；闪现||gleam,instant,brief
flat|平坦的；平淡的；断然的|断然的，干脆的；不景气|level,dull,firm,stagnant
flatter|奉承；使显得更佳||praise,please,butter up
flavor|风味；特色||taste,tone,character
flaw|缺陷；漏洞||defect,fault,weakness
flawed|有缺陷的；不完善的||faulty,broken,imperfect
flee|逃离；逃避||run away,escape,shun
fleet|舰队；车队；迅捷的||group of ships,swift
flesh|肉体；充实（flesh out）||body,meat,fill out
flexible|灵活的；柔韧的||bendable,adaptable,open
flicker|闪烁；摇曳；微弱显现||blink,glimmer,waver
flight|飞行；航班；逃离||flying,trip,escape
flimsy|单薄的；站不住脚的||weak,thin,poor
fling|猛扔；投身||throw,toss,cast
flip|翻转；轻弹||turn over,reverse,toss
float|漂浮；浮动；提出（试探性想法）|抛出试探，试水|drift,suggest,launch
flock|群；蜂拥而至||group,crowd,gather
flood|洪水；淹没；涌入||deluge,fill,overwhelm
floor|地板；底线；发言权|最低限度；发言权|ground,base,minimum
flourish|繁荣；兴旺；挥舞||thrive,boom,bloom
flow|流动；流量；流畅||stream,run,smoothness
fluctuate|波动；起伏||vary,swing,shift
fluent|流畅的；流利的||smooth,flowing,easy
fluid|流体；流动的；不固定的||liquid,changing,flexible
flush|冲洗；脸红；充裕的||rinse,blush,full
flux|不断变动；流动||change,flow,shift
fly|飞；飞逝；飘扬||soar,rush,wave
foam|泡沫||froth,bubbles
focus|聚焦；焦点；中心||center,aim,concentrate
foe|敌人；对手||enemy,rival,opponent
fog|雾；困惑||mist,haze,blur
foil|挫败；衬托；金属箔||thwart,block,contrast
fold|折叠；倒闭；羊群|关闭，倒闭；融入群体|bend,close,wrap
folk|民众；民间的||people,traditional
follow|跟随；遵循；理解||trail,obey,grasp
following|随后的；下列的；追随者||next,after,fans
fond|喜爱的；溺爱的||keen,warm,loving
food|食物；养料||meal,diet,fuel
fool|愚人；欺骗||trick,dupe,deceive
foolish|愚蠢的；荒唐的||silly,unwise,rash
foot|脚；底部；承担（费用）|支付，买单（foot the bill）|base,bottom,pay
footing|立足点；基础||base,status,ground
forbid|禁止；不允许||ban,bar,outlaw
force|力量；武力；强迫||power,push,compel
forecast|预测；预报||predict,project,outlook
forefront|最前沿；首位||front,lead,cutting edge
foreign|外国的；外来的；陌生的||overseas,alien,outside
foremost|最重要的；首屈一指的||top,chief,leading
forerunner|先驱；前兆||precursor,pioneer,sign
foresee|预见；预料||predict,anticipate,expect
forest|森林||woods,woodland
forever|永远；总是||always,endlessly
forfeit|丧失；没收||lose,give up,surrender
forge|锻造；建立；伪造||build,shape,fake
forget|忘记；忽略||miss,overlook,drop
forgive|原谅；免除（债务）||pardon,excuse,cancel
forgo|放弃；舍弃||give up,skip,do without
fork|叉；分岔||branch,split,divide
form|形式；表格；形成；塑造||shape,type,create
formal|正式的；规范的；形式上的||official,proper,strict
format|格式；版式||layout,style,design
formation|形成；结构；编队||making,shape,setup
former|先前的；前者||past,earlier,previous
formidable|令人敬畏的；艰巨的||daunting,mighty,tough
formula|公式；配方；惯用方案||rule,recipe,method
formulate|制定；系统阐述||devise,frame,draft
forth|向前；向外||forward,out,ahead
forthcoming|即将到来的；乐于提供的||upcoming,ready,open
fortify|加强；加固||strengthen,reinforce
fortnight|两周；十四天||two weeks
fortress|堡垒；要塞||stronghold,citadel
fortunate|幸运的；侥幸的||lucky,blessed,favored
fortune|财富；命运；运气||wealth,luck,fate
forum|论坛；讨论场所||panel,meeting,stage
forward|向前；推进；转发||ahead,advance,send on
fossil|化石；守旧者||relic,ancient trace
foster|促进；培育；寄养||encourage,grow,nurture
foul|污浊的；恶劣的；犯规||dirty,bad,unfair
found|创立；建立；以……为基础||set up,base,build
foundation|基础；地基；基金会||base,ground,fund
founder|创始人；沉没失败||creator,maker,sink
fraction|小部分；分数||part,tiny share,bit
fracture|断裂；切碎；裂痕||break,split,crack
fragile|脆弱的；易碎的||delicate,weak,brittle
fragility|脆弱性||weakness,delicacy
fragment|碎片；片段；使支离破碎||piece,bit,break up
fragrance|芬芳；香气||scent,aroma
frail|虚弱的；脆弱的||weak,fragile,feeble
frame|框架；构想；陷害|表述角度，框定|structure,shape,set up
framework|框架；体系结构||structure,system,outline
franchise|特许经营权；选举权||license,right,chain
frank|坦率的；直白的||candid,open,honest
frantic|狂乱的；手忙脚乱的||wild,panicked,desperate
fraud|欺诈；骗局||scam,cheat,deception
fray|磨损；争斗；紧张||wear,clash,strain
free|自由的；免费的；免于||open,no-cost,clear of
freedom|自由；自主||liberty,autonomy
freeze|冻结；凝固；定格||halt,chill,lock
freight|货运；货物||cargo,goods,load
frenzy|狂热；狂乱||craze,madness,rush
frequency|频率；频繁度||rate,pace,oftenness
frequent|频繁的；常去的||common,regular,often
fresh|新鲜的；崭新的；清新的||new,clean,recent
freshwater|淡水||clean water,non-salt
friction|摩擦；分歧冲突||rubbing,clash,tension
frictionless|无摩擦的；顺畅无阻的||smooth,seamless,easy
friend|朋友；支持者||ally,mate,pal
frighten|使惊恐；吓唬||scare,alarm,terrify
fringe|边缘；非主流的；流苏||edge,margin,outer
frivolous|轻浮的；微不足道的||trivial,silly,shallow
front|前线；正面；表面掩护||forefront,face,cover
frontier|前沿；边界||border,edge,leading edge
frost|霜；冷淡||ice,chill,freeze
frown|皱眉；不赞成（frown on）||scowl,disapprove
frugal|节俭的；简朴的||thrifty,sparing,lean
fruit|果实；成果||result,yield,product
fruitful|卓有成效的；多产的||productive,rich,useful
frustrate|使受挫；挫败；令沮丧||block,upset,foil
fuel|燃料；助长；加剧|激起，助长，推波助澜|power,feed,stoka,boost
fulfill|履行；实现；满足||meet,carry out,satisfy
full|满的；完全的；充分的||complete,rich,packed
fume|烟气；发怒||smoke,rage,boil
function|功能；作用；运转||role,work,operate
functional|实用的；运转正常的||working,useful,practical
fund|资金；基金；资助||money,finance,back
fundamental|根本的；基础的||basic,core,essential
fungal|真菌的||mushroom,soil-web
funnel|漏斗；汇集输送||channel,direct,pour
funny|滑稽的；奇特的||odd,amusing,strange
furious|狂怒的；猛烈的||angry,fierce,raging
furnish|配备；提供||supply,equip,provide
further|更远的；进一步；促进|推动，促进|more,advance,promote
furthermore|此外；而且||moreover,also,besides
fury|狂怒；猛烈||rage,anger,force
fuse|融合；熔断；导火索||merge,blend,join
fusion|融合；核聚变||blend,union,merger
fuss|大惊小怪；忙乱||bother,stir,ado
futile|徒劳的；无用的||vain,useless,pointless
future|未来；前景；期货||ahead,prospect,tomorrow
fuzzy|模糊的；毛茸茸的||blurry,vague,unclear
gadget|小装置；小工具||device,tool,widget
gain|获得；收益；增进||win,earn,increase
galaxy|星系；群英||star system,cluster
gale|大风；一阵（笑声）||strong wind,burst
gallery|画廊；旁听席||hall,showroom
gamble|赌博；冒险下注||bet,risk,wager
game|游戏；博弈；猎物||play,contest,plan
gap|缺口；差距；空白||space,divide,shortfall
garbage|垃圾；废话||trash,waste,rubbish
garden|花园；园艺||yard,park,plot
garment|服装；外衣||clothes,apparel
gas|气体；汽油；空谈||vapor,fuel,air
gasp|喘息；倒抽冷气||pant,gape,breathe hard
gate|大门；关卡||door,entry,portal
gather|聚集；收集；推测|推断，听说|collect,meet,infer
gauge|测量；判断；标准尺度||measure,judge,scale
gaze|凝视；注视||stare,look,peer
gear|齿轮；装备；使适配|使适合，调整以适应|equipment,tune,fit
gender|性别||sex,identity
gene|基因||DNA unit,trait code
general|普遍的；大体的；将军||broad,common,overall
generalize|概括；泛化||broaden,sum up
generate|产生；引发；发电||produce,create,spark
generation|一代人；产生||age group,creation
generous|慷慨的；充裕的||giving,ample,kind
genetic|基因的；遗传的||inherited,DNA-based
genius|天才；天赋||brilliance,gift,master
genre|体裁；类型||type,style,category
gentle|温和的；轻柔的||mild,soft,kind
genuine|真正的；真诚的||real,true,authentic
geography|地理；布局||terrain,map,layout
geology|地质学||earth science
geopolitical|地缘政治的||global-power,strategic
germ|病菌；萌芽；起源||seed,bug,origin
gesture|手势；姿态；表示||signal,sign,move
get|获得；变得；理解||gain,become,grasp
ghost|幽灵；微弱痕迹||spirit,shadow,trace
giant|巨头；巨大的||huge,titan,massive
gift|礼物；天赋||present,talent,knack
gigantic|庞大的；巨大的||huge,giant,massive
gild|镀金；粉饰||coat,gloss over
gist|主旨；要点||core,point,essence
give|给予；让步；产生||grant,yield,offer
glad|高兴的；乐意的||happy,pleased,willing
glamor|魅力；光环||allure,charm,glitz
glance|一瞥；扫视||glimpse,look,peek
glare|刺眼强光；怒视||stare,blaze,shine
glass|玻璃；镜片||pane,cup,lens
gleam|微光；闪现||glow,shine,glint
glide|滑行；轻松掠过||slide,coast,sail
glimpse|一瞥；短暂领略||glance,peek,brief view
glitter|闪烁；耀眼||sparkle,shine,gleam
global|全球的；整体的||worldwide,overall
globalization|全球化||world integration
globe|地球；球体||earth,world,sphere
gloom|阴郁；低迷；悲观||darkness,despair,bleakness
gloomy|阴暗的；悲观的||bleak,dim,sad
glorify|美化；颂扬||praise,exalt,dress up
glory|荣耀；辉煌||honor,fame,splendor
gloss|光泽；粉饰掩盖（gloss over）||shine,cover up,smooth over
glow|发光；容光焕发||shine,beam,warmth
glue|胶水；粘合||stick,bond,paste
glut|供应过剩；充斥||surplus,flood,excess
gnaw|啃咬；持续折磨||chew,eat away,nag
go|行进；运转；变得||move,run,pass
goal|目标；目的||aim,target,end
gold|黄金；珍贵||metal,wealth,top
good|好的；益处；商品（goods）||fine,benefit,wares
gorgeous|华丽的；极美的||stunning,splendid
gospel|福音；绝对真理||truth,creed,news
gossip|流言；闲话||rumor,chatter,talk
govern|治理；支配；决定||rule,control,guide
government|政府；治理体系||state,regime,rule
governor|州长；主管||leader,head,ruler
grab|抓住；夺取||seize,snatch,grip
grace|优雅；宽限；恩典||poise,charm,mercy
grade|等级；评分；梯度||rank,mark,level
gradual|逐步的；渐进的||slow,steady,step-by-step
graduate|毕业；毕业生；分刻度||finish school,alumni
grain|谷粒；纹理；一丝（微粒）||seed,bit,texture
grand|宏大的；盛大的||great,big,impressive
grant|授予；拨款；姑且承认|姑且承认；拨款|give,fund,concede
graph|图表；曲线图||chart,plot,diagram
graphic|生动的；图表的||vivid,visual,clear
grapple|搏斗；努力应对（grapple with）||wrestle,tackle,deal with
grasp|紧抓；领会；掌握||grip,understand,hold
grass|草；草地||turf,lawn,meadow
grassland|草原||prairie,meadow,plain
grassroots|草根；基层的||local,bottom-up,ordinary
grateful|感激的||thankful,appreciative
gratify|使满足；迎合||please,satisfy,indulge
gratitude|感激；谢意||thanks,appreciation
grave|严峻的；坟墓||serious,grim,tomb
gravity|重力；严重性||pull,weight,seriousness
graze|放牧；轻擦||feed,brush,skim
grease|油脂；润滑||oil,lubricate
great|伟大的；巨大的；极好的||big,grand,major
greed|贪婪||avarice,hunger,desire
green|绿色的；环保的；缺乏经验的||eco,fresh,raw
greenhouse|温室||glasshouse,warming
greet|问候；迎接；映入眼帘||welcome,meet,salute
grief|悲痛；深切哀伤||sorrow,pain,anguish
grievance|不满；委屈；申诉||complaint,wrong,grudge
grieve|悲伤；使痛心||mourn,sorrow,hurt
grim|严峻的；冷酷的；令人沮丧的||bleak,stern,harsh
grin|露齿笑||smile,beam
grind|研磨；苦干；日常奔波||crush,wear,toil
grip|紧握；掌控；扣人心弦||hold,grasp,control
grit|毅力；砂砾||resolve,pluck,sand
groan|呻吟；抱怨||moan,complain
grocer|杂货商||food seller,shopkeeper
groom|梳理；悉心培养|刻意培养接班人|train,prepare,tidy
groove|凹槽；惯常轨道||rut,track,rhythm
grope|摸索；探寻||feel,search,fumble
gross|总的；毛的；粗俗的；公然的||total,raw,crude,glaring
ground|地面；理由；以……为依据|理由依据；立足于|earth,basis,reason,base
group|群体；分组||set,cluster,team
grove|小树林||woods,copse
grow|增长；种植；变得||expand,rise,develop
growth|增长；成长||rise,expansion,gain
grudge|怨恨；勉强给予||resentment,begrudge
grumble|发牢骚；抱怨||complain,mutter
guarantee|保证；担保||promise,ensure,warrant
guard|守卫；防范；警惕||protect,watch,shield
guardian|监护人；守护者||keeper,protector
guess|猜测；估算||suppose,estimate,bet
guest|客人；嘉宾||visitor,caller
guidance|指导；引导||advice,direction,lead
guide|向导；引导；指南||lead,steer,manual
guideline|指导方针；准则||rule,standard,norm
guild|行会；协会||union,association
guilt|内疚；有罪||blame,shame,fault
guilty|有罪的；内疚的||at fault,ashamed
gulf|海湾；巨大鸿沟||gap,divide,bay
gulp|大口吞咽；屏息||swallow,gasp
gun|枪；加速||weapon,rifle
gush|涌出；滔滔不绝||pour,rush,burst
gust|一阵狂风||blast,puff,burst
gut|肠道；直觉；掏空毁坏|直觉；掏空核心|instinct,hollow out,core
guy|家伙；人||fellow,person
habit|习惯；习性||routine,custom,pattern
habitat|栖息地；生存环境||home,environment,niche
habitual|习惯性的；惯常的||usual,regular,routine
hack|劈砍；黑客入侵；凑合解决||cut,break in,fix
hail|盛赞；冰雹；呼唤|盛赞，欢呼|praise,acclaim,greet
hair|头发；毫厘||strand,tiny bit
half|一半；半数||part,fifty percent
hall|大厅；走廊||room,lobby,chamber
hallmark|典型特征；标志||mark,sign,trait
halt|停止；暂停||stop,pause,freeze
halve|减半；平分||cut in half,split
hamper|妨碍；阻碍||hinder,block,slow
hand|手；递交；人手；参与||pass,aid,worker,part
handful|一小撮；少数||a few,small number
handicap|障碍；不利条件；妨碍||hurdle,hinder,limit
handle|处理；应对；把手||manage,deal with,hold
handsome|英俊的；可观的|数量可观的，丰厚的|good-looking,generous,large
handy|手边的；便利的；灵巧的||useful,near,clever
hang|悬挂；悬而未决||suspend,linger,pend
haphazard|杂乱无章的；随意的||random,messy,chaotic
happen|发生；碰巧||occur,take place,chance
happy|快乐的；乐意的；恰当的||glad,pleased,apt
harass|骚扰；不断困扰||bother,plague,pester
harbor|港口；怀有（念头）；庇护|怀有，心怀；庇护|port,hold,shelter,nurse
hard|坚硬的；困难的；严厉的||tough,firm,strict
harden|变硬；使坚定；使冷酷||toughen,stiffen,set
hardly|几乎不；勉强||barely,scarcely,rarely
hardship|艰难；困苦||trouble,strain,trial
hardware|硬件；五金||gear,machinery,parts
hardy|耐寒的；顽强的||tough,robust,strong
harm|伤害；损害||hurt,damage,injury
harmful|有害的||damaging,bad,toxic
harmless|无害的||safe,benign,mild
harmony|和谐；一致||balance,unity,accord
harness|利用；驾驭；挽具|开发利用，驾驭|use,tap,control
harsh|严酷的；刺耳的；严厉的||rough,severe,hard
harvest|收获；收成；采集||reap,gather,yield
haste|匆忙；急促||rush,hurry,speed
hasten|加快；催促||speed up,rush,urge
hasty|草率的；匆忙的||rushed,rash,quick
hatch|孵化；策划（阴谋）||breed,plot,devise
hate|憎恨；厌恶||detest,loathe,dislike
hatred|仇恨；憎恶||hate,hostility,loathing
haughty|傲慢的；目中无人的||arrogant,proud,snobbish
haul|拖运；大批收获||drag,pull,catch
haunt|萦绕心头；常去；困扰||plague,linger,trouble
have|拥有；经历；使||own,hold,undergo
haven|避风港；安全港||refuge,shelter,port
havoc|浩劫；大破坏||chaos,ruin,damage
hawk|鹰；鹰派；兜售||bird,hardliner,peddle
hazard|危险；隐患；冒险||risk,danger,peril
hazardous|危险的；有害的||risky,unsafe,dangerous
haze|薄雾；迷糊||mist,fog,blur
head|头部；主管；朝向；领先|领头，朝向|lead,chief,top,go toward
headline|头条新闻；标题||title,top story,banner
headquarters|总部；指挥中心||base,main office,hub
headway|进展；前进||progress,gain,advance
heal|治愈；弥合||cure,mend,recover
health|健康；稳健状况||wellbeing,fitness,soundness
healthy|健康的；健全的；可观的||fit,sound,strong
heap|一堆；大量堆积||pile,mass,stack
hear|听见；审理；得知||listen,learn,try a case
hearing|听证会；听力||session,trial,listening
heart|心脏；核心；勇气||core,center,spirit
hearth|壁炉；家庭温暖||fireplace,home
hearty|衷心的；丰盛的；健壮的||warm,rich,strong
heat|热量；激烈；加热||warmth,intensity,fire
heated|激烈的；怒气冲冲的||fierce,angry,intense
heave|用力举起；起伏||lift,rise,swell
heaven|天堂；天空||sky,paradise,bliss
heavy|沉重的；繁重的；大量的||weighty,dense,hard
hectare|公顷||land unit
hedge|树篱；对冲避险；含糊其辞|对冲风险；含糊回避|buffer,guard,evade
heed|留意；听从||mind,notice,obey
heel|脚后跟；紧跟||back of foot,follow
hefty|可观的；沉重的||heavy,large,steep
height|高度；顶点||peak,level,altitude
heighten|加剧；提高；增强||boost,intensify,raise
heir|继承人；后继者||successor,inheritor
helicopter|直升机||chopper,aircraft
hell|地狱；苦境||torment,misery
helm|舵柄；领导地位||wheel,lead,control
help|帮助；有助于；避免||aid,assist,ease
helpful|有帮助的；有益的||useful,kind,handy
helpless|无助的；无能为力的||powerless,weak,stuck
hemisphere|半球||half-globe
hence|因此；由此||therefore,thus,so
henceforth|今后；从此以后||from now on
herald|预示；先驱；宣告||signal,announce,forerunner
herb|草本植物；药草||plant,spice
herd|兽群；放牧；盲从群体||group,flock,crowd
here|这里；此时||in this place,now
hereafter|今后；来世||later,after this
hereby|特此；以此方式||by this means
hereditary|遗传的；世袭的||inherited,passed down
heritage|遗产；传统||legacy,tradition,roots
hero|英雄；主角||champion,star,idol
heroic|英勇的；宏大的||brave,bold,grand
hesitate|犹豫；迟疑||pause,waver,hold back
heterogeneous|异质的；多样的||mixed,diverse,varied
heyday|鼎盛时期；黄金时代||peak,prime,golden age
hiatus|间断；空窗期||pause,gap,break
hidden|隐藏的；潜在的||secret,unseen,covert
hide|隐藏；掩盖；兽皮||conceal,cover,mask
hierarchy|等级制度；层级体系||ranking,order,ladder
high|高的；高级的；高潮||tall,top,peak
highlight|突出；强调；亮点||stress,spotlight,feature
highly|高度地；非常||very,greatly,deeply
highway|公路；干道||main road,expressway
hijack|劫持；强行操控||seize,take over
hike|徒步；大幅上涨|大幅提价，飙升|raise,climb,walk
hill|山丘；斜坡||slope,mound,rise
hinder|阻碍；妨碍||block,slow,hamper
hinge|铰链；取决于（hinge on）||depend on,turn on,pivot
hint|暗示；提示；一丝||clue,tip,trace
hire|雇佣；租用||employ,rent,take on
historian|历史学家||chronicler,scholar
historic|具有历史意义的||landmark,famous,key
historical|历史的；史实的||past,old,archival
history|历史；历程；病史||past,record,story
hit|打击；命中；大获成功||strike,reach,success
hitherto|迄今为止；此前||until now,so far
hoard|囤积；贮藏||stockpile,store,amass
hoax|骗局；恶作剧||trick,fraud,scam
hobby|业余爱好||pastime,interest
hoist|吊起；升起||lift,raise,pull up
hold|握住；持有（观点）；举办；经得起|认为；适用，成立|keep,think,host,last
holder|持有者；支架||owner,keeper
hole|洞；漏洞||gap,flaw,opening
holiday|假期；节日||break,vacation,day off
hollow|空心的；空洞的；虚伪的||empty,shallow,false
holy|神圣的||sacred,divine
home|家；本土；发源地||house,base,origin
homeland|祖国；故土||native land,country
homeless|无家可归的||displaced,without home
homogeneous|同质的；单一均匀的||uniform,alike,same
honest|诚实的；坦率的||truthful,frank,fair
honesty|诚实；正直||truth,integrity
honey|蜂蜜；甜蜜||nectar,sweet
honor|荣誉；尊严；履行（诺言）|信守，兑现|respect,fulfill,pride
honorable|可敬的；光荣的||noble,worthy,fair
hook|钩子；吸引；使上瘾||catch,link,draw in
hop|跳跃；短途旅行||jump,leap,skip
hope|希望；期望||wish,expect,trust
hopeful|满怀希望的；有前景的||optimistic,promising
hopeless|无望的；糟糕透顶的||bleak,vain,lost
horizon|地平线；眼界；时间跨度||view,scope,outlook
horizontal|水平的；横向的||flat,level,sideways
hormone|激素；荷尔蒙||body signal,chemical
horn|角；喇叭||antler,siren
horrible|可怕的；糟糕的||awful,dreadful,terrible
horrify|使震惊；使毛骨悚然||shock,appall,scare
horror|恐惧；惊骇||terror,dread,shock
horse|马||steed,mount
hospital|医院||clinic,medical center
hospitality|好客；款待||warmth,welcome
host|主人；东道主；大量；主办|一大群；承载|organizer,crowd,hold
hostage|人质；受制于人||captive,pawn
hostile|敌对的；不利的；抗拒的||unfriendly,opposed,harsh
hostility|敌意；对抗||anger,hatred,opposition
hot|热的；热门的；激烈的||warm,popular,heated
hotel|酒店；旅馆||inn,lodge
hour|小时；时刻||time,moment,period
house|房屋；容纳；机构；议院|收藏，容纳；商号|home,hold,shelter,firm
household|家庭；住户；家喻户晓的||family,home,common
housing|住房；外壳||homes,shelter,casing
hover|盘旋；徘徊；摇摆||float,linger,hang
how|如何；多么||in what way,to what extent
however|然而；无论如何||yet,but,still
hub|枢纽；中心||center,core,focus
huddle|挤作一团；密商||crowd,gather,cluster
hue|色调；色彩；立场||shade,tint,tone
hug|拥抱；紧贴||embrace,hold,cling to
huge|巨大的；庞大的||vast,massive,giant
hull|船体；外壳||shell,body,frame
hum|嗡嗡声；繁忙运转||buzz,murmur,thrive
human|人类的；人||person,mortal,mankind
humane|人道的；仁慈的||kind,gentle,caring
humanitarian|人道主义的；慈善家||caring,aid,merciful
humanity|人类；人性；人道||mankind,kindness
humble|谦逊的；简陋的；使谦卑||modest,lowly,plain
humid|潮湿的；湿热的||damp,moist,muggy
humiliate|羞辱；使丢脸||shame,degrade,embarrass
humility|谦逊；谦卑||modesty,meekness
humor|幽默；心境；迁就||wit,mood,indulge
hump|驼峰；难关||bump,ridge,hurdle
hundred|百||cent,ten tens
hunger|饥饿；渴望||starvation,craving
hungry|饥饿的；渴望的||starving,eager
hunt|狩猎；搜寻||chase,search,seek
hurdle|障碍；跨栏；克服||barrier,obstacle,jump
hurl|猛掷；大声斥责||throw,fling,cast
hurry|匆忙；催促||rush,hasten,speed
hurt|伤害；疼痛；受损||harm,pain,damage
husband|丈夫；节俭使用|精打细算，节约使用|spouse,save,conserve
hush|安静；掩盖||quiet,silence,calm
hustle|奔忙；推挤；喧嚣||rush,bustle,push
hybrid|混合体；杂交的||mix,blend,cross
hydraulic|液压的；水力的||water-powered,fluid
hygiene|卫生；清洁||cleanliness,sanitation
hype|大肆炒作；吹嘘||buzz,overstatement,spin
hyper|极度；过度||ultra,over,extreme
hypothesis|假说；假设||theory,premise,guess
hypothetical|假设的；假想的||assumed,theoretical
hysteria|歇斯底里；集体恐慌||panic,frenzy,wild fear
ice|冰；冷淡||frost,freeze,chill
icon|图标；象征人物||symbol,idol,emblem
idea|想法；观念；主意||thought,concept,notion
ideal|理想的；典范；理想||perfect,model,goal
idealism|理想主义||visionary belief
identical|完全相同的||same,exact,matching
identify|识别；认同；查明||spot,name,recognize
identity|身份；认同；同一性||self,who one is,sameness
ideology|意识形态；思想体系||belief system,creed
idiom|习语；惯用表达||phrase,saying,expression
idle|闲置的；无所事事的；空洞的||unused,lazy,empty
idol|偶像；崇拜对象||hero,star,icon
ignite|点燃；引发||spark,light,trigger
ignorance|无知；不知情||lack of knowledge,blindness
ignorant|无知的；不知道的||unaware,uninformed
ignore|忽视；不理睬||overlook,neglect,skip
ill|生病的；不良的；弊端||sick,bad,harm,ailment
illegal|非法的；违法的||unlawful,banned,illicit
illegible|字迹模糊难辨的||unreadable,unclear
illegitimate|不合法的；站不住脚的||unlawful,invalid,unfair
illicit|非法的；违禁的||illegal,banned,unlawful
illiterate|文盲的；缺乏某素养的||unable to read,untrained
illness|疾病||sickness,disease
illuminate|照亮；阐明；启发||light up,clarify,explain
illusion|幻觉；错觉；幻想||mirage,myth,false belief
illustrate|说明；例证；配插图||show,explain,demonstrate
illustration|例证；插图||example,picture,proof
image|形象；影像；比喻||picture,view,impression
imaginary|虚构的；假想的||made-up,unreal,fancied
imagination|想象力；空想||creativity,vision,fancy
imagine|想象；设想||picture,envision,suppose
imaging|成像技术||scanning,picture-making
imbalance|失衡；不平衡||unevenness,skew,gap
imitate|模仿；效仿||copy,mimic,emulate
immature|不成熟的；未熟的||young,unripe,raw
immediate|立即的；直接的；眼前的||instant,direct,nearest
immediately|立刻；直接地||at once,right away
immense|巨大的；广大的||huge,vast,enormous
immerse|沉浸；使专心于||soak,absorb,deeply engage
immigrant|移民（移入者）||newcomer,settler
immigrate|移居入境||move in,settle
imminent|迫在眉睫的；即将发生的||near,coming,looming
immune|免疫的；免受……影响的||safe from,resistant,exempt
impact|冲击；影响；产生影响||effect,hit,influence
impair|损害；削弱||harm,weaken,damage
impart|传授；赋予；告知||give,pass on,share
impartial|公正的；不偏不倚的||fair,neutral,unbiased
impasse|僵局；死胡同||deadlock,standstill
impatient|不耐烦的；急切的||restless,eager,hasty
impede|阻碍；妨碍||block,slow,hinder
impending|即将来临的；迫近的||looming,near,upcoming
imperative|势在必行的；当务之急||vital,urgent,must
imperfect|不完美的；有缺陷的||flawed,faulty,incomplete
imperial|帝国的；宏伟的||royal,grand,ruling
impersonal|非个人的；冷冰冰的||cold,detached,neutral
impetus|推动力；刺激||boost,drive,spark
implement|实施；贯彻；工具||carry out,apply,tool
implicate|牵连；暗示||involve,link,imply
implication|含义；潜在影响；牵连||effect,hint,consequence
implicit|含蓄的；隐含的；绝对的||implied,unspoken,hidden
imply|暗示；意味着||suggest,hint,mean
import|进口；要义；重要性|要义，含义，重要性|bring in,meaning,weight
importance|重要性；分量||weight,value,significance
important|重要的；重大的||key,major,vital
impose|强加；征收；推行||force,levy,place on
imposing|令人印象深刻的；威严的||grand,striking,tall
impossible|不可能的；难以忍受的||unworkable,out of reach
impoverish|使贫困；使贫瘠||drain,ruin,weaken
impractical|不切实际的||unworkable,unrealistic
impress|给……留下深刻印象||strike,move,amaze
impression|印象；感觉；印记||sense,feel,mark
impressive|令人赞叹的；可观的||striking,grand,strong
imprison|监禁；束缚||jail,lock up,confine
improbable|不大可能的||unlikely,doubtful
improper|不当的；不合规范的||wrong,unfit,unseemly
improve|改善；提高||better,boost,upgrade
improvise|即兴发挥；临时凑合||ad-lib,make do,invent
impulse|冲动；脉冲；动力||urge,drive,push
impulsive|冲动的；鲁莽的||rash,hasty,spontaneous
inability|无能；无力||lack of skill,failure
inaccessible|难以接近的；难懂的||unreachable,closed
inaccurate|不准确的；有误的||wrong,flawed,off
inactive|不活跃的；停滞的||idle,dormant,still
inadequate|不足的；不胜任的||lacking,short,poor
inadvertent|无意的；疏忽的||accidental,unintended
inadvertently|无意中；不经意地||by accident,unwittingly
inappropriate|不恰当的||unfit,wrong,out of place
inborn|天生的；固有的||innate,native,natural
incentive|激励；诱因；动机||reward,motive,spur
inception|开端；创立||start,origin,birth
incessant|不停息的；连绵不断的||nonstop,endless,constant
incident|事件；插曲；冲突||event,case,episode
incidental|附带的；偶然的||minor,side,chance
incisive|犀利的；一针见血的||sharp,keen,penetrating
incite|煽动；激起||provoke,stir up,spark
inclination|倾向；意愿；倾斜||lean,tendency,urge
incline|倾向于；使倾斜；斜坡||lean,tend,slope
include|包含；纳入||contain,cover,add
inclusive|包容的；涵盖全面的||open,broad,all-in
income|收入；所得||earnings,pay,revenue
incompatible|不兼容的；矛盾的||clashing,unmatched
incompetent|不胜任的；无能的||unskilled,inept,unable
incomplete|不完整的||partial,unfinished
inconceivable|难以想象的||unthinkable,beyond belief
inconclusive|无定论的；不确定的||unclear,undecided
inconsistent|不一致的；自相矛盾的||uneven,clashing,erratic
inconvenient|不便的；麻烦的||awkward,troublesome
incorporate|纳入；合并；注册成立||include,merge,blend
incorrect|不正确的；错误的||wrong,false,inaccurate
increase|增加；增长||grow,rise,boost
increasingly|日益；越来越||more and more,steadily
incredible|难以置信的；惊人的||unbelievable,amazing
increment|增量；递增||gain,step up,addition
incumbent|现任的；义不容辞的||current,sitting,duty-bound
incur|招致；遭受（损失/费用）||bring on,suffer,face
indebted|感激的；负债的||grateful,owing,obliged
indeed|确实；甚至||truly,really,in fact
indefinite|不确定的；无限期的||unclear,vague,open-ended
independent|独立的；自主的||free,separate,self-reliant
index|指数；索引；指标||indicator,list,scale
indicate|表明；显示；指出||show,point to,signal
indication|迹象；表明||sign,clue,hint
indicative|表明的；预示的||showing,suggesting,telling
indicator|指标；指示器||gauge,sign,measure
indict|起诉；控告||charge,accuse
indifferent|漠不关心的；平庸的||uncaring,neutral,cool
indigenous|本土的；原生的||native,local,original
indignant|愤慨的；义愤的||angry,upset,outraged
indirect|间接的；迂回的||roundabout,side,secondary
indispensable|不可或缺的||essential,vital,needed
individual|个人；个体的；独特的||person,single,private
induce|诱发；促使；诱导||cause,trigger,lead to
indulge|纵容；沉溺于||spoil,yield to,enjoy
industrial|工业的；产业的||factory,manufacturing
industrious|勤勉的；勤劳的||hardworking,diligent
industry|行业；工业；勤劳||sector,trade,business
ineffective|无效的；不起作用的||useless,weak,vain
inefficient|低效的；浪费的||wasteful,slow,clumsy
inequality|不平等；差距||gap,disparity,unfairness
inequity|不公正；不平等||unfairness,bias,imbalance
inert|惰性的；迟钝的||still,inactive,sluggish
inertia|惯性；惰性||sluggishness,standstill
inevitable|不可避免的；必然的||unavoidable,certain,bound
inevitably|不可避免地；必然地||certainly,unavoidably
inexpensive|不贵的；实惠的||cheap,affordable,low-cost
infallible|永不犯错的；绝对可靠的||faultless,unerring,sure
infamous|声名狼藉的||notorious,shameful
infant|婴儿；初期的||baby,early,nascent
infect|感染；影响||taint,spread to,catch
infer|推断；推论||deduce,conclude,gather
inference|推论；推理||deduction,conclusion
inferior|较差的；低等的||lower,worse,poorer
infinite|无限的；无穷的||endless,boundless,vast
inflate|膨胀；抬高；吹捧||swell,puff up,raise
inflation|通货膨胀；膨胀||price rise,swelling
inflict|施加（打击/损失）||impose,deal,cause
influence|影响；影响力||sway,impact,shape
influential|有影响力的||powerful,leading,key
influx|涌入；流入||inflow,rush,wave
inform|通知；告知；塑造影响|贯穿，影响（风格/决策）|tell,notify,shape,guide
informal|非正式的；随意的||casual,relaxed,unofficial
information|信息；资料||data,facts,news
informed|见多识广的；有依据的||aware,knowledgeable
infrastructure|基础设施；底层架构||base system,network
infringe|侵犯；违背||violate,breach,encroach
ingenious|巧妙的；独具匠心的||clever,inventive,smart
ingenuity|足智多谋；巧思||cleverness,creativity
ingredient|成分；要素||element,part,component
inhabit|居住于；栖息于||live in,occupy,populate
inhabitant|居民；栖息动物||resident,dweller,local
inherent|固有的；内在的||built-in,innate,native
inherit|继承；遗传||receive,take over,get
inhibit|抑制；阻碍；约束||check,curb,hold back
initial|最初的；初期的||first,early,opening
initiate|发起；启动；引入||start,launch,begin
initiative|倡议；主动性；新举措||plan,drive,first step
inject|注入；注射||put in,insert,infuse
injure|伤害；损害||hurt,harm,wound
injury|伤害；损伤||harm,wound,damage
injustice|不公；冤屈||unfairness,wrong
ink|墨水；签署||dye,write,sign
inland|内陆的||interior,away from sea
inmate|囚犯；收容者||prisoner,detainee
innate|天生的；固有的||inborn,natural,inherent
inner|内在的；内心的||inside,internal,deep
innocent|无辜的；天真的；无害的||blameless,pure,harmless
innocuous|无害的；不痛不痒的||harmless,mild,safe
innovate|创新；革新||invent,renew,pioneer
innovation|创新；新方法||invention,novelty,breakthrough
innumerable|数不清的||countless,endless,many
input|投入；输入；意见||entry,data,contribution
inquire|询问；调查||ask,probe,look into
inquiry|调查；探究；询问||probe,study,question
insane|疯狂的；荒唐的||mad,crazy,wild
inscribe|铭刻；题写||carve,write,engrave
insect|昆虫||bug,pest
insecure|缺乏安全感的；不稳固的||unsure,unsafe,shaky
insert|插入；嵌入||put in,slip in,add
inside|内部；在里面||inner,within,interior
insider|内部人士；知情者||member,expert,in-group
insight|洞察力；深刻见解||understanding,vision,grasp
insignificant|微不足道的||minor,tiny,trivial
insincere|不真诚的；虚伪的||fake,false,hollow
insist|坚持；坚决要求||demand,urge,stand firm
inspect|检查；视察||check,examine,review
inspire|启发；激励；鼓舞||spark,motivate,lift
instability|不稳定；动荡||unrest,volatility,flux
install|安装；安置；任命||set up,put in,place
instance|例子；事例；情况||case,example,sample
instant|瞬间的；立即的||immediate,quick,flash
instantly|立即；瞬间||at once,right away
instead|反而；代替||rather,in place of
instill|灌输；逐渐培养||implant,teach,infuse
instinct|本能；直觉||impulse,gut feeling,nature
institute|机构；研究所；建立实行||body,center,set up
institution|机构；制度；惯例||organization,system,norm
institutional|机构的；制度性的||systemic,official,structural
instruct|指导；指示；教授||teach,direct,order
instruction|指导；说明；指令||guide,order,teaching
instrument|工具；仪器；手段||tool,means,device
instrumental|起重要作用的；仪器的||key,helpful,vital
insufficient|不足的；不够的||lacking,short,scant
insulate|隔离；使绝缘；保护免受||shield,protect,isolate
insult|侮辱；冒犯||offend,slight,mock
insurance|保险；保障措施||protection,cover,safety net
insure|投保；确保||cover,protect,ensure
intact|完整无损的；未受破坏的||whole,unharmed,complete
intake|摄入量；吸收||input,uptake,amount
intangible|无形的；难以捉摸的||unseen,abstract,vague
integral|不可或缺的；完整的||essential,whole,key
integrate|整合；融入||combine,merge,unite
integrity|正直；完整性||honesty,wholeness,soundness
intellect|智力；理智；知识界||mind,reason,brain
intellectual|智识的；脑力的；知识分子||mental,scholarly,thinker
intelligence|智力；情报；智能||smarts,info,wit
intelligent|聪慧的；智能的||smart,clever,bright
intelligible|清晰易懂的；可理解的||clear,readable,plain
intend|意图；打算||plan,mean,aim
intense|强烈的；紧张的；专注的||strong,fierce,deep
intensify|加剧；强化||deepen,boost,worsen
intensity|强度；剧烈程度||strength,force,depth
intensive|密集的；精深的||focused,heavy,thorough
intent|意图；专注的||aim,purpose,focused
intention|意图；打算||plan,aim,goal
interact|相互作用；互动||connect,react,engage
intercept|拦截；截获||block,catch,stop
interchange|互换；交流||exchange,swap,trade
interest|兴趣；利益；利息；使关注|利益，权益；利息|stake,benefit,curiosity,rate
interfere|干涉；妨碍||meddle,block,disrupt
interim|临时的；过渡期的||temporary,short-term
interior|内部；内陆的||inside,inner,inland
interlock|连锁；紧密咬合||link,connect,mesh
intermediate|中级的；中间的||middle,mid-level,between
intermittent|间歇性的；断断续续的||sporadic,on-and-off,periodic
intermittently|间歇性地；时断时续地||periodically,now and then
internal|内部的；国内的；内在的||inner,inside,domestic
international|国际的||global,world,cross-border
internet|互联网||web,online network
interpret|解读；诠释；口译||explain,read,translate
interpretation|解读；解释||reading,meaning,view
interrogate|审问；质询||question,grill,probe
interrupt|打断；中断||break,pause,cut in
intersect|交叉；相交||cross,meet,overlap
interval|间隔；间隙；一段时间||gap,pause,span
intervene|干预；介入；调停||step in,mediate,interfere
intervention|干预；介入措施||action,meddling,aid
interview|采访；面试||talk,question,meeting
intimate|亲密的；详尽的；暗示||close,deep,hint
intimidate|恐吓；威慑||scare,bully,daunt
into|进入；转为||inside,toward
intolerable|难以忍受的||unbearable,too harsh
intricate|错综复杂的；精密的||complex,detailed,tangled
intrigue|激起好奇；阴谋||fascinate,plot,interest
intrinsic|内在的；固有的||inherent,built-in,core
introduce|引入；介绍；提出||bring in,present,launch
introduction|引入；序言；介绍||start,opening,entry
intrude|侵入；打扰||invade,butt in,encroach
intuition|直觉；直觉力||gut feeling,instinct,sense
inundate|淹没；使应接不暇||flood,overwhelm,swamp
invade|入侵；侵占；蜂拥而入||attack,intrude,overrun
invalid|无效的；站不住脚的||void,flawed,false
invaluable|无价的；极其宝贵的||priceless,precious,vital
invariably|总是；不变地||always,consistently
invasion|入侵；侵犯||attack,intrusion,raid
invent|发明；捏造||create,devise,make up
invention|发明；创造；虚构||creation,device,tale
inventory|库存；清单；盘点||stock,supply,list
inverse|相反的；倒转的||reverse,opposite
invest|投资；投入（时间/精力）||fund,put in,commit
investigate|调查；研究||probe,examine,look into
investment|投资；投入||funding,stake,outlay
investor|投资者||backer,shareholder
invigorate|使充满活力；振奋||energize,refresh,boost
invisible|看不见的；隐形的||unseen,hidden,subtle
invite|邀请；招致（批评/风险）|招致，引发|ask,attract,prompt
invoke|援引；调用；唤起||cite,call on,trigger
involve|涉及；包含；使卷入||include,entail,engage
inward|向内的；内心的||inside,internal,inner
iron|铁；坚强；熨烫||metal,firm,press
ironic|具有讽刺意味的||paradoxical,wry
ironically|具有讽刺意味地||strangely,paradoxically
irony|讽刺；反常之事||paradox,twist,satire
irrational|非理性的；不合理的||unreasonable,illogical
irregular|不规则的；异常的||uneven,odd,erratic
irrelevant|不相关的；无关紧要的||unrelated,off-topic
irreversible|不可逆转的||permanent,final,fixed
irrigate|灌溉||water,supply
irritate|激怒；刺激||annoy,bother,vex
island|岛屿；孤立区域||isle,enclave
isolate|隔离；孤立；分离出||separate,cut off,set apart
isolation|孤立；隔离状态||aloneness,separation
issue|议题；问题；发行；发布|发布，颁布；核心争点|topic,problem,release,emit
item|条目；项目；物品||entry,piece,point
ivory|象牙；象牙塔||tusk,secluded`,kt=`jail|监狱；监禁||prison,lock up
jam|堵塞；挤满；困境||clog,pack,bind
jargon|行话；专业术语||slang,shop talk
jealous|嫉妒的；戒备的||envious,protective
jeopardize|危及；损害||risk,endanger,threaten
jeopardy|危险；危境||danger,risk,peril
jerk|猛拉；急动||yank,jolt,twitch
job|工作；任务；职责||work,task,role
join|加入；连接||link,unite,enter
joint|联合的；共同的；关节||shared,combined,link
joke|笑话；开玩笑||jest,humor,tease
jolt|震惊；颠簸||shock,shake,bump
journal|期刊；日志||magazine,diary,log
journalism|新闻业||reporting,press
journey|旅程；历程||trip,voyage,path
joy|喜悦；乐趣||delight,happiness
judge|评判；法官；判断||assess,referee,decide
judgment|判断力；裁决；评价||decision,view,verdict
judicial|司法的；公正审慎的||legal,court,impartial
jump|跳跃；猛增||leap,surge,spring
junction|交汇点；连接处||crossing,hub,link
jungle|丛林；弱肉强食之境||wilderness,tangle
junior|年少的；低级别的||younger,lower-rank
junk|废品；垃圾||trash,scrap,waste
jurisdiction|管辖权；司法权||authority,control
jury|陪审团；评审团||panel,judges
just|公正的；仅仅；刚刚||fair,only,exact
justice|公正；司法；法官||fairness,law,equity
justify|证明合理；为……辩护||defend,explain,warrant
juvenile|青少年的；幼稚的||young,youth,immature
keen|敏锐的；热衷的；激烈的||sharp,eager,intense
keep|保持；遵守；留存||hold,maintain,obey
key|关键；钥匙；调子||crucial,main,clue
keystroke|敲击键盘||key press,tap
kick|踢；戒除；推动||strike,quit,boost
kid|孩子；开玩笑||child,tease,joke
kill|杀死；扼杀；消磨||end,destroy,stop
kin|亲属；同类的||family,related
kind|种类；善良的||type,sort,gentle
kindle|点燃；激起||spark,light,arouse
king|国王；大王||ruler,leader
kingdom|王国；领域||realm,domain
kit|成套工具；装备||set,gear,pack
knack|诀窍；本领||skill,talent,trick
knee|膝盖||joint
knit|编织；紧密结合||weave,unite,bind
knock|敲打；抨击；碰撞||hit,criticize,tap
knot|结；难题；群||tie,tangle,cluster
know|知道；了解；辨认||realize,understand
knowledge|知识；知情||learning,info,grasp
label|标签；归类贴标||tag,mark,name
labor|劳动；劳动力；艰苦努力||work,effort,workforce
laboratory|实验室||lab,test room
lace|蕾丝；系紧；掺入||tie,mix in,trim
lack|缺乏；不足||shortage,miss,need
ladder|阶梯；晋升通道||steps,rank,climb
lag|落后；滞后||trail,delay,fall behind
land|土地；登陆；赢得（工作）|赢得，获得（职位/合同）|ground,arrive,win
landmark|地标；里程碑||milestone,turning point
landscape|景观；格局；局势|宏观格局，行业态势|scenery,scene,picture
lane|车道；航道；小巷||path,track,channel
language|语言；措辞||speech,tongue,wording
lapse|疏忽；失效；流逝||slip,end,drop
large|大的；广泛的||big,broad,vast
largely|主要地；在很大程度上||mostly,mainly,chiefly
last|最后的；持续；最不可能||final,endure,remain
late|晚的；近期的；已故的||delayed,recent,past
lately|近来；最近||recently,of late
latent|潜在的；潜伏的||hidden,dormant,unseen
later|后来；较晚的||afterward,next
lateral|侧面的；横向的||sideways,parallel
latest|最新的||newest,most recent
launch|发起；推出；发射||start,begin,roll out
law|法律；规律；法则||rule,code,statute
lawsuit|诉讼；官司||legal case,claim
lawyer|律师||attorney,counsel
lay|放置；铺设；提出；外行的|外行的，非专业的|place,set,non-expert
layer|层；层次||level,sheet,stratum
layoff|裁员；解雇||job cut,dismissal
layout|布局；排版||design,plan,setup
lazy|懒惰的；慵懒的||idle,slow,sluggish
lead|引导；导致；领先；铅||guide,cause,head
leader|领导者；领跑者||head,chief,guide
leading|主要的；领先的||top,main,foremost
leaf|叶子；书页||blade,page,sheet
league|联盟；等级||union,alliance,class
leak|泄漏；漏洞||drip,escape,reveal
lean|精简的；倾斜；依靠|精干高效的，无冗余的|slim,tilt,rely on
leap|跳跃；飞跃；激增||jump,surge,bound
learn|学习；得知；学会||study,find out,master
lease|租约；出租||rent,contract,hire
least|最少的；起码||smallest,minimum
leave|离开；留下；假期；听任||go,exit,allow,break
lecture|讲座；训斥||talk,speech,scold
ledger|账簿；分类账||account book,record
left|左边的；剩余的||remaining,port side
legacy|遗产；遗留影响||heritage,hand-down
legal|合法的；法律的||lawful,allowed,court
legend|传奇；图例||myth,hero,key
legislate|立法||make laws,enact
legislation|法规；立法||laws,statutes,rules
legitimate|合法的；合理的；正当的||valid,lawful,fair
leisure|闲暇；空闲||free time,rest
lend|借出；赋予（分量/色彩）|赋予，增添|loan,give,add
length|长度；时长；详尽程度||span,extent,stretch
lenient|宽大的；宽容的||mild,gentle,forgiving
lens|镜头；视角|观察视角，棱镜|glass,viewpoint,angle
less|更少；不如||fewer,smaller,lower
lessen|减轻；减少||reduce,ease,lower
lesson|教训；课程||warning,class,moral
let|允许；出租||allow,permit,rent
lethal|致命的||deadly,fatal
letter|信；字母；字面意义||note,character,wording
level|水平；层；平稳的；夷平||stage,flat,even,aim
lever|杠杆；手段||bar,tool,means
leverage|杠杆；影响力；充分利用||use,influence,power
levy|征收（税费）||tax,impose,charge
liable|易受……的；负有法律责任的||likely,prone,responsible
liberal|开明的；自由的；慷慨的||open,free,generous
liberate|解放；释放||free,release,rescue
liberty|自由；自主权||freedom,right
library|图书馆；资料库||archive,collection
license|许可证；纵容；放任|通行证，纵容借口|permit,freedom,excuse
lie|躺；位于；在于；撒谎||rest,exist in,fib
life|生命；寿命；生活||living,span,energy
lifelong|终身的||lasting,all-life
lift|抬起；解除（禁令）；提振|取消，解除；提振|raise,end,boost
light|光；轻的；浅的；点燃||bright,mild,lamp
like|喜欢；像；类似||enjoy,similar to
likely|很可能的；有望的||probable,apt,expected
liken|比作||compare,equate
likewise|同样地；也||similarly,also
limb|肢体；树枝||arm,branch
limit|限制；界限||cap,border,curb
limitation|局限性；限制||flaw,limit,curb
limited|有限的；受限的||narrow,finite,small
limp|跛行；无力的||hobble,weak,soft
line|线；行业；台词；排队|行业，领域；路线方针|row,field,stance,border
linear|线性的；直线的||straight,step-by-step
linger|徘徊；久留；拖延||stay,hang on,last
link|连接；纽带；关联||tie,bond,connect
liquid|液体；流动的（资产）|易变现的，流动的|fluid,cash-like
list|清单；列出；倾斜||roster,record,catalog
listen|倾听；听从||hear,heed,pay attention
literacy|读写能力；素养||reading skill,fluency
literal|字面的；逐字的||exact,plain,word-for-word
literally|字面上；简直||exactly,truly,plainly
literary|文学的；书面的||bookish,written
literature|文学；文献资料||books,writings,papers
litigation|诉讼；打官司||lawsuit,legal battle
little|小的；几乎没有||small,scant,tiny
live|居住；活着；实况的||exist,dwell,real-time
livelihood|生计；谋生之道||living,income,job
lively|生动的；活跃的||vivid,active,bright
load|负载；负担；装载||weight,burden,fill
loan|贷款；借出||credit,lend,advance
lobby|游说；游说集团；大厅||push,press,hall
local|当地的；局部的||native,nearby,regional
locate|定位；坐落于||find,place,sit
location|位置；地点||site,spot,place
lock|锁；锁定；封存||fasten,fix,trap
lodge|寄宿；正式提出（抗议/投诉）|提出（申诉）|stay,file,submit
lofty|崇高的；高耸的；傲慢的||high,noble,grand
log|日志；原木；记录||record,journal,timber
logic|逻辑；推理||reason,sense
logical|合乎逻辑的；合理的||reasonable,sound,clear
lone|独自的；孤立的||sole,single,alone
loneliness|孤独感；寂寞||isolation,aloneness
lonely|孤独的；偏僻的||alone,isolated,remote
long|长的；渴望（long for）||lengthy,yearn,far
longevity|长寿；持久性||long life,durability
longing|渴望；憧憬||desire,yearning
look|看；神情；似乎||view,seem,glance
loom|赫然显现；迫近；织布机||emerge,hang over,near
loop|循环；回路；圈||cycle,ring,circuit
loose|松散的；宽松的；释放||slack,free,vague
loosen|放松；解开||ease,relax,untie
loot|掠夺；赃物||plunder,steal,rob
lopsided|一边倒的；不平衡的||uneven,skewed,tilted
lord|领主；主宰||ruler,master
lose|失去；输掉；迷失||drop,miss,fail
loss|损失；亏损；迷茫||damage,deficit,drop
lot|许多；命运；地块||much,fate,share
loud|响亮的；喧闹的||noisy,strong,vocal
lounge|休息室；闲逛||hall,relax,loaf
love|爱；热爱||adore,like,care for
low|低的；低迷的；卑劣的||short,weak,down
lower|降低；较低的||cut,drop,reduce
loyal|忠诚的；忠实的||faithful,true,devoted
lucid|清晰易懂的；清醒的||clear,plain,bright
luck|运气；好运||chance,fortune
lucrative|利润丰厚的；赚钱的||profitable,rich,paying
ludicrous|荒唐可笑的||absurd,silly,ridiculous
lug|费力拖拉||drag,haul,carry
lull|间歇平静；使平静||pause,calm,soothe
lumber|木材；笨重移动||timber,plod
luminous|发亮的；明澈的||bright,glowing,clear
lump|块；归并到一起||chunk,group,mass
lunatic|疯狂的；疯子||mad,wild,crazy
lure|诱惑；引诱；诱饵||tempt,draw,bait
lurk|潜伏；暗藏||hide,wait,linger
lush|茂盛的；丰富的||rich,thick,green
luxury|奢侈品；奢华||treat,comfort,excess
machine|机器；机构体制||device,engine,system
machinery|机械；运作机制||gear,system,apparatus
macro|宏观的||large-scale,broad
mad|疯狂的；恼火的||crazy,angry,wild
magazine|杂志；期刊||journal,periodical
magic|魔法；魔力||charm,wonder,spell
magnet|磁铁；极具吸引力之物||draw,lure,pull
magnificent|宏伟的；极好的||grand,splendid,superb
magnify|放大；夸大||enlarge,boost,overstate
magnitude|规模；震级；重要性||size,scale,weight
maid|女仆||servant,helper
mail|邮件；邮寄||post,send,letter
main|主要的；核心的||chief,key,primary
mainland|大陆；本土||continent,heartland
mainstream|主流的；主流||standard,common,core
maintain|维持；主张；保养|坚持认为，主张|keep,hold,assert,care
maintenance|维护；维持||upkeep,care,support
major|主要的；重大的；主修||main,big,key
majority|大多数；多数票||most,bulk,greater part
make|制造；使；成为；品牌||create,build,cause
makeshift|临时凑合的||temporary,stopgap
malady|弊病；疾病||illness,flaw,trouble
male|男性的；雄性的||man,masculine
malice|恶意；怨恨||spite,ill will,hate
malicious|恶意的；蓄意破坏的||harmful,spiteful,mean
malign|诽谤；有害的||slander,harmful,evil
malleable|可塑的；易受影响的||flexible,pliable
malpractice|渎职；医疗事故||misconduct,negligence
mammal|哺乳动物||warm-blooded animal
man|人类；人；配备人手|配备人员，值守|human,staff,operate
manage|管理；设法做到；应对||run,handle,cope
management|管理层；管理||leadership,control
manager|经理；管理者||head,director,boss
mandate|授权；强制令；强制要求||order,rule,require
mandatory|强制的；必须的||required,compulsory
maneuver|策略；操控；演习||move,tactic,steer
manifest|显现；明显的；货单||show,clear,obvious
manipulate|操纵；摆布；熟练操作||control,steer,handle
mankind|人类||humanity,people
manner|方式；举止；礼貌||way,style,conduct
manual|手工的；手册||by hand,guidebook
manufacture|制造；捏造||make,produce,invent
manuscript|手稿；原稿||draft,script,text
many|许多；大量||numerous,plenty,lots
map|地图；映射；规划||chart,plan,plot
mar|损毁；破坏||spoil,damage,scar
marathon|马拉松；持久战||long race,endurance
margin|边缘；利润率；余地|容错余地；利润空间|edge,room,profit gap
marginal|微小的；边缘的；非核心的||slight,minor,outer
marginally|略微地；勉强地||slightly,barely
marine|海洋的；海运的||sea,ocean,naval
maritime|海事的；海运的||shipping,sea,naval
mark|标记；标志；分数；显著||sign,note,score,show
marked|显著的；明显的||clear,notable,sharp
market|市场；推销；行情||trade,sell,demand
marriage|婚姻；紧密结合||union,wedding,blend
marry|结婚；结合融合||wed,join,combine
marsh|沼泽；湿地||swamp,bog,wetland
marshal|整理；调集；元帅||gather,organize,lead
marvel|奇迹；惊叹||wonder,amaze,awe
mask|面具；掩饰；伪装||hide,cover,disguise
mass|大量；群众；质量；大规模的||bulk,crowd,large-scale
massacre|大屠杀；惨败||slaughter,carnage
massive|庞大的；巨大的||huge,vast,heavy
master|精通；大师；主控的||learn well,expert,main
masterpiece|杰作；代表作||classic,triumph
match|匹配；对手；比赛；相称||fit,equal,rival,pair
mate|同伴；配偶；配对||partner,pair,friend
material|材料；物质的；实质性的|实质性的，关键的|stuff,real,key,cloth
maternal|母亲的；母性的||motherly,kind
mathematics|数学||math,numbers
matrix|矩阵；母体；环境||grid,framework,web
matter|事情；物质；有关系|重要，有分量|issue,stuff,count
mature|成熟的；到期||ripe,grown,developed
maximize|最大化；充分利用||boost,push to top
maximum|最大值；上限||top,peak,ceiling
may|可能；可以||might,can,could
maybe|也许；大概||perhaps,possibly
mayor|市长||city head,leader
maze|迷宫；错综复杂||labyrinth,tangle
meadow|草甸；牧场||field,grassland,pasture
meager|微薄的；贫乏的||scant,thin,poor
meal|一餐；膳食||food,dish
mean|意味着；打算；刻薄的；平均值|平均值；卑劣的|signify,intend,average,unkind
meaning|含义；意义||sense,point,value
meaningful|有意义的；切实的||real,useful,important
means|手段；方式；财力||way,method,wealth
meanwhile|与此同时；然而||at the same time,yet
measurable|可量化的；明显的||clear,sized,real
measure|衡量；措施；尺度|举措，办法|gauge,step,size,action
mechanic|技工；机制（mechanics）||repairman,workings
mechanical|机械的；呆板的||machine,routine,automatic
mechanism|机制；机理；装置||system,process,workings
medal|奖章；勋章||award,prize
meddle|干涉；多管闲事||interfere,poke into
media|媒体；媒介||press,news,channels
mediate|调解；居中传达||settle,bridge,relay
medical|医学的；医疗的||health,clinical
medicine|医学；药物||drug,remedy,healthcare
medieval|中世纪的；陈旧的||middle-age,old
mediocre|平庸的；普通的||average,ordinary,so-so
meditate|冥想；沉思||reflect,ponder,think
medium|媒介；手段；中等的||channel,means,middle
meet|遇见；满足（需求）；应对|满足（要求），应对|face,satisfy,gather
melancholy|忧郁的；悲伤||sad,gloomy,bleak
mellow|醇厚的；柔和的||soft,mild,mature
melody|旋律；曲调||tune,song,air
melt|融化；消散||dissolve,soften,fade
member|成员；会员||part,insider,fellow
membership|会员资格；全体成员||belonging,roster
memo|备忘录||note,reminder
memoir|回忆录||life story,account
memorable|难忘的；值得纪念的||unforgettable,noted
memorial|纪念碑；纪念的||monument,tribute
memory|记忆；回忆；内存||recall,mind,storage
menace|威胁；隐患||threat,danger,peril
mend|修补；好转||fix,repair,heal
mental|心理的；精神的；智力的||mind,inner,cognitive
mention|提及；说起||note,cite,refer to
mentor|导师；指导||guide,coach,advisor
menu|菜单；选项单||list,options
mercantile|商业的；贸易的||trading,commercial
merchandise|商品；货品||goods,wares,stock
merchant|商人；贸易商||trader,dealer,seller
mercy|仁慈；宽恕；任由摆布||pity,grace,control
mere|仅仅的；纯粹的||only,simple,bare
merely|仅仅；只不过||only,just,simply
merge|合并；融合||combine,join,blend
merger|并购；合并||union,buyout,fusion
merit|优点；价值；值得|值得，应得|worth,value,deserve
merry|愉快的；欢快的||cheerful,glad,joyful
mesh|网格；契合咬合||web,fit together,interlock
mess|混乱；困境；弄乱||chaos,tangle,spoil
message|信息；寓意；要点||note,point,signal
messenger|信使；使者||carrier,courier
metabolism|新陈代谢||energy process
metal|金属||alloy,iron
metaphor|隐喻；比喻||symbol,image,figure
meteor|流星；迅速蹿红||shooting star,flash
meter|米；仪表；计量||gauge,measure,unit
method|方法；条理||way,system,approach
methodology|方法论；方法体系||approach,framework
meticulous|一丝不苟的；细致的||careful,exact,thorough
metric|指标；度量标准；公制的||measure,standard,gauge
metropolis|大都市||big city,hub
micro|微观的；极小的||tiny,small-scale
microcosm|缩影；微观世界||miniature,sample
microscope|显微镜||magnifier,lens
mid|中间的；正值||middle,center
middle|中间；中部||center,midway
midnight|午夜||night,twelve
midst|中间；正值……之中||center,middle,amid
might|力量；可能||power,strength,may
mighty|强大的；巨大的||strong,powerful,vast
migrate|迁移；迁徙；转移||move,shift,relocate
mild|温和的；轻微的||gentle,soft,slight
mile|英里；遥远距离||distance,long way
milestone|里程碑；重大节点||landmark,key point
militant|激进的；好战的||aggressive,activist
military|军事的；军队||armed,army,defense
milk|牛奶；榨取（利益）||dairy,exploit,drain
mill|磨坊；工厂；涌动||factory,grind,crowd
millennium|千年（复数 millennia）||thousand years
million|百万||huge number
mimic|模仿；模拟||copy,imitate,mirror
mind|头脑；思想；介意；留心||brain,care,heed,watch
mindful|留心的；警觉的||aware,careful,attentive
mine|矿井；地雷；开采；我的||pit,dig,extract
mineral|矿物；矿物质||ore,element
mingle|混合；交际||mix,blend,socialize
miniature|微型的；缩影||tiny,small,model
minimal|极小的；最低限度的||tiny,least,bare
minimize|最小化；贬低轻视||reduce,shrink,downplay
minimum|最低限度；最小值||least,floor,base
mining|采矿；挖掘||extraction,digging
minister|部长；牧师；照料||official,serve,tend
ministry|政府部门；部||department,office
minor|次要的；微小的；未成年人||small,lesser,slight
minority|少数；少数群体||smaller part,few
mint|薄荷；造币厂；崭新的；创造||coin,fresh,brand new
minus|减去；负的；缺点||less,without,flaw
minute|分钟；微小的；会议纪要|极微小的；详尽的|tiny,moment,record
miracle|奇迹；惊人之事||wonder,marvel
mirage|海市蜃楼；虚幻泡影||illusion,dream
mirror|镜子；反映；映照|如实反映，映照|reflect,echo,glass
misbehave|行为不端||act badly
miscarry|失败；流产||fail,go wrong
miscellaneous|杂项的；各种各样的||mixed,varied,sundry
mischief|恶作剧；危害||trouble,harm,prank
misclassify|误判归类||mislabel,miscategorize
misconduct|不当行为；渎职||wrongdoing,abuse
misery|痛苦；悲惨境遇||pain,sorrow,hardship
misfortune|不幸；厄运||bad luck,mishap
misgiving|疑虑；担忧||doubt,worry,unease
misguided|被误导的；不明智的||wrong,flawed,unwise
mishap|小事故；不幸||accident,slip,setback
mislead|误导；引入歧途||deceive,fool,trick
miss|错过；想念；遗漏||skip,fail,lack
missile|导弹；投射物||rocket,weapon
mission|使命；任务；代表团||goal,task,calling
mist|薄雾；模糊||fog,haze,blur
mistake|错误；误解||error,slip,confuse
misunderstand|误解；误会||misread,confuse
mitigate|缓解；减轻||ease,lessen,soften
mix|混合；组合||blend,combine,stir
mixture|混合物；组合||blend,mix,combo
moan|呻吟；抱怨||groan,complain
mob|暴民；乌合之众；围堵||crowd,gang,swarm
mobile|移动的；流动的||moving,portable,fluid
mobility|流动性；移动能力||movement,flexibility
mobilize|动员；调动||rally,gather,activate
mock|嘲笑；模拟的||ridicule,fake,practice
mode|模式；方式；风尚||style,way,state
model|模型；典范；模仿||pattern,example,shape
moderate|适度的；温和的；缓和|使缓和，主持|mild,medium,ease
modern|现代的；当代的||new,current,recent
modest|适度的；谦逊的；不太大的||mild,humble,small
modestly|适度地；略微地||slightly,humbly
modify|修改；调整||alter,change,tweak
module|模块；单元||unit,part,block
moist|湿润的||damp,wet
mold|模具；塑造；霉菌||shape,form,cast
molecule|分子||tiny particle
moment|时刻；瞬间；重要性|重要性，分量|instant,point,weight
momentous|重大的；关键的||major,historic,vital
momentum|势头；动力；冲量||drive,speed,force
monarch|君主||king,ruler
monarchy|君主制||royal rule
monetary|货币的；金融的||money,currency,fiscal
money|金钱；资金||cash,funds,wealth
monitor|监测；监控；班长||watch,track,check
monoculture|单一作物种植；单一文化||single-crop,uniformity
monopoly|垄断；独占||sole control,cartel
monotonous|单调乏味的||dull,flat,repetitive
monster|怪物；庞然大物||giant,beast
monstrous|骇人的；巨大的||huge,awful,shocking
month|月||thirty days
monument|纪念碑；不朽之作||memorial,landmark
monumental|极其重大的；宏伟的||huge,historic,grand
mood|情绪；氛围||feeling,tone,spirit
moon|月亮；虚度||lunar,wander
moor|停泊；固定||anchor,tie,fasten
moral|道德的；寓意||ethical,right,lesson
morale|士气；斗志||spirit,confidence
morality|道德；品行||ethics,virtue
more|更多；更||extra,greater,further
moreover|此外；而且||also,besides,further
morning|早晨；初期||dawn,early day
mortal|凡人的；致命的；终有一死的||human,deadly,finite
mortality|死亡率；必死性||death rate
mortgage|抵押贷款||home loan,pledge
mosaic|马赛克；多元拼图||patchwork,blend
most|大多数；最||bulk,greatest,top
mostly|主要地；多半||mainly,largely,chiefly
mother|母亲；发源地||mom,source,origin
motif|主题；主旨；纹样||theme,pattern,idea
motion|运动；动议；示意||movement,proposal
motivate|激励；驱动||drive,inspire,push
motive|动机；动因||reason,drive,aim
motor|马达；发动机；运动的||engine,drive,moving
motto|座右铭；信条||slogan,creed,saying
mount|逐步增加；发起；攀登；山峰|稳步上升，发起组织|rise,grow,launch,climb
mountain|山；大量||peak,pile,mass
mourn|哀悼；痛惜||grieve,lament,miss
mouse|老鼠；鼠标||rodent,pointer
mouth|嘴；河口；入口||opening,voice
move|移动；打动；举措||shift,touch,step,act
movement|运动；动向；乐章||shift,drive,trend
movie|电影||film,cinema
much|许多；大大地||a lot,greatly
mud|泥泞；诋毁||dirt,sludge,smear
muddle|混乱；糊涂应付||mess,tangle,confuse
muffle|压低声音；抑制||mute,soften,stifle
mug|马克杯；抢劫||cup,rob
multilateral|多边的||many-sided,joint
multinational|跨国的；跨国公司||global firm,international
multiple|多重的；多样的||many,several,varied
multiply|乘；成倍增加；繁殖||grow fast,increase
multitude|大批；群众||crowd,host,many
municipal|市政的；城市的||city,local,civic
murder|谋杀；毁坏||kill,slay,ruin
murmur|低语；微弱抱怨||whisper,mutter,hum
muscle|肌肉；实力；强行推进||strength,power,push
museum|博物馆||gallery,archive
music|音乐||melody,sound
must|必须；必然；必需品||need,have to,vital
muster|集合；鼓起（勇气）||gather,rally,summon
mutable|易变的；不定的||changeable,fluid
mutate|变异；演变||change,evolve,shift
mute|静音的；减弱；哑的||silent,soften,quiet
mutter|嘀咕；私下抱怨||murmur,grumble
mutual|相互的；共同的||shared,joint,two-way
myriad|无数的；各种各样的||countless,many,vast
mystery|谜；神秘之事||puzzle,enigma,secret
mystify|使困惑不解||baffle,puzzle,confuse
myth|神话；迷思；普遍误解|流传甚广的错误观念|legend,falsehood,illusion
nail|钉子；牢牢固定；精准抓获||pin,fix,catch
naive|天真的；幼稚的；缺乏经验的||innocent,simple,unwise
naked|赤裸的；露骨的；纯粹的||bare,open,plain
name|名字；命名；任命||title,call,appoint
namely|即；也就是||that is,specifically
nap|小睡；打盹||doze,brief sleep
narrative|叙事；故事；论述||story,account,tale
narrow|狭窄的；狭隘的；收窄||thin,tight,shrink
nascent|初生的；新兴的||emerging,early,new
nasty|恶劣的；令人厌恶的||mean,bad,unpleasant
nation|国家；民族||country,state,people
national|国家的；全国的；国民||state,public,citizen
native|本土的；原生的；当地人||local,original,inborn
natural|自然的；天生的；理所当然的||organic,inborn,normal
nature|自然；本性；本质||wild,essence,kind
naughty|顽皮的；不听话的||playful,bad
naval|海军的||sea,maritime
navigate|导航；应对驾驭（复杂局面）|妥善应对，驾驭|steer,handle,guide
navy|海军||fleet,sea force
near|接近的；几乎||close,almost,by
nearby|附近的||close,neighboring
nearly|几乎；差不多||almost,virtually
neat|整洁的；利落的；巧妙的||tidy,clean,clever
necessary|必要的；必然的||needed,vital,must
necessitate|使成为必要；迫使||require,demand,force
necessity|必需品；必要性||need,must,essential
neck|脖子；瓶颈||throat,narrow part
need|需要；必需；贫困||require,lack,want
needle|针；刺激挑衅||pin,poke,goad
needy|贫困的||poor,in need
negate|否定；使无效；抵消||cancel,deny,undo
negative|负面的；否定的；消极的||bad,no,harmful
neglect|忽视；疏忽；荒废||ignore,overlook,omit
negligent|疏忽大意的||careless,lax
negligible|微不足道的；可忽略的||tiny,trivial,minor
negotiate|谈判；协商；顺利通过|顺利通过，越过|bargain,talk,clear
neighbor|邻居；邻国||next door,nearby
neighborhood|街区；邻近地区||district,area,vicinity
neither|两者都不||not either,nor
nerve|神经；勇气；沉着||courage,grit,strain
nervous|紧张的；焦虑的||anxious,uneasy,tense
nest|巢；筑巢；嵌套||home,shelter,fit
net|网；净额；净赚|净的，扣除后的|web,pure,clear,earn
network|网络；人脉；联网||web,system,grid
neural|神经的；神经网络的||brain,nerve
neuroscience|神经科学||brain science
neutral|中立的；中性的||impartial,fair,even
neutrality|中立；中和||impartiality,balance
neutralize|中和；抵消；使失效||offset,cancel,counter
never|从不；绝不||not ever,at no time
nevertheless|尽管如此；然而||nonetheless,yet,still
new|新的；崭新的||fresh,novel,recent
news|新闻；消息||report,update,word
next|下一个；紧邻的||following,beside,near
niche|生态位；细分市场；恰当位置||slot,spot,specialty
nick|刻痕；恰好赶上（in the nick）||cut,notch,just in time
night|夜晚；黑暗||dark,evening
nightmare|噩梦；可怕经历||bad dream,ordeal
nil|零；无||zero,nothing
nimble|敏捷的；灵活的||quick,agile,sharp
nine|九||number nine
nip|捏；及时扼杀（nip in the bud）||pinch,bite,stop early
noble|高尚的；贵族的；宏伟的||grand,worthy,honorable
nod|点头；默许；打盹||agree,signal,bow
node|节点；交汇点||point,hub,link
noise|噪音；干扰信息||sound,static,clatter
nominal|名义上的；象征性的||in name only,tiny
nominate|提名；任命||name,propose,pick
none|没有一个；毫不||not any,zero
nonetheless|尽管如此；然而||however,yet,still
nonprofit|非营利的||charity,not-for-profit
nonsense|废话；胡说||rubbish,absurdity
norm|常态；规范；标准||standard,rule,usual
normal|正常的；常态的||usual,ordinary,standard
normalize|使正常化；标准化||standardize,restore
north|北方||northern
nose|鼻子；探查；微弱领先||smell,pry,edge
nostalgia|怀旧；恋旧||longing for past
not|不；非||no,never
notable|值得注意的；显著的||marked,key,famous
notably|尤其；显著地||especially,markedly
notch|等级；刻痕；赢得||level,cut,score
note|笔记；注意；音符；票据|留意，指出|notice,remark,record
notebook|笔记本||pad,journal
nothing|没有什么；微不足道||zero,nil,nought
notice|注意；通知；布告||spot,note,sign
noticeable|显而易见的；明显的||clear,visible,marked
notification|通知；提醒||alert,notice,ping
notify|通知；告知||inform,tell,alert
notion|观念；看法；概念||idea,concept,belief
notorious|臭名昭著的；出了名的||infamous,well-known
notoriously|出了名地；众所周知地||famously,badly
notwithstanding|尽管；虽然||despite,in spite of
nought|零；无||zero,nothing
nourish|滋养；培育||feed,nurture,foster
novel|新颖的；长篇小说|新奇的，前所未见的|new,fresh,book
novelty|新奇；新鲜事物||newness,curiosity
now|现在；既然||today,at present
nowadays|如今；现今||today,these days
nowhere|无处；毫无进展||no place,stuck
noxious|有毒的；有害的||toxic,harmful,bad
nuance|细微差别；微妙之处||subtlety,shade,detail
nuclear|核的；核心的||atomic,core,central
nucleus|核心；细胞核||core,center,heart
nudge|轻推；助推引导||push gently,prompt
nuisance|麻烦事；讨厌的人||bother,pest,annoyance
null|无效的；空的||void,zero,empty
nullify|使无效；废止||cancel,void,undo
numb|麻木的；失去知觉的||deadened,frozen,dull
number|数字；数量；编号||figure,count,amount
numerical|数字的；数值的||numbered,math
numerous|众多的；许多的||many,countless,plenty
nurse|护士；照料；怀有（念头）|心怀，暗自培育|tend,care for,harbor
nurture|培育；养育；后天培养||foster,raise,grow
nut|坚果；螺母；狂热者||seed,fanatic
nutrition|营养；滋养||food value,diet
oak|橡树；坚固||tree,sturdy wood
oar|桨||paddle,row
oasis|绿洲；乐土||haven,refuge
oath|誓言；宣誓||vow,pledge,promise
obedient|顺从的；服从的||compliant,dutiful
obey|服从；遵守||follow,comply,heed
object|物体；目标；反对|反对，提出异议|thing,aim,oppose,protest
objection|反对；异议||protest,doubt,issue
objective|客观的；目标||fair,neutral,goal
obligation|义务；责任||duty,bond,commitment
oblige|迫使；使感激；帮忙||force,require,assist
oblique|斜的；拐弯抹角的||indirect,slanted
obliterate|彻底抹去；摧毁||wipe out,erase,ruin
oblivious|浑然不觉的；遗忘的||unaware,blind,heedless
obscure|晦涩的；无名的；掩盖||unclear,hidden,blur
observance|遵守；仪式||following,ritual
observation|观察；评论意见|言论，看法|watching,remark,note
observe|观察；遵守；评论|遵守（规则）；评述|watch,follow,remark
obsess|使痴迷；困扰||fixate,haunt,consume
obsession|执念；痴迷||fixation,mania
obsolete|过时的；淘汰的||outdated,old,archaic
obstacle|障碍；阻力||barrier,hurdle,block
obstinate|固执的；顽固的||stubborn,firm,rigid
obstruct|阻碍；堵塞||block,hinder,impede
obtain|获得；存在（规则适用）|（规矩/习惯）通行，存在|get,gain,prevail
obvious|明显的；显而易见的||clear,plain,evident
occasion|场合；时机；引起|引发，促使|event,time,cause
occasional|偶尔的；间或的||rare,periodic,sporadic
occupy|占据；占用；使忙碌||fill,hold,engage
occur|发生；浮现于脑海||happen,arise,strike
occurrence|发生；事件||event,case,instance
ocean|海洋；大量||sea,vast amount
odd|奇怪的；奇数的；零星的||strange,uneven,spare
odds|几率；可能性；分歧||chance,ratio,conflict
odious|可憎的；令人厌恶的||hateful,vile,foul
odor|气味；气息||smell,scent
off|离开；关闭；偏离||away,out,aside
offend|冒犯；触犯；令人不适||insult,upset,break law
offense|冒犯；犯罪；进攻||crime,insult,attack
offensive|冒犯的；攻击性的||rude,harsh,attacking
offer|提供；提议；出价||give,present,bid
office|办公室；公职；部门||bureau,post,role
officer|官员；军官；高管||official,agent,chief
official|官方的；正式的；官员||formal,public,officer
offset|抵消；弥补；碳抵消||balance,counter,make up
offspring|后代；产物||children,young,result
often|经常；屡次||frequently,regularly
oil|石油；油；润滑||fuel,grease,smooth
okay|好的；尚可||fine,acceptable
old|旧的；年老的；昔日的||aged,past,former
omen|预兆；征兆||sign,warning,portent
ominous|不祥的；令人担忧的||grim,dark,threatening
omission|遗漏；省略||gap,leaving out
omit|遗漏；省略；忽略||leave out,skip,drop
once|一次；曾经；一旦||formerly,as soon as
one|一个；某人；统一||single,unit,a person
onerous|繁重的；费力的||heavy,hard,burdensome
ongoing|持续进行的||continuing,current
online|在线的；网上的||digital,connected
only|仅仅；唯一的||solely,merely,just
onset|开端；发作||start,beginning,attack
onslaught|猛烈冲击；猛攻||attack,rush,wave
onto|到……之上||upon,on
onward|向前；继续||forward,ahead
opaque|不透明的；晦涩难懂的||unclear,cloudy,hidden
open|开放的；公开的；开启||free,public,start
opening|开端；空缺；入口||start,gap,slot
opera|歌剧||musical drama
operate|运转；操作；经营||run,work,manage
operation|运作；行动；手术||running,action,process
operational|运行中的；可操作的||working,ready,active
opinion|观点；看法；评价||view,belief,judgment
opponent|对手；反对者||rival,foe,critic
opportune|恰逢其时的；合时宜的||timely,fitting,lucky
opportunity|机会；时机||chance,opening
oppose|反对；对抗||resist,fight,object
opposite|相反的；对面的||reverse,contrary,facing
opposition|反对；在野党；对立||resistance,rivals
oppress|压迫；使喘不过气||crush,burden,weigh on
opt|选择；决定（opt for）||choose,pick,decide
optical|光学的；视觉的||visual,light
optimal|最优的；最佳的||best,ideal,top
optimism|乐观；乐观主义||hope,bright outlook
optimistic|乐观的||hopeful,positive
optimize|优化；充分利用||improve,tune,perfect
option|选择；选项；期权||choice,alternative
optional|可选的；非强制的||voluntary,elective
opulent|奢华的；富足的||lavish,rich,wealthy
oracle|神谕；权威预言者||prophet,sage,guide
oral|口头的；口述的||spoken,verbal
orbit|轨道；势力范围；环绕||path,sphere,circle
orchard|果园||fruit grove
orchestra|管弦乐队||symphony band
orchestrate|精心策划；编排||arrange,organize,direct
ordeal|严峻考验；煎熬||trial,hardship,test
order|秩序；命令；订单；顺序||rule,command,sequence
orderly|井然有序的；有条理的||neat,calm,organized
ordinary|普通的；寻常的||common,usual,plain
ore|矿石||raw metal,mineral
organ|器官；机构；报刊||part,body,voice
organic|有机的；自然演变的||natural,living,grown
organism|生物体；有机体系||living thing,system
organization|组织；机构；条理||group,body,structure
organize|组织；整理；筹备||arrange,order,plan
orient|使朝向；定位；东方||aim,direct,east
orientation|取向；方向；适应培训||direction,focus,stance
origin|起源；出身||source,root,start
original|最初的；原创的；原件||first,fresh,unique
originate|起源于；首创||start,stem from,create
ornament|装饰；点缀||decor,trim,adorn
orphan|孤儿；使失去支持||parentless,isolated
orthodox|正统的；传统的||standard,conventional
orthodoxy|主流信条；正统观念||accepted creed,norm
oscillate|摆动；摇摆不定||swing,waver,fluctuate
ostensible|表面上的；宣称的||apparent,seeming,stated
other|其他的；另一方||different,else,extra
otherwise|否则；在其他方面||or else,differently
ought|应当；理应||should,must
ounce|盎司；一点点||tiny bit,trace
oust|驱逐；罢免||remove,push out,eject
out|向外；出局；公开||outside,away,open
outbreak|爆发；突发||burst,eruption,surge
outcome|结果；结局||result,effect,end
outcry|强烈抗议；呼喊||protest,uproar,clamor
outdated|过时的；陈旧的||old,obsolete,stale
outdo|胜过；超越||surpass,beat,excel
outdoor|户外的||outside,open-air
outer|外部的；外围的||outside,external,far
outfit|装备；机构；配备||gear,team,equip
outgoing|外向的；即将离任的||friendly,departing
outgrow|长大不再适合；超过||surpass,leave behind
outing|郊游；短暂外出||trip,excursion
outlaw|宣布非法；禁止；亡命徒||ban,forbid,criminal
outlet|出口；发泄途径；零售店||vent,channel,shop
outline|轮廓；概述；勾勒||sketch,summary,frame
outlook|前景；观点；视野||prospect,view,future
outnumber|在数量上超过||exceed in count
output|产出；输出；产量||yield,product,result
outrage|愤慨；暴行；激怒||anger,shock,offense
outright|彻底地；公然的；直率的||total,complete,open
outset|开端；最初||start,beginning
outside|外部；除……之外||outer,beyond,apart
outsider|局外人；外行||stranger,non-member
outskirts|郊区；外围||edge,fringe,suburbs
outsource|外包||contract out
outspoken|直言不讳的||frank,blunt,vocal
outstanding|杰出的；未解决的|未清偿的，悬而未决的|superb,unpaid,unresolved
outstrip|超过；甩开||surpass,outpace,beat
outward|向外的；表面的||outer,external,surface
outweigh|超过；比……更重要||exceed,surpass,top
oval|椭圆形的||egg-shaped
oven|烤箱；炉||kiln,furnace
over|在上方；结束；超过||above,done,more than
overall|总体的；全面地||total,general,whole
overbear|压倒；盛气凌人||dominate,bully
overcast|阴沉的；多云的||cloudy,gloomy,dim
overcome|克服；战胜||beat,conquer,solve
overcrowd|过度拥挤||pack,jam
overdo|做得过火；过度||exaggerate,push too far
overdue|逾期的；早该发生的||late,delayed,past due
overflow|溢出；洋溢||spill,flood,brim
overhaul|彻底检修；全面改革||revamp,rebuild,fix
overhead|头顶上的；经常性开支||above,operating cost
overhear|无意中听到||catch,eavesdrop
overlap|重叠；部分重合||coincide,share,cover
overload|超载；过载||burden,swamp,tax
overlook|忽视；俯瞰；宽容|忽略，漏掉|miss,ignore,view from above
overnight|一夜之间；突然||suddenly,all night
overpass|立交桥||bridge,crossing
overpower|压倒；制服||overwhelm,defeat
override|推翻；高于；凌驾||overrule,outweigh,cancel
overrule|否决；驳回||reject,overturn,veto
overrun|蔓延；超出（预算/时间）||flood,exceed,swarm
overseas|海外的；在国外||abroad,foreign
oversee|监督；监管||supervise,watch,manage
overshadow|使黯然失色；蒙上阴影||eclipse,outshine,dim
oversight|监督；疏忽遗漏|失察，疏漏（一词两义）|supervision,slip,error
overstate|夸大；言过其实||exaggerate,inflate
overt|公开的；明显的||open,plain,clear
overtake|赶上并超过；突然降临||pass,catch up,hit
overthrow|推翻；颠覆||topple,bring down,oust
overtime|加班；加时||extra hours
overturn|推翻；倾覆||reverse,upset,cancel
overwhelm|淹没；压倒；使不知所措||swamp,crush,overpower
overwhelming|压倒性的；势不可挡的||huge,vast,crushing
overwhelmingly|压倒性地；绝大多数地||largely,mostly,vastly
overwork|过度劳累||strain,exhaust
owe|欠；归功于（owe to）||be indebted,credit to
owing|由于（owing to）；未付的||due to,unpaid
own|拥有；承认；自己的|坦承，认领|possess,admit,personal
owner|所有者；业主||holder,proprietor
ownership|所有权；归属感||possession,control
oxygen|氧气||air,gas
pace|步伐；节奏；踱步||speed,rate,step
pacific|和平的；平静的||peaceful,calm
pacify|安抚；平息||calm,soothe,settle
pack|包装；一群；挤满||bundle,group,fill
package|包裹；一揽子方案||parcel,bundle,deal
pact|协定；契约||deal,treaty,agreement
pad|垫子；填充；注水||cushion,stuff,inflate
paddle|划桨；涉水||row,wade
page|页；传呼||sheet,leaf,call
pain|痛苦；辛劳（pains）||hurt,ache,effort
painful|痛苦的；艰难的||sore,hard,bitter
painstaking|煞费苦心的；极其细致的||careful,thorough,hard
paint|绘画；描绘；油漆||draw,depict,coat
pair|一对；配对||couple,match,two
palace|宫殿||castle,hall
pale|苍白的；微弱的；相形见绌||faint,dim,weak
palm|手掌；棕榈树||hand,tree
palpable|明显的；可感知的||clear,tangible,real
pamper|纵容；娇惯||spoil,coddle,indulge
pamphlet|小册子||booklet,leaflet
pan|平底锅；严厉批评|抨击，差评|dish,slam,criticize
panacea|万能药；灵丹妙药||cure-all,magic fix
pandemic|大流行病；全国/全球蔓延的||widespread plague
panel|专家小组；面板；仪表盘||board,team,sheet
panic|恐慌；惊慌失措||fear,alarm,frenzy
panorama|全景；全貌||wide view,overview
pant|气喘吁吁；渴望||gasp,puff,long
paper|纸；论文；报纸；文件||sheet,essay,journal
par|标准；同等水平（on a par）||level,equal,norm
parade|游行；炫耀||march,display,show off
paradigm|范式；典范模式||model,pattern,framework
paradise|天堂；乐土||heaven,bliss,eden
paradox|悖论；自相矛盾之事||irony,contradiction
paradoxical|似非而是的；自相矛盾的||ironic,puzzling
paradoxically|颇具悖论意味地||ironically,strangely
paragraph|段落||section,passage
parallel|平行的；相似之处；匹敌||matching,similar,rival
paralyze|使瘫痪；使陷入停滞||freeze,cripple,halt
paralysis|瘫痪；停滞状态||standstill,freeze
parameter|参数；界定范围||limit,factor,measure
paramount|至高无上的；首要的||supreme,top,vital
paranoia|偏执；过度猜疑||suspicion,fear
parasite|寄生虫；依附者||leech,freeloader
parcel|包裹；地块；分割||pack,lot,divide
pardon|原谅；赦免||forgive,excuse,spare
parent|父母；母公司；根源||origin,source,father/mother
parish|教区；地方社区||district,community
parity|平等；平价；均等||equality,balance,match
park|公园；停放||garden,leave,set
parliament|议会；国会||congress,assembly
parody|戏仿；拙劣模仿||satire,spoof,mockery
part|部分；角色；分开||piece,role,split
partake|参与；分享||join in,share,take
partial|局部的；偏袒的；偏爱的||incomplete,biased,fond
partially|部分地；不完全地||partly,in part
participant|参与者||member,player,taker
participate|参与；参加||join,engage,take part
particle|微粒；极少量||speck,bit,atom
particular|特定的；挑剔的；细节||specific,exact,fussy
particularly|尤其；特别||especially,notably
partisan|党派偏见的；死忠支持者||biased,one-sided,ally
partition|分割；隔断||divide,split,wall
partly|部分地；在一定程度上||partially,in part
partner|伙伴；合伙人||ally,mate,associate
partnership|合作关系；合伙企业||alliance,teamwork
party|政党；一方；聚会|当事方，参与方|group,side,faction
pass|通过；递交；流逝；通行证||go by,hand,approve
passage|通道；段落；通过；流逝||way,text,passing
passenger|乘客；旅客||rider,traveler
passion|激情；酷爱||fervor,zeal,love
passive|被动的；消极顺从的||inactive,compliant,idle
passport|护照；通行证||key,entry,ID
past|过去的；经过；往昔||former,ago,beyond
paste|粘贴；糊状物||stick,glue
pastime|消遣；娱乐||hobby,fun
pasture|牧场；草地||meadow,field,grassland
pat|轻拍；恰到好处的||tap,smooth,ready
patch|补丁；斑块；修补|斑块，一小片区域|piece,plot,mend
patent|专利；明显的||license,clear,plain
path|路径；道路；途径||way,track,route
pathetic|可怜的；可悲的||pitiful,sad,weak
pathology|病理；病态机制||disease study,disorder
patience|耐心；忍耐||calm,endurance
patient|耐心的；病人||calm,steady,sick person
patriot|爱国者||loyalist,nationalist
patrol|巡逻；巡视||guard,watch,round
patron|赞助人；常客||backer,sponsor,client
patronize|光顾；居高临下对待|摆出施舍姿态，屈尊俯就|support,talk down to
pattern|模式；规律；图案||model,design,habit
pause|暂停；停顿；犹豫||stop,break,hesitate
pave|铺路；铺平道路（pave the way）||prepare,surface,lay
pawn|典当；棋子；傀儡||tool,pledge,puppet
pay|支付；回报；划算；工资|划算，值得；奏效|give,reward,be worth
payment|付款；报酬||fee,payout,sum
payroll|工资单；在册员工||staff list,wages
peace|和平；宁静||calm,harmony,truce
peaceful|和平的；宁静的||calm,quiet,gentle
peak|顶峰；峰值；达到顶峰||top,height,climax
peasant|农民；乡下人||farmer,villager
peat|泥炭||bog soil,turf
peatland|泥炭地||bog,wetland
pebble|鹅卵石||small stone
peculiar|奇特的；特有的||odd,unique,special
pecuniary|金钱的；财务的||financial,money
pedagogical|教学法的；教育的||teaching,educational
pedal|踏板；踩踏||foot lever,cycle
peddle|兜售；散布（谣言）||sell,push,spread
pedestrian|行人；平淡无奇的|乏味的，平淡的|walker,dull,ordinary
peek|偷看；一瞥||glimpse,glance,peer
peel|剥皮；脱落||strip,pare,shed
peer|同龄人；同行；仔细端详|同等地位者；凝视细看|equal,colleague,gaze
peg|木钉；挂钩；固定（汇率）|将……锚定，限定|pin,fix,tie to
penal|刑法的；惩罚性的||punitive,legal
penalize|惩罚；使处于不利地位||punish,fine,hurt
penalty|惩罚；罚款；代价||fine,punishment,cost
penchant|强烈倾向；嗜好||liking,taste,lean
pending|悬而未决的；等待审批的||waiting,unsettled,due
pendulum|钟摆；摇摆趋势||swing,shift
penetrate|穿透；渗透；洞察||pierce,enter,grasp
peninsula|半岛||land strip
penny|便士；分文||cent,tiny sum
pension|养老金；退休金||retirement pay
people|人民；民众；居住于||folk,public,populate
per|每；按照||for each,by
perceive|感知；看待；察觉||see,sense,view
percent|百分比||out of hundred
percentage|百分比；比例||share,rate,portion
perception|感知；认知；看法||view,sense,awareness
perch|栖息；位于高处||sit,rest,settle
perennial|长年的；反复出现的||lasting,ongoing,constant
perfect|完美的；完善||ideal,flawless,refine
perform|执行；表现；演出||do,act,carry out
performance|表现；绩效；演出||results,output,show
perfume|香水；芬芳||scent,fragrance
perhaps|也许；可能||maybe,possibly
peril|严重危险；险境||danger,risk,hazard
perimeter|周长；外围边界||border,edge,rim
period|时期；周期；句号||era,span,phase
periodic|周期性的；定期的||regular,repeated
periodical|期刊；定期的||journal,magazine
peripheral|外围的；次要的||outer,minor,edge
perish|消亡；腐烂；丧生||die,fade,spoil
perk|额外津贴；振作||bonus,benefit,lift
permanent|永久的；长期的||lasting,fixed,enduring
permeate|渗透；弥漫||spread through,soak
permissible|允许的；容许的||allowed,valid
permission|许可；允许||consent,approval
permit|允许；许可证||allow,let,license
pernicious|极具危害的；暗中破坏的||harmful,deadly,evil
perpetrate|犯下（罪行/错误）||commit,carry out
perpetual|持续不断的；永恒的||endless,constant,nonstop
perpetuate|使长期延续；固化||keep going,prolong
perplex|使困惑；难住||puzzle,baffle,confuse
persecute|迫害；不断烦扰||oppress,harass,harm
persevere|坚持不懈；锲而不舍||persist,keep going
persist|坚持；持续存在||continue,last,insist
persistent|持久的；执着的；顽固的||lasting,steady,firm
person|人；个人；人称||human,individual
personal|个人的；私人的；亲自的||private,own,direct
personality|个性；名人||character,traits
personnel|全体人员；人事部门||staff,workforce,crew
perspective|视角；观点；透视||viewpoint,angle,outlook
persuade|说服；劝说||convince,win over,urge
persuasive|有说服力的||convincing,compelling
pertain|与……有关；属于||relate to,belong to
pertinent|切题的；相关的||relevant,fitting,apt
perturb|使不安；扰乱||upset,disturb,unsettle
pervasive|无处不在的；弥漫的||widespread,common,everywhere
perverse|反常的；执拗的；事与愿违的||contrary,twisted,odd
pervert|歪曲；曲解||distort,corrupt,twist
pessimism|悲观主义||gloom,doubt,bleak view
pessimistic|悲观的||gloomy,negative,bleak
pest|害虫；讨厌之人||bug,nuisance,blight
pet|宠物；偏爱的||favorite,animal
petition|请愿书；恳求||appeal,request,plea
petty|琐碎的；心胸狭窄的||minor,small,trivial
pharmaceutical|制药的；药品||drug,medical
phase|阶段；时期；逐步实施||stage,step,period
phenomenon|现象；奇才（复数 phenomena）||event,fact,trend
philanthropy|慈善事业；博爱||charity,giving
philosopher|哲学家||thinker,sage
philosophy|哲学；人生信条；理念||thought,creed,view
phone|电话；通话||call,device
photo|照片||picture,image
phrase|短语；措辞；表达||expression,term,word
physical|身体的；物理的；有形的||bodily,real,material
physician|内科医生||doctor,clinician
physics|物理学||physical science
physiology|生理学||body workings
pick|挑选；采摘；挑剔||choose,select,gather
picture|图景；画面；设想||image,scene,imagine
piece|片；块；文章；作品||part,bit,article
pierce|刺穿；穿透；洞悉||stab,cut through,penetrate
pigment|色素；颜料||color,dye
pile|堆；大量；堆积||heap,stack,amass
pilgrim|朝圣者；旅人||traveler,seeker
pill|药丸；难以接受之事||tablet,medicine
pillar|支柱；柱子；核心人物||column,support,base
pilot|飞行员；试点的；领航|试行的，试验性的|flier,trial,guide
pin|别针；固定；把……归咎于||fasten,fix,blame on
pinch|捏；紧缺；危急关头||squeeze,crunch,tight spot
pine|松树；渴望消瘦||evergreen,yearn
pinnacle|顶点；巅峰||peak,top,height
pinpoint|精准定位；确切指出||locate,spot,exact
pioneer|先驱；开拓者；首创||forerunner,lead,open up
pious|虔诚的；虚伪正经的||devout,religious
pipe|管道；输送||tube,channel,duct
pipeline|管道；筹备渠道||channel,supply line
pirate|海盗；盗版||steal,copy illegally
pit|坑；使对立抗衡（pit against）||hole,set against,mine
pitch|推销；音高；投掷；程度|游说推销；程度|promote,throw,level,tone
pity|怜悯；遗憾||sympathy,shame,mercy
pivot|枢轴；转向；核心转折点||turn,shift,core
pivotal|关键性的；核心转折的||crucial,key,central
place|地方；位置；放置；排名||spot,put,rank
placid|平静的；温和的||calm,quiet,still
plague|瘟疫；持续困扰折磨|长期困扰，折磨|disease,trouble,haunt
plain|平白的；明显的；平原||clear,simple,flatland
plan|计划；方案；打算||scheme,design,aim
plane|平面；飞机；水平层面||level,aircraft,flat
planet|行星；地球||world,earth,globe
plank|木板；政纲要点||board,policy point
plant|植物；工厂；种植；埋设|工厂，电厂；植入|factory,tree,seed,place
plantation|种植园；人工林||estate,tree farm
plastic|塑料；可塑的||synthetic,flexible
plate|盘子；板块；金属板||dish,sheet,slab
plateau|高原；平稳停滞期|停滞期，平台期|flatland,level off
platform|平台；讲台；政纲||stage,base,system
plausible|看似合理的；言之有理的||believable,likely,fair
play|玩；扮演；发挥作用；剧||act,role,work,drama
plea|恳求；抗辩；借口||appeal,request,excuse
plead|恳求；申辩；以……为借口||beg,argue,claim
pleasant|令人愉快的；和蔼的||nice,warm,agreeable
please|使高兴；请||delight,satisfy
pleasure|愉悦；乐事||joy,delight,comfort
pledge|承诺；保证；抵押||promise,vow,commit
plenty|充足；大量||abundance,enough,lots
plight|困境；苦境||trouble,dilemma,bind
plot|情节；阴谋；地块；绘制||story,scheme,patch,map
plow|犁；翻耕；苦干推进||till,dig,push through
pluck|勇气；摘取；拔||courage,pick,pull
plug|插头；堵住；大力宣传||stop up,connect,push
plummet|暴跌；骤降||plunge,drop fast,tumble
plump|丰满的；断然选择||full,round,choose
plunder|掠夺；抢劫||loot,rob,pillage
plunge|骤降；跳入；陷入||drop,dive,fall fast
plural|复数的；多元的||many,diverse,multiple
plus|加；外加；有利因素||added,extra,asset
pocket|口袋；小块区域；据为己有|一小片；私吞|pouch,patch,take
pod|豆荚；舱室||shell,capsule
poem|诗||verse,rhyme
poet|诗人||bard,writer
poignant|尖锐的；令人痛心的||moving,sharp,sad
point|要点；观点；尖端；指向||detail,aim,tip,show
poise|沉着；平衡；蓄势待发||balance,calm,ready
poison|毒药；毒害；破坏||toxin,taint,spoil
poke|戳；探听||jab,push,pry
polar|极地的；截然相反的||opposite,arctic
polarize|使两极分化||divide,split sharply
pole|杆；极点；极端||post,extreme,end
police|警察；监管维持秩序|监管，管控|guard,patrol,enforce
policy|政策；方针；保单||rule,plan,guideline
polish|润色；抛光；优雅||refine,shine,perfect
polite|礼貌的；客气的||civil,kind,well-bred
political|政治的；政党的||civic,state,public
politician|政治家；政客||lawmaker,statesman
politics|政治；权术||governance,statecraft
poll|民意调查；投票||survey,vote,ballot
pollinator|授粉生物||bee,pollen carrier
pollute|污染；玷污||taint,dirty,poison
pollution|污染；污染物||waste,smog,taint
pond|池塘||pool,small lake
ponder|沉思；仔细权衡||think over,weigh,muse
pool|池；资金池；汇集共享|汇集，共用资源|share,combine,basin
poor|贫穷的；拙劣的；贫乏的||needy,weak,scant
pop|流行；突然出现；爆裂||burst,appear,popular
popular|流行的；大众的；受欢迎的||common,liked,public
popularity|流行；人气||fame,favor,appeal
populate|居住于；填充||inhabit,fill,settle
population|人口；种群||people,residents,group
porch|门廊||veranda,entry
pore|毛孔；钻研（pore over）||study closely,opening
port|港口；端口||harbor,dock,gate
portable|便携的；轻便的||handy,mobile,light
portal|入口；门户网站||gate,door,entry
portend|预示；兆示||signal,warn,foreshow
portion|部分；份额；分配||part,share,slice
portrait|肖像；生动刻画||picture,image,profile
portray|描绘；刻画；扮演||depict,show,describe
pose|提出（问题）；构成（威胁）；摆姿势|构成，引发；提出|present,create,act
position|位置；立场；职位；定位||spot,stance,post,place
positive|积极的；肯定的；阳性的||good,sure,helpful
possess|拥有；支配；迷住||own,hold,have
possession|拥有；财产||owning,belongings
possible|可能的；可行的||likely,feasible,able
post|职位；邮寄；发布；张贴||job,mail,publish,pole
postpone|推迟；延期||delay,put off,defer
postulate|假定；提出公设||assume,propose,claim
posture|姿态；立场态度||stance,pose,attitude
pot|锅；罐；一大笔资金||pan,vessel,pool
potent|强有力的；有效的||strong,powerful,sharp
potential|潜在的；潜力||possible,hidden power
pottery|陶器||clayware,ceramics
pouch|小袋||bag,pocket
pound|磅；英镑；重击||strike,beat,weight
pour|倾倒；涌入；倾注||flow,stream,flood
poverty|贫困；匮乏||need,want,lack
powder|粉末||dust,grain
power|权力；力量；电力；驱动||strength,control,energy
powerful|强大的；有影响力的||strong,mighty,potent
practical|实用的；切实可行的||useful,real,workable
practice|实践；惯例；练习；执业||action,habit,drill
pragmatic|务实的；实用主义的||practical,realistic
prairie|大草原||grassland,plain
praise|赞美；称赞||applaud,hail,credit
pray|祈祷；恳求||hope,beg,plead
preach|宣讲；说教；鼓吹||advocate,lecture,teach
precarious|不稳固的；岌岌可危的||shaky,unsafe,risky
precaution|预防措施；防备||safeguard,care,check
precede|先于；领先于||come before,lead
precedent|先例；惯例||prior case,model
precious|珍贵的；宝贵的||valuable,dear,rare
precipitate|骤然引发；加速促成；草率的|突然触发，加速|trigger,rush,hasty
precise|精确的；确切的||exact,sharp,accurate
precision|精确度；严谨||exactness,accuracy
preclude|排除；阻止；使不可能||prevent,rule out,bar
precocious|早熟的||early-developed
precursor|先驱；前兆||forerunner,sign,lead
predator|捕食者；掠夺者||hunter,exploiter
predecessor|前任；前身||forerunner,prior one
predicament|困境；窘境||dilemma,bind,jam
predict|预测；预言||forecast,foresee
predictive|预测性的||forecasting,forward
predominant|占主导的；显著的||main,leading,dominant
predominantly|主要地；绝大多数地||mainly,mostly,chiefly
preempt|先发制人；抢占||forestall,head off
preface|序言；以……开场||opening,intro,begin
prefer|更喜欢；偏爱；提出||favor,choose,like more
preference|偏好；优先权||choice,liking,favor
pregnant|怀孕的；意味深长的||expecting,full of meaning
prejudice|偏见；成见；损害||bias,unfair view,harm
preliminary|初步的；预备的||early,initial,opening
prelude|前奏；序幕||opening,intro,lead-in
premature|过早的；草率的||too early,hasty,raw
prematurely|过早地；草率地||too soon,hastily
premier|首要的；总理||top,chief,first
premise|前提；假定；经营场所||basis,assumption,site
premium|溢价；保费；优质的|高档的；额外费用|extra cost,top,bonus
preoccupy|使全神贯注；令心事重重||absorb,obsess,occupy
prepare|准备；筹备；使有心理准备||ready,plan,brace
preposterous|荒谬绝伦的||absurd,wild,ridiculous
prerequisite|先决条件；前提||must-have,requirement
prerogative|特权；独有权利||right,privilege
prescribe|规定；开处方||order,set,direct
presence|存在；出席；仪态||being there,attendance
present|呈现；当前的；礼物；提出|呈现，提出；在场|show,current,gift,give
presently|不久；目前||soon,now
preservation|保护；保存||keeping,care,saving
preserve|维系；保护；保存||keep,guard,save
preside|主持；主宰||chair,lead,head
president|总统；总裁；校长||head,chief,leader
press|按压；催促；新闻界；施压|新闻媒体；施压催促|push,urge,media,squeeze
pressure|压力；施压||strain,stress,force
prestige|威望；声誉||status,honor,fame
prestigious|享有声望的；著名的||respected,top,noted
presumably|大概；据推测||probably,likely
presume|推定；假定；冒昧||assume,suppose,dare
pretend|假装；自称||fake,act,feign
pretentious|装腔作势的；炫耀的||showy,vain,snobbish
pretext|借口；托词||excuse,cover,front
pretty|相当地；漂亮的||quite,fairly,lovely
prevail|盛行；占上风；说服||win,dominate,exist
prevalent|普遍的；盛行的||common,widespread
prevent|阻止；预防||stop,block,avert
previous|先前的；以往的||prior,earlier,former
prey|猎物；受害者；捕食||victim,target,hunt
price|价格；代价；定价||cost,value,rate
prick|刺痛；扎||sting,poke,pierce
pride|自豪；傲慢；自尊||honor,dignity,vanity
priest|神父；牧师||clergy,minister
primarily|主要地；首要地||mainly,chiefly,mostly
primary|主要的；首要的；初级的||main,key,first
prime|首要的；黄金时期；优质的|黄金时期；预先准备|top,best,peak,prepare
primitive|原始的；简陋的||early,raw,basic
prince|王子；巨擘||royal,leader
principal|主要的；校长；本金|本金；主要负责人|main,chief,head,capital
principle|原则；原理；信条||rule,core law,creed
print|印刷；打印；印记||publish,stamp,mark
prior|先前的；优先的||earlier,before,former
priority|优先事项；优先权||top task,first claim
prison|监狱；牢笼||jail,cell,trap
pristine|原始纯净的；崭新的||pure,untouched,clean
privacy|隐私；私密||secrecy,solitude
private|私人的；私密的；私立的||personal,secret,closed
privately|私下里；秘密地||in secret,alone
privilege|特权；荣幸||right,edge,honor
prize|奖品；珍视|珍视，看重|award,value,treasure
pro|支持者；赞成理由；专业人士||expert,for,plus
probability|概率；可能性||odds,chance,likelihood
probable|很可能的||likely,expected
probe|探究；探查；探测器||investigate,check,test
problem|问题；难题||issue,trouble,puzzle
problematic|有问题的；存疑的||tricky,flawed,doubtful
procedure|程序；步骤；手续||process,step,method
procedural|程序上的；手续的||formal,process-based
proceed|继续进行；推进；收益（proceeds）||go on,advance,income
process|过程；处理；加工||method,handle,course
proclaim|宣告；公开宣布||declare,announce
procrastinate|拖延；耽搁||delay,put off,stall
procure|设法获得；采购||obtain,get,buy
prod|戳；督促鼓励||poke,urge,nudge
prodigious|惊人的；庞大的||huge,vast,amazing
produce|生产；产生；农产品||make,yield,create
product|产品；产物；结果||goods,output,result
production|生产；产量；制作||making,output,work
productive|多产的；富有成效的||fruitful,rich,useful
productivity|生产率；效率||output rate,efficiency
profane|亵渎的；世俗的||unholy,coarse,secular
profess|公开宣称；自称||claim,declare,state
profession|职业；专业界||career,field,calling
professional|专业的；职业的；专业人士||expert,skilled,career
professor|教授||scholar,teacher
proficient|熟练的；精通的||skilled,able,adept
profile|简介；轮廓；关注度||outline,bio,standing
profit|利润；受益；益处||gain,return,benefit
profitable|有利可图的；有益的||paying,lucrative,useful
profound|深刻的；深远的；深厚的||deep,major,intense
profuse|大量的；丰沛的||plentiful,rich,lavish
program|项目；程序；计划||plan,scheme,software
progress|进展；进步；推进||advance,growth,gain
progressive|渐进的；进步的；开明的||gradual,modern,forward
prohibit|禁止；阻止||ban,bar,forbid
project|项目；工程；预测；投射|预测，估算；投射|plan,forecast,cast
projection|预测；投射；凸起||forecast,estimate
proliferate|激增；迅速扩散||multiply,spread fast
prolific|多产的；丰富的||fruitful,rich,abundant
prolong|延长；拖延||extend,stretch,lengthen
prominent|突出的；著名的；显眼的||leading,noted,visible
promise|承诺；前景；有望|前景，潜力|pledge,hope,potential
promising|有前景的；大有希望的||bright,hopeful,strong
promote|促进；推销；晋升||boost,advance,push
prompt|促使；迅速的；提示|引发，促使；即时的|trigger,quick,cue
prone|易于……的；有……倾向的||likely,apt,susceptible
pronounce|发音；正式宣布||say,declare,state
proof|证据；证明；防……的||evidence,test,resistant
prop|支撑；道具||support,hold up,brace
propaganda|宣传；片面鼓吹||spin,hype,campaign
propagate|传播；繁殖||spread,breed,multiply
propel|推动；驱使||drive,push,launch
propensity|倾向；习性||tendency,lean,urge
proper|恰当的；合适的；本身的||right,fit,true
property|财产；房产；属性特质|性质，特性|asset,estate,trait
prophecy|预言；预测||forecast,prediction
prophet|先知；预言者||seer,visionary
proportion|比例；份额；均衡||ratio,share,balance
proposal|提议；方案；求婚||plan,offer,bid
propose|提议；提出；打算||suggest,offer,plan
proposition|主张；命题；提议||idea,offer,claim
proponent|支持者；倡导者||supporter,advocate
proprietary|专有的；专利保护的||private,owned,patented
proprietor|业主；所有者||owner,holder
prose|散文；平实文字||writing,text
prosecute|起诉；继续从事||sue,charge,pursue
prospect|前景；可能性；勘探||outlook,chance,future
prospective|预期的；潜在的||future,likely,potential
prosper|繁荣；兴旺||thrive,flourish,boom
prosperity|繁荣；兴旺||wealth,boom,success
prosperous|繁荣的；富裕的||rich,thriving,well-off
protect|保护；防护||guard,shield,defend
protection|保护；防护措施||shield,safety,guard
protein|蛋白质||nutrient
protest|抗议；反对；申辩||object,oppose,rally
protocol|协议；礼仪；规范||rules,code,procedure
prototype|原型；样机||model,first draft
protract|拖延；拉长||prolong,drag out
protrude|突出；伸出||stick out,bulge
proud|自豪的；傲慢的||pleased,haughty,grand
prove|证明；结果是||show,confirm,turn out
proverb|谚语；格言||saying,maxim
provide|提供；规定；防备|（法律）规定|give,supply,state
provided|倘若；只要||if,as long as
province|省份；领域范围|职责范围，领域|region,field,domain
provision|供应；条款规定；预备|条款，规定|supply,clause,measure
provisional|临时的；暂定的||temporary,interim
provoke|引发；激起；挑衅||trigger,spark,anger
prowess|高超技艺；英勇||skill,mastery,valor
proximity|邻近；接近||nearness,closeness
proxy|代理；替代指标||stand-in,agent,substitute
prudence|审慎；精明||caution,care,wisdom
prudent|审慎的；深谋远虑的||careful,wise,cautious
prune|修剪；精简削减||trim,cut back,pare
pry|探听；撬开||snoop,lever,meddle
pseudo|伪的；假冒的||fake,false,mock
psychological|心理的；精神的||mental,inner,mind
psychologist|心理学家||mind expert,therapist
psychology|心理学；心理机制||mind science,mentality
pub|酒馆||bar,tavern
public|公众的；公共的；公开的||open,civic,people
publication|出版物；发表||book,journal,release
publicity|宣传；公众关注度||press,coverage,hype
publicize|宣传；公布||promote,air,announce
publish|出版；发表；公布||print,issue,release
pull|拉；吸引；撤出||draw,tug,remove
pulse|脉搏；脉冲；跳动||beat,rhythm,throb
pump|泵；抽水；大量注入||push,pour,supply
punch|重击；打孔；冲击力||hit,impact,drive
punctual|准时的||on time,prompt
punctuate|加标点；不时打断||mark,break up,dot
pundit|权威评论员；专家||expert,analyst,critic
punish|惩罚；重创||penalize,fine,hit hard
punitive|惩罚性的||harsh,penalizing
puny|弱小的；微不足道的||tiny,weak,small
pupil|学生；瞳孔||student,eye center
puppet|木偶；傀儡||pawn,tool,doll
purchase|购买；采购；抓力||buy,acquire,grip
pure|纯粹的；纯净的；完全的||clean,sheer,total
purely|纯粹地；仅仅||only,solely,wholly
purge|清除；净化||clear out,rid,cleanse
purify|净化；提纯||clean,refine,filter
purity|纯度；纯洁||cleanness,clarity
purple|紫色||violet
purport|声称；主旨||claim,profess,gist
purpose|目的；意图；决心||aim,goal,point
pursue|追求；追逐；继续从事||chase,seek,follow
pursuit|追求；事业；追捕||quest,chase,hobby
push|推动；推进；施压||drive,press,shove
put|放置；表达；估算||place,set,state
puzzle|困惑；难题；拼图||baffle,riddle,mystery
pyramid|金字塔；层级结构||cone,hierarchy`,At=`quaint|古雅的；离奇有趣的||old-fashioned,charming
quake|震动；颤抖||shake,tremble
qualify|使合格；限定修饰|限定，给……加前提条件|fit,entitle,limit
quality|质量；品质；特质||grade,trait,worth
quantify|量化；定量衡量||measure,count
quantity|数量；大量||amount,volume,number
quarrel|争吵；分歧||argue,dispute,clash
quarter|四分之一；季度；街区；宽恕||fourth,district,term
quarterly|季度的；按季度的||every three months
quash|撤销；镇压；平息||cancel,crush,put down
quasi|准；貌似||semi,almost,partly
quell|平息；抑制||calm,suppress,end
quench|解渴；扑灭；满足||put out,satisfy,cool
query|询问；质疑；查询||question,ask,doubt
quest|探索；追求||search,pursuit,hunt
question|问题；质疑；盘问||ask,doubt,issue
questionable|可疑的；有待商榷的||dubious,doubtful,shady
queue|队列；排队||line,wait,row
quick|快速的；敏捷的||fast,swift,prompt
quicken|加快；激发||speed up,boost,stir
quiet|安静的；宁静；平息||calm,still,silent
quit|退出；辞职；停止||leave,stop,give up
quite|相当；完全||fairly,rather,fully
quiver|颤抖；微颤||tremble,shake
quota|配额；定额||limit,share,allowance
quote|引用；报价||cite,repeat,price
race|竞赛；种族；疾驰||contest,sprint,group
rack|架子；折磨；绞尽脑汁||frame,torment,strain
radar|雷达；关注范围||detector,scope
radiant|容光焕发的；辐射的||bright,glowing,sunny
radiate|散发；辐射；流露||emit,shine,spread
radical|根本的；激进的；彻底的||extreme,root,deep
radio|广播；无线电||broadcast,wireless
rage|狂怒；盛行风潮||fury,anger,craze
raid|突袭；掠夺||attack,strike,seize
rail|铁轨；栏杆；怒斥||track,bar,scold
rain|雨；大量落下||shower,pour
rainfall|降雨量||rain,precipitation
raise|提高；筹集；提出；抚养||lift,boost,bring up
rally|集会；反弹；重振||gather,rebound,unite
ram|猛撞；强行塞入||hit,crash,force
ramble|漫步；漫谈||wander,drift,chat
ramification|衍生后果；分支影响||consequence,effect
ramp|斜坡；激增（ramp up）||slope,boost,step up
rampant|猖獗的；蔓延的||unchecked,wild,spread
ranch|大牧场||farm,estate
random|随机的；任意的||chance,unplanned
range|范围；幅度；排列；涵盖||scope,span,vary
rank|等级；军衔；排名||grade,tier,rate
ransom|赎金；赎回||payoff,free
rant|咆哮；激昂空谈||rave,yell,tirade
rapid|迅速的；急剧的||fast,swift,quick
rapidly|迅速地；急剧地||quickly,fast,swiftly
rapture|狂喜；着迷||bliss,joy,ecstasy
rare|罕见的；稀有的；珍贵的||scarce,uncommon,unusual
rarely|很少；难得||seldom,hardly ever
rash|鲁莽的；轻率的；皮疹||hasty,reckless
rat|老鼠；背叛者||rodent,traitor
rate|比率；速度；评估等级||pace,ratio,judge
rather|相当；宁愿；相反||fairly,instead,more
ratify|正式批准；认可||approve,confirm,sign
ratio|比率；比例||proportion,rate
ration|配给；定量供应||share,limit,allot
rational|理性的；合理的||logical,sane,sound
rationale|基本原理；逻辑依据||reason,logic,basis
rattle|发出咔哒声；使惊慌||shake,unsettle,clatter
ravage|肆虐；严重破坏||ruin,wreck,devastate
rave|狂热赞美；胡言乱语||praise wildly,rant
raw|原始的；未加工的；生疏的||crude,natural,new
ray|光线；一丝（希望）||beam,gleam,trace
reach|到达；达成；范围影响||arrive,gain,scope
react|反应；回应；起化学反应||respond,act back
reaction|反应；反作用；保守反动||response,backlash
reactive|应激性的；被动反应的||responding,passive
read|阅读；解读；显示|解读，理解为；读数|peruse,interpret,show
readily|欣然地；轻而易举地||easily,willingly
ready|准备好的；现成的；乐意的||set,willing,at hand
real|真实的；实际的；不动产||true,actual,genuine
realism|现实主义；务实||practicality,truth
realistic|现实的；切实可行的||practical,lifelike
reality|现实；事实||truth,fact,actuality
realize|意识到；实现；变现||grasp,achieve,see
really|真正地；确实||truly,actually,very
realm|领域；王国||domain,field,sphere
reap|收获；赢得（回报）||harvest,gain,earn
rear|后部；抚养；培育||back,raise,bring up
reason|理由；理性；推理||cause,logic,think
reasonable|合理的；公道的；尚可的||fair,sound,sensible
reassure|使安心；打消疑虑||calm,comfort,assure
rebel|反叛；反抗者||revolt,resist,defy
rebound|反弹；回升||bounce back,recover
rebuff|断然拒绝；冷落||reject,snub,turn down
rebuke|严厉指责；斥责||scold,blame,criticize
recall|回忆；召回；撤销||remember,call back
recede|退去；减弱；逐渐远去||pull back,fade,ebb
receipt|收据；收到||slip,receiving
receive|收到；接待；遭受||get,accept,welcome
recent|近期的；最近的||new,fresh,latest
reception|接待；反响；接收效果||welcome,reaction
recession|经济衰退；退后||slump,downturn
recipe|食谱；诀窍；必致……的办法||formula,method
recipient|接收者；受惠者||receiver,beneficiary
reciprocal|相互的；互惠的||mutual,two-way
recite|背诵；列举||repeat,list,read aloud
reckless|鲁莽的；不顾后果的||rash,careless,wild
reckon|估算；认为；指望||figure,think,count on
reclaim|重拾；收回；开垦||recover,take back
recline|斜倚；斜靠||lean back,rest
recognize|认出；认可；表彰||know,spot,accept
recoil|退缩；产生反感；后坐力||flinch,shrink,draw back
recollect|回忆起；想起||recall,remember
recommend|推荐；建议||suggest,advise,back
recommendation|建议；推荐||advice,proposal
reconcile|调和；使一致；和解||settle,match,accept
reconstruct|重建；还原重现||rebuild,restore
record|记录；唱片；创纪录||log,note,best mark
recount|详述；讲述||tell,narrate,relate
recoup|挽回；弥补（损失）||recover,regain
recourse|求助；依赖手段||resort,option,aid
recover|恢复；挽回；重新获得||heal,regain,rebound
recovery|复苏；恢复||rebound,healing
recreation|娱乐；消遣||leisure,fun,sport
recruit|招募；招聘；新成员||hire,enlist,find
recruiting|招聘；招募||hiring,staffing
rectify|纠正；矫正||fix,correct,mend
recur|反复发生；再现||repeat,return,happen again
recycle|回收利用；循环||reuse,reprocess
red|红色的；赤字（in the red）||crimson,in debt
redeem|挽回；兑现；赎回||save,cash in,make up
reduce|减少；削减；简化||cut,lower,shrink
reduction|削减；减少；降价||cut,drop,decline
redundancy|冗余；富余备份；裁员||spare,excess,layoff
redundant|多余的；冗余的；被裁的||extra,spare,unneeded
reel|摇晃；震惊；卷轴||stagger,spin,spool
refer|提及；指的是；参考||mention,point to,look up
referee|裁判；审稿人||judge,arbiter
reference|参考；提及；推荐信||source,mention,guide
referendum|全民公决||public vote
refine|提炼；完善；精炼||polish,purify,improve
reflect|反映；反思；反射||mirror,think,show
reflection|反思；倒影；反映||thought,image,echo
reflex|本能反应；反射||instinct,reaction
reflexively|本能地；条件反射般地||automatically,instinctively
reform|改革；改良；革新||improve,remake,change
refrain|克制；忍住（refrain from）||hold back,avoid,stop
refresh|使恢复精力；刷新||renew,revive,update
refuge|庇护所；避难||shelter,haven,safety
refugee|难民||displaced person
refund|退款；偿还||repay,return money
refusal|拒绝；回绝||denial,rejection
refuse|拒绝；垃圾||decline,reject,trash
refute|驳斥；反驳||disprove,deny,rebut
regain|重新获得；恢复||recover,win back
regard|看待；尊重；关于；致意||view,respect,consider
regarding|关于；至于||about,concerning
regardless|不管；不顾||despite,anyway
regenerate|自然再生；复兴||renew,regrow,revive
regime|政权；体制；制度||system,rule,order
region|地区；区域||area,zone,part
regional|区域的；地方的||local,area,district
register|登记；意识到；显示|显示，显现；意识到|record,notice,show,sign up
regret|遗憾；后悔||sorry,lament,rue
regrettably|令人遗憾地||sadly,unfortunately
regular|定期的；常规的；匀称的||steady,usual,even
regulate|调节；监管；控制||control,govern,adjust
regulation|法规；监管||rule,law,control
regulator|监管机构；监管者||watchdog,overseer
rehabilitate|使康复；恢复名誉||restore,heal,rebuild
rehearse|排练；预演||practice,drill,run through
reign|统治；盛行；占主导||rule,prevail,dominate
reigning|现行的；占主导地位的||current,ruling,leading
reimburse|报销；偿还||repay,refund
rein|缰绳；控制；约束（rein in）||check,curb,control
reinforce|强化；巩固；增援||strengthen,back up
reject|拒绝；排斥；驳回||refuse,turn down,dismiss
rejoice|欣喜；欢庆||celebrate,delight
relapse|复发；退回旧态||slip back,worsen
relate|关联；讲述；产生共鸣||link,connect,tell
relation|关系；关联；亲属||link,tie,connection
relationship|关系；联系||bond,link,tie
relative|相对的；亲属；相关的||comparative,kin
relatively|相对地；比较而言||fairly,comparatively
relax|放松；放宽（限制）||ease,loosen,rest
relay|转播；接力传达||pass on,broadcast
release|释放；发布；排放||free,emit,launch
relegate|降级；贬至次要位置||demote,downgrade
relent|缓和；态度软化||soften,yield,give in
relentless|毫不留情的；持续不断的||nonstop,fierce,steady
relevant|相关的；切题的||related,fitting,key
reliable|可靠的；可信赖的||trusted,steady,solid
reliance|依赖；依靠||dependence,trust
relic|遗物；陈迹；遗风||artifact,remnant
relief|缓解；宽慰；救济||ease,comfort,aid
relieve|缓解；减轻；接替||ease,soothe,free
religion|宗教；信仰||faith,creed
relinquish|放弃；交出||give up,yield,drop
relish|享受；津津乐道||enjoy,savor,like
reluctant|不情愿的；勉强的||unwilling,hesitant
rely|依赖；依靠||depend,count on,trust
remain|保持；仍然；剩余||stay,last,be left
remainder|剩余部分||rest,leftover
remark|评论；言论；注意到||comment,note,say
remarkable|非凡的；显著的||notable,striking,great
remedy|补救措施；纠正；疗法||fix,cure,solution
remember|记得；铭记||recall,keep in mind
remind|提醒；使想起||prompt,cue,bring back
reminiscent|令人回想起……的||echoing,similar to
remit|汇款；职权范围；减免||send,scope,cancel
remnant|残余；残存部分||remains,leftover,trace
remorse|懊悔；内疚||guilt,regret,sorrow
remote|偏远的；微小的；遥远的||far,distant,slight
remove|移除；消除；免职||take away,cut,clear
renaissance|复兴；文艺复兴||revival,rebirth
render|致使；提供；翻译；呈递|使处于某种状态；给予|make,give,turn into
renew|更新；续期；重申||refresh,extend,revive
renounce|宣布放弃；断绝关系||give up,reject,drop
renovate|翻新；修复||restore,renew,fix up
renown|声望；名气||fame,repute,status
rent|租金；租用；裂缝||lease,hire,fee
repair|修理；弥补||fix,mend,restore
repay|偿还；回报||pay back,reward
repeal|废除（法律）||cancel,revoke,undo
repeat|重复；重述||redo,echo,recur
repel|击退；排斥；令反感||push back,ward off
repent|忏悔；懊悔||regret,feel sorry
repercussion|深远后果；反响||consequence,fallout
repertoire|全部曲目；整套技能||range,set,toolkit
replace|取代；替换；放回||swap,take over,renew
replenish|补充；重新填满||refill,restock,renew
replica|复制品；仿制品||copy,model,duplicate
replicate|复制；重现||copy,repeat,reproduce
reply|回复；回应||answer,respond
report|报告；报道；汇报||account,tell,record
repose|休息；安宁；寄托||rest,calm,peace
represent|代表；象征；描绘||stand for,show,act for
representative|代表；典型的；代议制的||delegate,typical
repress|压抑；镇压||suppress,hold back
reprieve|缓刑；暂缓喘息||delay,relief,pause
reprimand|训斥；申诫||scold,rebuke
reproach|责备；批评||blame,fault,chide
reproduce|复制；再现；繁殖||copy,repeat,breed
republic|共和国||commonwealth,state
repudiate|拒绝接受；批驳||reject,deny,disown
repugnant|令人厌恶的||disgusting,vile
repulse|击退；使反感||repel,reject,push back
reputable|声誉良好的||trusted,respected
reputation|声誉；名声||standing,name,fame
request|请求；要求||ask,appeal,order
require|需要；要求；规定||need,demand,call for
requirement|要求；必要条件||need,rule,must
requisite|必需的；必备条件||needed,essential
rescue|营救；挽救||save,free,recover
research|研究；调研||study,probe,inquiry
resemble|类似；像||look like,mirror
resent|怨恨；对……不满||dislike,begrudge
reserve|保留；储备；克制；保护区||save,hold,book,stock
reservoir|水库；蓄积储备||tank,store,pool
reside|居住；存在于（reside in）||live,dwell,lie in
resident|居民；常驻的||local,dweller,living
residual|残余的；遗留的||leftover,remaining
residue|残留物；余留||remains,trace,leftover
resign|辞职；顺从接受（resign to）||quit,step down,accept
resilience|韧性；复原力||toughness,bounce-back
resilient|有韧性的；能迅速恢复的||tough,adaptable,strong
resist|抵制；抵抗；抗拒||oppose,fight,hold out
resistance|阻力；抵抗；耐受性||opposition,pushback
resolute|坚决的；果断的||firm,determined,bold
resolution|决心；决议；解决；分辨率||decision,fix,clarity
resolve|解决；下决心；决心||settle,solve,decide
resonant|洪亮的；引起共鸣的||echoing,deep,ringing
resonate|产生共鸣；回响||echo,strike a chord
resort|诉诸（resort to）；度假胜地||turn to,use,retreat
resource|资源；财力；智谋||asset,supply,means
resourceful|足智多谋的；机敏的||clever,capable,smart
respect|尊重；方面；遵守||honor,aspect,heed
respectable|体面的；可观的||decent,fair,worthy
respective|各自的；分别的||own,separate,individual
respond|回应；作出反应||reply,react,answer
response|回应；反应；对策||reply,reaction,answer
responsibility|责任；职责||duty,accountability
responsible|负责的；可靠的；是……原因||liable,in charge,key
rest|休息；其余；依托于（rest on）||relax,remainder,depend
restless|坐立不安的；躁动的||uneasy,fidgety,eager
restoration|修复；恢复；复兴||repair,renewal,return
restorative|修复性的；恢复元气的||healing,refreshing
restore|恢复；修复；归还||bring back,mend,renew
restrain|克制；抑制；约束||hold back,curb,check
restraint|克制；约束；限制||control,limit,check
restrict|限制；约束||limit,curb,confine
result|结果；导致（result in）||outcome,effect,lead to
resume|重启；恢复；简历||restart,go on,CV
retail|零售；零售的||shop sale,consumer
retain|保留；维持；聘请||keep,hold,preserve
retaliate|报复；反击||hit back,strike back
retard|减缓；阻碍||slow,delay,hinder
reticent|沉默寡言的；有保留的||quiet,reserved,shy
retire|退休；撤退||step down,withdraw
retort|反驳；回嘴||reply sharply,snap
retrace|回溯；原路返回||trace back,revisit
retract|收回（声明）；缩回||withdraw,take back
retreat|撤退；退却；静修处||pull back,flee,haven
retrieve|取回；检索；挽回||recover,fetch,regain
retrospect|回顾；回想||looking back,hindsight
return|返回；回报；归还||come back,yield,give back
reveal|揭示；透露；展现||show,expose,uncover
revelation|启示；惊人揭露||disclosure,eye-opener
revenge|复仇；报复||payback,vengeance
revenue|收入；税收；营收||income,earnings,intake
revere|敬仰；尊崇||respect,honor,admire
reverse|逆转；相反的；倒退||undo,flip,opposite
revert|恢复原状；重提||return,go back,slip back
review|审查；评论；复习||check,assess,revisit
revise|修订；修改；复习||edit,alter,update
revision|修订；纠偏；复习||edit,change,review
revival|复兴；苏醒||rebirth,comeback
revive|复苏；使重振||renew,restore,bring back
revoke|撤销；废除||cancel,repeal,withdraw
revolt|反叛；令人反感||rebel,rise up,disgust
revolution|革命；彻底变革；公转||overhaul,upheaval,spin
revolutionary|革命性的；颠覆性的||radical,groundbreaking
revolve|旋转；围绕……展开||spin,turn,center on
reward|回报；奖励；奖赏||payoff,prize,credit
rhetoric|修辞；华而不实的口号|口号，空谈，说辞|speech,oratory,spin
rhythm|节奏；韵律||beat,flow,cadence
rich|丰富的；富裕的；肥沃的||wealthy,full,abundant
rid|摆脱；清除（get rid of）||clear,free,remove
riddle|谜题；布满（riddled with）||puzzle,mystery,filled
ride|骑；乘；顺应驾驭||travel,mount,go with
ridge|山脊；隆起||crest,spine,edge
ridicule|嘲笑；奚落||mock,tease,scorn
ridiculous|荒谬的；可笑的||absurd,silly,wild
rife|充斥的；盛行的||widespread,full of
rift|裂痕；分歧||split,gap,break
rig|操纵（选举/市场）；装备|暗中操控，做手脚|fix,manipulate,gear
right|正确的；权利；右边；正好||correct,claim,just
righteous|正义的；正当的||just,moral,fair
rightly|正确地；不无道理地||justly,fairly,properly
rigid|僵硬的；死板的；严格的||stiff,strict,fixed
rigor|严谨；严酷||strictness,precision
rigorous|严谨的；严苛的||strict,thorough,exact
rim|边缘；轮圈||edge,border,brim
ring|环；按铃；听起来像；团伙||circle,sound,gang
riot|骚乱；缤纷绚烂||uproar,unrest,burst
rip|撕裂；猛拉||tear,split,slash
ripe|成熟的；时机成熟的||mature,ready,developed
ripen|成熟；酝酿成熟||mature,grow ready
ripple|涟漪；波及扩散||wave,spread,echo
rise|上升；兴起；起源||grow,climb,emerge
risk|风险；冒……风险||hazard,chance,danger
risky|有风险的；冒险的||unsafe,chancy,bold
rite|仪式；惯例||ritual,ceremony
ritual|仪式；例行公事||rite,routine,custom
rival|对手；匹敌；竞争||competitor,match,vie
river|河流||stream,waterway
road|道路；途径||way,path,route
roam|漫游；徘徊||wander,rove,drift
roar|轰鸣；咆哮||boom,shout,growl
rob|抢劫；剥夺（rob of）||steal,deprive,strip
robust|稳健的；强健的；有力的||strong,sturdy,healthy
rock|岩石；摇晃；震撼||stone,shake,sway
rocket|火箭；飙升||soar,shoot up,missile
rod|杆；棒||stick,bar,pole
rogue|流氓；脱离常规的||outlaw,unruly,wild
role|角色；作用||part,function,duty
roll|滚动；名册；推行（roll out）||turn,list,launch
romance|浪漫；传奇||love,charm,tale
romantic|浪漫的；不切实际的||idealistic,dreamy
roof|屋顶；上限||top,ceiling,cover
room|房间；空间；余地|余地，空间|space,margin,chamber
root|根源；扎根；根||origin,base,source
rope|绳索；捆绑||cord,line,tie
rose|玫瑰；上升（rise过去式）||flower,climbed
roster|名册；花名册||list,roll,lineup
rot|腐烂；衰败||decay,spoil,go bad
rotate|旋转；轮换||spin,turn,take turns
rotten|腐烂的；糟糕的||decayed,corrupt,bad
rough|粗糙的；粗略的；艰难的||uneven,approx,tough
roughly|大致；粗略地||about,nearly,around
round|圆的；一轮；大约；绕过||circle,stage,approx
rouse|唤醒；激起||wake,stir,arouse
route|路线；途径；发送||path,way,course
routine|常规；惯例；日常的||habit,normal,regular
routinely|惯常地；例行地||regularly,usually
rove|流浪；漂泊||roam,wander
row|一排；划船；激烈争吵|争执，吵闹|line,dispute,paddle
royal|皇家的；盛大的||regal,kingly,grand
rub|摩擦；难点症结||scrape,brush,catch
rubbish|垃圾；废话||trash,nonsense
rubble|瓦砾；碎石||debris,ruins
rude|粗鲁的；粗陋的||impolite,rough,crude
rudimentary|基本的；原始未成熟的||basic,early,raw
rue|后悔；懊恼||regret,lament
rugged|崎岖的；粗犷耐用的||rough,tough,sturdy
ruin|毁灭；废墟；破产||wreck,destroy,remains
rule|规则；统治；裁定||law,govern,decide
ruler|统治者；尺子||leader,measure
rumble|隆隆作响；低沉动荡||roar,growl,stir
rumor|谣言；传闻||gossip,talk,whisper
run|运行；经营；参选；连续|经营，运转；持续|operate,manage,race,flow
rupture|破裂；决裂||break,burst,split
rural|乡村的；农村的||country,farm,rustic
rush|冲；催促；匆忙||hurry,dash,surge
rust|生锈；退化荒废||corrode,decay,fade
ruthless|无情的；残酷的||cruel,merciless,harsh
sabotage|蓄意破坏；拆台||wreck,undermine,ruin
sack|麻袋；解雇；洗劫||bag,fire,loot
sacred|神圣的；不可侵犯的||holy,revered,precious
sacrifice|牺牲；舍弃||give up,loss,offering
sad|悲伤的；可悲的||unhappy,grim,sorry
saddle|马鞍；使背负（saddle with）||burden,load,seat
safe|安全的；稳妥的；保险箱||secure,harmless,vault
safeguard|保障措施；保护；捍卫||protect,shield,guard
safety|安全；保险||security,protection
sag|下垂；萎靡下跌||droop,slump,dip
sage|智者；睿智的||wise person,prudent
sail|航行；轻松通过||cruise,glide,voyage
saint|圣人；品格高尚者||holy one,angel
sake|缘故；利益（for the sake of）||benefit,purpose
salary|薪水；年薪||pay,wages,income
sale|销售；拍卖；降价||selling,deal,market
salient|显著的；突出的||key,notable,striking
salt|盐；增添风趣||season,mineral
salute|致敬；敬礼||hail,honor,greet
salvage|打捞；挽救；抢救||save,rescue,recover
salvation|拯救；救星||rescue,saving,hope
same|相同的；同一的||identical,alike,equal
sample|样本；抽样；品尝||example,test,taste
sanction|制裁；批准认可|（一词两面）批准；制裁|penalty,approve,ban
sanctuary|避难所；自然保护区||haven,refuge,reserve
sand|沙子；打磨||grit,polish
sane|神志清醒的；明智的||rational,sound,wise
sanitation|卫生设施；清洁||hygiene,cleanliness
sanity|理智；神志正常||reason,sound mind
sap|汁液；逐渐消耗（精力）||drain,weaken,vitality
sapling|树苗；幼树||young tree
sarcasm|讽刺；挖苦||irony,mockery,bite
satellite|卫星；附属国||orbiter,offshoot
satire|讽刺文学；讥讽||parody,mockery,wit
satisfaction|满足；满意；偿还||contentment,fulfillment
satisfy|满足；使满意；达到标准||meet,please,fulfill
saturate|使饱和；浸透；充斥||soak,fill,flood
savage|野蛮的；猛烈的；抨击||fierce,brutal,attack
savanna|稀树草原||grassland,plain
save|挽救；节省；除……之外||rescue,keep,except
savor|细细品味；享受||enjoy,relish,taste
savvy|精明懂行的；悟性||smart,shrewd,know-how
say|说；发言权；比如说||speak,voice,suppose
scale|规模；尺度；天平；攀登|按比例调整；攀登|size,level,climb,ratio
scam|骗局；诈骗||fraud,hoax,con
scan|扫描；浏览；细看||search,skim,read
scandal|丑闻；公愤||disgrace,shame,affair
scant|贫乏的；不足的；微少的||scarce,thin,barely enough
scar|伤疤；留下创伤||mark,wound,damage
scarce|稀缺的；罕见的||rare,short,limited
scarcely|几乎不；简直不||barely,hardly,rarely
scarcity|稀缺；短缺||shortage,lack,dearth
scare|惊吓；恐慌||frighten,alarm,panic
scatter|散落；驱散；分散||spread,disperse,strew
scenario|设想情景；方案||situation,case,script
scene|场景；现场；局面||view,site,setting
scenery|风景；布景||landscape,view
scent|气味；线索||smell,aroma,trail
schedule|日程表；安排；预定||plan,timetable,set
scheme|方案；阴谋；体系||plan,plot,system
scholar|学者；奖学金获得者||academic,thinker
scholarly|学术的；博学的||academic,learned
scholarship|奖学金；学术研究||grant,learning,study
school|学校；学派；训练|学派；群（鱼群）|academy,group,train
science|科学；理科||study,knowledge
scientific|科学的；严谨的||systematic,tested
scientist|科学家||researcher,expert
scoff|嘲笑；嗤之以鼻||mock,sneer,deride
scold|责骂；斥责||rebuke,chide,blame
scoop|勺；独家新闻；抢先报道||spoon,exclusive,dig
scope|范围；视野；余地||range,reach,room
scorch|烤焦；痛斥||burn,char,blast
score|分数；乐谱；二十；赢得||points,mark,gain
scorn|轻蔑；鄙视||contempt,disdain,mock
scour|彻底搜寻；擦洗||search,scrub,comb
scout|侦察员；物色发掘||search,lookout,spot
scramble|争抢；攀爬；扰乱||rush,struggle,mix up
scrap|碎片；废料；废弃取消|取消，放弃|bit,junk,discard,drop
scrape|刮擦；勉强凑够||scratch,rub,barely get
scratch|抓痕；擦伤；从零开始||scrape,mark,start fresh
scream|尖叫；呼啸||yell,shriek,cry
screen|屏幕；筛选；遮蔽|筛查，甄别|display,filter,shield
screw|螺丝；拧紧；搞砸||bolt,twist,mess up
script|剧本；手稿；脚本||text,writing,code
scroll|卷轴；滚动浏览||roll,move,scan
scrub|擦洗；取消||wash,clean,cancel
scruple|顾忌；良心不安||doubt,qualm,hesitation
scrutinize|仔细审查；细察||examine,inspect,check
scrutiny|严密审视；审查||close check,review
sculpt|雕刻；塑造||carve,shape,mold
scurry|急匆匆跑过||hurry,rush,dash
sea|海洋；大量||ocean,mass,vastness
seal|封口；印章；确定；海豹||close,stamp,confirm
seam|接缝；矿层||joint,line,layer
seamless|无缝的；顺畅衔接的||smooth,unbroken
search|搜寻；探求||look for,seek,hunt
season|季节；旺季；调味；历练||period,spice,mature
seat|座位；所在地；席位；容纳||chair,center,place
seclude|使隔绝；隐居||isolate,hide,shut away
second|第二；秒；支持附议|附议，赞同；次要的|next,back up,support
secondary|次要的；中学的；间接的||minor,side,lesser
secret|秘密；诀窍；秘密的||hidden,private,key
secretary|秘书；部长||aide,minister,clerk
sect|教派；派系||faction,group,cult
section|部分；板块；章节||part,segment,area
sector|行业；部门；扇区||industry,field,part
secular|世俗的；非宗教的||worldly,civic,non-religious
secure|安全的；确保；获得；固定|设法获得，确保|safe,get,lock,ensure
security|安全；保障；证券||safety,guard,bond
sedate|镇静的；沉稳的||calm,quiet,steady
sediment|沉淀物；沉积||deposit,silt,layer
seduce|诱惑；吸引||tempt,lure,charm
see|看见；明白；确保；拜访||view,grasp,ensure
seed|种子；根源；播下||origin,grain,plant
seek|寻求；试图；探索||look for,try,pursue
seem|似乎；好像||appear,look,sound
seemingly|表面上；似乎||apparently,on surface
seep|渗漏；慢慢渗透||leak,ooze,soak in
segment|片段；细分市场；分割||part,slice,divide
segregate|隔离；分离||separate,isolate,divide
seize|抓住；夺取；领会||grab,take,capture
seldom|很少；难得||rarely,hardly ever
select|挑选；精选的||choose,pick,elite
selection|选择；精选集||choice,pick,range
selective|有选择性的；挑剔的||choosy,targeted
self|自我；自身||ego,one's own
selfish|自私的||self-centered,greedy
sell|出售；说服接受||trade,market,convince
semblance|表象；些许相似||appearance,trace
semester|学期||term,session
semi|半；部分||half,partly
semiconductor|半导体；芯片||chip,microchip
seminar|研讨会||workshop,class
senate|参议院；评议会||upper house,council
send|发送；派遣；使陷入||dispatch,ship,drive
senior|年长的；高级的；前辈||older,higher,veteran
sensation|感受；轰动；轰动事件||feeling,stir,hit
sense|感觉；意义；判断力；察觉||feeling,meaning,grasp
sensible|明智的；合情合理的||wise,practical,sound
sensitive|敏感的；体贴的；机密的||touchy,keen,delicate
sensor|传感器||detector,gauge
sentence|句子；宣判；刑期|判刑，宣判|line,verdict,punish
sentiment|情绪；看法；感伤||feeling,view,mood
separate|分开的；分离；区分||distinct,split,divide
sequel|续集；后续影响||follow-up,aftermath
sequence|顺序；序列；连续镜头||order,series,chain
sequester|封存；隔离；扣押||lock away,isolate,store
serene|宁静的；安详的||calm,peaceful,still
series|系列；连续剧||set,chain,sequence
serious|严肃的；严重的；认真的||grave,severe,earnest
sermon|布道；说教||lecture,preach
servant|仆人；公仆||helper,aide
serve|服务；充当；端上；服役||act as,help,work for
service|服务；部门；检修||help,agency,care
session|会议；一段时间；开庭||meeting,period,term
set|放置；设定；一套；固定的||place,fix,group,ready
setback|挫折；倒退||snag,blow,delay
settle|解决；定居；沉淀；结清||resolve,stay,calm,pay
settlement|解决协议；定居点；结算||deal,colony,payout
seven|七||number seven
several|几个；各自的||some,a few,distinct
severe|严峻的；严厉的；剧烈的||harsh,strict,grave
sew|缝合||stitch,mend
sex|性别；性||gender
shabby|破旧的；卑鄙的||worn,poor,mean
shackle|脚镣；束缚||chain,bind,limit
shade|阴凉；色调；细微差别||shadow,tint,nuance
shadow|阴影；暗中跟随；蒙上阴影||shade,trail,darken
shaft|轴；竖井；光线||pole,beam,tunnel
shake|摇晃；动摇；震惊||tremble,rock,unsettle
shallow|浅的；肤浅的||thin,surface,simple
sham|虚假的；假货；伪装||fake,fraud,phony
shame|羞耻；遗憾之事||guilt,pity,disgrace
shape|形状；塑造；状况||form,mold,condition
share|份额；股份；分享；分担||part,stock,divide
shareholder|股东||stockholder,investor
sharp|锋利的；急剧的；敏锐的||keen,steep,clear
shatter|粉碎；破灭||smash,break,ruin
shave|剃；略微削减||trim,cut slightly
shed|脱落；摆脱；流出；棚屋|摆脱，散发，阐明（shed light）|drop,cast off,give off
sheer|纯粹的；陡峭的；极薄的||pure,utter,steep
sheet|纸张；床单；薄片||page,layer,pane
shelf|架子；搁置||rack,ledge
shell|外壳；炮弹；剥壳||casing,husk,hull
shelter|庇护所；遮蔽；庇护||refuge,shield,protect
shelve|搁置；把……放上架子||postpone,put aside
shepherd|牧羊人；悉心引导||guide,steer,tend
shield|盾牌；保护；遮挡||guard,protect,cover
shift|转移；转变；轮班||move,change,turn
shimmer|微光闪烁||glimmer,shine
shine|闪耀；出类拔萃||glow,excel,brighten
ship|船；运送；发货||vessel,send,transport
shipping|航运；运送||freight,sea trade
shirk|逃避（责任/工作）||dodge,avoid,evade
shiver|颤抖；发抖||shake,tremble
shock|震惊；冲击；休克||jolt,stun,blow
shoe|鞋||footwear
shoot|射击；拍摄；急剧蹿升||fire,film,surge
shop|商店；购物；选购||store,buy,browse
shore|海岸；支撑（shore up）||coast,prop up,support
short|短的；短缺的；简略的||brief,lacking,low
shortage|短缺；不足||lack,scarcity,gap
shortcoming|缺点；短处||flaw,weakness,fault
shortcut|捷径；省事办法||quick way,bypass
shorten|缩短；削减||cut,trim,abridge
shortly|不久；简短地||soon,briefly
shortsighted|短视的；近视的||myopic,narrow,unwise
shot|射击；尝试；镜头；注射||try,chance,view
should|应当；可能||ought to,must
shoulder|肩膀；承担（责任）|肩负，承担|bear,take on,carry
shout|喊叫；呼喊||yell,call,cry
shove|猛推；挤||push,thrust,jostle
show|展示；表明；演出||display,prove,reveal
shower|阵雨；淋浴；大量给予||rain,flood,pour
shred|碎片；撕碎；一丝||scrap,tear,bit
shrewd|精明的；敏锐的||sharp,smart,canny
shriek|尖叫||scream,yell
shrill|尖锐刺耳的||sharp,piercing
shrink|收缩；萎缩；退缩||contract,lessen,pull back
shroud|裹尸布；笼罩掩盖||cover,cloak,hide
shrug|耸肩；不以为然||dismiss,ignore
shudder|战栗；毛骨悚然||shiver,tremble
shuffle|洗牌；改组；拖步走||mix,reshuffle,shift
shun|刻意避开；回避||avoid,dodge,steer clear
shut|关闭；合上||close,lock,block
shuttle|往返穿梭；班车||ferry,go back and forth
shy|害羞的；畏缩的；不足的||timid,wary,short of
sibling|兄弟姐妹||brother or sister
sick|生病的；厌倦的||ill,tired of
side|侧面；一方；支持（side with）||edge,party,back
sideline|场外；把……边缘化||margin,bench,push aside
sidestep|回避；绕开||avoid,dodge,evade
sideways|向侧面；横着||laterally,askew
siege|围攻；持续围困||blockade,pressure
sift|筛查；细加甄别||filter,sort,examine
sigh|叹息||exhale,lament
sight|视力；景象；视野||view,vision,scene
sign|标志；迹象；签署||mark,clue,endorse
signal|信号；预示；显著的||cue,sign,indicate
signature|签名；标志性特征||mark,stamp,hallmark
significance|重要性；意义||weight,meaning,value
significant|显著的；重大的；意味深长的||major,marked,notable
signify|意味着；表明||mean,denote,show
silence|沉默；寂静；使噤声||quiet,hush,mute
silent|沉默的；无声的||quiet,mute,still
silicon|硅；芯片产业||chip material
silk|丝绸；顺滑||smooth fabric
silly|愚蠢的；可笑的||foolish,absurd,daft
silver|银；银色的||metal,gray-white
similar|相似的；类似的||alike,close,comparable
similarity|相似处||likeness,parallel
simple|简单的；朴素的；单纯的||easy,plain,basic
simplify|简化||make easy,streamline
simply|仅仅；简直；简单地||merely,just,plainly
simulate|模拟；假装||imitate,model,copy
simultaneous|同时发生的||at once,concurrent
sin|罪过；过失||wrong,fault,offense
since|自从；既然；因为||because,as,from then
sincere|真诚的；诚挚的||honest,true,genuine
sing|唱歌；歌颂||chant,praise
single|单一的；单身的；挑出||one,sole,pick out
singular|非凡的；单数的；奇特的||unique,rare,single
sinister|险恶的；不祥的||dark,evil,ominous
sink|下沉；降低；碳汇（carbon sink）|吸收库，汇；陷入|drop,fall,absorber
sip|小口啜饮||drink slowly,taste
site|地点；网站；选址||place,spot,locate
situate|坐落于；安置||place,locate,set
situation|局势；处境；位置||state,setting,case
six|六||number six
size|尺寸；规模；估量||scale,extent,gauge
skate|滑冰；轻巧掠过||glide,skim
skeleton|骨架；纲要框架||frame,outline,bones
skeptic|怀疑论者||doubter,questioner
skeptical|持怀疑态度的；不轻信的||doubtful,questioning
skepticism|怀疑态度；审慎质疑||doubt,disbelief
sketch|素描；简述；草图||outline,draft,draw
skew|使偏向；歪曲；倾斜||bias,tilt,slant
skewed|偏向的；失衡的||biased,tilted,uneven
ski|滑雪||glide on snow
skill|技能；技艺||ability,craft,knack
skilled|熟练的；有技能的||able,expert,trained
skim|掠过；浏览；撇去||scan,glide,strip
skin|皮肤；外皮；剥皮||hide,peel,surface
skip|跳过；略过；轻跳||omit,pass over,hop
skirmish|小规模冲突||clash,scuffle
skirt|裙子；绕过回避|绕开，避而不谈|border,evade,edge
sky|天空||air,heavens
skyrocket|飙升；猛涨||soar,surge,leap
slab|厚板；大片||block,slice,plate
slack|松弛的；余量；萧条的|富余空间；懈怠|loose,spare,slow,idle
slam|猛关；猛烈抨击||shut hard,criticize
slander|诽谤；中伤||defame,smear,malign
slang|俚语；行话||informal speech
slant|倾斜；偏向；视角||tilt,bias,angle
slap|掌掴；草率加上||hit,smack,impose
slash|大幅削减；猛砍||cut deeply,trim,slice
slate|石板；候选名单；预定||list,plan,schedule
slaughter|屠杀；惨败||massacre,kill,carnage
slave|奴隶；苦干||servant,toil,captive
slay|杀死；彻底征服||kill,destroy,impress
sleek|光滑的；时髦利落的||smooth,glossy,trim
sleep|睡眠；休眠||rest,slumber,doze
slender|苗条的；微薄的||slim,thin,slight
slice|薄片；份额；切分||piece,share,cut
slick|圆滑的；巧妙的；油滑的||smooth,clever,glossy
slide|滑动；下滑；幻灯片||slip,drop,glide
slight|轻微的；冷落轻视|轻慢，怠慢|small,minor,snub
slim|苗条的；微小的（机会）||thin,slight,small
sling|吊带；抛掷||throw,toss,hang
slip|滑动；失误；悄然溜走||slide,error,sneak
slippery|滑的；棘手难抓的||slick,tricky,evasive
slit|狭缝；切开||slot,cut,split
slogan|口号；标语||motto,catchphrase
slope|斜坡；倾斜||slant,incline,hill
slot|狭槽；时段；位置||space,niche,opening
slouch|懒散站姿；懈怠||slump,droop
slow|缓慢的；减缓；迟钝的||gradual,delay,dull
sluggish|迟缓的；低迷的||slow,inert,dull
slum|贫民窟||poor district
slumber|沉睡；蛰伏||sleep,rest,doze
slump|暴跌；经济低迷；瘫坐||drop,downturn,sag
slur|含糊不清；诋毁||blur,insult,smear
sly|狡猾的；偷偷摸摸的||crafty,cunning,sneaky
smack|拍打；带有……意味||hit,hint of,taste of
small|小的；少量的；微小的||little,minor,tiny
smart|聪明的；智能的；时髦的；刺痛||clever,bright,sting
smartphone|智能手机||mobile phone,handset
smash|粉碎；猛撞；大获成功||shatter,crash,hit
smear|涂抹；抹黑诽谤||stain,slander,blur
smell|气味；嗅出；散发||scent,odor,detect
smile|微笑；眷顾||grin,beam,favor
smog|雾霾||haze,smoke fog
smoke|烟；抽烟；熏||fume,vapor
smokestack|烟囱；传统重工业||chimney,factory
smooth|光滑的；顺畅的；缓和||even,easy,calm
smother|窒息；扼杀；掩盖||stifle,choke,cover
smuggle|走私；偷运||sneak,traffic
snack|零食||light bite
snag|小障碍；暗礁；意外抓获||hitch,catch,problem
snake|蛇；蜿蜒前行||serpent,wind
snap|折断；猛咬；仓促的；快照||break,quick,photo
snare|陷阱；诱捕||trap,catch,lure
snatch|夺取；抓紧（机会）||grab,seize,take
sneak|偷偷溜走；暗中做||creep,slip,hide
sneer|冷笑；嘲讽||scorn,mock,scoff
sniff|嗅；嗤之以鼻||smell,scent,scoff
snippet|片段；一小段||clip,bit,excerpt
snob|势利小人||elitist
snooze|小睡||nap,doze
snub|冷落；怠慢||slight,ignore,rebuff
soak|浸泡；吸收||wet,absorb,steep
soar|飙升；高飞||surge,rise fast,fly
sober|清醒的；冷静的；朴素的||calm,serious,plain
so-called|所谓的||named,alleged
social|社会的；社交的||public,civic,group
society|社会；社团；协会||public,community,club
sociologist|社会学家||social scientist
sociology|社会学||society study
socket|插座；接口||outlet,slot
soft|柔软的；温和的；疲软的||mild,gentle,weak
soften|缓和；软化；减轻||ease,calm,melt
software|软件||program,code,app
soil|土壤；土地；弄脏||earth,ground,stain
solace|慰藉；安慰||comfort,relief
solar|太阳的；太阳能的||sun-powered,sun
soldier|士兵；坚持奋斗||troop,fighter
sole|唯一的；单独的；鞋底||only,single,lone
solely|仅仅；单纯地||only,purely,exclusively
solemn|庄严的；严肃的||grave,serious,formal
solicit|恳求；征求；招揽||seek,ask for,request
solid|坚实的；固体的；可靠的||firm,strong,sound
solidarity|团结一致||unity,fellowship
solidify|巩固；凝固||harden,strengthen,fix
solitary|独处的；偏僻的；唯一的||alone,lone,single
solitude|独处；幽静||aloneness,quiet,peace
solo|独自的；独奏||alone,single
soluble|可溶的；可解决的||solvable,dissolvable
solution|解决方案；溶液||answer,fix,remedy
solve|解决；解答||fix,crack,resolve
solvent|有偿付能力的；溶剂||able to pay,sound
somber|阴沉的；严肃忧郁的||grim,dark,grave
some|一些；大约；某个||a few,part,certain
somehow|以某种方式；不知怎么||in some way
something|某事；重要事物||thing,matter
sometime|某个时候；从前的||once,former
sometimes|有时；偶尔||now and then,at times
somewhat|有点；在某种程度上||partly,slightly,rather
somewhere|在某处；大约||some place,roughly
son|儿子||male child
song|歌曲||tune,melody
soon|很快；不久||shortly,early
soothe|安抚；缓解||calm,ease,comfort
sophisticated|精密复杂的；老练的；高雅的||complex,refined,smart
sore|酸痛的；恼火的；严重的||painful,hurt,tender
sorrow|悲伤；哀痛||grief,sadness
sorry|抱歉的；遗憾的；糟糕的||regretful,sad,poor
sort|种类；分类；整理||type,kind,arrange
soul|灵魂；精髓；人||spirit,heart,essence
sound|声音；健全稳妥的；听起来|稳健可靠的；合理的|noise,valid,solid,seem
soup|汤；困境||broth,mess
sour|酸的；恶化变质；乖戾的||tart,spoil,bitter
source|来源；源头；消息人士||origin,root,supply
sourcing|采购；寻找货源||procurement,buying
south|南方||southern
sovereign|主权的；至高无上的；君主||independent,supreme
sow|播种；埋下（祸根/怀疑）||plant,spread,spark
space|空间；太空；间隔||room,gap,cosmos
spacious|宽敞的；广阔的||roomy,wide,broad
span|跨度；跨越；持续||bridge,stretch,range
spare|备用的；多余的；抽出；饶恕|富余的；省去|extra,free,save,give
spark|火花；引发；激发||trigger,ignite,flash
sparkle|闪耀；焕发光彩||glitter,shine
sparse|稀疏的；稀少的||thin,scant,scattered
spatial|空间的||space-related
spawn|引发；催生；产卵||generate,breed,cause
speak|说话；表明；代表发言||talk,voice,express
spear|矛；带头引领（spearhead）||lance,lead
special|特别的；专门的||unique,specific,key
specialist|专家；专科医生||expert,pro
specialize|专攻；专门从事||focus on,major in
species|物种；种类||kind,breed,sort
specific|具体的；特定的；明确的||exact,clear,particular
specify|明确指出；详述||state,name,detail
specimen|样本；标本||sample,example
spectacle|奇观；盛大场面||sight,show,display
spectacular|壮观的；惊人的||stunning,grand,bold
spectator|旁观者；观众||viewer,onlooker
spectrum|光谱；广泛范围||range,scale,span
speculate|推测；投机||guess,bet,theorize
speculation|推测；投机||guess,theory,gamble
speech|演讲；言语；说话能力||talk,address,voice
speed|速度；加速||pace,rate,hasten
spell|拼写；一段时间；招致|招致（灾难）；一阵|mean,bring,period,charm
spend|花费；消耗；度过||pay,use up,pass
sphere|领域；球体；范围||realm,globe,field
spice|香料；增添趣味||flavor,liven up
spike|尖峰；猛增；骤升||surge,peak,shoot up
spill|溢出；倾泻；泄露||overflow,pour,leak
spin|旋转；刻意渲染；纺纱|舆论粉饰，倾向解读|turn,twist,slant
spine|脊柱；骨干；书脊||backbone,core
spiral|螺旋；急剧攀升/恶化||coil,soar,plunge
spirit|精神；情绪；实质||soul,mood,essence
spite|恶意；尽管（in spite of）||malice,grudge,despite
splash|飞溅；轰动亮相||spray,make a stir
splendid|极好的；辉煌的||grand,superb,bright
split|分裂；分割；分歧||divide,break,rift
spoil|破坏；宠坏；变质||ruin,mar,rot
spokesperson|发言人||representative,voice
sponsor|赞助商；发起；主办||backer,fund,support
spontaneous|自发的；自然的||natural,unplanned
sporadic|零星的；偶发的||scattered,occasional
sport|运动；炫耀穿戴||game,wear,display
spot|地点；斑点；发现认出|发现，察觉|place,mark,notice,find
spotlight|聚光灯；聚焦关注||focus,highlight
spouse|配偶||husband or wife
sprawl|杂乱蔓延；摊开||spread out,stretch
spray|喷雾；喷洒||mist,shower,scatter
spread|传播；蔓延；扩散；差距||extend,scatter,gap
spring|春天；泉水；弹跳；起源于|源自，突然涌现|leap,stem from,source
sprint|冲刺；短跑||dash,race,rush
sprout|发芽；涌现||grow,emerge,shoot up
spur|刺激；激励；促使||prompt,drive,boost
spurious|虚假的；伪造的||false,fake,bogus
spurn|断然拒绝；轻蔑回绝||reject,scorn,turn down
spy|间谍；暗中发现||agent,spot,watch
squad|小队；班组||team,unit,group
squander|挥霍；浪费||waste,throw away
square|广场；正方形；平方；结清|与……一致；清偿|plaza,match,settle
squash|压扁；镇压；制止||crush,quash,suppress
squeeze|挤压；压榨；紧缩||press,pinch,crunch
stab|刺；尝试||pierce,thrust,try
stability|稳定性；稳固||steadiness,balance
stabilize|稳定；使稳固||steady,balance,fix
stable|稳定的；稳固的；马厩||steady,firm,sound
stack|一叠；堆放；操纵||pile,heap,load
stadium|体育场||arena,field
staff|全体员工；职员；配备人员||crew,workers,man
stage|阶段；舞台；筹划上演|筹办，上演|phase,step,mount,scene
stagger|蹒跚；使震惊；错开安排||reel,shock,space out
stagnant|停滞的；不流动的||still,sluggish,flat
stagnate|停滞不前||stall,stand still
stain|污渍；玷污||spot,taint,mar
stair|楼梯；阶梯||step,flight
stake|股份；利害关系；赌注|攸关利益，风险筹码|share,risk,claim,bet
stale|陈腐的；不新鲜的||old,flat,tired
stalemate|僵局；对峙||deadlock,impasse
stalk|茎；悄悄跟踪；肆虐||stem,trail,haunt
stall|摊位；拖延；停转||booth,delay,halt
stamina|耐力；持久力||endurance,strength
stamp|印章；邮票；铭刻；镇压||mark,seal,crush
stance|立场；姿态||position,view,posture
stand|站立；忍受；立场；林分|立场观点；经受住|bear,stance,group,endure
standard|标准；规范；常规的||norm,level,usual
standardize|标准化||normalize,make uniform
standpoint|立场；观点||viewpoint,angle
standstill|停顿；停滞||halt,deadlock,stop
staple|主要商品；主食；订书钉||basic,main,core
star|星星；明星；主演||celebrity,lead,shine
stare|凝视；盯着看||gaze,look hard
stark|鲜明的；严酷的；赤裸的||sharp,harsh,plain
start|开始；启动；惊跳||begin,launch,jump
startle|使吃惊；惊吓||surprise,shock,alarm
starve|挨饿；极度缺乏||hunger,deprive,lack
state|国家；州；状态；陈述||nation,condition,say
statement|声明；陈述；账单||remark,report,claim
static|静态的；静止的；静电干扰||still,fixed,unchanging
station|车站；岗位；驻扎||post,base,place
stationary|静止的；固定的||still,fixed,parked
statistic|统计数据||figure,number,data
statistical|统计学的；统计的||data-based,numerical
statue|雕像||sculpture,figure
stature|声望；身材高度||status,height,standing
status|地位；状态；现状||rank,state,standing
statute|成文法；法规||law,act,rule
staunch|坚定的；忠实的||loyal,firm,strong
stay|停留；保持；暂缓||remain,keep,halt
steadfast|坚定不移的||firm,steady,loyal
steady|稳定的；稳步的；使稳定||stable,firm,even
steal|偷窃；悄悄移动||rob,take,sneak
steam|蒸汽；势头动力||vapor,energy,drive
steel|钢铁；使下定决心||iron,brace,harden
steep|陡峭的；急剧的；高昂的||sharp,high,sheer
steer|驾驶；引导；避开||guide,direct,drive
stem|茎；起源于（stem from）；遏制|遏制，阻挡；源自|originate,curb,stalk
step|步骤；步伐；迈步||move,stage,stride
stereotype|刻板印象；定型||cliche,fixed label
sterile|贫瘠的；无菌的；无成果的||barren,clean,empty
stern|严厉的；严峻的；船尾||strict,harsh,grim
steward|守护者；管理者||caretaker,keeper
stewardship|审慎守护；治理责任||care,management
stick|木棍；坚持；粘贴；卡住||adhere,cling,jam
sticky|粘性的；棘手的||tricky,tacky,awkward
stiff|僵硬的；严厉的；激烈的||rigid,hard,tough
stifle|扼杀；压制；使窒息||suppress,choke,curb
stigma|污名；耻辱烙印||shame,mark,disgrace
still|仍然；静止的；更；平息||yet,quiet,calm,even
stimulate|刺激；激发；促进||spark,boost,spur
stimulus|刺激物；激励措施（复数 stimuli）||spur,boost,trigger
sting|刺痛；叮；圈套||prick,hurt,bite
stint|一段时期；吝啬||spell,term,skimp
stipulate|明确规定；约定||specify,require,set
stir|搅动；激起；轰动||mix,arouse,move
stitch|缝合；一针||sew,mend
stock|库存；股票；储备||supply,shares,store
stockpile|大量囤积；储备||hoard,store,supply
stomach|胃；忍受（负面事）|忍受，吞下|belly,endure,bear
stone|石头；宝石||rock,gem
stool|凳子||seat
stoop|弯腰；屈尊沦落||bend,lower oneself
stop|停止；阻止；站点||halt,cease,end
storage|存储；储藏||keeping,archive
store|商店；储存；储备||shop,keep,supply
storm|风暴；猛攻；怒斥||gale,crisis,assault
story|故事；报道；楼层||tale,account,level
stout|结实的；坚定的||sturdy,firm,bold
stove|炉子||heater,cooker
straight|笔直的；直接的；坦率的||direct,even,frank
straightforward|直截了当的；简单的||simple,plain,direct
strain|压力；张力；拉伤；品种||stress,stretch,effort
strand|股线；海滨；使滞留||thread,shore,trap
strange|奇怪的；陌生的||odd,unusual,foreign
stranger|陌生人；外行||outsider,unknown
strangle|扼杀；勒死；压制||choke,stifle,kill
strap|带子；捆扎||belt,bind,tie
strategic|战略性的；关键的||planned,key,tactical
strategy|战略；策略||plan,approach,tactic
stratum|阶层；地层（复数 strata）||layer,class,tier
straw|稻草；吸管；微末之物||stalk,bit
stray|偏离；走失；零星的||wander,drift,lost
streak|条纹；特质；连胜||stripe,trait,run
stream|溪流；流；涌动||flow,brook,current
streamline|精简；使高效流畅||simplify,trim,smooth
street|街道||road,avenue
strength|力量；优势；强度||power,asset,force
strengthen|加强；巩固||boost,fortify,build
strenuous|费力的；艰苦的||hard,arduous,tough
stress|压力；强调；重音||strain,emphasize,weight
stretch|伸展；延续；一段||extend,span,reach
strict|严格的；严密的；完全的||firm,rigorous,exact
strictly|严格地；纯粹地||firmly,solely,purely
stride|大步；步调；显著进展||step,pace,progress
strife|冲突；纷争||conflict,clash,struggle
strike|打击；罢工；给……印象；突然想到||hit,walkout,impress
striking|引人注目的；惊人的||notable,sharp,vivid
string|绳子；一连串||cord,series,chain
stringent|严格的；严苛的||strict,tight,tough
strip|剥离；脱去；条带||remove,peel,band
strive|努力；力争；奋斗||try hard,aim,push
stroke|中风；一击；轻抚；笔划||blow,touch,move
stroll|漫步；闲逛||walk,wander
strong|强壮的；强烈的；稳固的||firm,powerful,solid
structural|结构性的；体制的||systemic,basic,built-in
structure|结构；建筑；组织安排||framework,shape,build
struggle|挣扎；奋斗；艰难应对||fight,strive,battle
stubborn|固执的；顽固难消的||obstinate,firm,tough
student|学生；研究者||learner,pupil
studio|工作室；演播室||workshop,lab
study|研究；学习；书房||research,learn,examine
stuff|东西；塞满||things,material,pack
stumble|绊倒；失足；偶然发现||trip,slip,chance on
stump|树桩；难住||baffle,puzzle,stub
stun|使震惊；使目瞪口呆||shock,amaze,daze
stunning|惊人的；极美的||amazing,striking
stunt|特技；阻碍发育||feat,hinder,dwarf
sturdy|结实的；稳健的||strong,robust,tough
style|风格；文风；方式||manner,fashion,way
subdivide|细分||split further
subdue|制服；平息；克制||conquer,calm,soften
subject|主题；学科；易受影响的；受制于|易遭受的；受支配的|topic,exposed,governed
subjective|主观的；个人的||personal,biased
submerge|淹没；潜入水下||sink,flood,dip
submit|提交；屈服；主张||hand in,yield,argue
subordinate|从属的；下级||lower,junior,under
subscribe|认同（观点）；订阅|赞同，信奉（观点）|agree with,sign up
subsequent|随后的；后来的||following,later,next
subside|平息；消退；下沉||ease,drop,calm down
subsidiary|子公司；辅助的||branch,secondary
subsidize|补贴；资助||fund,back,support
subsidy|补贴；补助金||grant,aid,support
substance|物质；实质内容；主旨||matter,core,essence
substantial|可观的；实质性的；坚固的||large,major,real
substantiate|证实；佐证||prove,verify,back up
substantive|实质性的；独立的||real,meaningful,core
substitute|替代品；代替||replace,stand-in
subtle|微妙的；细微的；精巧的||slight,delicate,keen
subtract|减去；扣除||deduct,take away
suburb|郊区||outskirts
subvert|颠覆；暗中破坏||undermine,overturn
succeed|成功；继任；紧随||win,follow,replace
success|成功；成就||win,triumph,gain
successful|成功的||winning,effective
succession|连续；继承顺序||series,chain,line
successive|连续的；接连的||consecutive,in a row
successor|继承者；继任者||heir,next one
succumb|屈服；死于（succumb to）||yield,give in,fall to
such|如此的；这样的||like this,so
sudden|突然的；意外的||abrupt,quick,sharp
sue|起诉；控告||charge,take to court
suffer|遭受；经历；受损||endure,bear,hurt
suffice|足够；足以||be enough,do
sufficient|充足的；足够的||enough,ample,adequate
suffix|后缀；词尾||ending,tail
suffocate|窒息；闷死||choke,stifle
sugar|糖；美化||sweetener,coat
suggest|表明；暗示；建议||imply,propose,hint
suit|适合；套装；诉讼||fit,match,lawsuit
suitable|合适的；恰当的||fitting,proper,apt
suite|套房；一套组合||set,series,rooms
sum|总和；金额；概括||total,amount,summary
summarize|总结；概括||sum up,outline
summary|摘要；总结；即刻的||brief,recap,outline
summer|夏季||warm season
summit|峰会；顶峰||peak,top,top meeting
summon|召唤；鼓起；传唤||call,muster,gather
sun|太阳；阳光||star,sunlight
sunder|分裂；撕开||split,sever
sundry|杂项的；各种各样的||various,mixed
super|极好的；超级的||great,top,ultra
superb|极佳的；卓越的||excellent,fine,top
superficial|肤浅的；表面的||shallow,surface
superfluous|多余的；过剩的||excess,unneeded
superintendent|主管；监督人||director,overseer
superior|更优的；上级的||better,higher,top
supernatural|超自然的||unearthly,mystic
supersede|取代；替代||replace,take over
superstition|迷信||false belief,myth
supervise|监督；指导||oversee,watch,manage
supplant|取代；排挤掉||replace,oust,displace
supple|柔韧的；灵活的||flexible,lithe
supplement|补充；增刊||add to,extra,boost
supply|供应；供给；补给品||provide,stock,store
support|支持；支撑；养活||back,hold up,aid
suppose|假设；认为；料想||assume,guess,think
suppress|压制；抑制；隐瞒||curb,stifle,hold back
supreme|至高无上的；极度的||highest,top,ultimate
surcharge|附加费||extra fee,added cost
sure|确信的；一定的；稳妥的||certain,firm,safe
surely|无疑；肯定||certainly,truly
surface|表面；浮现；显露|浮出水面，显现|top,emerge,appear
surge|激增；涌动；浪潮||soar,wave,rush
surgeon|外科医生||operating doctor
surgery|外科手术||operation
surmise|推测；猜测||guess,infer,suppose
surmount|克服；越过||overcome,top,clear
surpass|超越；胜过||exceed,outdo,top
surplus|过剩；盈余；多余的||excess,extra,spare
surprise|惊讶；意外；突袭||shock,amaze,wonder
surrender|投降；放弃；交出||yield,give up,hand over
surround|包围；环绕||encircle,ring,enclose
surveillance|监控；监视||watching,tracking
survey|调查；测绘；审视||poll,study,view
survival|生存；存活||staying alive,endurance
survive|存活；挺过；比……活得久||outlive,endure,weather
susceptible|易受影响的；敏感的||vulnerable,prone,open
suspect|怀疑；嫌疑人；可疑的||doubt,mistrust,shady
suspend|暂停；悬挂；停职||pause,hang,halt
suspense|悬念；焦虑不安||tension,waiting
suspicion|怀疑；猜疑；一丝||doubt,distrust,hint
suspicious|可疑的；多疑的||doubtful,wary,shady
sustain|维系；支撑；遭受||keep up,support,bear
sustainable|可持续的；能长期维持的||viable,lasting,green
sustained|持久的；持续不断的||steady,ongoing,long
swallow|吞咽；轻信；忍受||gulp,accept,absorb
swamp|沼泽；淹没；使应接不暇||marsh,flood,overwhelm
swap|交换；互换||trade,switch,exchange
swarm|一大群；蜂拥||crowd,throng,flock
sway|摇摆；左右影响||swing,influence,lean
swear|发誓；咒骂||vow,pledge,promise
sweat|汗水；苦干；焦虑||toil,work hard,worry
sweep|横扫；席卷；清扫||brush,surge,spread
sweeping|广泛的；彻底的；笼统的||broad,wide,total
sweet|甜的；悦耳的；亲切的||sugary,kind,mild
swell|膨胀；增长；涌动||expand,grow,bulge
swift|迅速的；敏捷的||fast,quick,rapid
swiftly|迅速地；敏捷地||quickly,fast,rapidly
swim|游泳；晕眩；充斥||float,glide,spin
swindle|诈骗；骗取||cheat,scam,defraud
swing|摇摆；转向；大幅波动||sway,shift,turn
swirl|旋转；盘旋||spin,eddy,churn
switch|转换；开关||shift,change,swap
sword|剑；武力||blade,weapon
symbol|象征；符号||sign,emblem,mark
symbolic|象征性的||representative,token
symmetry|对称；均衡||balance,evenness
sympathetic|同情的；赞同的||caring,supportive
sympathy|同情；支持共鸣||pity,empathy,support
symphony|交响曲；和谐融合||harmony,orchestra
symptom|症状；征兆||sign,clue,marker
synchronize|同步；同时发生||sync,align,match
syndrome|综合征；典型并发状态||pattern,condition
synergy|协同效应||combined power
synonym|同义词；代名词||equivalent word
synonymous|同义的；等同于……的||equal to,linked with
synthesis|综合；合成||blend,union,mix
synthetic|合成的；人造的||artificial,man-made
system|体系；系统；制度||network,order,setup
systematic|系统的；有条理的||methodical,orderly
systemic|系统性的；体制性的||structural,deep,wide
table|桌子；表格；提交讨论或搁置|搁置；提出讨论|chart,postpone,put forward
tablet|药片；平板；碑牌||pill,pad,slab
taboo|禁忌；忌讳的||ban,forbidden
tacit|默许的；心照不宣的||unspoken,implied
tackle|着手处理；应对；拦截||handle,address,face
tact|圆滑；得体||diplomacy,grace
tactic|策略；手段||move,ploy,method
tag|标签；贴标；紧跟||label,mark,follow
tail|尾巴；尾部；尾随||end,rear,trail
tailor|裁缝；量身定制|定制，专门调整|adapt,customize,fit
taint|玷污；污染；败坏||spoil,stain,corrupt
take|拿；采取；花费；需要；理解||grab,adopt,need,view
tale|故事；传说||story,account
talent|才能；人才||skill,gift,ability
talk|交谈；演讲；谈判||speak,chat,address
tall|高的；夸大的||high,lofty,steep
tally|计数；吻合一致||count,score,match
tame|驯服；温和的；平淡的||subdue,mild,dull
tamper|篡改；胡乱摆弄||meddle,alter,rig
tandem|串联；协同并进||together,in pair
tangible|有形的；切实的||real,concrete,solid
tangle|缠结；纠纷；纠缠||knot,mess,complicate
tank|水箱；坦克；暴跌||container,plunge
tap|轻拍；水龙头；开发利用|发掘利用，接入|use,draw on,knock
tape|胶带；磁带；录制||band,record
target|目标；对象；瞄准||aim,goal,focus on
tariff|关税；价目表||duty,tax,rate
tarnish|玷污；使失去光泽||stain,harm,dim
task|任务；艰巨工作||job,duty,chore
taste|味道；品味；尝试||flavor,style,sample
tax|税；使劳累；考验|使承重，考验（耐力）|levy,strain,burden
taxpayer|纳税人||citizen,funder
teach|教；教导；使明白||instruct,train,show
team|团队；合作||group,crew,pair up
tear|眼泪；撕裂；疾驰||rip,split,drop
tease|取笑；梳理出||mock,jest,draw out
technical|技术的；专业的；严格意义上的||specialized,tech
technique|技巧；技术方法||method,skill,craft
technology|技术；科技||tech,tools,science
tedious|乏味冗长的||boring,dull,tiresome
teenager|青少年||youth,adolescent
teeter|摇摇欲坠；摇摆||wobble,sway,balance
telegraph|电报；预先流露||signal,wire,show
telephone|电话||phone,call
telescope|望远镜；缩短压缩||scope,condense
television|电视||TV,screen
tell|告诉；辨别；奏效显现|起明显作用，辨别|say,spot,show,count
telling|有力的；意味深长的||revealing,sharp,key
temper|脾气；缓和；调和|缓和，调和，使不过激|mood,soften,moderate
temperament|气质；性情||nature,character
temperate|温和的；有节制的||mild,moderate,calm
temperature|温度；体温||heat,level
temple|寺庙；太阳穴||shrine,sanctuary
tempo|节奏；速度||pace,rhythm,speed
temporal|时间的；世俗的||time-based,worldly
temporary|暂时的；临时的||brief,short-term
tempt|诱惑；吸引||lure,entice,draw
ten|十||number ten
tenable|站得住脚的；合理的||sound,valid,defensible
tenacious|顽强的；坚持不懈的||firm,persistent,tough
tenant|租户；房客||renter,occupant
tend|往往；倾向于；照料||incline,lean,care for
tendency|倾向；趋势||trend,lean,habit
tender|温柔的；嫩的；投标；提出||soft,kind,offer,bid
tense|紧张的；拉紧的；时态||tight,anxious,strained
tension|紧张局势；张力；矛盾||strain,stress,friction
tent|帐篷||shelter,camp
tentative|试探性的；暂定的||cautious,trial,unsure
tenuous|薄弱的；站不住脚的||weak,thin,flimsy
tenure|任期；终身教职||term,hold,stay
term|术语；期限；条款；称作|称作，命名为|word,period,call,rule
terminal|终点的；晚期的；航站楼||end,final,fatal
terminate|终止；结束||end,stop,halt
terrain|地形；领域||ground,landscape,field
terrestrial|陆生的；地球的||earthly,land-based
terrible|糟糕的；可怕的||awful,dreadful,bad
terrific|极好的；惊人的||great,superb,huge
terrify|使恐惧；惊吓||scare,horrify
territory|领土；领域||land,region,domain
terror|恐惧；恐怖||fear,dread,panic
terse|简短生硬的；精炼的||brief,short,curt
test|测试；检验；考验||check,trial,probe
testify|作证；证明||attest,confirm,prove
testimony|证词；证据||proof,evidence,account
text|文本；正文；发短信||writing,body,words
textbook|教科书；典范的||manual,classic,model
textile|纺织品||cloth,fabric
texture|质地；纹理；层次感||feel,grain,surface
than|比||compared to
thank|感谢||appreciate,credit
that|那个；那||which,this
thaw|融化；解冻缓和||melt,warm up,ease
theater|剧院；舞台；战区||stage,hall,arena
theft|偷窃；盗窃||stealing,robbery
theme|主题；主旨||topic,subject,motif
then|那时；然后；那么||next,at that time
theology|神学||study of faith
theoretical|理论上的；假设的||abstract,conceptual
theory|理论；学说；推测||model,idea,view
therapy|疗法；治疗||treatment,healing
there|那里；存在||in that place
thereby|从而；由此||thus,by that means
therefore|因此；所以||thus,hence,so
thermal|热的；保暖的||heat,warm
thesis|论点；论文||claim,essay,argument
thick|厚的；稠密的；浓的||dense,heavy,deep
thief|小偷；贼||robber,burglar
thin|薄的；稀疏的；单薄的||slim,weak,sparse
thing|事物；东西；情况||object,matter,item
think|思考；认为；想||ponder,believe,hold
third|第三；三分之一||next after second
thirst|口渴；渴望||craving,desire
thorough|彻底的；详尽的||complete,full,deep
though|虽然；尽管；不过||although,yet,still
thought|思想；想法；思考||idea,mind,view
thoughtful|深思熟虑的；体贴的||careful,kind,wise
thousand|千||ten hundred
thrash|痛打；激烈挣扎||beat,flail,whip
thread|线；思路脉络；线索||strand,theme,line
threat|威胁；隐患||danger,risk,menace
threaten|威胁；预示危险||menace,risk,warn
three|三||trio,triple
threshold|门槛；临界点；开端||limit,brink,entry
thrift|节俭；节约||frugality,saving
thrill|激动；兴奋；使振奋||excite,delight,rush
thrive|蓬勃发展；兴旺||flourish,prosper,grow
throat|喉咙||neck,gullet
throb|悸动；跳动||pulse,beat,pound
throne|王位；王权||seat,crown,rule
throng|人群；蜂拥||crowd,mass,pack
throttle|节流阀；扼杀限制||choke,curb,control
through|穿过；通过；自始至终||via,across,done
throughout|贯穿；遍及||all over,during
throw|抛掷；使陷入||toss,cast,hurl
thrust|推力；猛推；核心要旨||push,drive,core point
thumb|拇指；快速翻阅||digit,flip through
thump|重击；怦怦跳||hit,pound,beat
thunder|雷声；怒吼||roar,boom
thus|因此；如此||therefore,hence,so
thwart|挫败；阻挠||foil,block,stop
tick|滴答；勾选；瞬间||click,mark,moment
ticket|票；罚单；候选名单||pass,fine,slate
tide|潮汐；潮流趋势||wave,current,trend
tidy|整洁的；可观的||neat,clean,fair
tie|系；纽带；平局；关联||bind,link,draw
tier|层级；等级||level,rank,layer
tight|紧的；严密的；拮据的||firm,strict,scarce
tighten|收紧；加强||stiffen,curb,firm up
tile|瓦片；瓷砖||slab,square
till|直到；耕种；收银柜||until,plow,cash box
tilt|倾斜；偏向||lean,slant,skew
timber|木材；用材林||wood,lumber,trees
time|时间；时代；次数；计时||period,era,pace
timely|及时的；适时的||prompt,well-timed
timid|胆怯的；怯懦的||shy,fearful,meek
tin|锡；罐头||can,metal
tinge|一丝色调；略带（情绪）||tint,hint,trace
tinker|小修小补；随意摆弄||fiddle,tweak,patch
tint|色调；浅色||shade,hue,color
tiny|微小的；极小的||small,minute,mini
tip|尖端；小费；提示；倾倒||end,hint,lean,bonus
tire|疲倦；厌倦；轮胎||weary,bore,wheel
tissue|组织；纸巾；一套（谎言）||web,layer,fabric
titan|巨头；巨人||giant,colossus
title|标题；头衔；产权||name,heading,right
toast|吐司；祝酒致敬||bread,salute,cheer
today|今天；当今||now,present day
toe|脚趾；服从（toe the line）||follow,conform
together|一起；共同||jointly,as one
toil|苦干；辛劳||labor,work hard
token|象征；代币；敷衍的||symbol,sign,nominal
tolerance|耐受力；宽容；容差||endurance,acceptance
tolerant|宽容的；耐受的||open,accepting,patient
tolerate|容忍；经受；宽容||bear,put up with,allow
toll|代价；损耗；通行费|重大损失，代价|cost,damage,fee
tomb|坟墓||grave,vault
tomorrow|明天；未来||future,next day
ton|吨；大量||weight,lots
tone|语气；基调；音调；调和||mood,style,pitch
tongue|舌头；语言||speech,language
too|太；也||also,excessively
tool|工具；手段||device,means,aid
tooth|牙齿；齿状物||fang,cog
top|顶部；首席的；超过||peak,best,exceed
topic|话题；主题||subject,theme,issue
topple|推翻；倒塌||overthrow,fall,tumble
torch|火炬；纵火||flame,light,burn
torment|折磨；痛苦||agony,plague,hurt
tornado|龙卷风||twister,storm
torpedo|鱼雷；彻底毁掉||wreck,sink,ruin
torrent|洪流；迸发||flood,rush,stream
torture|折磨；曲解||torment,twist,pain
toss|抛；掷；辗转||throw,flip,cast
total|总计；彻底的；全部||whole,full,sum
totter|蹒跚；摇摇欲坠||wobble,stagger
touch|触碰；打动；略微；联系||feel,move,trace
tough|坚韧的；艰难的；严厉的||hard,strong,strict
tour|游览；巡回；任期||trip,visit,round
tournament|锦标赛||contest,match
tout|大力吹捧；兜售||promote,praise,push
tow|拖；牵引||pull,drag,haul
toward|朝向；趋向；对于||to,near,about
tower|塔；高耸；出类拔萃||soar,rise,loom
town|城镇；市民||city,borough
toxic|有毒的；有害的||poisonous,harmful
toy|玩具；随意摆弄||plaything,trifle
trace|追溯；痕迹；一丝||track,find,hint
track|轨道；追踪；路径||path,follow,monitor
tract|大片土地；小册子；系统||area,plot,pamphlet
trade|贸易；行业；交换||commerce,craft,swap
trademark|商标；鲜明标志||brand,hallmark
tradition|传统；惯例||custom,heritage
traditional|传统的；惯常的||classic,old,usual
traffic|交通；非法交易；流量||flow,trade,movement
tragedy|悲剧；惨剧||disaster,sorrow
tragic|悲剧的；惨痛的||sad,fatal,grim
trail|小径；痕迹；落后；拖||path,track,lag
train|火车；训练；瞄准；一系列|培养；瞄准；一连串|coach,aim,series,rail
trait|特征；品性||feature,quality,mark
traitor|叛徒；背叛者||betrayer,turncoat
trajectory|轨迹；发展路径||path,course,arc
trample|践踏；无视侵害||crush,tread,violate
trance|恍惚；入迷||daze,spell
tranquil|平静的；宁静的||calm,serene,quiet
transact|办理；交易||deal,conduct,trade
transaction|交易；业务||deal,exchange
transcend|超越；胜过||go beyond,rise above
transcribe|抄录；转录||copy,record,write down
transfer|转移；转让；换乘||move,shift,pass on
transform|转变；改造||change,reshape,turn
transient|短暂的；瞬息的||brief,fleeting,passing
transit|运输；过境；过渡||passage,moving,shift
transition|过渡；转型||shift,change,passage
translate|翻译；转化；落实为|转化为，落地为|turn into,convert,render
transmit|传输；传播；传达||send,pass on,spread
transparent|透明的；公开清晰的||clear,open,plain
transplant|移植；迁移||move,graft,relocate
transport|运输；运送；使陶醉||carry,ship,move
trap|陷阱；困住；捕获||snare,catch,lock in
trash|垃圾；废话；损毁||rubbish,junk,wreck
trauma|创伤；痛苦经历||shock,wound,scar
travel|旅行；传播；移动||journey,move,spread
traverse|横越；穿过||cross,pass through
tray|托盘||platter,dish
treacherous|背叛的；险恶暗藏危机的||unsafe,false,tricky
tread|踩踏；行走；谨慎行事||step,walk,trample
treason|叛国；背叛||betrayal,disloyalty
treasure|珍宝；珍视||value,cherish,wealth
treasury|财政部；国库||funds,vault,exchequer
treat|对待；治疗；款待；论述||handle,heal,discuss
treaty|条约；协定||pact,accord,deal
tree|树；树状图||wood,sapling
trek|艰苦跋涉||hike,journey
tremble|颤抖；战栗||shake,shiver,quake
tremendous|巨大的；惊人的||huge,vast,great
trench|壕沟；深沟||ditch,pit,channel
trend|趋势；动向；趋向||tendency,drift,wave
trespass|非法侵入；冒犯||intrude,encroach
trial|试验；审讯；磨难||test,hearing,ordeal
triangle|三角形；三方关系||three-way,shape
tribe|部落；群体||clan,group,band
tribunal|特别法庭；仲裁庭||court,panel,board
tribute|致敬；颂词；贡品||honor,praise,salute
trick|诡计；诀窍；欺骗||ploy,knack,fool
trickle|滴流；缓慢渗透||drip,ooze,flow slowly
trifle|琐事；轻视；玩弄||triviality,bit,toy
trigger|触发；引发；扳机||spark,cause,set off
trillion|万亿||vast sum
trim|修剪；削减；整洁的||cut,prune,neat
trio|三人组；三件套||three,set of three
trip|旅行；绊倒；触发||journey,stumble,trigger
triple|三倍的；增至三倍||threefold,multiply
trite|陈腐的；老生常谈的||stale,worn,banal
triumph|胜利；凯旋；重大成就||win,victory,success
trivial|琐碎的；微不足道的||minor,small,petty
troop|部队；一群；结队行进||soldiers,group,march
trophy|奖杯；战利品||prize,award
tropic|热带||warm zone
trouble|麻烦；困扰；费心||problem,bother,worry
troubling|令人担忧的；棘手的||worrying,alarming
trough|低谷；水槽||dip,low point,slump
troupe|剧团；班子||company,cast
trousers|裤子||pants
truce|休战；暂息争端||ceasefire,pause
truck|卡车；交往（have no truck）||lorry,dealings
true|真实的；忠实的；准确的||real,loyal,exact
truly|真正地；确实||really,genuinely
trump|王牌；胜过；压倒||beat,outdo,top
trumpet|喇叭；大肆宣扬||proclaim,boast,horn
truncate|截断；缩短||cut short,trim
trunk|树干；躯干；后备箱||stem,body,chest
trust|信任；信托；托付||faith,rely on,fund
truth|真相；真理；真实性||fact,reality,honesty
try|尝试；审理；考验||attempt,test,judge
tub|浴缸；桶||basin,vat
tube|管子；地铁||pipe,channel
tuck|塞进；藏于||fold in,slip,nestle
tug|猛拉；拖曳；拉锯||pull,yank,haul
tuition|学费；教学指导||school fee,teaching
tumble|跌倒；暴跌；翻滚||fall,plunge,drop
tumor|肿瘤||growth,mass
tumult|喧嚣；动荡||uproar,chaos,turmoil
tune|曲调；调校；使协调||melody,adjust,align
tunnel|隧道；挖通||passage,bore
turbulence|动荡；湍流；骚乱||turmoil,unrest,storm
turbulent|动荡不安的；狂暴的||stormy,wild,unsettled
turf|草皮；地盘||lawn,domain,ground
turmoil|动荡；混乱||chaos,unrest,upheaval
turn|转动；转变；轮流；结果是||shift,become,rotate
turnout|出席人数；投票率||attendance,crowd
turnover|营业额；人员流动率||sales,churn,rate
turtle|海龟||tortoise
tutor|导师；辅导||teacher,coach,guide
tweak|微调；稍作修改||adjust,refine,tune
twelve|十二||dozen
twenty|二十||score
twice|两次；两倍||double,two times
twig|细枝；突然领悟||branch,catch on
twilight|黄昏；衰落期||dusk,decline
twin|双胞胎；成对的；孪生||pair,match,double
twinkle|闪烁；眨眼||sparkle,glimmer
twist|扭转；曲解；转折||turn,distort,bend
two|二||pair,couple
type|类型；打字；典型||kind,sort,class
typical|典型的；代表性的||usual,standard,model
tyranny|暴政；专制压迫||despotism,oppression
ubiquitous|无处不在的；随处可见的||everywhere,common,universal
ugly|丑陋的；险恶的||unpleasant,nasty,grim
ulterior|隐蔽的；别有用心的||hidden,secret,covert
ultimate|最终的；根本的；极致的||final,core,top
ultimately|归根结底；最终||finally,in the end
ultimatum|最后通牒||final demand
ultra|极端的；超……的||extreme,hyper
umbrella|伞；保护伞；总括性的||cover,shield,broad
umpire|裁判；仲裁者||referee,arbiter
unable|不能的；无力的||incapable,powerless
unanimous|全体一致的；无异议的||united,agreed
unaware|未察觉的；不知情的||oblivious,blind
unbiased|无偏见的；公正的||fair,impartial,neutral
uncanny|不可思议的；离奇的||eerie,strange,odd
uncertain|不确定的；多变的||unsure,doubtful,fluid
uncle|叔叔；舅舅||relative
uncomfortable|不舒服的；令人不安的||uneasy,awkward
uncommon|罕见的；不寻常的||rare,unusual
unconscious|无意识的；昏迷的||unaware,reflex
uncover|揭露；发掘||reveal,expose,find
undeniable|不可否认的；确凿的||clear,certain,true
undeniably|不可否认地；无疑地||clearly,certainly
under|在下方；低于；受……支配||below,beneath,less
undercut|以低价排挤；暗中削弱||undermine,weaken
underestimate|低估；轻视||underrate,downplay
undergo|经历；经受||experience,endure
undergraduate|本科生||college student
underground|地下的；秘密的||hidden,subsurface
underlie|构成……的基础；潜藏于||base,underpin,drive
underlying|潜在的；深层的；根本的||basic,hidden,core
undermine|暗中削弱；从根基破坏||weaken,erode,hurt
underpin|支撑；巩固；构成依据||support,back up,base
understand|理解；领会；获悉||grasp,know,see
understanding|理解；共识；体谅||grasp,accord,empathy
undertake|承担；着手进行；承诺||take on,begin,pledge
underwrite|承保；资助担保||insure,fund,back
undo|撤销；解开；毁掉||reverse,cancel,ruin
undoubted|毋庸置疑的||certain,clear
undue|过度的；不当的||excessive,unfair
uneasy|不安的；局促的||anxious,worried,tense
unemployed|失业的；闲置的||jobless,idle
unequal|不平等的；不均的||uneven,unfair
uneven|不均匀的；不平坦的||rough,irregular,mixed
unexpected|出乎意料的||sudden,surprising
unfair|不公平的||unjust,biased
unfold|展开；逐渐显现||open up,emerge,reveal
unfortunate|不幸的；令人遗憾的||unlucky,sad,poor
unfounded|无根据的；毫无理由的||baseless,false
unhurried|不疾不徐的；从容的||calm,relaxed,slow
uniform|统一的；整齐划一的；制服||even,same,consistent
unify|统一；使一致||unite,merge,join
unilateral|单方面的||one-sided
union|联盟；工会；结合||alliance,merger,unity
unique|独特的；独一无二的||one of a kind,rare
unit|单元；单位；部件||part,module,one
unite|联合；团结；合并||join,combine,link
unity|团结；统一；和谐||oneness,harmony
universal|普遍的；全世界的；通用的||global,common,general
universe|宇宙；全部范围||cosmos,world,whole
university|大学||college,academy
unjust|不公正的||unfair,wrong
unknown|未知的；无名的||unfamiliar,obscure
unless|除非；如果不||except if
unlike|不同于；不像||different from
unlikely|不大可能的||doubtful,improbable
unlimited|无限的；不受限制的||endless,boundless
unload|卸载；抛售；倾诉||dump,empty,drop
unlock|解锁；释放潜力||open,free,reveal
unmediated|未经中介干预的；直接的||direct,unfiltered
unmistakable|清晰无误的；显而易见的||clear,obvious,plain
unnecessary|不必要的；多余的||unneeded,extra
unprecedented|史无前例的；前所未有的||first-ever,unmatched
unpredictable|不可预测的||uncertain,erratic
unravel|解开；瓦解崩溃||undo,solve,fall apart
unreasonable|不合理的；过分的||unfair,excessive
unrest|动荡；骚乱||turmoil,protest,unease
unruly|难以驾驭的；不守规矩的||wild,rowdy,disorderly
unsafe|不安全的；有风险的||risky,hazardous
unscrupulous|肆无忌惮的；不择手段的||corrupt,ruthless
unsettle|使不安；扰乱||disturb,upset,shake
unstructured|无固定结构的；自由的||open,free,loose
untangle|解开；理清||sort out,unravel
until|直到……为止||up to,till
untimely|不合时宜的；过早的||premature,early
unusual|不寻常的；罕见的||rare,odd,special
unveil|揭幕；首次披露||reveal,launch,show
unwanted|不需要的；不受欢迎的||unwelcome,unneeded
unwarranted|缺乏依据的；不必要的||unjustified,baseless
unwieldy|笨重难驾驭的||clumsy,bulky,awkward
unwilling|不情愿的；勉强的||reluctant,loath
unwittingly|无意中；不知情地||accidentally,unknowingly
up|向上；结束；处于……状态||above,rise,done
upbeat|乐观的；轻快的||positive,hopeful
update|更新；最新进展||refresh,modernize
upgrade|升级；提升||improve,raise,boost
upheaval|剧变；大动荡||turmoil,shift,upset
uphill|上坡的；艰苦的||hard,arduous,rising
uphold|维护；支持；维持（原判）||support,defend,keep
upkeep|维护；保养费||maintenance,care
uplift|振奋；提升||lift,boost,inspire
upon|在……之上；一……就||on,at once
upper|上面的；上层的||higher,top
upright|直立的；正直的||vertical,honest
uprising|起义；反抗||revolt,rebellion
uproar|喧嚣；强烈抗议||outcry,chaos,noise
uproot|连根拔起；使背井离乡||displace,eradicate
upset|打乱；使心烦；爆冷击败||disturb,worry,overturn
upshot|最终结果；要点||outcome,result
upside|有利一面；上升空间||plus,benefit,gain
upstage|抢风头；使相形见绌||outshine,overshadow
upstream|上游的；逆流的||earlier,against flow
upsurge|激增；高涨||surge,rise,boom
uptake|吸收；理解接受||intake,adoption
upturn|好转；回升||rise,recovery,gain
upward|向上的；上升的||rising,higher
urban|城市的；都市的||city,civic,metro
urge|敦促；强烈愿望；力劝||push,press,impulse
urgent|紧迫的；急切的||pressing,vital,acute
usage|用法；使用量||use,practice,custom
use|使用；用途；利用||employ,apply,utility
useful|有用的；有益的||helpful,handy,practical
useless|无用的；无效的||vain,futile,worthless
user|用户；使用者||consumer,operator
usher|引领；迎来（usher in）||guide,bring in,mark
usual|通常的；惯常的||normal,common,regular
usurp|篡夺；强占||seize,take over
utility|效用；公用事业；实用性||usefulness,service
utilize|利用；有效使用||use,employ,harness
utmost|极度的；最大限度||greatest,extreme,top
utopia|乌托邦；理想国||paradise,ideal world
utter|完全的；彻底的；说出||total,complete,speak
utterly|完全地；彻底地||totally,wholly,fully
vacant|空缺的；空洞的||empty,open,free
vacation|假期；休假||holiday,break,leave
vaccinate|接种疫苗||immunize,protect
vacuum|真空；空白||void,gap,empty space
vague|模糊的；含糊的||unclear,fuzzy,dim
vain|徒劳的；虚荣的||futile,useless,proud
valiant|英勇的；勇敢的||brave,bold,heroic
valid|有效的；站得住脚的||sound,legal,true
validate|证实；验证；使生效||confirm,verify,prove
validation|认可；验证；肯定||approval,proof
valley|山谷；低谷||vale,dip,low
valor|英勇；无畏||bravery,courage
valuable|宝贵的；贵重的||precious,useful,key
value|价值；珍视；价值观||worth,prize,assess
valve|阀门；活门||control,gate
vanish|消失；销声匿迹||disappear,fade,go
vanity|虚荣；空虚||pride,conceit
vantage|优势视角；有利位置||viewpoint,edge
vapor|蒸汽；水汽||steam,mist,fume
variable|变量；易变的||factor,changing
variance|差异；不一致||gap,conflict,shift
variant|变体；不同的||version,form
variation|变化；变体；差异||change,shift,variety
varied|多样的；各不相同的||diverse,mixed,wide
variety|多样性；种类||range,mix,sort
various|各种各样的||diverse,many,several
vary|变化；不同；改变||change,differ,shift
vast|广阔的；巨大的；大量的||huge,wide,immense
vault|金库；穹顶；跃过||safe,arch,leap
vector|载体；方向向量||carrier,path,driver
veer|突然转向；偏离||swerve,shift,turn
vegetable|蔬菜；植物||plant,greens
vegetation|植被；草木||plants,flora,greenery
vehement|激烈的；热烈的||fierce,intense,strong
vehicle|车辆；媒介载体||car,means,channel
veil|面纱；掩盖||cover,mask,hide
vein|静脉；脉络；风格倾向||vessel,streak,mood
velocity|速度；速率||speed,pace,rate
velvet|天鹅绒；柔滑的||plush,smooth
vendor|商贩；供应商||seller,supplier
veneer|表面伪装；薄饰面||surface,facade,gloss
venerable|德高望重的；古老的||respected,aged,honored
vengeance|复仇；报复||revenge,payback
venom|毒液；恶意||poison,spite,malice
vent|通风口；发泄；宣泄||outlet,release,air
ventilate|通风；公开讨论||air out,discuss
venture|冒险；创业项目；敢于||risk,enterprise,dare
venue|场所；举办地||site,place,location
veracity|真实性；诚实||truth,accuracy
verbal|口头的；言语的||spoken,word,oral
verbatim|逐字逐句地||word-for-word,exact
verdict|裁决；定论；结论||ruling,judgment,result
verge|边缘；接近于（on the verge）||brink,edge,border
verify|核实；查证；证明||confirm,check,prove
versatile|多才多艺的；多用途的||flexible,all-around
verse|诗节；韵文||poem,line
version|版本；说法||form,edition,account
versus|与……相对；对抗||against,compared with
vertical|垂直的；纵向的||upright,up-and-down
very|非常；正是；极||really,exact,true
vessel|船只；容器；血管||ship,container,tube
vest|背心；赋予（权力）||grant,place,give
vestige|残迹；一丝残留||trace,remnant,mark
vet|兽医；严格审查背景|审查，甄别|screen,check,examine
veteran|老手；退伍军人；资深的||expert,seasoned,old hand
veto|否决；否决权||reject,block,overrule
vex|使烦恼；令棘手||annoy,trouble,puzzle
via|经由；通过||through,by way of
viable|可行的；能存活发展的||workable,feasible
vibrant|充满活力的；鲜亮的||lively,bright,active
vibrate|震动；颤动||shake,pulse,hum
vicarious|间接体会的；替代的||secondhand,indirect
vice|恶习；副的；缺点||flaw,deputy,bad habit
vicinity|邻近地区；附近||neighborhood,area
vicious|恶性的；恶毒的；凶猛的||cruel,harsh,bad
victim|受害者；牺牲品||casualty,prey,target
victor|胜利者||winner,champion
victory|胜利；成功||win,triumph
video|视频||clip,film
vie|竞争；争夺（vie for）||compete,rival,contest
view|观点；视野；看待||opinion,sight,see
viewpoint|观点；视角||stance,angle,outlook
vigilant|警觉的；警惕的||watchful,alert,wary
vigor|活力；精力；力度||energy,strength,force
vigorous|精力充沛的；有力的||strong,active,robust
vile|卑鄙的；恶劣的||foul,mean,wicked
village|村庄||hamlet,town
villain|反派；罪魁祸首||bad guy,culprit
vindicate|证明清白；证实正确||clear,justify,prove
vine|藤蔓||creeper,plant
vintage|复古的；经典的；年份||classic,old,prime
violate|违反；侵犯；破坏||break,breach,abuse
violence|暴力；猛烈||force,fury,brutality
violent|暴力的；猛烈的||fierce,harsh,wild
violet|紫罗兰；紫色的||purple
viral|病毒式的；迅速走红的||spreading fast
virgin|原始未开发的；纯洁的||untouched,pure,new
virtual|实质上的；虚拟的||near,digital,effective
virtually|几乎；实质上||nearly,almost,in effect
virtue|美德；优点；效力||merit,good,power
virus|病毒；毒害||germ,bug,malware
visa|签证||entry permit
visceral|发自本能的；直觉的||gut,deep,instinctive
visible|可见的；明显的||clear,seen,plain
vision|愿景；视力；远见||sight,dream,foresight
visionary|有远见的；空想家||forward,dreamer
visit|访问；拜访；降临||call on,see,hit
visitor|访客；游客||guest,caller
visual|视觉的；形象的||seen,optical,graphic
visualize|设想；使可视化||picture,imagine
vital|至关重要的；生命的；充满活力的||key,crucial,essential
vitality|活力；生命力||energy,vigor,life
vitamin|维生素||nutrient
vivid|生动的；鲜明的||bright,clear,lively
vocabulary|词汇量；词表||words,lexicon
vocal|直言不讳的；声音的||outspoken,loud,voice
vocation|天职；职业使命||calling,career
vogue|流行；时尚||fashion,craze,trend
voice|声音；表达；发言权||say,express,opinion
void|空的；无效的；空白||empty,null,gap
volatile|易变的；动荡的；易挥发的||unstable,erratic
volatility|波动性；不稳定性||instability,swings
volcano|火山||eruption peak
volley|齐射；一连串||burst,barrage
volume|体积；卷册；音量；大量||amount,book,size
voluntary|自愿的；志愿的||optional,willing,free
volunteer|志愿者；自愿做||offer,helper,step up
vote|投票；表决；选票||ballot,elect,choose
vouch|担保；证明（vouch for）||guarantee,back up
vow|发誓；誓言||pledge,promise,oath
voyage|航行；长途旅行||journey,trip,cruise
vulgar|粗俗的；庸俗的||crude,coarse,rude
vulnerability|脆弱性；漏洞||weakness,flaw,risk
vulnerable|脆弱的；易受冲击的||exposed,weak,prone
wade|涉水；费力穿过||walk through,plod
waft|飘荡；轻拂||drift,float,breeze
wage|工资；发动（战争/运动）|开展，进行（斗争）|pay,carry on,conduct
wager|打赌；赌注||bet,gamble,risk
wagon|货车；马车||cart,van
wail|哀号；痛哭||cry,lament,moan
waist|腰部||middle
wait|等待；等候||stay,pause,await
waive|放弃（权利）；免除||drop,give up,skip
wake|醒来；唤起；尾流后果|后果，紧随其后|rouse,aftermath,stir
walk|步行；行业阶层（walk of life）||stroll,step,path
wall|墙；壁垒||barrier,block,fence
wallet|钱包||purse,billfold
wallow|沉溺于；打滚||indulge,roll,sink
wan|苍白的；无力的||pale,weak,dim
wand|魔杖||stick,rod
wander|漫游；走神；偏离||roam,drift,stray
wane|减弱；衰落||fade,shrink,ebb
want|想要；缺乏；需要|匮乏，短缺|need,lack,desire
war|战争；斗争||battle,conflict,fight
ward|病房；选区；抵挡（ward off）||guard,fend off,zone
warehouse|仓库；货栈||depot,storehouse
wares|商品；货物||goods,merchandise
warfare|战争；冲突方式||fighting,combat
warm|温暖的；热情的；暖和||mild,kind,heated
warmth|温暖；热情||heat,kindness,glow
warn|警告；提醒||caution,alert,advise
warning|警告；前兆||caution,sign,alert
warp|扭曲；弯曲；歪曲||twist,distort,bend
warrant|使正当；值得；搜查令；依据|证明合理，值得|justify,merit,permit
warranty|保修；担保||guarantee,pledge
warrior|战士；斗士||fighter,soldier
wary|警惕的；谨慎的||cautious,careful,alert
wash|清洗；冲刷；站得住脚||clean,rinse,hold up
waste|浪费；废物；荒芜的||squander,trash,barren
watch|观看；留意；手表；守望||observe,guard,monitor
watchdog|监管机构；看门狗||monitor,regulator
water|水；浇灌；稀释（water down）||liquid,dilute,irrigate
watershed|分水岭；重大转折点||turning point,divide
wave|波浪；浪潮；挥手||surge,tide,gesture
waver|动摇；犹豫不决||hesitate,falter,sway
wax|蜡；渐增（wax and wane）||grow,polish,coat
way|方式；道路；远远||method,path,route
weak|虚弱的；薄弱的；疲软的||frail,thin,poor
weaken|削弱；减弱||undermine,lessen,sap
weakness|弱点；缺陷；偏爱||flaw,fault,soft spot
wealth|财富；大量||riches,abundance
wealthy|富裕的；富有的||rich,affluent,well-off
weapon|武器；手段||arm,tool
wear|穿着；磨损；消耗||erode,tire,put on
weary|疲倦的；厌烦的||tired,worn,bored
weather|天气；经受住（风暴/危机）|经受住，挺过|climate,survive,endure
weave|编织；融入；穿行||knit,blend,interlace
web|网；网络；错综复杂||network,mesh,tangle
wed|结婚；紧密结合||marry,join,unite
wedge|楔子；挤入；裂痕||split,jam,divide
weed|杂草；清除淘汰（weed out）||remove,cull,wild plant
week|周；星期||seven days
weep|哭泣；渗出||cry,mourn,drip
weigh|权衡；称重；有分量||consider,balance,matter
weight|重量；分量；压力||load,importance,burden
weird|奇异的；怪诞的||odd,strange,bizarre
welcome|欢迎；欣然接受；受欢迎的||greet,embrace,glad
welfare|福利；福祉||wellbeing,aid,good
well|好地；井；涌出；健康的||fine,spring,healthy
west|西方||western
wet|湿的；多雨的||damp,moist,rainy
whale|鲸鱼；庞然大物||giant,mammal
what|什么；所……的||which,that
whatever|无论什么；任何||anything,no matter
wheat|小麦||grain,crop
wheel|车轮；旋转；操控||circle,turn,steer
when|何时；当……时；然而||while,at what time
whenever|每当；无论何时||any time
where|哪里；在……处||in what place
whereas|然而；鉴于；反之||while,in contrast
whereby|借此；通过……方式||by which,through
wherever|无论哪里||anywhere
whether|是否；不管||if,either
which|哪一个；那个||that,what
whiff|一丝气味；微弱迹象||hint,trace,scent
while|当……时；虽然；然而||whereas,though,during
whim|一时兴起；奇想||impulse,fancy,caprice
whine|哀鸣；发牢骚||complain,moan,whimper
whip|鞭子；煽动；迅速移动||lash,stir up,rush
whirl|旋转；纷乱||spin,swirl,rush
whisper|低语；私下传言||murmur,hint,rumor
whistle|口哨；揭发（whistleblower）||signal,pipe,expose
white|白色的；纯洁的||pale,blank,pure
who|谁||which person
whoever|无论谁||anyone who
whole|整个的；完整的；整体||entire,full,complete
wholesale|批发的；大规模彻底的|全面的，彻底的|sweeping,mass,bulk
wholesome|有益健康的；纯正的||healthy,sound,good
wholly|完全地；彻底地||entirely,fully,totally
why|为什么；理由||reason,cause
wicked|邪恶的；恶劣的；高超的||evil,bad,nasty
wide|宽广的；广泛的；偏离的||broad,vast,far
widen|拓宽；拉大（差距）||broaden,expand,grow
widespread|广泛的；普遍的||common,broad,pervasive
widow|寡妇||bereaved wife
width|宽度；广度||breadth,span
wield|挥舞；行使（权力/影响）||use,hold,exercise
wife|妻子||spouse
wild|野生的；狂野的；荒谬的||untamed,fierce,rash
wilderness|荒野；旷野||wild,backcountry
wildfire|野火；迅速蔓延||forest fire,blaze
wildlife|野生动植物||wild animals,nature
will|意愿；意志；遗嘱；将要||desire,resolve,choice
willing|愿意的；乐意的||ready,eager,glad
wilt|枯萎；萎靡退缩||fade,droop,weaken
win|赢得；获胜；争取||gain,earn,triumph
wince|畏缩；退缩||flinch,recoil,shrink
wind|风；蜿蜒；上发条；结束||breeze,twist,coil
window|窗口；时机窗口||opening,chance,pane
wine|葡萄酒||vintage,drink
wing|翅膀；派系；侧翼||side,faction,branch
wink|眨眼；默许纵容||blink,signal,ignore
winner|胜者；赢家||victor,champion
winter|冬季；萧条期||cold season,freeze
wipe|擦去；彻底抹除（wipe out）||erase,clean,destroy
wire|电线；暗中布线；汇款||cable,line,send
wisdom|智慧；明智；常识||insight,sense,prudence
wise|明智的；博学的||smart,prudent,sound
wish|希望；祝愿||hope,want,desire
wit|机智；才智；理智||humor,smarts,mind
witch|女巫||sorceress
with|和；凭借；随着||alongside,by,using
withdraw|撤回；退出；取款||pull out,retract,leave
wither|枯萎；凋谢；使窘迫||fade,shrivel,decay
withhold|扣留；隐瞒；拒绝给予||keep back,hide,deny
within|在……之内；不超过||inside,in,under
without|没有；在外面||lacking,free of
withstand|经受住；抵御||endure,resist,weather
witness|目击；见证；证人||see,observe,testify
witty|机智风趣的||clever,sharp,funny
wizard|奇才；巫师||genius,master,mage
wobble|摇晃；动摇||sway,teeter,waver
woe|悲哀；困境||sorrow,trouble,grief
wolf|狼；狼吞虎咽||predator,devour
woman|女性；女人||lady,female
wonder|惊叹；想知道；奇迹||marvel,ask,miracle
wonderful|极好的；奇妙的||great,superb,amazing
wood|木材；树林（woods）||timber,forest
woodland|林地；森林||forest,woods
wool|羊毛；模糊||fleece,yarn
word|词语；话语；消息；诺言||term,news,promise
wording|措辞；用语||phrasing,diction
work|工作；运转；奏效；作品||labor,run,succeed
workable|可行的；行得通的||feasible,practical
worker|工人；劳动者||staff,laborer
workforce|全体员工；劳动力||staff,workers
working|运转中的；工作记忆||active,running,usable
workshop|研讨会；作坊||seminar,studio
world|世界；领域；界||earth,globe,realm
worldly|世俗的；老练的||secular,experienced
worldwide|全球的；世界范围的||global,universal
worm|蠕虫；慢慢钻入||grub,creep,inch
worry|担忧；困扰||concern,fret,anxious
worse|更糟的；恶化||poorer,lower
worsen|恶化；加剧||decline,aggravate
worship|崇拜；敬奉||adore,revere,idolize
worst|最坏的；最差||poorest,lowest
worth|值得的；价值||value,merit,deserving
worthwhile|值得花时间的||valuable,rewarding
worthy|值得的；配得上的||deserving,meriting
would|将会；过去常常；愿意||will,used to
wound|伤口；伤害||injury,hurt,scar
wrap|包裹；结束（wrap up）||cover,fold,finish
wrath|盛怒；狂怒||rage,fury,anger
wreak|造成（破坏/混乱）||inflict,cause,bring
wreck|残骸；毁坏；失事||ruin,destroy,crash
wrench|扳手；猛扭；痛苦离别||twist,pull,tear
wrestle|摔跤；竭力应对（wrestle with）||grapple,struggle
wretched|悲惨的；恶劣的||miserable,poor,awful
wrinkle|皱纹；小问题||crease,fold,snag
wrist|手腕||joint
write|写作；撰写；编写||compose,pen,draft
writer|作家；作者||author,novelist
writhe|扭动；极度痛苦||twist,squirm
wrong|错误的；不公；冤枉||false,bad,harm
wrongdoing|不当行为；罪行||misconduct,crime
wrought|造成；锻造（work古体）||shaped,caused,made
wry|冷嘲的；啼笑皆非的||ironic,dry,twisted
yard|院子；码；场||court,lot,measure
yardstick|准绳；衡量标准||benchmark,standard
yarn|纱线；冗长故事||thread,tale
yawn|打哈欠；裂开大口||gape,open wide
year|年；岁；年度||twelve months
yearn|渴望；向往||long,crave,pine
yeast|酵母；催化剂||ferment,spark
yell|大喊；叫嚷||shout,scream,cry
yellow|黄色的；怯懦的||gold,timid
yes|是；赞成||agree,affirm
yesterday|昨天；昔日||past,prior day
yet|然而；仍然；尚且||however,still,but
yield|产出；屈服；让出；收益率|产出，带来；屈服|produce,give in,return
yoke|牛轭；束缚；把……连在一起||bind,link,burden
young|年轻的；初期的||youthful,new,early
youth|青春；青年||young age,youngster
zeal|热忱；狂热||passion,fervor,energy
zealous|热心的；狂热的||eager,passionate,keen
zenith|顶点；全盛时期||peak,pinnacle,top
zero|零；归零；聚焦（zero in）||nil,none,focus on
zest|热情；风味||gusto,energy,flavor
zone|区域；地带；划分||area,region,belt
zoom|疾驰；迅速拉近；飙升||rush,soar,focus`;function jt(e){let t=new Map;for(let n of e){let e=n.split(`
`);for(let n of e){let e=n.trim();if(!e)continue;let r=e.split(`|`),i=(r[0]||``).trim().toLowerCase(),a=(r[1]||``).trim();if(!i||!a)continue;let o=(r[2]||``).trim()||void 0,s=(r[3]||``).trim(),c=s?s.split(`,`).map(e=>e.trim()).filter(Boolean):void 0;t.set(i,{word:i,zh:a,secondaryZh:o,simpleSynonyms:c})}}return t}var Mt=jt([Dt,Ot,kt,At]),Nt={am:`be`,is:`be`,are:`be`,was:`be`,were:`be`,been:`be`,being:`be`,went:`go`,gone:`go`,sought:`seek`,led:`lead`,drawn:`draw`,drew:`draw`,bound:`bind`,arose:`arise`,arisen:`arise`,awoke:`awake`,awoken:`awake`,bore:`bear`,borne:`bear`,born:`bear`,beaten:`beat`,became:`become`,began:`begin`,begun:`begin`,bent:`bend`,bade:`bid`,bidden:`bid`,bit:`bite`,bitten:`bite`,bled:`bleed`,blew:`blow`,blown:`blow`,broke:`break`,broken:`break`,bred:`breed`,brought:`bring`,built:`build`,burnt:`burn`,bought:`buy`,caught:`catch`,chose:`choose`,chosen:`choose`,clung:`cling`,came:`come`,crept:`creep`,dealt:`deal`,dug:`dig`,did:`do`,done:`do`,does:`do`,dreamt:`dream`,drank:`drink`,drunk:`drink`,drove:`drive`,driven:`drive`,ate:`eat`,eaten:`eat`,fell:`fall`,fallen:`fall`,fed:`feed`,felt:`feel`,fought:`fight`,found:`find`,fled:`flee`,flung:`fling`,flew:`fly`,flown:`fly`,forbade:`forbid`,forbidden:`forbid`,forwent:`forgo`,forgone:`forgo`,forgot:`forget`,forgotten:`forget`,forgave:`forgive`,forgiven:`forgive`,froze:`freeze`,frozen:`freeze`,got:`get`,gotten:`get`,gave:`give`,given:`give`,grew:`grow`,grown:`grow`,hung:`hang`,had:`have`,has:`have`,heard:`hear`,hid:`hide`,hidden:`hide`,held:`hold`,kept:`keep`,knelt:`kneel`,knew:`know`,known:`know`,laid:`lay`,leant:`lean`,leapt:`leap`,learnt:`learn`,left:`leave`,lent:`lend`,lain:`lie`,lit:`light`,lost:`lose`,made:`make`,meant:`mean`,met:`meet`,misled:`mislead`,mistook:`mistake`,mistaken:`mistake`,overcame:`overcome`,overdid:`overdo`,overdone:`overdo`,overran:`overrun`,oversaw:`oversee`,overseen:`oversee`,overtook:`overtake`,overtaken:`overtake`,overthrew:`overthrow`,overthrown:`overthrow`,paid:`pay`,proven:`prove`,ran:`run`,rode:`ride`,ridden:`ride`,rang:`ring`,rung:`ring`,rose:`rise`,risen:`rise`,said:`say`,saw:`see`,seen:`see`,sold:`sell`,sent:`send`,shook:`shake`,shaken:`shake`,shone:`shine`,shot:`shoot`,shown:`show`,shrank:`shrink`,shrunk:`shrink`,sang:`sing`,sung:`sing`,sank:`sink`,sunk:`sink`,sat:`sit`,slept:`sleep`,slid:`slide`,slung:`sling`,slit:`slit`,spoke:`speak`,spoken:`speak`,sped:`speed`,spent:`spend`,spun:`spin`,sprang:`spring`,sprung:`spring`,stood:`stand`,stole:`steal`,stolen:`steal`,stuck:`stick`,stung:`sting`,strode:`stride`,struck:`strike`,stricken:`strike`,strung:`string`,strove:`strive`,striven:`strive`,swore:`swear`,sworn:`swear`,swept:`sweep`,swollen:`swell`,swam:`swim`,swum:`swim`,swung:`swing`,took:`take`,taken:`take`,taught:`teach`,tore:`tear`,torn:`tear`,told:`tell`,thought:`think`,threw:`throw`,thrown:`throw`,trod:`tread`,trodden:`tread`,understood:`understand`,undertook:`undertake`,undertaken:`undertake`,underwent:`undergo`,undergone:`undergo`,underwrote:`underwrite`,underwritten:`underwrite`,undid:`undo`,undone:`undo`,upheld:`uphold`,woke:`wake`,woken:`wake`,wore:`wear`,worn:`wear`,wove:`weave`,woven:`weave`,wept:`weep`,won:`win`,wound:`wind`,withdrew:`withdraw`,withdrawn:`withdraw`,withheld:`withhold`,withstood:`withstand`,wrought:`work`,wrote:`write`,written:`write`,phenomena:`phenomenon`,criteria:`criterion`,analyses:`analysis`,crises:`crisis`,hypotheses:`hypothesis`,theses:`thesis`,bases:`basis`,diagnoses:`diagnosis`,indices:`index`,matrices:`matrix`,stimuli:`stimulus`,strata:`stratum`,millennia:`millennium`,media:`medium`,children:`child`,men:`man`,women:`woman`,feet:`foot`,teeth:`tooth`,lives:`life`,leaves:`leaf`,shelves:`shelf`,halves:`half`,thieves:`thief`,wolves:`wolf`,better:`good`,best:`good`,worse:`bad`,worst:`bad`,further:`far`,farther:`far`},Pt=new Set(`series.species.means.news.lens.bias.focus.status.crisis.basis.thesis.analysis.diagnosis.emphasis.hypothesis.consensus.stimulus.apparatus.campus.virus.surplus.bonus.minus.plus.chaos.ethos.business.witness.harmless.helpless.endless.careless.useless.countless.relentless.effortless.seamless.frictionless.only.early.likely.unlikely.friendly.lovely.lonely.daily.weekly.monthly.yearly.quarterly.timely.untimely.costly.deadly.elderly.orderly.unruly.supply.rely.apply.comply.imply.reply.ally.tally.rally.bully.fully.wholly.holy.ugly.silly.bring.king.ring.sing.spring.string.swing.thing.wing.cling.fling.sling.sting.wring.during.ceiling.morning.evening.meaning.feeling.building.finding.funding.housing.bearing.hearing.reading.writing.setting.warning.wedding.ruling.standing.training.red.bed.fed.led.shed.wed.need.seed.feed.heed.weed.speed.breed.creed.greed.bleed.fled.pled.sacred.wicked.naked.ragged.rugged.crooked.learned.aged.beloved.alleged.flawed.skewed.entrenched.unprecedented.unwarranted.unfounded.unwanted.unstructured.unmediated.unhurried.misguided.shortsighted.detached.detailed.determined.distinguished.skilled.sustained.unified.varied.after.under.over.never.ever.other.either.neither.whether.rather.further.better.matter.letter.water.paper.power.order.offer.suffer.differ.prefer.refer.defer.confer.transfer.enter.center.filter.foster.gather.hinder.linger.master.member.number.render.shatter.shelter.shudder.stagger.trigger.wander.weather.wither.wonder.arbiter.buffer.corner.counter.danger.driver.factor.leader.manner.member.mirror.sector.sensor.speaker.worker.writer`.split(`.`)),Ft=new Set([`a`,`e`,`i`,`o`,`u`]);function It(e){return/[a-z]/.test(e)&&!Ft.has(e)}function A(e){return e.length>=2&&Mt.has(e)}function Lt(e){let t=e.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,``);if(!t||t.length<=2)return t;if(Nt[t])return Nt[t];if(Pt.has(t)||A(t))return t;if(t.endsWith(`ies`)&&t.length>4||t.endsWith(`ied`)&&t.length>4){let e=t.slice(0,-3)+`y`;return A(e),e}if(t.endsWith(`ing`)&&t.length>5){let e=t.slice(0,-3);if(t.endsWith(`ying`)){let e=t.slice(0,-4)+`ie`;if(A(e))return e}if(e.length>=3&&e[e.length-1]===e[e.length-2]&&It(e[e.length-1])){let t=e.slice(0,-1);if(A(t))return t}return A(e+`e`)?e+`e`:A(e)?e:e.length>=3&&e[e.length-1]===e[e.length-2]&&It(e[e.length-1])&&![`l`,`s`,`z`].includes(e[e.length-1])?e.slice(0,-1):/(at|iz|is|iv|ur|or|er|ac|ic|uc|od|ud|id|ag|eg|ig|og|ug|ak|ek|ik|ok|uk|al|el|il|ol|ul|am|em|im|om|um|an|en|in|on|un|ap|ep|ip|op|up|ar|ir|as|es|is|os|us|av|ev|iv|ov|uv)$/.test(e)&&e.length>=3?e+`e`:e}if(t.endsWith(`ed`)&&t.length>4){let e=t.slice(0,-2);if(e.length>=3&&e[e.length-1]===e[e.length-2]&&It(e[e.length-1])){let t=e.slice(0,-1);if(A(t))return t}return A(e+`e`)?e+`e`:A(e)?e:e.length>=3&&e[e.length-1]===e[e.length-2]&&It(e[e.length-1])&&![`l`,`s`,`z`].includes(e[e.length-1])?e.slice(0,-1):t.endsWith(`ated`)||t.endsWith(`ized`)||t.endsWith(`ised`)||t.endsWith(`ured`)||t.endsWith(`uted`)||t.endsWith(`ived`)||t.endsWith(`aced`)||t.endsWith(`iced`)||t.endsWith(`osed`)||t.endsWith(`used`)||t.endsWith(`ised`)?e+`e`:e}if(t.endsWith(`ly`)&&t.length>4){if(t.endsWith(`ally`)&&t.length>6){let e=t.slice(0,-4)+`ic`;if(A(e))return e;let n=t.slice(0,-2);if(A(n))return n}if(t.endsWith(`ily`)&&t.length>5){let e=t.slice(0,-3)+`y`;if(A(e))return e}if(t.endsWith(`bly`)||t.endsWith(`ply`)||t.endsWith(`tly`)){let e=t.slice(0,-1)+`e`;if(A(e))return e}let e=t.slice(0,-2);if(A(e))return e;if(A(e+`e`))return e+`e`}if(t.endsWith(`ves`)&&t.length>4){let e=t.slice(0,-3)+`f`,n=t.slice(0,-3)+`fe`;if(A(n))return n;if(A(e))return e}if(t.endsWith(`es`)&&t.length>4){let e=t.slice(0,-2),n=t.slice(0,-1);return A(n)?n:A(e)||/(s|x|z|ch|sh)$/.test(e)?e:n}if(t.endsWith(`s`)&&!t.endsWith(`ss`)&&!t.endsWith(`us`)&&!t.endsWith(`is`)&&t.length>3){let e=t.slice(0,-1);return A(e),e}if(t.endsWith(`iest`)&&t.length>5){let e=t.slice(0,-4)+`y`;if(A(e))return e}if(t.endsWith(`ier`)&&t.length>4){let e=t.slice(0,-3)+`y`;if(A(e))return e}if(t.endsWith(`est`)&&t.length>5){let e=t.slice(0,-3);if(A(e))return e;if(A(e+`e`))return e+`e`}if(t.endsWith(`er`)&&t.length>4){let e=t.slice(0,-2);if(A(e))return e;if(A(e+`e`))return e+`e`}return t}function Rt(e){let t=e.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g,``);if(!t)return``;if(Nt[t])return Nt[t];if(t.endsWith(`ies`)&&t.length>4||t.endsWith(`ied`)&&t.length>4)return t.slice(0,-3)+`y`;if(t.endsWith(`ing`)&&t.length>5){let e=t.slice(0,-3);if(A(e+`e`))return e+`e`;if(e.length>=3&&e[e.length-1]===e[e.length-2]&&A(e.slice(0,-1)))return e.slice(0,-1);if(A(e))return e}if(t.endsWith(`ed`)&&t.length>4){let e=t.slice(0,-2);if(A(e+`e`))return e+`e`;if(e.length>=3&&e[e.length-1]===e[e.length-2]&&A(e.slice(0,-1)))return e.slice(0,-1);if(A(e))return e}if(t.endsWith(`es`)&&t.length>4){if(A(t.slice(0,-1)))return t.slice(0,-1);if(A(t.slice(0,-2)))return t.slice(0,-2)}if(t.endsWith(`s`)&&!t.endsWith(`ss`)&&t.length>3){let e=t.slice(0,-1);if(A(e))return e}return t}function zt(e,t,n){let r=Math.max(0,t-3),i=Math.min(e.length-1,t+3),a=null;for(let o=r;o<=t;o++)for(let r=t;r<=i;r++){let t=r-o+1;if(t<2||t>5)continue;let i=!1;for(let t=e[o].tokenIndex+1;t<e[r].tokenIndex;t++)if(/[.!?;:]/.test(n[t])){i=!0;break}if(i)continue;let s=e.slice(o,r+1),c=s.map(e=>e.lower).join(` `),l=Et.get(c);if(!l){let e=[s[0].lemma,...s.slice(1).map(e=>e.lower)].join(` `);l=Et.get(e)}if(!l&&t>=3){let e=[s[0].lemma,s[1].lemma,...s.slice(2).map(e=>e.lower)].join(` `);l=Et.get(e)}if(!l){let e=s.map(e=>e.lemma).join(` `);l=Et.get(e)}if(!l&&s[0].lower!==`be`){let e=`be `+c;Et.has(e)}l&&(!a||t>a.spanLen)&&(a={entry:l,startPos:o,endPos:r,spanLen:t})}if(!a){let n=e[t];if(n.lemma===`attribute`||n.lower===`attributed`){for(let n=t+1;n<=Math.min(e.length-1,t+4);n++)if(e[n].lower===`to`){let e=Et.get(`attribute to`);if(e){a={entry:e,startPos:t,endPos:n,spanLen:n-t+1};break}}}}if(!a)return null;let o=e[a.startPos].tokenIndex,s=e[a.endPos].tokenIndex,c=n.slice(o,s+1).join(``).trim();return{entry:a.entry,startTokenIndex:o,endTokenIndex:s,surfaceText:c}}function Bt(e){let t=[];for(let n=0;n<e.length;n++)if(e[n].isWord){let r=e[n].text.toLowerCase();t.push({tokenIndex:n,text:e[n].text,lower:r,lemma:Rt(r)})}return t}var Vt=new Set(`which.that.who.whom.whose.where.when.while.whereas.although.though.albeit.because.since.unless.until.whether.and.but.or.yet.nor.so.however.nonetheless.nevertheless.therefore.thus.hence.thereby.consequently.rather.instead`.split(`.`)),Ht=new Set(`in.on.at.by.with.without.through.throughout.from.into.onto.upon.under.over.between.among.against.toward.towards.despite.beyond.within.across.about.after.before.during.underneath.beneath.amid.alongside`.split(`.`)),Ut=[...wt].sort((e,t)=>t.pattern.split(` `).length-e.pattern.split(` `).length),j=new Map,Wt=[];for(let e of Ut){let t=e.pattern.toLowerCase().split(` `);t.length===1?j.has(t[0])||j.set(t[0],e):Wt.push({words:t,rule:e})}function Gt(e){let t=(e.match(/([A-Za-z]+(?:[-'’][A-Za-z]+)*|\s+|[^A-Za-z\s]+)/g)||[]).map((e,t)=>({index:t,text:e,isWord:/^[A-Za-z]/.test(e),isSpace:/^\s+$/.test(e)}));return Kt(t),qt(t),t}function Kt(e){let t=[];for(let n of e)if(n.isWord){let e=n.text.toLowerCase().replace(/[’']/g,`'`);t.push({tokenIdx:n.index,lower:e,lemma:Rt(e)})}let n=new Set;for(let r=0;r<t.length;r++)if(!n.has(r))for(let{words:i,rule:a}of Wt){if(r+i.length>t.length)continue;let o=!0;for(let a=0;a<i.length;a++){if(n.has(r+a)){o=!1;break}let s=t[r+a],c=i[a];if(s.lower!==c&&s.lemma!==c){o=!1;break}if(a>0){let n=t[r+a-1].tokenIdx,i=s.tokenIdx;for(let t=n+1;t<i;t++)if(!e[t].isSpace){o=!1;break}if(!o)break}}if(o){let o=Ct[a.category],s=t[r].tokenIdx,c=t[r+i.length-1].tokenIdx,l=e.slice(s,c+1).map(e=>e.text).join(``),u={category:a.category,tag:o.tag,subTag:a.subTag,matchedText:l};for(let a=0;a<i.length;a++)n.add(r+a),e[t[r+a].tokenIdx].radar=u;break}}for(let r=0;r<t.length;r++){if(n.has(r))continue;let i=t[r],a=j.get(i.lower)||j.get(i.lemma);if(a){let t=Ct[a.category];e[i.tokenIdx].radar={category:a.category,tag:t.tag,subTag:a.subTag,matchedText:e[i.tokenIdx].text}}}}function qt(e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];if(!r.isWord&&!r.isSpace){if(/[.!?;:—–]/.test(r.text)){t=0;continue}if(r.text.includes(`,`)){t>=3&&n<e.length-2&&(r.rhythmAfter=!0),t=0;continue}continue}if(!r.isWord)continue;let i=r.text.toLowerCase();if(Vt.has(i)&&t>=4){let a=Jt(e,n);if((i!==`that`||a!==`so`)&&!(i===`or`&&t<5)){r.rhythmBefore=!0,t=1;continue}}if(Ht.has(i)&&t>=5){let i=Jt(e,n);if(!i||!new Set(`account.accounts.stem.stems.stemmed.attribute.attributed.rely.relies.hinge.hinges.depend.depends.subject.prone.vulnerable.capable.skeptical.short.odds.light.terms.spite.favor.favour.virtue.expense.wake.face.midst.course.basis.verge.brink.result.lead.leads.led.give.gave.defer.defers.resort.subscribe.cope.deal.engage.focus.reconcile.locked.rooted.embedded.woven.skewed`.split(`.`)).has(i)){r.rhythmBefore=!0,t=1;continue}}t++}}function Jt(e,t){for(let n=t-1;n>=0;n--){if(e[n].isWord)return e[n].text.toLowerCase();if(!e[n].isSpace)return null}return null}function Yt(e,t){let n=0;for(let r=t-1;r>=0;r--){let t=e[r];if(!t.isWord&&!t.isSpace&&/[.!?]/.test(t.text)){n=r+1;break}}let r=e.length-1;for(let n=t+1;n<e.length;n++){let t=e[n];if(!t.isWord&&!t.isSpace&&/[.!?]/.test(t.text)){r=n;break}}return e.slice(n,r+1).map(e=>e.text).join(``).trim()}var Xt=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),M=e(((e,t)=>{t.exports=Xt()}))();function Zt({article:e,settings:t,selection:n,onSelectToken:r}){let[i,a]=(0,l.useState)(null),o=(0,l.useMemo)(()=>e.paragraphs.map(e=>{let t=Gt(e.en),n=Bt(t),r=t.map(e=>e.text);return{id:e.id,zh:e.zh,tokens:t,wordRefs:n,tokenTexts:r}}),[e]),s=(e,t)=>{let n=e.tokens[t];if(!n||!n.isWord)return;let i=e.wordRefs.findIndex(e=>e.tokenIndex===t),a=Yt(e.tokens,t),o=i>=0?zt(e.wordRefs,i,e.tokenTexts):null;r(o?{paragraphId:e.id,startTokenIndex:o.startTokenIndex,endTokenIndex:o.endTokenIndex,clickedTokenIndex:t,surfaceText:o.surfaceText,clickedWord:n.text,contextSentence:a,matchedPhrase:o.entry,radarInfo:n.radar,inspectingSingleWord:!1}:{paragraphId:e.id,startTokenIndex:t,endTokenIndex:t,clickedTokenIndex:t,surfaceText:n.text,clickedWord:n.text,contextSentence:a,radarInfo:n.radar,inspectingSingleWord:!0})};return(0,M.jsxs)(`article`,{className:`mx-auto w-full max-w-[740px] px-5 pt-8 pb-24 sm:px-8 sm:pt-10`,children:[(0,M.jsxs)(`header`,{className:`mb-8 border-b pb-6`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wide`,style:{color:`var(--text-muted)`},children:[(0,M.jsx)(`span`,{className:`font-semibold tracking-wider`,style:{color:`var(--accent-primary)`},children:e.category}),(0,M.jsx)(`span`,{children:`·`}),(0,M.jsx)(`span`,{children:e.sourceName}),e.date&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`span`,{children:`·`}),(0,M.jsx)(`time`,{dateTime:e.date,children:e.date})]}),(0,M.jsx)(`span`,{children:`·`}),(0,M.jsxs)(`span`,{children:[e.wordCount,` 词 / 约 `,e.readMinutes,` 分钟`]}),e.source===`feed`&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`span`,{children:`·`}),(0,M.jsx)(`span`,{style:{color:`var(--accent-secondary)`},children:`已自动保存至本地`})]}),e.url&&(0,M.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1 underline-offset-2 hover:underline`,style:{color:`var(--accent-secondary)`},children:[(0,M.jsx)(`span`,{children:`原文链接`}),(0,M.jsx)(Me,{className:`h-3 w-3`})]})]}),(0,M.jsx)(`h1`,{className:`font-editorial text-2xl leading-[1.32] font-bold tracking-tight sm:text-[30px]`,style:{color:`var(--text-primary)`},children:e.title}),e.subtitle&&(0,M.jsx)(`p`,{className:`font-editorial mt-3 text-[15px] leading-relaxed italic sm:text-[16px]`,style:{color:`var(--text-secondary)`},children:e.subtitle})]}),(0,M.jsx)(`div`,{className:`space-y-7`,children:o.map(e=>(0,M.jsxs)(`div`,{className:`space-y-3`,children:[(0,M.jsx)(`p`,{className:`font-editorial select-text`,style:{fontSize:`${t.fontSize}px`,lineHeight:1.85,color:`var(--text-primary)`},children:e.tokens.map(r=>{let o=n&&n.paragraphId===e.id&&r.index>=n.startTokenIndex&&r.index<=n.endTokenIndex,c=!!o&&!!n?.matchedPhrase&&!n?.inspectingSingleWord,u=!!o&&(!n?.matchedPhrase||n.inspectingSingleWord&&r.index===n.clickedTokenIndex),d=t.radarEnabled&&!!r.radar,f=r.radar?Ct[r.radar.category]:null,p=d&&i?.paragraphId===e.id&&i?.tokenIndex===r.index;return(0,M.jsxs)(l.Fragment,{children:[t.rhythmEnabled&&r.rhythmBefore&&(0,M.jsx)(`span`,{className:`rhythm-divider`,"aria-hidden":`true`,children:`·`}),r.isWord?(0,M.jsxs)(`span`,{className:[`reader-token relative inline`,d&&f?f.cssClass:``,c?`reader-token-selected-phrase`:``,u?`reader-token-selected-word`:``].filter(Boolean).join(` `),onClick:()=>s(e,r.index),onMouseEnter:()=>{d&&r.radar&&a({paragraphId:e.id,tokenIndex:r.index,info:r.radar})},onMouseLeave:()=>{i?.paragraphId===e.id&&i?.tokenIndex===r.index&&a(null)},children:[r.text,p&&r.radar&&(0,M.jsxs)(`span`,{role:`tooltip`,className:`pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 rounded border px-2 py-0.5 text-[11px] font-sans font-medium whitespace-nowrap shadow-sm`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-strong)`,color:`var(--radar-${r.radar.category}-text)`},children:[r.radar.tag,r.radar.subTag?` · ${r.radar.subTag}`:``]})]}):(0,M.jsx)(`span`,{className:c?`reader-token-selected-phrase`:void 0,children:r.text}),t.rhythmEnabled&&r.rhythmAfter&&(0,M.jsx)(`span`,{className:`rhythm-divider`,"aria-hidden":`true`,children:`·`})]},r.index)})}),t.bilingual&&e.zh&&(0,M.jsx)(`p`,{className:`font-zh-serif border-l-2 pl-4 text-[15px] leading-[1.8]`,style:{borderColor:`var(--border-strong)`,color:`var(--text-secondary)`},children:e.zh})]},e.id))}),(0,M.jsx)(`footer`,{className:`mt-12 border-t pt-5 text-xs`,style:{borderColor:`var(--border-subtle)`,color:`var(--text-muted)`},children:`点选文中任意单词，自动优先识别固定短语并呈现词源积木与英英直觉；收藏词条将连同当前原句一并归档。`})]})}var N=[{id:`all`,label:`综合`},{id:`technology`,label:`科技`},{id:`business`,label:`商业`},{id:`environment`,label:`环境`},{id:`education`,label:`社会`}],Qt=[{topic:`technology`,label:`科技前沿`,rssUrl:`https://theconversation.com/us/technology/articles.atom`},{topic:`business`,label:`商业经济`,rssUrl:`https://theconversation.com/us/business/articles.atom`},{topic:`environment`,label:`环境科学`,rssUrl:`https://theconversation.com/us/environment/articles.atom`},{topic:`education`,label:`社会教育`,rssUrl:`https://theconversation.com/us/education/articles.atom`}];function $t(e){return`feed-${e.replace(/^https?:\/\//i,``).replace(/[^a-zA-Z0-9]+/g,`-`).replace(/^-+|-+$/g,``).slice(-56)||Date.now()}`}function en(e){return e.replace(/\u00a0/g,` `).replace(/\s+/g,` `).trim()}function tn(e,t){if(!e||typeof DOMParser>`u`)return[];let n=new DOMParser().parseFromString(e,`text/html`);n.querySelectorAll(`figure, figcaption, img, iframe, script, style, aside, .fine-print`).forEach(e=>e.remove());let r=[];n.querySelectorAll(`p, h2, h3`).forEach(e=>{let t=e.tagName.toLowerCase(),n=en(e.textContent||``);n&&(/^read more\s*:/i.test(n)||/^listen to\b/i.test(n)||/^watch\s*:/i.test(n)||/^this article is republished/i.test(n)||/^the conversation\b/i.test(n)||n.length<18||t!==`h2`&&t!==`h3`&&r.push(n))});let i=[],a=``;for(let e of r){let t=a?`${a} ${e}`:e;t.split(/\s+/).filter(Boolean).length<28?a=t:(i.push(t),a=``)}return a&&(i.length>0&&a.split(/\s+/).length<25?i[i.length-1]+=` `+a:i.push(a)),i.map((e,n)=>({id:`${t}-p${n+1}`,en:e}))}async function nn(e){let t=`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(e.rssUrl)}`,n=new AbortController,r=window.setTimeout(()=>n.abort(),9e3);try{let r=await fetch(t,{signal:n.signal});if(!r.ok)throw Error(`HTTP ${r.status}`);let i=await r.json();if(i.status!==`ok`||!Array.isArray(i.items))return[];let a=[];for(let t of i.items){let n=en(t.title||``);if(!n||/\bpodcast\b|\bvideo\b|\bquiz\b/i.test(n))continue;let r=t.content||t.description||``,i=$t(t.guid||t.link||n),o=tn(r,i),s=o.reduce((e,t)=>e+t.en.split(/\s+/).filter(Boolean).length,0);if(s<260||o.length<3)continue;let c=t.author?`The Conversation · ${t.author.split(`,`)[0].trim()}`:`The Conversation`;a.push({id:i,title:n,subtitle:t.author?`By ${en(t.author)}`:void 0,source:`feed`,sourceName:c,category:e.label,date:t.pubDate?t.pubDate.slice(0,10):new Date().toISOString().slice(0,10),url:t.link,wordCount:s,readMinutes:Math.max(2,Math.round(s/180)),paragraphs:o})}return a}finally{window.clearTimeout(r)}}async function rn(e=`all`){let t=e===`all`?Qt:Qt.filter(t=>t.topic===e),n=await Promise.allSettled(t.map(e=>nn(e))),r=[];for(let e of n)e.status===`fulfilled`&&e.value.length>0&&r.push(e.value);if(r.length===0)return{articles:[],error:`外刊接口当前不可达或超时，已自动为您保留离线精选库与本地已存文章。`};let i=new Set,a=[],o=e===`all`?3:10;for(let e=0;e<o;e++)for(let t of r){let n=t[e];n&&!i.has(n.id)&&(i.add(n.id),a.push(n))}return{articles:a}}function an({article:e,active:t,badgeText:n,onSelect:r,onDelete:i}){let a=e.paragraphs.some(e=>!!e.zh?.trim());return(0,M.jsxs)(`div`,{className:`group relative rounded-md border px-3 py-2.5 transition-colors cursor-pointer`,style:{borderColor:t?`var(--accent-primary)`:`transparent`,backgroundColor:t?`var(--bg-elevated)`:`transparent`},onClick:r,role:`button`,tabIndex:0,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),r())},children:[(0,M.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,M.jsx)(`h3`,{className:`font-editorial text-[13px] leading-snug font-semibold line-clamp-2`,style:{color:t?`var(--accent-primary)`:`var(--text-primary)`},children:e.title}),i&&(0,M.jsx)(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),i()},title:`从本地删除该文章`,"aria-label":`从本地删除该文章`,className:`shrink-0 rounded p-1 opacity-60 transition-opacity hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer`,style:{color:`var(--text-muted)`},children:(0,M.jsx)(gt,{className:`h-3.5 w-3.5`})})]}),(0,M.jsxs)(`div`,{className:`mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]`,style:{color:`var(--text-muted)`},children:[(0,M.jsx)(`span`,{className:`rounded px-1.5 py-0.5`,style:{backgroundColor:t?`var(--bg-surface)`:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:e.category}),a&&(0,M.jsx)(`span`,{style:{color:`var(--accent-secondary)`},children:`双语`}),n&&(0,M.jsxs)(`span`,{className:`inline-flex items-center gap-0.5 font-medium`,style:{color:`var(--accent-secondary)`},children:[(0,M.jsx)(he,{className:`h-3 w-3`}),n]}),(0,M.jsxs)(`span`,{children:[e.wordCount,` 词`]}),(0,M.jsxs)(`span`,{children:[`· `,e.readMinutes,` 分钟`]})]})]})}function on({open:e,onClose:t,curatedArticles:n,feedArticles:r,savedFeedArticles:i,importedArticles:a,savedFeedIds:o,activeArticleId:s,activeFeedTopic:c,onSelectArticle:l,onSelectFeedTopic:u,onRefreshFeed:d,isFetchingFeed:f,feedNotice:p,onDeleteSavedFeed:m,onDeleteImported:h,onOpenImport:g}){if(!e)return null;let _=i.length+a.length;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`div`,{className:`fixed inset-0 z-30 bg-black/30 lg:hidden`,onClick:t,"aria-hidden":`true`}),(0,M.jsxs)(`aside`,{"aria-label":`外刊文章目录`,className:`fixed top-14 bottom-0 left-0 z-40 w-[300px] shrink-0 overflow-y-auto border-r px-3.5 py-4 lg:sticky lg:z-10 lg:h-[calc(100vh-3.5rem)]`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mb-3 flex items-center justify-between lg:hidden`,children:[(0,M.jsx)(`span`,{className:`text-xs font-semibold tracking-wider uppercase`,style:{color:`var(--text-muted)`},children:`外刊书目`}),(0,M.jsx)(`button`,{type:`button`,onClick:t,className:`rounded p-1 cursor-pointer`,style:{color:`var(--text-secondary)`},children:(0,M.jsx)(St,{className:`h-4 w-4`})})]}),(0,M.jsxs)(`section`,{className:`mb-6`,children:[(0,M.jsxs)(`div`,{className:`mb-2 flex items-center justify-between px-1`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs font-semibold tracking-wide`,style:{color:`var(--text-secondary)`},children:[(0,M.jsx)(ie,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`离线精选库`})]}),(0,M.jsxs)(`span`,{className:`text-[11px]`,style:{color:`var(--text-muted)`},children:[n.length,` 篇`]})]}),(0,M.jsx)(`div`,{className:`space-y-1`,children:n.map(e=>(0,M.jsx)(an,{article:e,active:e.id===s,onSelect:()=>{l(e),window.innerWidth<1024&&t()}},e.id))})]}),(0,M.jsxs)(`section`,{className:`mb-6`,children:[(0,M.jsxs)(`div`,{className:`mb-2 flex items-center justify-between px-1`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs font-semibold tracking-wide`,style:{color:`var(--text-secondary)`},title:`来自 The Conversation 开放学术外刊全文源（免密钥）`,children:[(0,M.jsx)(Be,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`外刊速递`})]}),(0,M.jsxs)(`button`,{id:`btn-refresh-feed`,type:`button`,onClick:()=>d(),disabled:f,className:`flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-50`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(ot,{className:`h-3 w-3 ${f?`animate-spin`:``}`}),(0,M.jsx)(`span`,{children:f?`拉取中`:`刷新拉取`})]})]}),(0,M.jsx)(`div`,{className:`mb-2.5 flex flex-wrap gap-1 px-1`,children:N.map(e=>{let t=c===e.id;return(0,M.jsx)(`button`,{type:`button`,disabled:f,onClick:()=>u(e.id),className:`rounded px-2 py-0.5 text-[11px] transition-colors cursor-pointer disabled:opacity-50`,style:{backgroundColor:t?`var(--accent-primary-soft)`:`var(--bg-elevated)`,color:t?`var(--accent-primary)`:`var(--text-secondary)`,fontWeight:t?600:400},children:e.label},e.id)})}),p&&(0,M.jsx)(`div`,{className:`mb-2 rounded-md border px-2.5 py-2 text-[11px] leading-relaxed`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:p}),r.length>0?(0,M.jsx)(`div`,{className:`space-y-1`,children:r.map(e=>(0,M.jsx)(an,{article:e,active:e.id===s,badgeText:o.has(e.id)?`已存本地`:void 0,onSelect:()=>{l(e),window.innerWidth<1024&&t()}},e.id))}):(0,M.jsx)(`p`,{className:`px-2 py-2 text-xs leading-relaxed`,style:{color:`var(--text-muted)`},children:`点击「刷新拉取」即可获取 The Conversation 科技、商业、环境与社会最新全文外刊；点开阅读后自动永久保存至本地。`})]}),(0,M.jsxs)(`section`,{children:[(0,M.jsxs)(`div`,{className:`mb-2 flex items-center justify-between px-1`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5 text-xs font-semibold tracking-wide`,style:{color:`var(--text-secondary)`},children:[(0,M.jsx)(ne,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`本地已存文章`}),_>0&&(0,M.jsxs)(`span`,{className:`text-[11px] font-normal`,style:{color:`var(--text-muted)`},children:[`(`,_,`)`]})]}),(0,M.jsx)(`button`,{type:`button`,onClick:g,className:`text-[11px] underline-offset-2 hover:underline cursor-pointer`,style:{color:`var(--accent-primary)`},children:`+ 粘贴真题`})]}),_>0?(0,M.jsxs)(`div`,{className:`space-y-1`,children:[i.map(e=>(0,M.jsx)(an,{article:e,active:e.id===s,badgeText:`自动保存`,onSelect:()=>{l(e),window.innerWidth<1024&&t()},onDelete:()=>m(e.id)},e.id)),a.map(e=>(0,M.jsx)(an,{article:e,active:e.id===s,badgeText:`手动导入`,onSelect:()=>{l(e),window.innerWidth<1024&&t()},onDelete:()=>h(e.id)},e.id))]}):(0,M.jsx)(`p`,{className:`px-2 py-1.5 text-xs leading-relaxed`,style:{color:`var(--text-muted)`},children:`点开任意拉取到的新外刊，或手动粘贴导入真题，都会永久保存在此，除非你主动点击删除。`})]})]})]})}function sn(e,t=`en-GB`){if(typeof window>`u`||!(`speechSynthesis`in window))return!1;let n=e.trim();if(!n)return!1;try{let e=window.speechSynthesis;e.cancel();let r=new SpeechSynthesisUtterance(n);r.lang=t,r.rate=n.split(/\s+/).length>4?.94:.92,r.pitch=1;let i=e.getVoices();if(i.length>0){let e=i.find(e=>e.lang.toLowerCase()===t.toLowerCase())||i.find(e=>e.lang.toLowerCase().startsWith(t.toLowerCase().slice(0,5)))||i.find(e=>e.lang.toLowerCase().startsWith(`en`));e&&(r.voice=e)}return e.speak(r),!0}catch{return!1}}function cn({selection:e,result:t,accent:n,onToggleAccent:r,onClose:i,onSwitchPhraseOrWord:a,onLookupRelatedWord:o,isSaved:s,onToggleSave:c}){let l=e=>{sn(e,n)};if(!e||!t)return(0,M.jsx)(`aside`,{"aria-label":`词源词典卡片`,className:`hidden w-[380px] shrink-0 border-l px-6 py-8 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto xl:w-[410px]`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:(0,M.jsxs)(`div`,{className:`mt-6 space-y-5`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,style:{color:`var(--accent-primary)`},children:[(0,M.jsx)(oe,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{className:`text-xs font-semibold tracking-widest uppercase`,children:`Oxford Etymology Desk`})]}),(0,M.jsx)(`h2`,{className:`font-zh-serif text-lg font-semibold`,style:{color:`var(--text-primary)`},children:`安静查词 · 词源积木`}),(0,M.jsx)(`p`,{className:`text-sm leading-relaxed`,style:{color:`var(--text-secondary)`},children:`点击左侧正文中的任意单词，系统将先扫描前后词窗优先识别考研固定短语，再呈现拉丁/希腊词源拆解、简单英英近义词与标准朗读。`}),(0,M.jsxs)(`div`,{className:`space-y-2.5 rounded-lg border p-4 text-xs`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`,color:`var(--text-secondary)`},children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{children:`内置考研固定短语库`}),(0,M.jsx)(`span`,{className:`font-semibold tabular-nums`,style:{color:`var(--text-primary)`},children:`346 条`})]}),(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{children:`本地前缀 / 词根 / 后缀表`}),(0,M.jsx)(`span`,{className:`font-semibold tabular-nums`,style:{color:`var(--text-primary)`},children:`185 · 265 · 74`})]}),(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{children:`考研核心与熟词僻义离线词库`}),(0,M.jsx)(`span`,{className:`font-semibold tabular-nums`,style:{color:`var(--text-primary)`},children:`5,600+ 词`})]})]}),(0,M.jsx)(`p`,{className:`text-xs leading-relaxed`,style:{color:`var(--text-muted)`},children:`建议先开启「意群节奏 ·」顺着句意线性读完一整段，再点选卡壳的词与短语。`})]})});let u=!!e.matchedPhrase,d=t.isPhrase&&!!t.phraseEntry;return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`div`,{className:`fixed inset-0 z-30 bg-black/25 lg:hidden`,onClick:i,"aria-hidden":`true`}),(0,M.jsx)(`aside`,{"aria-label":`词源词典卡片`,className:`fixed right-0 bottom-0 left-0 z-40 max-h-[78vh] overflow-y-auto rounded-t-2xl border-t px-5 py-5 shadow-xl lg:sticky lg:top-14 lg:z-10 lg:h-[calc(100vh-3.5rem)] lg:max-h-none lg:w-[380px] lg:shrink-0 lg:rounded-none lg:border-t-0 lg:border-l lg:px-6 lg:py-6 lg:shadow-none xl:w-[410px]`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:(0,M.jsxs)(`div`,{className:`animate-reveal space-y-5`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[d?(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-[11px] font-medium`,style:{backgroundColor:`var(--accent-secondary-soft)`,color:`var(--accent-secondary)`},children:`固定短语优先命中`}):(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-[11px] font-medium`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:`词源与英英释义`}),u&&(0,M.jsxs)(`button`,{id:`btn-switch-phrase-word`,type:`button`,onClick:a,className:`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer hover:underline`,style:{color:`var(--accent-primary)`},children:[(0,M.jsx)(re,{className:`h-3 w-3`}),(0,M.jsx)(`span`,{children:d?`拆解单词「${e.clickedWord}」`:`返回短语「${e.matchedPhrase?.phrase}」`})]})]}),(0,M.jsx)(`button`,{id:`btn-close-dict`,type:`button`,onClick:i,"aria-label":`关闭词典卡片`,className:`rounded p-1 transition-colors cursor-pointer`,style:{color:`var(--text-muted)`},children:(0,M.jsx)(St,{className:`h-4 w-4`})})]}),(0,M.jsxs)(`div`,{className:`border-b pb-4`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h2`,{className:`font-editorial text-2xl leading-tight font-bold break-words`,style:{color:`var(--text-primary)`},children:t.term}),(0,M.jsxs)(`div`,{className:`mt-1.5 flex flex-wrap items-center gap-2 text-xs`,children:[!d&&t.surface.toLowerCase()!==t.lemma.toLowerCase()&&(0,M.jsxs)(`span`,{className:`rounded px-1.5 py-0.5 font-medium`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[`原形还原：`,t.surface,` → `,t.lemma]}),t.phonetic&&(0,M.jsx)(`span`,{className:`font-mono text-xs`,style:{color:`var(--text-muted)`},children:t.phonetic})]})]}),(0,M.jsx)(`button`,{id:`btn-save-vocab`,type:`button`,onClick:c,className:`flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:s?`var(--accent-primary)`:`var(--border-strong)`,backgroundColor:s?`var(--accent-primary-soft)`:`var(--bg-page)`,color:s?`var(--accent-primary)`:`var(--text-primary)`},children:s?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(le,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`已收藏`})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(de,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`收藏`})]})})]}),(0,M.jsxs)(`div`,{className:`mt-3 flex items-center gap-2`,children:[(0,M.jsxs)(`button`,{id:`btn-speak-term`,type:`button`,onClick:()=>l(t.term),className:`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-primary)`},children:[(0,M.jsx)(vt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`朗读`})]}),(0,M.jsx)(`button`,{id:`btn-toggle-accent`,type:`button`,onClick:r,className:`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`transparent`,color:`var(--text-secondary)`},title:`切换英音 / 美音朗读`,children:n===`en-GB`?`英音 UK`:`美音 US`}),t.radarInfo&&(0,M.jsx)(`span`,{className:`ml-auto rounded px-2 py-0.5 text-[11px] font-medium ${Ct[t.radarInfo.category].cssClass}`,children:t.radarInfo.tag})]})]}),d&&t.phraseEntry&&(0,M.jsxs)(`section`,{className:`space-y-4`,children:[(0,M.jsxs)(`div`,{className:`rounded-lg border p-4`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`},children:[(0,M.jsx)(`div`,{className:`text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--accent-secondary)`},children:`考研精准释义`}),(0,M.jsx)(`p`,{className:`font-zh-serif mt-1.5 text-base font-medium leading-relaxed`,style:{color:`var(--text-primary)`},children:t.phraseEntry.zh}),(0,M.jsxs)(`div`,{className:`mt-3 flex flex-wrap items-center gap-1.5`,children:[(0,M.jsx)(`span`,{className:`text-[11px]`,style:{color:`var(--text-muted)`},children:`英英直觉：`}),(0,M.jsx)(`span`,{className:`font-editorial text-xs italic`,style:{color:`var(--text-secondary)`},children:t.phraseEntry.en})]}),t.phraseEntry.note&&(0,M.jsx)(`p`,{className:`mt-2.5 border-t pt-2 text-xs leading-relaxed`,style:{borderColor:`var(--border-subtle)`,color:`var(--text-secondary)`},children:t.phraseEntry.note})]}),(0,M.jsxs)(`div`,{className:`rounded-lg border px-3.5 py-3 text-xs leading-relaxed`,style:{borderColor:`var(--border-subtle)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(`div`,{className:`mb-1 text-[11px] font-medium`,style:{color:`var(--text-muted)`},children:`所在原句语境`}),(0,M.jsxs)(`p`,{className:`font-editorial text-[13px] leading-relaxed`,children:[`“`,e.contextSentence,`”`]})]})]}),!d&&(0,M.jsxs)(M.Fragment,{children:[t.simpleSynonyms.length>0&&(0,M.jsxs)(`section`,{children:[(0,M.jsx)(`div`,{className:`mb-2 text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--text-muted)`},children:`英英直觉 · 常用近义替换`}),(0,M.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:t.simpleSynonyms.map(e=>(0,M.jsx)(`button`,{type:`button`,onClick:()=>o(e),className:`font-editorial rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`,color:`var(--text-primary)`},children:e},e))})]}),t.etymology&&(0,M.jsxs)(`section`,{className:`rounded-lg border p-4`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`},children:[(0,M.jsxs)(`div`,{className:`mb-3 flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--accent-primary)`},children:`词源积木拆解`}),(0,M.jsx)(`span`,{className:`text-[11px]`,style:{color:`var(--text-muted)`},children:`构词演变画面`})]}),(0,M.jsx)(`div`,{className:`flex flex-wrap items-stretch gap-2`,children:t.etymology.blocks.map((e,t)=>{let n=e.type===`prefix`?{bg:`var(--morph-prefix-bg)`,border:`var(--morph-prefix-border)`,text:`var(--morph-prefix-text)`}:e.type===`root`?{bg:`var(--morph-root-bg)`,border:`var(--morph-root-border)`,text:`var(--morph-root-text)`}:{bg:`var(--morph-suffix-bg)`,border:`var(--morph-suffix-border)`,text:`var(--morph-suffix-text)`};return(0,M.jsxs)(`div`,{className:`min-w-[84px] flex-1 rounded-md border px-2.5 py-2`,style:{backgroundColor:n.bg,borderColor:n.border},children:[(0,M.jsx)(`div`,{className:`font-editorial text-sm font-bold`,style:{color:n.text},children:e.text}),(0,M.jsx)(`div`,{className:`mt-0.5 text-[10px] font-medium`,style:{color:`var(--text-muted)`},children:e.label}),(0,M.jsx)(`div`,{className:`mt-1 text-[11px] leading-snug`,style:{color:`var(--text-secondary)`},children:e.detail})]},`${e.text}-${t}`)})}),(0,M.jsx)(`p`,{className:`mt-3 text-xs leading-relaxed`,style:{color:`var(--text-primary)`},children:t.etymology.evolution}),t.etymology.family.length>0&&(0,M.jsxs)(`div`,{className:`mt-3 border-t pt-3`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsx)(`div`,{className:`mb-1.5 text-[11px] font-medium`,style:{color:`var(--text-muted)`},children:`同根词族`}),(0,M.jsx)(`div`,{className:`space-y-1`,children:t.etymology.family.map(e=>(0,M.jsxs)(`button`,{type:`button`,onClick:()=>o(e.word),className:`flex w-full items-baseline justify-between rounded px-2 py-1 text-left text-xs transition-colors cursor-pointer hover:bg-black/5 dark:hover:bg-white/5`,children:[(0,M.jsxs)(`span`,{children:[(0,M.jsx)(`span`,{className:`font-editorial font-semibold`,style:{color:`var(--text-primary)`},children:e.word}),(0,M.jsx)(`span`,{className:`ml-1.5 font-mono text-[11px]`,style:{color:`var(--text-muted)`},children:e.pos})]}),(0,M.jsx)(`span`,{className:`ml-2 truncate text-[11px]`,style:{color:`var(--text-secondary)`},children:e.zh})]},e.word))})]})]}),t.localEntry&&(0,M.jsxs)(`section`,{className:`space-y-2`,children:[(0,M.jsx)(`div`,{className:`text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--text-muted)`},children:`考研简明释义`}),(0,M.jsx)(`p`,{className:`font-zh-serif text-[15px] leading-relaxed`,style:{color:`var(--text-primary)`},children:t.localEntry.zh}),t.localEntry.secondaryZh&&(0,M.jsxs)(`div`,{className:`flex items-start gap-2 rounded-md border px-3 py-2 text-xs`,style:{borderColor:`var(--accent-primary)`,backgroundColor:`var(--accent-primary-soft)`,color:`var(--accent-primary)`},children:[(0,M.jsx)(ft,{className:`mt-0.5 h-3.5 w-3.5 shrink-0`}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`span`,{className:`font-semibold`,children:`熟词僻义：`}),(0,M.jsx)(`span`,{children:t.localEntry.secondaryZh})]})]})]}),(0,M.jsxs)(`section`,{className:`space-y-2.5`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsx)(`span`,{className:`text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--text-muted)`},children:`英英原版释义`}),t.isLoadingApi&&(0,M.jsx)(`span`,{className:`text-[11px]`,style:{color:`var(--text-muted)`},children:`联网检索中…`})]}),t.isLoadingApi&&t.apiDefinitions.length===0?(0,M.jsxs)(`div`,{className:`space-y-2 py-1`,children:[(0,M.jsx)(`div`,{className:`h-3 w-3/4 animate-pulse rounded`,style:{backgroundColor:`var(--bg-elevated)`}}),(0,M.jsx)(`div`,{className:`h-3 w-5/6 animate-pulse rounded`,style:{backgroundColor:`var(--bg-elevated)`}})]}):t.apiDefinitions.length>0?(0,M.jsx)(`div`,{className:`space-y-3`,children:t.apiDefinitions.map((e,t)=>(0,M.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,M.jsx)(`span`,{className:`font-editorial text-xs font-semibold italic`,style:{color:`var(--accent-secondary)`},children:e.partOfSpeech}),(0,M.jsx)(`ol`,{className:`space-y-1.5 pl-4 text-xs leading-relaxed list-decimal`,children:e.definitions.map((e,t)=>(0,M.jsxs)(`li`,{style:{color:`var(--text-primary)`},children:[(0,M.jsx)(`span`,{className:`font-editorial text-[12.5px] leading-relaxed`,children:e.definition}),e.example&&(0,M.jsxs)(`p`,{className:`font-editorial mt-0.5 text-[11.5px] italic`,style:{color:`var(--text-muted)`},children:[`“`,e.example,`”`]})]},t))})]},`${e.partOfSpeech}-${t}`))}):(0,M.jsx)(`p`,{className:`text-xs leading-relaxed`,style:{color:`var(--text-muted)`},children:t.apiOffline?`当前处于离线或接口受限环境，已自动由本地考研词库与词源引擎呈现。`:`在线词典未收录该派生形式，可参考上方词源拆解与本地核心释义。`})]})]})]})})]})}var ln=[{day:1,phase:`小作文骨架`,title:`万能书信开头与结尾`,goal:`拿下所有书信通用的首尾 4 句，保证小作文上下结构稳稳不跑偏。`,reviewDays:[]},{day:2,phase:`小作文骨架`,title:`建议信 · 道歉信 · 感谢信`,goal:`熟记三大高频书信中间段核心句，拿到题目能直接套用。`,reviewDays:[1]},{day:3,phase:`小作文骨架`,title:`邀请信 · 推荐信 · 通知 Notice`,goal:`补齐剩余书信类型与通知（Notice）专用骨架，小作文全题型闭环。`,reviewDays:[1,2]},{day:4,phase:`大作文双轨`,title:`大作文第一段 A · 图画描述`,goal:`掌握图画题的“引图 → 描动作 → 点寓意”起手四句，好拼不卡壳。`,reviewDays:[3]},{day:5,phase:`大作文双轨`,title:`大作文第一段 B · 图表与数据`,goal:`专防近几年英一考图表/表格：熟记趋势升降、占比对比与引出主题四句。`,reviewDays:[4]},{day:6,phase:`大作文双轨`,title:`大作文第二段 · 正面品质与原因`,goal:`学会从“个人 + 社会”两个角度稳妥展开正面话题或趋势成因。`,reviewDays:[4,5]},{day:7,phase:`大作文双轨`,title:`大作文第二段 · 社会现象与警示`,goal:`应对科技依赖、焦虑、环保等负面或中性社会现象，一正一反讲清隐忧。`,reviewDays:[5,6]},{day:8,phase:`大作文双轨`,title:`大作文第三段 · 总结、建议与展望`,goal:`收尾四句直接定稿：总括价值、个人做法、学校/社会配合、积极收束。`,reviewDays:[6,7]},{day:9,phase:`充实小句`,title:`充实内容小句子（上）· 举例与现象`,goal:`背熟 5 句考场“补字数利器”，观点写完随手接一句，立刻落地充实。`,reviewDays:[4,8]},{day:10,phase:`充实小句`,title:`充实内容小句子（下）· 延展、让步与对比`,goal:`掌握解释、让步与对比 5 个短句，让段落自然拉长、衔接更顺滑。`,reviewDays:[5,9]},{day:11,phase:`合体清零`,title:`高频话题词包 & 整篇合体串联`,goal:`熟悉 6 大考研高频话题好拼词汇，对照 5 套合体底板默写顺一遍。`,reviewDays:[9,10],isSynthesisDay:!0},{day:12,phase:`合体清零`,title:`薄弱句总清零 & 考前速览`,goal:`把标记“不熟”的句子集中清零，之后进入 6 天自由缓冲期轻松练笔。`,reviewDays:[1,2,3,4,5,6,7,8,9,10],isSynthesisDay:!0}],un=[{id:`s1-1`,day:1,sectionLabel:`万能书信 · 开头目的句`,track:`small-letter`,en:`I am writing to [purpose, e.g. offer some suggestions on / thank you for] [topic].`,zh:`我写这封信是为了就 [主题] [表达写信目的，如：提出一些建议 / 向您致谢]。`,clozeTargets:[`writing to`,`offer some suggestions on`],exampleTopic:`例：建议信 · 改进学校图书馆服务`,exampleEn:`I am writing to offer some practical suggestions on improving the service of our school library.`,exampleZh:`我写这封信是为了就改进我校图书馆的服务提出几条实用建议。`,usageTip:`几乎所有小作文书信都能用这句开门见山，简单直白、零拼写风险。`},{id:`s1-2`,day:1,sectionLabel:`万能书信 · 承接背景开头`,track:`small-letter`,en:`Having learned that [background event], I would like to share a few ideas with you.`,zh:`得知 [背景事件] 后，我想与您分享几点想法。`,clozeTargets:[`Having learned that`,`share a few ideas`],exampleTopic:`例：活动建言 · 校园国际文化节`,exampleEn:`Having learned that our university will host an international cultural festival, I would like to share a few ideas with you.`,exampleZh:`得知我校即将举办国际文化节，我想与您分享几点想法。`,usageTip:`当题目给出明确背景信息（如听说某活动即将举办、朋友要来访）时，用这句衔接非常自然。`},{id:`s1-3`,day:1,sectionLabel:`万能书信 · 礼貌收尾句`,track:`small-letter`,en:`I hope you will find these [suggestions / details] helpful, and I look forward to your early reply.`,zh:`希望这些 [建议 / 信息] 对您有所帮助，期待您的早日回复。`,clozeTargets:[`find these`,`helpful`,`look forward to your early reply`],exampleTopic:`例：建议信 / 咨询信结尾`,exampleEn:`I hope you will find these suggestions helpful, and I look forward to your early reply.`,exampleZh:`希望这些建议对您有所帮助，期待您的早日回复。`,usageTip:`注意 look forward to 后面直接接 your early reply，简单稳妥，不容易写错形态。`},{id:`s1-4`,day:1,sectionLabel:`万能书信 · 补充联络结尾`,track:`small-letter`,en:`Please feel free to contact me if you need any further information. Best wishes to you!`,zh:`如果您需要任何进一步的信息，请随时与我联系。祝您一切顺利！`,clozeTargets:[`feel free to contact me`,`further information`],exampleTopic:`例：推荐信 / 邀请信 / 介绍信结尾`,exampleEn:`Please feel free to contact me if you need any further information. Best wishes to you!`,exampleZh:`如果您需要了解更多信息，请随时联系我。祝好！`,usageTip:`小作文字数略少时，把 s1-3 和 s1-4 任选其一或合用，可稳稳补足末尾字数。`},{id:`s2-1`,day:2,sectionLabel:`建议信 · 第一条建议`,track:`small-letter`,en:`First of all, it would be a good idea to [do action 1], as this can greatly improve [result].`,zh:`首先，[做法一] 会是个好主意，因为这能大大改善 [效果]。`,clozeTargets:[`First of all`,`good idea to`,`greatly improve`],exampleTopic:`例：建议延长图书馆自习室开放时间`,exampleEn:`First of all, it would be a good idea to extend the opening hours of the reading rooms, as this can greatly improve study efficiency.`,exampleZh:`首先，延长阅览室开放时间会是个好主意，因为这能大大提高学习效率。`,usageTip:`先提做法，再用 as 带出一句好处，一条建议就能自然写到 20+ 词。`},{id:`s2-2`,day:2,sectionLabel:`建议信 · 补充建议`,track:`small-letter`,en:`In addition, I strongly suggest that we [do action 2] so that more people can benefit from it.`,zh:`此外，我强烈建议我们 [做法二]，以便更多人能够从中受益。`,clozeTargets:[`In addition`,`strongly suggest`,`benefit from`],exampleTopic:`例：建议增加英文电子书资源`,exampleEn:`In addition, I strongly suggest that we add more online reading materials so that more students can benefit from them.`,exampleZh:`此外，我强烈建议我们增加线上阅读资料，以便更多学生从中受益。`,usageTip:`suggest that we 后直接接动词原形（如 add / organize / set up），千万别加 s 或 ed。`},{id:`s2-3`,day:2,sectionLabel:`道歉信 · 诚恳致歉与说明原因`,track:`small-letter`,en:`Please accept my sincere apology for [mistake], which was caused by [reason].`,zh:`请接受我就 [失误/爽约] 致以诚挚的歉意，这是由于 [原因] 造成的。`,clozeTargets:[`sincere apology for`,`was caused by`],exampleTopic:`例：因临时生病错过了教授的会面`,exampleEn:`Please accept my sincere apology for missing our meeting yesterday, which was caused by a sudden fever.`,exampleZh:`请接受我因昨天错过会面而致以诚挚歉意，这是由于突发高烧造成的。`,usageTip:`for 后面如果接动作，记得变成 -ing 形式（如 missing / failing to return）。`},{id:`s2-4`,day:2,sectionLabel:`道歉信 · 给出补救方案`,track:`small-letter`,en:`To make up for this inconvenience, I would like to [solution] at a time convenient for you.`,zh:`为了弥补此次不便，我希望能为您 [补救做法]，时间以您方便为准。`,clozeTargets:[`make up for`,`inconvenience`,`convenient for you`],exampleTopic:`例：提议重新约时间或归还书籍`,exampleEn:`To make up for this inconvenience, I would like to visit your office next Monday at a time convenient for you.`,exampleZh:`为了弥补此次不便，我希望下周一在您方便的时候前往您的办公室拜访。`,usageTip:`道歉信一定要有“补救措施”才算要点齐全，这句能直接拿满该要点分。`},{id:`s2-5`,day:2,sectionLabel:`感谢信 · 具体致谢与影响`,track:`small-letter`,en:`I truly appreciate your timely help with [matter], without which I could not have [achievement].`,zh:`我由衷感谢您在 [某事] 上的及时帮助，没有您的帮助，我不可能 [取得某成果]。`,clozeTargets:[`truly appreciate`,`timely help with`,`without which`],exampleTopic:`例：感谢外教帮自己修改留学申请材料`,exampleEn:`I truly appreciate your timely help with my study plan, without which I could not have completed the application on time.`,exampleZh:`我由衷感谢您对我学习计划的及时帮助，没有它我不可能按时完成申请。`,usageTip:`without which I could not have + 过去完成动作，既高级又好背，感谢信万能亮点句。`},{id:`s3-1`,day:3,sectionLabel:`邀请信 · 正式邀请与时间地点`,track:`small-letter`,en:`It is my great pleasure to invite you to attend [event], which will be held at [place] on [date].`,zh:`我非常荣幸地邀请您参加 [活动]，该活动将于 [日期] 在 [地点] 举行。`,clozeTargets:[`great pleasure to invite`,`will be held at`],exampleTopic:`例：邀请外教担任英语演讲比赛评委`,exampleEn:`It is my great pleasure to invite you to attend our campus English speech contest, which will be held in the main hall on May 15.`,exampleZh:`我非常荣幸地邀请您参加我校英语演讲比赛，活动将于 5 月 15 日在主礼堂举行。`,usageTip:`一句话同时交代“邀请意图 + 活动名 + 地点 + 时间”，信息密度高且不易漏点。`},{id:`s3-2`,day:3,sectionLabel:`邀请信 · 活动安排亮点`,track:`small-letter`,en:`During the event, we will [activity 1] and [activity 2], which will surely be a rewarding experience.`,zh:`活动期间，我们将 [环节一] 并 [环节二]，这定会是一次收获满满的体验。`,clozeTargets:[`During the event`,`rewarding experience`],exampleTopic:`例：介绍文化交流活动的具体环节`,exampleEn:`During the event, we will watch traditional paper-cutting shows and share local food, which will surely be a rewarding experience.`,exampleZh:`活动期间，我们将观赏传统剪纸表演并品尝地方美食，这定会是一次收获满满的体验。`,usageTip:`rewarding（有收获的）比 interesting 更有质感，且拼写非常简单。`},{id:`s3-3`,day:3,sectionLabel:`推荐信 · 推荐对象与双理由`,track:`small-letter`,en:`I am glad to recommend [item / place] to you because it is both [adj 1] and [adj 2].`,zh:`我很高兴向您推荐 [书籍/地点/电影]，因为它既 [特点一] 又 [特点二]。`,clozeTargets:[`recommend`,`because it is both`],exampleTopic:`例：向外国朋友推荐一部中国历史纪录片`,exampleEn:`I am glad to recommend this documentary about Chinese history to you because it is both vivid and easy to follow.`,exampleZh:`我很高兴向您推荐这部关于中国历史的纪录片，因为它既生动又通俗易懂。`,usageTip:`推荐书、城市、景点、电影都能直接套，写完这句再补一句具体细节就够篇幅了。`},{id:`s3-4`,day:3,sectionLabel:`通知 Notice · 目的与时间地点`,track:`small-notice`,en:`To enrich students' campus life, [organizer] will hold [event] at [place] at [time].`,zh:`为丰富同学们的校园生活，[主办方] 将于 [时间] 在 [地点] 举办 [活动]。`,clozeTargets:[`To enrich`,`campus life`,`will hold`],exampleTopic:`例：学生会发布志愿者招募/读书分享会通知`,exampleEn:`To enrich students' campus life, the Student Union will hold a book-sharing salon in the library hall at 3:00 p.m. this Friday.`,exampleZh:`为丰富同学们的校园生活，学生会将于本周五下午 3 点在图书馆报告厅举办读书分享沙龙。`,usageTip:`通知题顶部居中写 Notice，不要写 Dear...，结尾右下角落款（如 The Student Union）。`},{id:`s3-5`,day:3,sectionLabel:`通知 Notice · 报名与截止方式`,track:`small-notice`,en:`All students who are interested are welcome to sign up at [office / website] before [deadline].`,zh:`欢迎所有感兴趣的同学在 [截止日期] 前前往 [办公室 / 网站] 报名。`,clozeTargets:[`who are interested`,`welcome to sign up`,`before`],exampleTopic:`例：通知结尾招募/报名信息`,exampleEn:`All students who are interested are welcome to sign up on our school website before next Wednesday.`,exampleZh:`欢迎所有感兴趣的同学在下周三前登录学校官网报名。`,usageTip:`招募志愿者、社团招新、讲座通知都能用这句收尾，清晰利落。`},{id:`s4-1`,day:4,sectionLabel:`图画第一段 · 总起引图`,track:`big-picture`,en:`As is vividly shown in the drawing, [main scene or characters].`,zh:`如图画中生动展示的那样，[主要画面或人物]。`,clozeTargets:[`As is vividly shown`,`in the drawing`],exampleTopic:`例：公园晨练图（贴近近年英一图画真题）`,exampleEn:`As is vividly shown in the drawing, several residents are happily taking exercise in a newly built community park.`,exampleZh:`如图画中生动展示的那样，几位居民正在一座新建的社区公园里愉快地锻炼身体。`,usageTip:`如果是两幅对比图，把 in the drawing 换成 in the two pictures 即可，灵活通用。`},{id:`s4-2`,day:4,sectionLabel:`图画第一段 · 细节动作与配文`,track:`big-picture`,en:`Looking closely at the picture, we can see that [specific action or detail], with a caption reading "[caption]".`,zh:`仔细观察画面可以看到，[具体动作或对比细节]，下方配文写着“ [中文配文英译] ”。`,clozeTargets:[`Looking closely at`,`with a caption reading`],exampleTopic:`例：图画中的人物对话与文字提示`,exampleEn:`Looking closely at the picture, we can see that an elderly man is smiling at the green trees, with a caption reading "A park right near our home."`,exampleZh:`仔细观察画面可以看到，一位老人正微笑着望向绿树，配文写着“家门口的公园”。`,usageTip:`图画题常有中文小字提示，把大意翻成简短英文放进引号里，阅卷老师一眼就能看到你审题准确。`},{id:`s4-3`,day:4,sectionLabel:`图画第一段 · 挖掘寓意`,track:`big-picture`,en:`Simple as the drawing appears, it conveys a clear and meaningful message about [core theme].`,zh:`这幅画看似简单，却传递出关于 [核心主题] 的清晰而深刻的信息。`,clozeTargets:[`Simple as the drawing appears`,`conveys a clear and meaningful message`],exampleTopic:`例：点出“坚持”或“生态惠民”主题`,exampleEn:`Simple as the drawing appears, it conveys a clear and meaningful message about how better public facilities improve daily happiness.`,exampleZh:`这幅画看似简单，却传递出关于完善公共设施如何提升日常幸福感的深刻信息。`,usageTip:`Simple as the drawing appears 放在句首特别干净利落，比直接写 Although 更有层次。`},{id:`s4-4`,day:4,sectionLabel:`图画第一段 · 顺滑过渡到第二段`,track:`big-picture`,en:`The picture clearly reminds us of the great importance of [key quality / issue] in our daily life.`,zh:`这幅画清楚地提醒着我们，[核心品质 / 问题] 在日常生活中至关重要。`,clozeTargets:[`reminds us of`,`great importance of`],exampleTopic:`例：正面品质（合作 / 坚持 / 读书）收束首段`,exampleEn:`The picture clearly reminds us of the great importance of staying persistent when facing difficulties in our daily life.`,exampleZh:`这幅画清楚地提醒着我们，在日常生活中面对困难时保持坚持的重要性。`,usageTip:`第一段控制在 3 句话（约 50–65 词）最稳，s4-1 + s4-2 + s4-3/s4-4 刚好黄金比例。`},{id:`s5-1`,day:5,sectionLabel:`图表第一段 · 总述图表主题与年份`,track:`big-chart`,en:`As is clearly shown in the [chart / table], there have been marked changes in [topic] from [year A] to [year B].`,zh:`如图表 / 表格清晰所示，从 [年份A] 到 [年份B]，[主题] 发生了显著变化。`,clozeTargets:[`clearly shown in the`,`marked changes in`],exampleTopic:`例：2025英一趋势风格 · 居民消费/耐用消费品变化`,exampleEn:`As is clearly shown in the table, there have been marked changes in household ownership of major consumer goods from 2014 to 2023.`,exampleZh:`如表格清晰所示，2014 年至 2023 年间，家庭主要消费品的拥有量发生了显著变化。`,usageTip:`柱状图用 bar chart，折线图用 line chart，饼图用 pie chart，表格用 table，通用就写 chart。`},{id:`s5-2`,day:5,sectionLabel:`图表第一段 · 上升与下降趋势对比`,track:`big-chart`,en:`Specifically, the number of [item A] rose steadily from [data 1] to [data 2], whereas [item B] showed a slight decline.`,zh:`具体而言，[项目A] 的数量从 [数据1] 稳步上升至 [数据2]，而 [项目B] 则略有下降。`,clozeTargets:[`Specifically`,`rose steadily from`,`whereas`,`slight decline`],exampleTopic:`例：线上阅读与纸质阅读趋势对比`,exampleEn:`Specifically, the number of digital readers rose steadily from 35% to 78%, whereas traditional newspaper reading showed a slight decline.`,exampleZh:`具体而言，数字阅读人群比例从 35% 稳步升至 78%，而传统报纸阅读则略有下降。`,usageTip:`如果都是上升，把 whereas 后半句改成 while [item B] grew even faster from ... to ...。`},{id:`s5-3`,day:5,sectionLabel:`图表第一段 · 占比与排名描述`,track:`big-chart`,en:`Among all the categories listed, [item A] takes the largest share at [percentage], followed by [item B] at [percentage].`,zh:`在列出的所有类别中，[项目A] 占比最大，达到 [比例]，紧随其后的是 [项目B]，占 [比例]。`,clozeTargets:[`Among all the categories`,`takes the largest share`,`followed by`],exampleTopic:`例：大学生课余活动/消费结构饼图或柱状图`,exampleEn:`Among all the categories listed, online learning takes the largest share at 46%, followed by sports and fitness at 28%.`,exampleZh:`在列出的所有类别中，线上学习占比最大，达到 46%，紧随其后的是体育锻炼，占 28%。`,usageTip:`遇到没有年份变化、只给各项百分比的图表（如问卷调查结果），直接用这句最精准！`},{id:`s5-4`,day:5,sectionLabel:`图表第一段 · 提炼数据背后的现象`,track:`big-chart`,en:`The data above clearly reflect a growing trend in modern society that deserves our close attention.`,zh:`上述数据清晰地反映出当代社会一个日益显著的趋势，值得我们密切关注。`,clozeTargets:[`data above clearly reflect`,`growing trend`,`close attention`],exampleTopic:`例：图表第一段万能收尾句`,exampleEn:`The data above clearly reflect a growing trend in modern lifestyle that deserves our close attention.`,exampleZh:`上述数据清晰地反映出当代生活方式中一个日益显著的趋势，值得我们密切关注。`,usageTip:`这句和任何数据图都能无缝对接，写完直接进第二段分析原因；如果是“图画+图表混合题”，第一段可各写 1 句图画和 1 句数据再接本句。`},{id:`s6-1`,day:6,sectionLabel:`第二段 · 原因分析总起句`,track:`big-body`,en:`Several main reasons can explain why [this trend / quality] has gained such wide attention.`,zh:`有几个主要原因可以解释为何 [这一趋势 / 品质] 受到如此广泛的关注。`,clozeTargets:[`Several main reasons`,`explain why`,`wide attention`],exampleTopic:`例：解释为什么越来越多年轻人热爱博物馆或健身`,exampleEn:`Several main reasons can explain why visiting museums has gained such wide attention among young people.`,exampleZh:`有几个主要原因可以解释为何逛博物馆在年轻人中受到如此广泛的关注。`,usageTip:`无论图画题还是图表题，第二段第一句亮出“分析原因”的信号，阅卷老师立刻觉得逻辑清楚。`},{id:`s6-2`,day:6,sectionLabel:`第二段 · 原因一（个人层面）`,track:`big-body`,en:`First and foremost, on a personal level, [positive quality / habit] helps people build confidence and achieve long-term goals.`,zh:`首先，在个人层面上，[积极品质 / 习惯] 帮助人们建立自信并实现长期目标。`,clozeTargets:[`First and foremost`,`on a personal level`,`achieve long-term goals`],exampleTopic:`例：坚持运动 / 持续学习带来的个人成长`,exampleEn:`First and foremost, on a personal level, regular reading helps people broaden their horizons and achieve long-term goals.`,exampleZh:`首先，在个人层面上，规律阅读帮助人们开阔眼界并实现长期目标。`,usageTip:`想不出分论点时，就用“个人层面 (on a personal level) + 社会层面 (from a broader perspective)”万能二分法！`},{id:`s6-3`,day:6,sectionLabel:`第二段 · 原因二（社会与现实层面）`,track:`big-body`,en:`Furthermore, from a broader perspective, it meets the real needs of modern society and brings lasting benefits to the public.`,zh:`此外，从更广阔的视角看，它满足了现代社会的现实需求，并为公众带来持久益处。`,clozeTargets:[`Furthermore`,`broader perspective`,`meets the real needs`,`lasting benefits`],exampleTopic:`例：绿色出行 / 公共文化设施 / 科技升级的社会价值`,exampleEn:`Furthermore, from a broader perspective, green travel meets the real needs of modern cities and brings lasting benefits to the public.`,exampleZh:`此外，从更广阔的视角看，绿色出行满足了现代城市的现实需求，并为公众带来持久益处。`,usageTip:`把 it 替换成文章关键词，几乎能无缝适配经济、文化、环保、民生等所有积极话题。`},{id:`s6-4`,day:6,sectionLabel:`第二段 · 反面假设强化正面观点`,track:`big-body`,en:`Without [key quality], even the brightest plans can easily fail when real challenges appear.`,zh:`没有 [核心品质]，即使最美好的计划在遇到真正挑战时也容易落空。`,clozeTargets:[`Without`,`brightest plans`,`real challenges appear`],exampleTopic:`例：强调坚持、合作或自律不可或缺`,exampleEn:`Without steady effort, even the brightest plans can easily fail when real challenges appear.`,exampleZh:`没有持续的努力，即使最美好的计划在遇到真正挑战时也容易落空。`,usageTip:`正面话题写到词穷时，用一句“如果没有它……”反面衬托，既拉长篇幅又很有说服力。`},{id:`s7-1`,day:7,sectionLabel:`第二段 · 社会现象深层原因总起`,track:`big-body`,en:`Behind this striking trend lie two major factors that we cannot afford to ignore.`,zh:`在这一引人注目的趋势背后，隐藏着两个我们不容忽视的主要因素。`,clozeTargets:[`Behind this striking trend`,`major factors`,`cannot afford to ignore`],exampleTopic:`例：过度依赖手机 / 快餐文化 / 消费变化等现象`,exampleEn:`Behind this striking trend of smartphone overuse lie two major factors that we cannot afford to ignore.`,exampleZh:`在过度使用手机这一引人注目的趋势背后，隐藏着两个我们不容忽视的主要因素。`,usageTip:`中性图表趋势题、负面警示图画题都能用这句领起第二段，自然又地道。`},{id:`s7-2`,day:7,sectionLabel:`第二段 · 现实驱动因素（快节奏与便利）`,track:`big-body`,en:`On the one hand, the rapid pace of modern life and easy access to [technology / convenience] have greatly changed people's daily habits.`,zh:`一方面，现代生活的快节奏以及 [科技 / 便利条件] 的唾手可得，极大地改变了人们的日常习惯。`,clozeTargets:[`rapid pace of modern life`,`easy access to`,`daily habits`],exampleTopic:`例：外卖、短视频或网购普及的原因`,exampleEn:`On the one hand, the rapid pace of modern life and easy access to online platforms have greatly changed people's shopping habits.`,exampleZh:`一方面，现代生活的快节奏和网络平台的触手可及，极大地改变了人们的购物习惯。`,usageTip:`“快节奏 + 技术/平台便利”是解释当代社会现象最百搭的万金油成因。`},{id:`s7-3`,day:7,sectionLabel:`第二段 · 指出潜在危害或隐忧`,track:`big-body`,en:`On the other hand, if we rely too heavily on [behavior], it may quietly weaken our [ability / health / focus].`,zh:`另一方面，如果我们过度依赖 [某种行为]，它可能会悄然削弱我们的 [能力 / 健康 / 专注力]。`,clozeTargets:[`rely too heavily on`,`quietly weaken`],exampleTopic:`例：过度依赖 AI 工具或短视频的隐忧`,exampleEn:`On the other hand, if we rely too heavily on short videos for entertainment, it may quietly weaken our focus and deep thinking.`,exampleZh:`另一方面，如果我们过度依赖短视频来消遣，它可能会悄然削弱我们的专注力和深度思考能力。`,usageTip:`用 may quietly weaken（可能会悄然削弱）语气客观理性，符合考研高分议论调性，不走极端。`},{id:`s7-4`,day:7,sectionLabel:`第二段 · 辩证提醒收束`,track:`big-body`,en:`Therefore, while enjoying the convenience it brings, we should stay alert to the hidden risks behind it.`,zh:`因此，在享受它带来的便利的同时，我们也应对其背后的隐忧保持警觉。`,clozeTargets:[`while enjoying the convenience`,`stay alert to`,`hidden risks`],exampleTopic:`例：辩证看待科技与现代生活趋势`,exampleEn:`Therefore, while enjoying the convenience digital tools bring, we should stay alert to the hidden risks behind them.`,exampleZh:`因此，在享受数字工具带来便利的同时，我们也应对其背后的隐忧保持警觉。`,usageTip:`科技类、双刃剑类话题的黄金收尾句，瞬间让文章立意显出辩证感。`},{id:`s8-1`,day:8,sectionLabel:`第三段 · 总结定调`,track:`big-ending`,en:`In conclusion, [core theme] plays a vital role in shaping both our personal growth and social progress.`,zh:`总之，[核心主题] 在塑造个人成长与推动社会进步方面都发挥着至关重要的作用。`,clozeTargets:[`In conclusion`,`plays a vital role in`,`personal growth and social progress`],exampleTopic:`例：文化传承 / 绿色生活 / 坚持学习结尾`,exampleEn:`In conclusion, preserving traditional culture plays a vital role in shaping both our personal growth and social progress.`,exampleZh:`总之，保护传统文化在塑造个人成长与推动社会进步方面都发挥着至关重要的作用。`,usageTip:`如果话题是负面问题，把 [core theme] 换成 dealing with this issue wisely（明智应对这一问题）即可复用！`},{id:`s8-2`,day:8,sectionLabel:`第三段 · 个人行动建议`,track:`big-ending`,en:`As individuals, especially young people, we should take practical steps to [good action] in our daily routine.`,zh:`作为个人，尤其是年轻人，我们应在日常生活中采取切实行动去 [积极做法]。`,clozeTargets:[`As individuals`,`take practical steps to`,`daily routine`],exampleTopic:`例：呼吁年轻人养成健康阅读/环保习惯`,exampleEn:`As individuals, especially young people, we should take practical steps to cut down on screen time and read more books in our daily routine.`,exampleZh:`作为个人，尤其是年轻人，我们应在日常生活中采取切实行动，减少刷屏时间、多读书。`,usageTip:`考研结尾最稳的结构就是“个人怎么做 + 社会/学校怎么做”，避免喊空口号。`},{id:`s8-3`,day:8,sectionLabel:`第三段 · 学校与社会配合`,track:`big-ending`,en:`Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for [goal].`,zh:`与此同时，学校和社区应当提供更好的引导，并为 [目标] 营造健康环境。`,clozeTargets:[`Meanwhile`,`provide better guidance`,`healthy environment`],exampleTopic:`例：呼吁营造全民健身或创新氛围`,exampleEn:`Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for lifelong learning.`,exampleZh:`与此同时，学校和社区应当提供更好的引导，为终身学习营造健康环境。`,usageTip:`ought to 与 should 意思相同，交替使用可以避免同一段里连续重复 should。`},{id:`s8-4`,day:8,sectionLabel:`第三段 · 积极展望收尾`,track:`big-ending`,en:`Only by working together in this way can we look forward to a brighter and more balanced future.`,zh:`唯有通过这种方式携手努力，我们才能迎来更加光明、更加均衡的未来。`,clozeTargets:[`Only by working together`,`can we look forward to`,`more balanced future`],exampleTopic:`例：大作文通用收官句`,exampleEn:`Only by working together in this way can we look forward to a brighter and more balanced future.`,exampleZh:`唯有通过这种方式携手努力，我们才能迎来更加光明、更加均衡的未来。`,usageTip:`Only by ... can we ... 是考场极易背牢的加分句型，记住 can we 的语序就能稳拿印象分。`},{id:`s9-1`,day:9,sectionLabel:`充实小句 · 举例落地 ①`,track:`filler`,fillerCategory:`example`,en:`Take [a common example] as a case in point: [concrete result].`,zh:`以 [常见例子] 为例：[具体结果或表现]。`,clozeTargets:[`Take`,`as a case in point`],exampleTopic:`例：用“国产智能家电 / 校园图书馆”举具体例子`,exampleEn:`Take public parks in Chinese cities as a case in point: they give residents free and pleasant spaces to relax after work.`,exampleZh:`以中国城市的公园为例：它们为居民提供了下班后免费而舒适的放松空间。`,usageTip:`第二段写完一个抽象观点却不知道怎么往下接时，直接冒出这句举个身边小例子，立刻多出 20 词且显得很扎实！`},{id:`s9-2`,day:9,sectionLabel:`充实小句 · 举例落地 ②`,track:`filler`,fillerCategory:`example`,en:`A clear example of this can be seen in [daily life / campus / work], where [concrete scene].`,zh:`这在 [日常生活 / 校园 / 职场] 中有一个明显的例子：[具体场景]。`,clozeTargets:[`A clear example of this`,`can be seen in`,`where`],exampleTopic:`例：举例说明年轻人学习方式或消费方式的变化`,exampleEn:`A clear example of this can be seen on university campuses, where students widely use study apps to plan their daily schedules.`,exampleZh:`这在大学校园里有一个明显的例子：学生们普遍使用学习软件来规划日常安排。`,usageTip:`不需要背名人名言！举校园、家庭、社区里的普通人场景，既真实又好拼。`},{id:`s9-3`,day:9,sectionLabel:`充实小句 · 现状佐证 ①`,track:`filler`,fillerCategory:`phenomenon`,en:`In today's fast-paced world, it has become increasingly common for people to [behavior].`,zh:`在当今快节奏的世界里，人们 [某种行为] 已变得越来越普遍。`,clozeTargets:[`today's fast-paced world`,`increasingly common for people to`],exampleTopic:`例：引出当代人的消费、运动或学习现状`,exampleEn:`In today's fast-paced world, it has become increasingly common for people to choose healthy outdoor activities on weekends.`,exampleZh:`在当今快节奏的世界里，人们在周末选择健康的户外活动已变得越来越普遍。`,usageTip:`放在第二段开头做背景铺垫，或接在图表数据后面做现实呼应，非常自然。`},{id:`s9-4`,day:9,sectionLabel:`充实小句 · 现状佐证 ②`,track:`filler`,fillerCategory:`phenomenon`,en:`Nowadays, almost everywhere we look, we can notice signs of [trend / change].`,zh:`如今，放眼望去，我们几乎随处都能看到 [这一趋势 / 变化] 的迹象。`,clozeTargets:[`almost everywhere we look`,`notice signs of`],exampleTopic:`例：佐证环保意识增强、国潮兴起或数字生活普及`,exampleEn:`Nowadays, almost everywhere we look, we can notice signs of growing interest in traditional Chinese culture.`,exampleZh:`如今，放眼望去，我们几乎随处都能看到人们对中华传统文化兴趣日增的迹象。`,usageTip:`短小好记，专门用来承接第一段画面或数据，把“画里/表里”拉回到“现实生活里”。`},{id:`s9-5`,day:9,sectionLabel:`充实小句 · 现象拔高`,track:`filler`,fillerCategory:`phenomenon`,en:`This shift is not a passing fashion; instead, it reflects a deeper change in people's values.`,zh:`这种转变并非一时风尚；相反，它反映出人们观念上的深层变化。`,clozeTargets:[`not a passing fashion`,`reflects a deeper change`],exampleTopic:`例：拔高图表趋势（如消费升级、国货热、户外热）`,exampleEn:`This shift is not a passing fashion; instead, it reflects a deeper change in people's pursuit of a better quality of life.`,exampleZh:`这种转变并非一时风尚；相反，它反映出人们对更高生活品质追求的深层变化。`,usageTip:`特别适合图表大作文！写完数据变化后加上这句，立刻把“报数字”提升到“看本质”。`},{id:`s10-1`,day:10,sectionLabel:`充实小句 · 解释延展 ①`,track:`filler`,fillerCategory:`elaboration`,en:`In other words, [restate point simply] matters much more than [surface thing].`,zh:`换句话说，[用更直白的话重申核心观点] 远比 [表面事物] 重要得多。`,clozeTargets:[`In other words`,`matters much more than`],exampleTopic:`例：换种说法强调内功、过程或真实体验`,exampleEn:`In other words, steady daily practice matters much more than last-minute rushing before an exam.`,exampleZh:`换句话说，日常持续练习远比考前临时抱佛脚重要得多。`,usageTip:`考场觉得某句话说得太干瘪时，用 In other words 换个直白说法再解释一遍，字数和清晰度双丰收。`},{id:`s10-2`,day:10,sectionLabel:`充实小句 · 结果递进 ②`,track:`filler`,fillerCategory:`elaboration`,en:`As a result, people not only [benefit 1], but also gain a stronger sense of [benefit 2].`,zh:`结果是，人们不仅能 [好处一]，还能获得更强烈的 [好处二 / 归属感 / 成就感]。`,clozeTargets:[`As a result`,`not only`,`gain a stronger sense of`],exampleTopic:`例：延展某种好习惯或公共政策带来的双重收获`,exampleEn:`As a result, people not only stay physically fit, but also gain a stronger sense of happiness and community.`,exampleZh:`结果是，人们不仅保持了身体健康，还获得了更强烈的幸福感与社区归属感。`,usageTip:`a stronger sense of 后可百搭 happiness / confidence / belonging / responsibility 等简单词。`},{id:`s10-3`,day:10,sectionLabel:`充实小句 · 让步缓冲 ①`,track:`filler`,fillerCategory:`concession`,en:`Admittedly, [something] may seem [hard / slow] at first, yet its long-term rewards are well worth the effort.`,zh:`诚然，[某事] 起初可能显得 [困难 / 见效慢]，但它的长期回报完全值得付出努力。`,clozeTargets:[`Admittedly`,`may seem`,`well worth the effort`],exampleTopic:`例：回应“坚持太难 / 环保成本高 / 读书见效慢”`,exampleEn:`Admittedly, developing a reading habit may seem slow at first, yet its long-term rewards are well worth the effort.`,exampleZh:`诚然，养成阅读习惯起初可能见效很慢，但它的长期回报完全值得付出努力。`,usageTip:`用 Admittedly... yet... 先退一步再拉回来，段落瞬间显得思考周全，而且特别好套。`},{id:`s10-4`,day:10,sectionLabel:`充实小句 · 让步平衡 ②`,track:`filler`,fillerCategory:`concession`,en:`While [A] has its own value, we should never overlook the importance of [B].`,zh:`尽管 [A] 有其自身价值，但我们绝不能忽视 [B] 的重要性。`,clozeTargets:[`has its own value`,`never overlook the importance of`],exampleTopic:`例：平衡“线上效率与线下交流”或“物质与精神”`,exampleEn:`While online tools have their own value, we should never overlook the importance of face-to-face communication.`,exampleZh:`尽管线上工具有其自身价值，但我们绝不能忽视面对面交流的重要性。`,usageTip:`遇到“二选一 / 对比类”图画或图表题，把两边放进 [A] 和 [B]，一句话立住核心立场。`},{id:`s10-5`,day:10,sectionLabel:`充实小句 · 对比强调`,track:`filler`,fillerCategory:`contrast`,en:`Compared with [old way], [new way] is far more practical and better suited to our daily needs.`,zh:`与 [旧方式] 相比，[新方式] 要实用得多，也更契合我们的日常需求。`,clozeTargets:[`Compared with`,`far more practical`,`better suited to`],exampleTopic:`例：图表题对比两种方式（如移动支付、数字阅读、绿色出行）`,exampleEn:`Compared with carrying cash, mobile payment is far more practical and better suited to our daily needs.`,exampleZh:`与携带现金相比，移动支付要实用得多，也更契合我们的日常需求。`,usageTip:`图表题经常出现两个事物一升一降，第二段解释为什么新事物胜出时，直接插这句就对了。`}],dn=[{id:`pack-growth`,title:`成长与个人品质`,subtitle:`坚持、自信、合作、创新、读书学习`,words:[{en:`steady effort`,zh:`持续努力`,usage:`比 perseverance 好拼得多，不易拼错`},{en:`team spirit`,zh:`团队精神`,usage:`合作类图画高频替换词`},{en:`lifelong learning`,zh:`终身学习`,usage:`读书、考研、技能提升通用`},{en:`step out of one’s comfort zone`,zh:`走出舒适区`,usage:`勇于尝试、突破自我类话题`},{en:`broaden one’s horizons`,zh:`开阔眼界`,usage:`阅读、旅行、交流通用好处`},{en:`stay focused`,zh:`保持专注`,usage:`应对浮躁、坚持目标实用短语`}]},{id:`pack-tech`,title:`科技与数字生活`,subtitle:`智能手机、AI、网购、线上学习、双刃剑`,words:[{en:`digital tools`,zh:`数字工具`,usage:`统称手机、软件、AI 等，安全百搭`},{en:`daily convenience`,zh:`日常便利`,usage:`描述科技带来的好处`},{en:`screen time`,zh:`屏幕使用时间`,usage:`谈论低头族、沉迷手机极地道`},{en:`deep thinking`,zh:`深度思考`,usage:`碎片化阅读的对照词`},{en:`face-to-face communication`,zh:`面对面交流`,usage:`社交疏离话题必用短语`},{en:`use ... wisely`,zh:`明智使用……`,usage:`科技类结尾呼吁万能收尾`}]},{id:`pack-chart`,title:`图表趋势与民生消费`,subtitle:`近几年英一图表/表格题高频词，好拼零风险`,words:[{en:`rise steadily`,zh:`稳步上升`,usage:`描述持续增长的曲线或数字`},{en:`grow rapidly`,zh:`快速增长`,usage:`描述大幅飙升的数据项`},{en:`show a slight decline`,zh:`略有下降`,usage:`描述缓慢回落的数据项`},{en:`take the largest share`,zh:`占最大比重`,usage:`饼图、比例柱状图首选`},{en:`living standards`,zh:`生活水平`,usage:`解释居民消费/耐用品增长的万金油原因`},{en:`quality of life`,zh:`生活品质`,usage:`休闲、健身、文旅消费升级主题词`}]},{id:`pack-culture`,title:`文化传承与交流`,subtitle:`传统节日、博物馆、非遗、中外互鉴`,words:[{en:`traditional culture`,zh:`传统文化`,usage:`文化类大作文最稳核心词`},{en:`cultural heritage`,zh:`文化遗产`,usage:`古建筑、非遗、博物馆话题`},{en:`keep ... alive`,zh:`让……焕发活力`,usage:`传承创新的简练表达`},{en:`cultural pride`,zh:`文化自豪感`,usage:`年轻人喜爱国风、传统艺术的原因`},{en:`bridge the gap between ...`,zh:`拉近……之间的距离`,usage:`中外交流、代际沟通通用`},{en:`pass down to the next generation`,zh:`传承给下一代`,usage:`结尾升华极自然`}]},{id:`pack-eco`,title:`生态环保与公共空间`,subtitle:`公园建设、绿色出行、节能减排、人与自然`,words:[{en:`green lifestyle`,zh:`绿色生活方式`,usage:`低碳、环保、简约生活总称`},{en:`public green spaces`,zh:`公共绿地/公园`,usage:`贴合社区公园、城市生态真题`},{en:`save energy`,zh:`节约能源`,usage:`具体个人行动建议，简单好拼`},{en:`protect natural resources`,zh:`保护自然资源`,usage:`环保类结尾常用措施`},{en:`live in harmony with nature`,zh:`与自然和谐共处`,usage:`生态话题高分结尾句芯`},{en:`public health`,zh:`公众健康`,usage:`把环境与居民幸福感自然挂钩`}]},{id:`pack-youth`,title:`青年选择与校园教育`,subtitle:`职业规划、志愿服务、健康作息、压力调节`,words:[{en:`career planning`,zh:`职业规划`,usage:`毕业去向、实习选择类图表/图画`},{en:`volunteer work`,zh:`志愿服务`,usage:`小作文招募与大作文社会责任`},{en:`practical skills`,zh:`实用技能`,usage:`高校培养与个人成长原因`},{en:`physical and mental health`,zh:`身心健康`,usage:`运动、减压、作息类万能收益词`},{en:`social responsibility`,zh:`社会责任感`,usage:`青年担当类结尾拔高词`},{en:`make wise choices`,zh:`做出明智选择`,usage:`人生道路、消费与就业话题收尾`}]}],fn=[{id:`tpl-small-letter`,title:`小作文 · 通用书信底板（建议/邀请/感谢可替换）`,badge:`小作文 10分`,scenario:`适用于建议信、邀请信、推荐信、致谢信等绝大多数书信真题，替换中间 2 句功能句即可成篇。`,wordCountHint:`成文约 105–120 词（考场要求约 100 词）`,paragraphs:[{label:`称呼与首段（交代目的）`,en:`Dear [Sir or Madam / Friend’s Name],
I am writing to [offer some practical suggestions on / invite you to] [topic]. Having learned that [background detail], I would like to share a few ideas with you.`,zh:`尊敬的 [对方]：
我写信是为了就 [主题] [提出实用建议 / 诚挚邀请]。得知 [背景信息] 后，我想与您分享几点想法。`},{label:`中间段（两条具体要点）`,en:`First of all, it would be a good idea to [action 1], as this can greatly improve [result]. In addition, I strongly suggest that we [action 2] so that more people can benefit from it.`,zh:`首先，[做法一] 会是个好主意，因为这能大大改善 [效果]。此外，我强烈建议我们 [做法二]，以便更多人从中受益。`},{label:`结尾与落款`,en:`I hope you will find these suggestions helpful, and I look forward to your early reply. Please feel free to contact me if you need any further information.
Yours sincerely,
Li Ming`,zh:`希望这些建议对您有帮助，期待您的早日回复。如需进一步信息请随时联系我。
此致敬礼，
李明`}]},{id:`tpl-small-notice`,title:`小作文 · 通知（Notice）完整底板`,badge:`小作文 10分`,scenario:`适用于活动预告、招募志愿者、比赛/讲座通知等，注意居中标题与右下角主办方落款。`,wordCountHint:`成文约 100–115 词`,paragraphs:[{label:`标题与首段（目的 + 时间地点）`,en:`Notice
To enrich students' campus life, [the Student Union] will hold [event name] at [place] at [time].`,zh:`通知
为丰富同学们的校园生活，[学生会] 将于 [时间] 在 [地点] 举办 [活动名称]。`},{label:`中间段（活动内容与要求）`,en:`During the event, participants will [activity 1] and [activity 2], which will surely be a rewarding experience. Those who plan to join are expected to [simple requirement, e.g. arrive ten minutes early].`,zh:`活动期间，参与者将 [环节一] 并 [环节二]，这定会是一次收获满满的体验。计划参加的同学请 [简单要求，如提前十分钟到场]。`},{label:`结尾报名与落款`,en:`All students who are interested are welcome to sign up at [office / website] before [deadline]. Please feel free to contact us if you need any further information.
[The Student Union]`,zh:`欢迎所有感兴趣的同学在 [截止日期] 前前往 [地点/官网] 报名。如需了解更多信息请随时联系我们。
[学生会]`}]},{id:`tpl-big-picture-pos`,title:`英一大作文 · 图画正面品质底板`,badge:`英一大作文 20分`,scenario:`适用于坚持、合作、读书、文化传承、社区建设、环保等积极向上的图画题。`,wordCountHint:`成文约 185–205 词（考场要求 160–200 词）`,paragraphs:[{label:`第一段 · 描述图画 + 点明寓意`,en:`As is vividly shown in the drawing, [main scene]. Looking closely at the picture, we can see that [specific detail], with a caption reading "[caption]". Simple as the drawing appears, it conveys a clear and meaningful message about [core theme].`,zh:`如图画中生动展示的那样，[主要画面]。仔细观察可以看到，[具体细节]，配文写着“[配文]”。这幅画看似简单，却传递出关于 [核心主题] 的深刻信息。`},{label:`第二段 · 个人与社会双视角 + 充实小句落地`,en:`Several main reasons can explain why [core theme] has gained such wide attention. First and foremost, on a personal level, it helps people build confidence and achieve long-term goals. Take [common example] as a case in point: [concrete result]. Furthermore, from a broader perspective, it meets the real needs of modern society and brings lasting benefits to the public. Without [key quality], even the brightest plans can easily fail when real challenges appear.`,zh:`有几个主要原因可以解释为何 [核心主题] 备受关注。首先在个人层面，它帮助人们建立自信并实现长期目标。以 [常见例子] 为例：[具体结果]。此外从更广视角看，它满足现代社会需求并造福公众。缺少 [核心品质]，再好的计划遇到挑战也易落空。`},{label:`第三段 · 总结 + 个人与社会行动 + 展望`,en:`In conclusion, [core theme] plays a vital role in shaping both our personal growth and social progress. As individuals, especially young people, we should take practical steps to [good action] in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for [goal]. Only by working together in this way can we look forward to a brighter and more balanced future.`,zh:`总之，[核心主题] 对个人成长与社会进步都至关重要。作为个人尤其是年轻人，我们应在日常采取切实行动去 [积极做法]。同时学校与社区应提供更好引导并营造健康环境。唯有携手努力，我们才能迎来更光明均衡的未来。`}]},{id:`tpl-big-picture-warn`,title:`英一大作文 · 图画社会现象/问题警示底板`,badge:`英一大作文 20分`,scenario:`适用于手机依赖、浮躁焦虑、忽视传统、过度消费等带有警示或反思意味的图画题。`,wordCountHint:`成文约 185–205 词`,paragraphs:[{label:`第一段 · 描图 + 指出引人深思的现象`,en:`As is vividly shown in the drawing, [main scene]. Looking closely at the picture, we can see that [contrast or problem detail], with a caption reading "[caption]". Simple as the drawing appears, it reminds us of a widespread issue in modern life that deserves our close attention.`,zh:`如图画生动所示，[主要画面]。细看可见 [问题细节]，配文写着“[配文]”。画面虽简，却提醒着我们当代生活中一个值得高度关注的普遍现象。`},{label:`第二段 · 原因与危害并重 + 辩证提醒`,en:`Behind this striking trend lie two major factors that we cannot afford to ignore. On the one hand, the rapid pace of modern life and easy access to [technology / convenience] have greatly changed people's daily habits. A clear example of this can be seen in [daily life / campus], where [concrete scene]. On the other hand, if we rely too heavily on [behavior], it may quietly weaken our [ability / health / focus]. Therefore, while enjoying the convenience it brings, we should stay alert to the hidden risks behind it.`,zh:`这一显著趋势背后有两个不容忽视的因素。一方面，快节奏生活与 [科技/便利] 唾手可得大大改变了日常习惯，在 [日常/校园] 中就有明显例子：[具体场景]。另一方面，若过度依赖 [行为]，会悄然削弱我们的 [能力/健康/专注]。因此享受便利时也须警惕隐忧。`},{label:`第三段 · 理性应对 + 行动呼吁`,en:`In conclusion, dealing with this issue wisely plays a vital role in shaping both our personal growth and social progress. As individuals, especially young people, we should take practical steps to [better habit] in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment for [healthy goal]. Only by working together in this way can we look forward to a brighter and more balanced future.`,zh:`总之，明智应对这一问题对个人成长与社会进步都至关重要。作为个人尤其是年轻人，应在日常采取切实行动养成 [好习惯]；同时学校与社区应加强引导、营造健康环境。唯有合力而为，方能迈向更均衡的未来。`}]},{id:`tpl-big-chart`,title:`英一大作文 · 图表与数据趋势底板（近年新趋势必背）`,badge:`英一大作文 20分`,scenario:`专攻近几年考研英语一出现的表格、柱状图、折线图或图文结合题；如遇比例饼图，把第一段第 2 句换成 s5-3 即可。`,wordCountHint:`成文约 185–210 词`,paragraphs:[{label:`第一段 · 总述图表 + 核心数据趋势 + 点明含义`,en:`As is clearly shown in the [chart / table], there have been marked changes in [topic] from [year A] to [year B]. Specifically, the number of [item A] rose steadily from [data 1] to [data 2], whereas [item B] showed a slight decline. The data above clearly reflect a growing trend in modern society that deserves our close attention.`,zh:`如图表 / 表格清晰所示，从 [年份A] 到 [年份B]，[主题] 发生了显著变化。具体而言，[项目A] 从 [数据1] 稳步升至 [数据2]，而 [项目B] 略有下降。上述数据反映出当代社会一个值得密切关注的趋势。`},{label:`第二段 · 拔高现象 + 原因展开 + 对比/充实小句`,en:`This shift is not a passing fashion; instead, it reflects a deeper change in people's values. Several main reasons can explain why this trend has gained such wide attention. First and foremost, compared with [old way], [new way] is far more practical and better suited to our daily needs. Furthermore, from a broader perspective, rising living standards and easy access to [modern services / technology] have made [trend] much easier to embrace. As a result, people not only enjoy greater convenience, but also gain a stronger sense of satisfaction in daily life.`,zh:`这一转变并非一时风尚，而是反映了人们观念的深层变化。多个主因可以解释这一趋势为何广受关注。首先与 [旧方式] 相比，[新方式] 更实用也更贴合日常需求；其次从更广视角看，生活水平提升与 [现代服务/科技] 的普及让这一趋势更易融入生活。结果人们不仅享受了便利，也获得了更强的日常满足感。`},{label:`第三段 · 总结趋势 + 理性引导与展望`,en:`In conclusion, this positive trend plays a vital role in shaping both our personal life and social progress. While enjoying the benefits it brings, we should also stay thoughtful and make wise choices in our daily routine. Meanwhile, schools and communities ought to provide better guidance and create a healthy environment to support [healthy development]. Only by working together in this way can we look forward to a brighter and more balanced future.`,zh:`总之，这一积极趋势对个人生活与社会进步都发挥着重要作用。在享受其益处的同时，我们也应在日常保持理性并做出明智选择；同时学校和社区应提供更好引导、营造健康环境以支持良性发展。唯有共同努力，方能迎来更光明均衡的未来。`}]}];function pn(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function mn(e,t){return e.split(/(\[[^\]]+\])/g).map((e,n)=>e.startsWith(`[`)&&e.endsWith(`]`)?(0,M.jsx)(`span`,{className:`mx-0.5 inline-block rounded px-1.5 py-0.5 font-sans text-[0.82em] font-medium align-baseline`,style:{backgroundColor:`var(--accent-secondary-soft)`,color:`var(--accent-secondary)`,border:`1px dashed color-mix(in srgb, var(--accent-secondary) 40%, transparent)`},children:e},`${t}-slot-${n}`):(0,M.jsx)(`span`,{children:e},`${t}-txt-${n}`))}function hn(e){return e.replace(/\[[^\]]+\]/g,`something`)}function gn({sentence:e,studyMode:t,accent:n,isMastered:r,isWeak:i,defaultShowExample:a=!1,badgePrefix:o,onToggleMastered:s,onToggleWeak:c}){let[u,d]=(0,l.useState)(a),[f,p]=(0,l.useState)(!1),[m,h]=(0,l.useState)({}),g=e.clozeTargets.length>0&&e.clozeTargets.every((e,t)=>!!m[t]),_=e=>{h(t=>({...t,[e]:!t[e]}))};return(0,M.jsxs)(`article`,{className:`rounded-xl border p-4 sm:p-5 transition-colors`,style:{backgroundColor:`var(--bg-surface)`,borderColor:i?`var(--radar-contrast-border)`:r?`var(--radar-causality-border)`:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[o&&(0,M.jsx)(`span`,{className:`rounded px-1.5 py-0.5 text-[11px] font-medium`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-muted)`},children:o}),(0,M.jsx)(`span`,{className:`rounded-md px-2 py-0.5 text-xs font-medium`,style:{backgroundColor:e.track===`big-chart`?`var(--accent-secondary-soft)`:e.track===`filler`?`var(--morph-prefix-bg)`:`var(--accent-primary-soft)`,color:e.track===`big-chart`?`var(--accent-secondary)`:e.track===`filler`?`var(--morph-prefix-text)`:`var(--accent-primary)`},children:e.sectionLabel})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>sn(hn(e.en),n),title:`朗读模板句`,className:`flex h-7 items-center gap-1 rounded-md border px-2 text-xs transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(vt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{className:`hidden sm:inline`,children:`朗读`})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>c(e.id),className:`flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:i?`var(--radar-contrast-border)`:`var(--border-subtle)`,backgroundColor:i?`var(--radar-contrast-bg)`:`transparent`,color:i?`var(--radar-contrast-text)`:`var(--text-muted)`},children:[(0,M.jsx)(Te,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:i?`不熟`:`标不熟`})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>s(e.id),className:`flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:r?`var(--radar-causality-border)`:`var(--border-subtle)`,backgroundColor:r?`var(--radar-causality-bg)`:`transparent`,color:r?`var(--radar-causality-text)`:`var(--text-secondary)`},children:[(0,M.jsx)(O,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:r?`已背会`:`背会了`})]})]})]}),t===`recall`?(0,M.jsxs)(`div`,{className:`space-y-3`,children:[(0,M.jsx)(`p`,{className:`text-[15px] leading-relaxed font-medium`,style:{color:`var(--text-primary)`},children:e.zh}),f?(0,M.jsxs)(`div`,{className:`animate-reveal rounded-lg border px-3.5 py-3`,style:{backgroundColor:`var(--bg-elevated)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsx)(`p`,{className:`font-editorial text-[16px] leading-[1.85]`,style:{color:`var(--text-primary)`},children:mn(e.en,`${e.id}-recall`)}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>p(!1),className:`mt-2 inline-flex items-center gap-1 text-xs cursor-pointer`,style:{color:`var(--text-muted)`},children:[(0,M.jsx)(Pe,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`重新遮住英文`})]})]}):(0,M.jsxs)(`button`,{type:`button`,onClick:()=>p(!0),className:`flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed py-3 text-sm font-medium transition-colors cursor-pointer`,style:{borderColor:`var(--border-strong)`,backgroundColor:`var(--bg-page)`,color:`var(--accent-primary)`},children:[(0,M.jsx)(Ie,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`心中默背一遍，点击核对英文原句`})]})]}):(0,M.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,M.jsx)(`p`,{className:`font-editorial text-[16.5px] leading-[1.9]`,style:{color:`var(--text-primary)`},children:t===`cloze`?(()=>{let t=e.clozeTargets.filter(Boolean);if(t.length===0)return mn(e.en,e.id);let n=[...t].sort((e,t)=>t.length-e.length),r=RegExp(`(${n.map(pn).join(`|`)})`,`gi`),i=e.en.split(r),a=0;return i.map((n,r)=>{if(t.findIndex(e=>e.toLowerCase()===n.toLowerCase())!==-1){let t=a++,i=!!m[t];return(0,M.jsx)(`button`,{type:`button`,onClick:()=>_(t),title:i?`点击重新遮住`:`点击查看挖空内容`,className:`mx-0.5 inline-flex items-baseline rounded px-1.5 py-0.5 transition-colors cursor-pointer`,style:{backgroundColor:i?`var(--accent-primary-soft)`:`var(--bg-elevated)`,color:i?`var(--accent-primary)`:`var(--text-muted)`,borderBottom:i?`1.5px solid var(--accent-primary)`:`1.5px dashed var(--border-strong)`},children:i?n:`\xA0`.repeat(Math.min(12,Math.max(5,Math.ceil(n.length*.65))))},`${e.id}-cloze-${r}`)}return(0,M.jsx)(`span`,{children:mn(n,`${e.id}-${r}`)},`${e.id}-seg-${r}`)})})():mn(e.en,`${e.id}-read`)}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsx)(`p`,{className:`text-sm leading-relaxed`,style:{color:`var(--text-secondary)`},children:e.zh}),t===`cloze`&&(0,M.jsx)(`button`,{type:`button`,onClick:()=>{if(g)h({});else{let t={};e.clozeTargets.forEach((e,n)=>{t[n]=!0}),h(t)}},className:`shrink-0 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium cursor-pointer`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--accent-primary)`},children:g?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Pe,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`重新挖空`})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Ie,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`显示全部空`})]})})]})]}),(0,M.jsxs)(`div`,{className:`mt-3.5 border-t pt-3 space-y-2.5`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-2`,children:[(0,M.jsxs)(`p`,{className:`flex items-start gap-1.5 text-xs leading-relaxed flex-1 min-w-[220px]`,style:{color:`var(--text-muted)`},children:[(0,M.jsx)(Ke,{className:`mt-0.5 h-3.5 w-3.5 shrink-0`,style:{color:`var(--accent-secondary)`}}),(0,M.jsx)(`span`,{children:e.usageTip})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>d(e=>!e),className:`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0`,style:{borderColor:u?`var(--accent-secondary)`:`var(--border-subtle)`,backgroundColor:u?`var(--accent-secondary-soft)`:`var(--bg-elevated)`,color:u?`var(--accent-secondary)`:`var(--text-secondary)`},children:[(0,M.jsx)(oe,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:u?`收起套用例句`:`看真实套用例句`}),u?(0,M.jsx)(Ce,{className:`h-3.5 w-3.5`}):(0,M.jsx)(_e,{className:`h-3.5 w-3.5`})]})]}),u&&(0,M.jsxs)(`div`,{className:`animate-reveal rounded-lg border px-3.5 py-3`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mb-1.5 flex items-center justify-between gap-2`,children:[(0,M.jsx)(`span`,{className:`text-xs font-medium`,style:{color:`var(--accent-secondary)`},children:e.exampleTopic}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>sn(e.exampleEn,n),title:`朗读完整例句`,className:`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] cursor-pointer`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(vt,{className:`h-3 w-3`}),(0,M.jsx)(`span`,{children:`读例句`})]})]}),(0,M.jsx)(`p`,{className:`font-editorial text-[14.5px] leading-[1.8]`,style:{color:`var(--text-primary)`},children:e.exampleEn}),(0,M.jsx)(`p`,{className:`mt-1 text-xs leading-relaxed`,style:{color:`var(--text-secondary)`},children:e.exampleZh})]})]})]})}var _n=[{key:`all`,label:`全部小句 (10)`,desc:`覆盖举例、现状、解释、让步与对比五大实用功能`},{key:`example`,label:`举例落地`,desc:`观点太抽象时随手举个身边小例子，立刻撑起字数`},{key:`phenomenon`,label:`现象佐证`,desc:`把画面/图表趋势自然过渡到当代现实生活`},{key:`elaboration`,label:`解释延展`,desc:`换句直白的话重申要点或延伸双重收获`},{key:`concession`,label:`让步缓冲`,desc:`先退一步再拉回核心立场，段落更有说服力`},{key:`contrast`,label:`对比强调`,desc:`特别适合一升一降的图表或双图对比题`}];function vn(e){return e.split(/(\[[^\]]+\])/g).map((e,t)=>e.startsWith(`[`)&&e.endsWith(`]`)?(0,M.jsx)(`span`,{className:`mx-0.5 inline-block rounded px-1.5 py-0.5 font-sans text-[0.82em] font-medium`,style:{backgroundColor:`var(--accent-secondary-soft)`,color:`var(--accent-secondary)`},children:e},t):(0,M.jsx)(`span`,{children:e},t))}function yn({progress:e,accent:t,onToggleAccent:n,onUpdateProgress:r}){let[i,a]=(0,l.useState)(`sprint`),[o,s]=(0,l.useState)(`read`),[c,u]=(0,l.useState)(!1),[d,f]=(0,l.useState)(`all`),[p,m]=(0,l.useState)(!0),[h,g]=(0,l.useState)(null),_=(0,l.useMemo)(()=>new Set(e.masteredIds),[e.masteredIds]),v=(0,l.useMemo)(()=>new Set(e.weakIds),[e.weakIds]),y=(0,l.useMemo)(()=>new Set(e.completedDays),[e.completedDays]),b=un.length,ee=e.masteredIds.length,te=e.weakIds.length,x=ln.find(t=>t.day===e.selectedDay)||ln[0],S=(0,l.useMemo)(()=>un.filter(e=>e.day===x.day),[x.day]),C=(0,l.useMemo)(()=>{if(x.day===12){let e=un.filter(e=>v.has(e.id)),t=un.filter(e=>!v.has(e.id)&&!_.has(e.id));return[...e,...t]}let e=un.filter(e=>x.reviewDays.includes(e.day));return[...un.filter(e=>e.day<x.day&&v.has(e.id)&&!x.reviewDays.includes(e.day)),...e]},[x,v,_]),ne=(0,l.useMemo)(()=>un.filter(e=>v.has(e.id)),[v]),w=(0,l.useMemo)(()=>{let e=un.filter(e=>e.track===`filler`);return d===`all`?e:e.filter(e=>e.fillerCategory===d)},[d]),re=e=>{u(!1),r(t=>({...t,selectedDay:e}))},T=e=>{r(t=>{let n=t.completedDays.includes(e)?t.completedDays.filter(t=>t!==e):[...t.completedDays,e].sort((e,t)=>e-t);return{...t,completedDays:n}})},ae=e=>{r(t=>{let n=t.masteredIds.includes(e);return{...t,masteredIds:n?t.masteredIds.filter(t=>t!==e):[...t.masteredIds,e],weakIds:n?t.weakIds:t.weakIds.filter(t=>t!==e)}})},oe=e=>{r(t=>{let n=t.weakIds.includes(e);return{...t,weakIds:n?t.weakIds.filter(t=>t!==e):[...t.weakIds,e],masteredIds:n?t.masteredIds:t.masteredIds.filter(t=>t!==e)}})},se=()=>{window.confirm(`确定清空当前 12 天作文打卡与熟练度标记吗？`)&&r(()=>({selectedDay:1,completedDays:[],masteredIds:[],weakIds:[]}))},ce=(e,t)=>{navigator.clipboard?.writeText(t).then(()=>{g(e),setTimeout(()=>g(null),1800)})},E=y.has(x.day),le=Math.round(ee/b*100);return(0,M.jsxs)(`div`,{className:`mx-auto w-full max-w-[1060px] px-4 py-6 sm:px-6 sm:py-8`,children:[(0,M.jsxs)(`header`,{className:`mb-6 rounded-2xl border p-5 sm:p-6`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-4`,children:[(0,M.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-xs font-medium`,style:{backgroundColor:`var(--accent-primary-soft)`,color:`var(--accent-primary)`},children:`考研英语一 · 稳妥保底冲刺`}),(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-xs font-medium`,style:{backgroundColor:`var(--accent-secondary-soft)`,color:`var(--accent-secondary)`},children:`12 天核心打卡 + 6 天自由缓冲`})]}),(0,M.jsx)(`h1`,{className:`font-zh-serif text-xl font-semibold tracking-tight sm:text-2xl`,style:{color:`var(--text-primary)`},children:`英语一作文模板背诵专题`}),(0,M.jsx)(`p`,{className:`text-xs sm:text-sm leading-relaxed max-w-2xl`,style:{color:`var(--text-secondary)`},children:`覆盖小作文（书信与通知）、大作文双轨（图画 + 近年新趋势图表/表格），配套 10 句考场充实小句与全量真实套用例句。前 12 天每天轻量背 4–5 句，最后留足 6 天自由练笔与查漏。`})]}),(0,M.jsxs)(`div`,{className:`flex flex-col items-end gap-2`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:n,className:`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[`朗读：`,t===`en-GB`?`英音 UK`:`美音 US`]}),(0,M.jsx)(`button`,{type:`button`,onClick:se,title:`重置作文背诵进度`,className:`flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-muted)`},children:(0,M.jsx)(ct,{className:`h-3.5 w-3.5`})})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-3 text-xs tabular-nums`,style:{color:`var(--text-secondary)`},children:[(0,M.jsxs)(`span`,{children:[`已背会`,` `,(0,M.jsxs)(`strong`,{style:{color:`var(--accent-primary)`},children:[ee,`/`,b]})]}),(0,M.jsx)(`span`,{children:`·`}),(0,M.jsxs)(`span`,{children:[`打卡`,` `,(0,M.jsxs)(`strong`,{style:{color:`var(--text-primary)`},children:[e.completedDays.length,`/12`]}),` `,`天`]}),te>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`span`,{children:`·`}),(0,M.jsxs)(`span`,{style:{color:`var(--radar-contrast-text)`},children:[`不熟 `,(0,M.jsx)(`strong`,{children:te}),` 句`]})]})]})]})]}),(0,M.jsx)(`div`,{className:`mt-4`,children:(0,M.jsx)(`div`,{className:`h-1.5 w-full overflow-hidden rounded-full`,style:{backgroundColor:`var(--bg-elevated)`},children:(0,M.jsx)(`div`,{className:`h-full rounded-full transition-all duration-300`,style:{width:`${le}%`,backgroundColor:`var(--accent-primary)`}})})})]}),(0,M.jsxs)(`div`,{className:`mb-5 flex flex-wrap items-center justify-between gap-3`,children:[(0,M.jsxs)(`div`,{className:`inline-flex rounded-lg border p-1`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>a(`sprint`),className:`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer`,style:{backgroundColor:i===`sprint`?`var(--accent-primary-soft)`:`transparent`,color:i===`sprint`?`var(--accent-primary)`:`var(--text-secondary)`},children:[(0,M.jsx)(pe,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`12天打卡`})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>a(`fillers`),className:`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer`,style:{backgroundColor:i===`fillers`?`var(--accent-primary-soft)`:`transparent`,color:i===`fillers`?`var(--accent-primary)`:`var(--text-secondary)`},children:[(0,M.jsx)(ft,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`充实小句库`})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>a(`templates`),className:`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer`,style:{backgroundColor:i===`templates`?`var(--accent-primary-soft)`:`transparent`,color:i===`templates`?`var(--accent-primary)`:`var(--text-secondary)`},children:[(0,M.jsx)(Re,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`模板总览与词包`})]})]}),i!==`templates`&&(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,M.jsx)(`div`,{className:`inline-flex items-center rounded-lg border p-0.5 text-xs`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[{id:`read`,label:`通读`},{id:`cloze`,label:`挖空`},{id:`recall`,label:`看中背英`}].map(e=>(0,M.jsx)(`button`,{type:`button`,onClick:()=>s(e.id),className:`rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer`,style:{backgroundColor:o===e.id?`var(--bg-elevated)`:`transparent`,color:o===e.id?`var(--accent-primary)`:`var(--text-secondary)`},children:e.label},e.id))}),i===`sprint`&&(0,M.jsxs)(`button`,{type:`button`,onClick:()=>u(e=>!e),className:`flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:c?`var(--radar-contrast-border)`:`var(--border-subtle)`,backgroundColor:c?`var(--radar-contrast-bg)`:`var(--bg-surface)`,color:c?`var(--radar-contrast-text)`:`var(--text-secondary)`},children:[(0,M.jsx)(Te,{className:`h-3.5 w-3.5`}),(0,M.jsxs)(`span`,{children:[`只看薄弱句 (`,te,`)`]})]})]})]}),i===`sprint`&&(0,M.jsxs)(`div`,{className:`space-y-6`,children:[(0,M.jsxs)(`section`,{className:`rounded-xl border p-4`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mb-3 flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsx)(`span`,{className:`text-xs font-medium tracking-wide`,style:{color:`var(--text-muted)`},children:`12 天核心路线图（点击切换当天任务）`}),(0,M.jsx)(`span`,{className:`text-xs`,style:{color:`var(--accent-secondary)`},children:`Day 13–18：预留 6 天自由支配复习与真题练笔`})]}),(0,M.jsx)(`div`,{className:`grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12`,children:ln.map(e=>{let t=!c&&e.day===x.day,n=y.has(e.day);return(0,M.jsxs)(`button`,{type:`button`,onClick:()=>re(e.day),className:`flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer`,style:{borderColor:t?`var(--accent-primary)`:n?`var(--radar-causality-border)`:`var(--border-subtle)`,backgroundColor:t?`var(--accent-primary-soft)`:n?`var(--radar-causality-bg)`:`var(--bg-page)`},children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,M.jsxs)(`span`,{className:`text-xs font-semibold tabular-nums`,style:{color:t?`var(--accent-primary)`:n?`var(--radar-causality-text)`:`var(--text-primary)`},children:[`D`,e.day]}),n&&(0,M.jsx)(he,{className:`h-3 w-3`,style:{color:`var(--radar-causality-text)`}})]}),(0,M.jsx)(`span`,{className:`mt-0.5 text-[10px] truncate max-w-full`,style:{color:`var(--text-muted)`},children:e.phase===`小作文骨架`?`小作文`:e.day===4?`图画首段`:e.day===5?`图表首段`:e.phase===`大作文双轨`?`大作文`:e.phase===`充实小句`?`充实句`:`合体清零`})]},e.day)})})]}),c?(0,M.jsxs)(`section`,{className:`space-y-4`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsxs)(`h2`,{className:`font-zh-serif text-lg font-semibold`,style:{color:`var(--text-primary)`},children:[`薄弱句专攻清零（共 `,ne.length,` 句）`]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>u(!1),className:`text-xs underline cursor-pointer`,style:{color:`var(--text-secondary)`},children:[`返回 Day `,x.day]})]}),ne.length===0?(0,M.jsxs)(`div`,{className:`rounded-xl border border-dashed p-10 text-center`,style:{borderColor:`var(--border-strong)`,backgroundColor:`var(--bg-surface)`},children:[(0,M.jsx)(`p`,{className:`text-sm font-medium`,style:{color:`var(--text-primary)`},children:`目前没有标为“不熟”的句子`}),(0,M.jsx)(`p`,{className:`mt-1 text-xs`,style:{color:`var(--text-muted)`},children:`背诵过程中遇到卡壳的句子，点击卡片右上角「标不熟」，就会自动汇集到这里集中清理。`})]}):(0,M.jsx)(`div`,{className:`space-y-3.5`,children:ne.map(e=>(0,M.jsx)(gn,{sentence:e,studyMode:o,accent:t,isMastered:_.has(e.id),isWeak:v.has(e.id),badgePrefix:`Day ${e.day}`,onToggleMastered:ae,onToggleWeak:oe},`${e.id}-${o}`))})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,M.jsxs)(`span`,{className:`text-xs font-semibold tracking-wider uppercase`,style:{color:`var(--accent-primary)`},children:[`DAY `,x.day,` · `,x.phase]})}),(0,M.jsx)(`h2`,{className:`mt-0.5 font-zh-serif text-lg font-semibold`,style:{color:`var(--text-primary)`},children:x.title}),(0,M.jsx)(`p`,{className:`mt-1 text-xs sm:text-sm`,style:{color:`var(--text-secondary)`},children:x.goal})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>T(x.day),className:`flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer shrink-0`,style:{borderColor:E?`var(--radar-causality-border)`:`var(--accent-primary)`,backgroundColor:E?`var(--radar-causality-bg)`:`var(--accent-primary)`,color:E?`var(--radar-causality-text)`:`#faf7f0`},children:[(0,M.jsx)(O,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:E?`Day ${x.day} 已打卡`:`完成 Day ${x.day} 打卡`})]})]}),x.day===11&&(0,M.jsxs)(`div`,{className:`rounded-xl border p-5 space-y-3`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsx)(`h3`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:`今日合体任务：串联 5 套完整底板 + 过一遍 6 大高频词包`}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>a(`templates`),className:`rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer`,style:{backgroundColor:`var(--accent-primary)`,color:`#faf7f0`},children:`打开「模板总览与词包」 →`})]}),(0,M.jsx)(`p`,{className:`text-sm leading-relaxed`,style:{color:`var(--text-secondary)`},children:`前 10 天已经把全部单句拆解背完。今天建议花 20 分钟做两件事：① 切到「模板总览与词包」通读一遍小作文（书信/通知）和英一大作文（图画正面、图画警示、图表趋势）的整篇衔接；② 在纸上挑一道近几年真题，把方括号里的槽位换成 6 大话题词包里的简单词，完整默写一遍。`})]}),x.day===12&&(0,M.jsxs)(`div`,{className:`rounded-xl border p-5 space-y-2.5`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--accent-secondary)`},children:[(0,M.jsx)(`h3`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:`收官日 + 接下来 6 天自由缓冲期安排建议`}),(0,M.jsx)(`p`,{className:`text-sm leading-relaxed`,style:{color:`var(--text-secondary)`},children:`今天不派发新句，下方已自动把你标为“不熟”或尚未点“已背会”的句子排在最前。把它们全部点亮后，剩下的 6 天完全由你自由支配：可以隔天定时写 1 篇小作文 + 1 篇图画/图表大作文练手，其余时间安心主攻阅读和专业课。`})]}),S.length>0&&(0,M.jsxs)(`section`,{className:`space-y-3`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,M.jsxs)(`h3`,{className:`text-sm font-semibold tracking-wide`,style:{color:`var(--text-primary)`},children:[`今日新背（`,S.length,` 句）`]}),(0,M.jsx)(`span`,{className:`text-xs`,style:{color:`var(--text-muted)`},children:`提示：先通读 2 遍并听朗读，再切「挖空」或「看中背英」自测`})]}),(0,M.jsx)(`div`,{className:`space-y-3.5`,children:S.map(e=>(0,M.jsx)(gn,{sentence:e,studyMode:o,accent:t,isMastered:_.has(e.id),isWeak:v.has(e.id),onToggleMastered:ae,onToggleWeak:oe},`${e.id}-${o}`))})]}),C.length>0&&(0,M.jsxs)(`section`,{className:`space-y-3 pt-2`,children:[(0,M.jsx)(`div`,{className:`flex items-center justify-between`,children:(0,M.jsx)(`h3`,{className:`text-sm font-semibold tracking-wide`,style:{color:`var(--text-secondary)`},children:x.day===12?`待清零薄弱/未背句（${C.length} 句）`:`今日滚动复习（自动回带前序重点与不熟句 · ${C.length} 句）`})}),(0,M.jsx)(`div`,{className:`space-y-3`,children:C.map(e=>(0,M.jsx)(gn,{sentence:e,studyMode:o,accent:t,isMastered:_.has(e.id),isWeak:v.has(e.id),badgePrefix:`Day ${e.day}`,onToggleMastered:ae,onToggleWeak:oe},`rev-${e.id}-${o}`))})]}),x.day===12&&C.length===0&&(0,M.jsxs)(`div`,{className:`rounded-xl border p-8 text-center`,style:{backgroundColor:`var(--radar-causality-bg)`,borderColor:`var(--radar-causality-border)`},children:[(0,M.jsx)(`p`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--radar-causality-text)`},children:`全部 44 句核心骨架与充实小句已清零！`}),(0,M.jsx)(`p`,{className:`mt-1.5 text-xs sm:text-sm`,style:{color:`var(--text-secondary)`},children:`现在你拥有整整 6 天自由机动时间，可随时回「模板总览与词包」套写近几年图画/图表真题。`})]})]})]}),i===`fillers`&&(0,M.jsxs)(`div`,{className:`space-y-5`,children:[(0,M.jsxs)(`div`,{className:`rounded-xl border p-4 sm:p-5 space-y-3`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsx)(`h2`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:`考场常用「充实内容小句子」精选库`}),(0,M.jsx)(`span`,{className:`text-xs`,style:{color:`var(--text-muted)`},children:`默认展开完整例句 · 写完论点缺字数时随手插一句`})]}),(0,M.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:_n.map(e=>{let t=d===e.key;return(0,M.jsx)(`button`,{type:`button`,onClick:()=>f(e.key),className:`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:t?`var(--accent-primary)`:`var(--border-subtle)`,backgroundColor:t?`var(--accent-primary-soft)`:`var(--bg-page)`,color:t?`var(--accent-primary)`:`var(--text-secondary)`},children:e.label},e.key)})}),(0,M.jsx)(`p`,{className:`text-xs`,style:{color:`var(--text-muted)`},children:_n.find(e=>e.key===d)?.desc})]}),(0,M.jsx)(`div`,{className:`space-y-3.5`,children:w.map(e=>(0,M.jsx)(gn,{sentence:e,studyMode:o,accent:t,isMastered:_.has(e.id),isWeak:v.has(e.id),defaultShowExample:!0,badgePrefix:`Day ${e.day}`,onToggleMastered:ae,onToggleWeak:oe},`filler-${e.id}-${o}`))})]}),i===`templates`&&(0,M.jsxs)(`div`,{className:`space-y-8`,children:[(0,M.jsxs)(`section`,{className:`space-y-4`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h2`,{className:`font-zh-serif text-lg font-semibold`,style:{color:`var(--text-primary)`},children:`一、5 套考场合体底板（含图画 + 图表双轨）`}),(0,M.jsx)(`p`,{className:`text-xs mt-0.5`,style:{color:`var(--text-muted)`},children:`由 12 天打卡的句子直接拼装而成，无需另背新句；蓝色方括号处按题目填入关键词即可。`})]}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>m(e=>!e),className:`rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},children:p?`隐藏中文对照`:`显示中文对照`})]}),(0,M.jsx)(`div`,{className:`space-y-5`,children:fn.map(e=>{let n=e.paragraphs.map(e=>e.en).join(`

`);return(0,M.jsxs)(`article`,{className:`rounded-xl border p-5 space-y-4`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-3`,children:[(0,M.jsxs)(`div`,{className:`space-y-1`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-[11px] font-medium`,style:{backgroundColor:e.id===`tpl-big-chart`?`var(--accent-secondary-soft)`:`var(--accent-primary-soft)`,color:e.id===`tpl-big-chart`?`var(--accent-secondary)`:`var(--accent-primary)`},children:e.badge}),(0,M.jsx)(`span`,{className:`text-xs`,style:{color:`var(--text-muted)`},children:e.wordCountHint})]}),(0,M.jsx)(`h3`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:e.title}),(0,M.jsx)(`p`,{className:`text-xs`,style:{color:`var(--text-secondary)`},children:e.scenario})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-1.5 shrink-0`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>sn(n.replace(/\[[^\]]+\]/g,`something`),t),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(vt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`通读`})]}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>ce(e.id,n),className:`flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:h===e.id?`var(--radar-causality-text)`:`var(--text-secondary)`},children:h===e.id?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(he,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`已复制`})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(k,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`复制英文`})]})})]})]}),(0,M.jsx)(`div`,{className:`space-y-3`,children:e.paragraphs.map((e,t)=>(0,M.jsxs)(`div`,{className:`rounded-lg border px-4 py-3 space-y-1.5`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsx)(`div`,{className:`text-[11px] font-medium`,style:{color:`var(--text-muted)`},children:e.label}),(0,M.jsx)(`p`,{className:`font-editorial text-[15px] leading-[1.85] whitespace-pre-line`,style:{color:`var(--text-primary)`},children:vn(e.en)}),p&&(0,M.jsx)(`p`,{className:`text-xs leading-relaxed whitespace-pre-line pt-1`,style:{color:`var(--text-secondary)`},children:e.zh})]},t))})]},e.id)})})]}),(0,M.jsxs)(`section`,{className:`space-y-4`,children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`h2`,{className:`font-zh-serif text-lg font-semibold flex items-center gap-2`,style:{color:`var(--text-primary)`},children:[(0,M.jsx)(ie,{className:`h-5 w-5`,style:{color:`var(--accent-primary)`}}),(0,M.jsx)(`span`,{children:`二、6 大高频话题好拼替换词包`})]}),(0,M.jsx)(`p`,{className:`text-xs mt-0.5`,style:{color:`var(--text-muted)`},children:`专门挑选拼写简单、考场不易写错的高频表达，直接往模板的蓝色方括号里填即可。`})]}),(0,M.jsx)(`div`,{className:`grid gap-4 md:grid-cols-2`,children:dn.map(e=>(0,M.jsxs)(`div`,{className:`rounded-xl border p-4 space-y-3`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h3`,{className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:e.title}),(0,M.jsx)(`p`,{className:`text-xs mt-0.5`,style:{color:`var(--text-muted)`},children:e.subtitle})]}),(0,M.jsx)(`ul`,{className:`space-y-2`,children:e.words.map(e=>(0,M.jsxs)(`li`,{className:`flex items-start justify-between gap-2 rounded-lg px-3 py-2`,style:{backgroundColor:`var(--bg-page)`},children:[(0,M.jsxs)(`div`,{className:`min-w-0`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,M.jsx)(`span`,{className:`font-editorial text-sm font-medium`,style:{color:`var(--accent-primary)`},children:e.en}),(0,M.jsx)(`span`,{className:`text-xs font-medium`,style:{color:`var(--text-primary)`},children:e.zh})]}),(0,M.jsx)(`p`,{className:`mt-0.5 text-[11px]`,style:{color:`var(--text-muted)`},children:e.usage})]}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>sn(e.en.replace(/\.\.\./g,``),t),title:`朗读短语`,className:`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded cursor-pointer`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:(0,M.jsx)(vt,{className:`h-3 w-3`})})]},e.en))})]},e.id))})]})]})]})}function bn(e){let t=e.replace(/\r\n/g,`
`).trim();if(!t)return[];let n=t.split(/\n\s*\n+/).map(e=>e.replace(/\n+/g,` `).trim()).filter(Boolean);return n.length>1?n:t.split(/\n+/).map(e=>e.trim()).filter(Boolean)}function xn({open:e,onClose:t,onImport:n}){let[r,i]=(0,l.useState)(``),[a,o]=(0,l.useState)(`考研真题`),[s,c]=(0,l.useState)(``),[u,d]=(0,l.useState)(``),[f,p]=(0,l.useState)(``),m=(0,l.useMemo)(()=>bn(s),[s]),h=(0,l.useMemo)(()=>bn(u),[u]);return e?(0,M.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`import-modal-title`,onClick:t,children:(0,M.jsxs)(`div`,{className:`animate-reveal w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xl`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-strong)`},onClick:e=>e.stopPropagation(),children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between border-b px-6 py-4`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsx)(Re,{className:`h-4 w-4`,style:{color:`var(--accent-primary)`}}),(0,M.jsx)(`h2`,{id:`import-modal-title`,className:`font-zh-serif text-base font-semibold`,style:{color:`var(--text-primary)`},children:`导入真题或外刊文章`})]}),(0,M.jsx)(`button`,{type:`button`,onClick:t,"aria-label":`关闭导入窗口`,className:`rounded p-1 cursor-pointer`,style:{color:`var(--text-muted)`},children:(0,M.jsx)(St,{className:`h-4 w-4`})})]}),(0,M.jsxs)(`form`,{onSubmit:e=>{if(e.preventDefault(),m.length===0){p(`请至少粘贴一段英文文章正文。`);return}let o=`imported-${Date.now()}`,s=r.trim()||m[0].split(/[.!?]/)[0].trim().slice(0,72)||`自定义导入文章`,l=m.map((e,t)=>({id:`${o}-p${t+1}`,en:e,zh:h[t]||void 0})),u=m.reduce((e,t)=>e+t.split(/\s+/).filter(Boolean).length,0);n({id:o,title:s,source:`imported`,sourceName:`个人导入 · 本地保存`,category:a.trim()||`自定义导入`,date:new Date().toISOString().slice(0,10),wordCount:u,readMinutes:Math.max(1,Math.round(u/180)),paragraphs:l}),i(``),c(``),d(``),p(``),t()},className:`max-h-[82vh] space-y-4 overflow-y-auto p-6`,children:[(0,M.jsxs)(`div`,{className:`grid grid-cols-1 gap-3 sm:grid-cols-3`,children:[(0,M.jsxs)(`div`,{className:`sm:col-span-2`,children:[(0,M.jsx)(`label`,{htmlFor:`import-title`,className:`mb-1 block text-xs font-medium`,style:{color:`var(--text-secondary)`},children:`文章标题（选填，留空将自动截取首句）`}),(0,M.jsx)(`input`,{id:`import-title`,type:`text`,value:r,onChange:e=>i(e.target.value),placeholder:`例如：2024 考研英语一 Text 2`,className:`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-1`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`,color:`var(--text-primary)`}})]}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`label`,{htmlFor:`import-category`,className:`mb-1 block text-xs font-medium`,style:{color:`var(--text-secondary)`},children:`分类标签`}),(0,M.jsx)(`input`,{id:`import-category`,type:`text`,value:a,onChange:e=>o(e.target.value),placeholder:`考研真题`,className:`w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-1`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`,color:`var(--text-primary)`}})]})]}),(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`div`,{className:`mb-1 flex items-center justify-between`,children:[(0,M.jsx)(`label`,{htmlFor:`import-en`,className:`text-xs font-medium`,style:{color:`var(--text-secondary)`},children:`英文正文（必填，段落间用空行分隔）`}),(0,M.jsxs)(`span`,{className:`text-[11px] tabular-nums`,style:{color:`var(--text-muted)`},children:[`已识别 `,m.length,` 段`]})]}),(0,M.jsx)(`textarea`,{id:`import-en`,rows:7,value:s,onChange:e=>{c(e.target.value),f&&p(``)},placeholder:`在此粘贴任意英文真题或外刊段落...`,className:`font-editorial w-full rounded-md border p-3 text-sm leading-relaxed outline-none focus:ring-1`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`,color:`var(--text-primary)`}})]}),(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`div`,{className:`mb-1 flex items-center justify-between`,children:[(0,M.jsx)(`label`,{htmlFor:`import-zh`,className:`text-xs font-medium`,style:{color:`var(--text-secondary)`},children:`人工参考译文（选填，按段落顺序与英文一一对应）`}),(0,M.jsx)(`span`,{className:`text-[11px] tabular-nums`,style:{color:`var(--text-muted)`},children:h.length>0?`已对齐 ${h.length} 段译文`:`未提供译文`})]}),(0,M.jsx)(`textarea`,{id:`import-zh`,rows:5,value:u,onChange:e=>d(e.target.value),placeholder:`可选：粘贴对应段落的中文参考译文，导入后即可在阅读界面一键切换双语对照模式...`,className:`font-zh-serif w-full rounded-md border p-3 text-sm leading-relaxed outline-none focus:ring-1`,style:{backgroundColor:`var(--bg-page)`,borderColor:`var(--border-subtle)`,color:`var(--text-primary)`}})]}),f&&(0,M.jsx)(`p`,{className:`text-xs font-medium`,style:{color:`var(--accent-primary)`},children:f}),(0,M.jsxs)(`div`,{className:`flex items-center justify-end gap-2.5 border-t pt-4`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsx)(`button`,{type:`button`,onClick:t,className:`rounded-md border px-4 py-2 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,color:`var(--text-secondary)`},children:`取消`}),(0,M.jsx)(`button`,{id:`btn-confirm-import`,type:`submit`,className:`rounded-md px-5 py-2 text-xs font-medium transition-opacity cursor-pointer hover:opacity-90`,style:{backgroundColor:`var(--accent-primary)`,color:`#faf7f0`},children:`保存并开始阅读`})]})]})]})}):null}var Sn=[`contrast`,`boundary`,`attitude`,`causality`];function Cn({settings:e,hasTranslation:t,onUpdateSettings:n}){return(0,M.jsxs)(`div`,{className:`sticky top-14 z-20 border-b px-4 py-2.5 backdrop-blur-md sm:px-8`,style:{backgroundColor:`color-mix(in srgb, var(--bg-page) 92%, transparent)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`mx-auto flex max-w-[740px] flex-wrap items-center justify-between gap-2`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5 sm:gap-2`,children:[(0,M.jsxs)(`button`,{id:`toggle-bilingual`,type:`button`,disabled:!t,onClick:()=>n({bilingual:!e.bilingual}),title:t?`在纯英文沉浸与段落双语对照间切换`:`当前文章暂无参考译文`,className:`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45`,style:{borderColor:e.bilingual&&t?`var(--accent-secondary)`:`var(--border-subtle)`,backgroundColor:e.bilingual&&t?`var(--accent-secondary-soft)`:`var(--bg-surface)`,color:e.bilingual&&t?`var(--accent-secondary)`:`var(--text-secondary)`},children:[(0,M.jsx)(He,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:e.bilingual&&t?`段落双语`:`纯英沉浸`})]}),(0,M.jsxs)(`button`,{id:`toggle-radar`,type:`button`,onClick:()=>n({radarEnabled:!e.radarEnabled}),title:`柔和标出决定句意转折、程度边界、作者态度与因果推论的关键词`,className:`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:e.radarEnabled?`var(--accent-primary)`:`var(--border-subtle)`,backgroundColor:e.radarEnabled?`var(--accent-primary-soft)`:`var(--bg-surface)`,color:e.radarEnabled?`var(--accent-primary)`:`var(--text-secondary)`},children:[(0,M.jsx)(it,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`逻辑与态度雷达`})]}),(0,M.jsxs)(`button`,{id:`toggle-rhythm`,type:`button`,onClick:()=>n({rhythmEnabled:!e.rhythmEnabled}),title:`依据标点与自然停顿节奏加入浅灰呼吸分隔符（·），引导视线线性推进`,className:`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:e.rhythmEnabled?`var(--accent-secondary)`:`var(--border-subtle)`,backgroundColor:e.rhythmEnabled?`var(--accent-secondary-soft)`:`var(--bg-surface)`,color:e.rhythmEnabled?`var(--accent-secondary)`:`var(--text-secondary)`},children:[(0,M.jsx)(bt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`意群节奏 ·`})]})]}),(0,M.jsxs)(`div`,{className:`flex items-center rounded-md border`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`},children:[(0,M.jsx)(`button`,{id:`btn-font-decrease`,type:`button`,onClick:()=>n({fontSize:Math.max(15,e.fontSize-1)}),disabled:e.fontSize<=15,title:`缩小字号`,className:`flex h-7 w-7 items-center justify-center transition-colors cursor-pointer disabled:opacity-35`,style:{color:`var(--text-secondary)`},children:(0,M.jsx)(Je,{className:`h-3 w-3`})}),(0,M.jsx)(`span`,{className:`w-8 text-center text-[11px] font-medium tabular-nums select-none`,style:{color:`var(--text-muted)`},children:e.fontSize}),(0,M.jsx)(`button`,{id:`btn-font-increase`,type:`button`,onClick:()=>n({fontSize:Math.min(23,e.fontSize+1)}),disabled:e.fontSize>=23,title:`放大字号`,className:`flex h-7 w-7 items-center justify-center transition-colors cursor-pointer disabled:opacity-35`,style:{color:`var(--text-secondary)`},children:(0,M.jsx)(nt,{className:`h-3 w-3`})})]})]}),e.radarEnabled&&(0,M.jsx)(`div`,{className:`mx-auto mt-2 flex max-w-[740px] flex-wrap items-center gap-x-4 gap-y-1 text-[11px]`,children:Sn.map(e=>{let t=Ct[e];return(0,M.jsxs)(`span`,{className:`inline-flex items-center gap-1.5`,style:{color:`var(--text-secondary)`},title:t.description,children:[(0,M.jsx)(`span`,{className:`${t.cssClass} px-1.5 py-0 text-[10px] font-medium`,children:t.shortLabel}),(0,M.jsx)(`span`,{className:`hidden sm:inline`,style:{color:`var(--text-muted)`},children:t.tag})]},e)})})]})}function wn({activeTab:e,onTabChange:t,theme:n,onToggleTheme:r,onOpenImport:i,onToggleSidebar:a,sidebarOpen:o,unmasteredCount:s,totalVocabCount:c,essayCompletedDaysCount:l}){return(0,M.jsx)(`header`,{className:`sticky top-0 z-30 border-b backdrop-blur-md`,style:{backgroundColor:`color-mix(in srgb, var(--bg-surface) 92%, transparent)`,borderColor:`var(--border-subtle)`},children:(0,M.jsxs)(`div`,{className:`mx-auto flex h-14 max-w-[1480px] items-center justify-between px-4 sm:px-6`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-3`,children:[e===`reader`&&(0,M.jsx)(`button`,{id:`btn-toggle-sidebar`,type:`button`,onClick:a,title:o?`收起文库目录`:`展开文库目录`,"aria-label":o?`收起文库目录`:`展开文库目录`,className:`flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer`,style:{borderColor:o?`var(--border-strong)`:`transparent`,backgroundColor:o?`var(--bg-elevated)`:`transparent`,color:`var(--text-secondary)`},children:(0,M.jsx)(Qe,{className:`h-4 w-4`})}),(0,M.jsxs)(`div`,{className:`flex items-baseline gap-2.5 select-none`,children:[(0,M.jsx)(`span`,{className:`font-zh-serif text-lg font-semibold tracking-tight`,style:{color:`var(--text-primary)`},children:`墨页`}),(0,M.jsx)(`span`,{className:`hidden text-xs tracking-widest uppercase lg:inline`,style:{color:`var(--text-muted)`},children:`考研外刊 · 词源 · 作文`})]})]}),(0,M.jsxs)(`nav`,{"aria-label":`主导航`,className:`flex items-center gap-1`,children:[(0,M.jsxs)(`button`,{id:`tab-reader`,type:`button`,onClick:()=>t(`reader`),className:`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer`,style:{color:e===`reader`?`var(--accent-primary)`:`var(--text-secondary)`,backgroundColor:e===`reader`?`var(--accent-primary-soft)`:`transparent`},children:[(0,M.jsx)(ce,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`外刊精读`})]}),(0,M.jsxs)(`button`,{id:`tab-review`,type:`button`,onClick:()=>t(`review`),className:`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer`,style:{color:e===`review`?`var(--accent-primary)`:`var(--text-secondary)`,backgroundColor:e===`review`?`var(--accent-primary-soft)`:`transparent`},children:[(0,M.jsx)(We,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`语境复习`}),c>0&&(0,M.jsx)(`span`,{className:`ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] leading-none font-medium tabular-nums`,style:{backgroundColor:s>0?`var(--accent-primary)`:`var(--bg-elevated)`,color:s>0?`#faf7f0`:`var(--text-muted)`},title:`待复习 ${s} / 共收藏 ${c}`,children:s>0?s:c})]}),(0,M.jsxs)(`button`,{id:`tab-essay`,type:`button`,onClick:()=>t(`essay`),className:`relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer`,style:{color:e===`essay`?`var(--accent-primary)`:`var(--text-secondary)`,backgroundColor:e===`essay`?`var(--accent-primary-soft)`:`transparent`},children:[(0,M.jsx)(et,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`12天作文`}),l>0&&(0,M.jsxs)(`span`,{className:`hidden sm:inline-block ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] leading-none font-medium tabular-nums`,style:{backgroundColor:`var(--bg-elevated)`,color:`var(--accent-secondary)`},title:`已完成 ${l} / 12 天核心打卡`,children:[l,`/12`]})]})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsxs)(`button`,{id:`btn-import-article`,type:`button`,onClick:i,className:`flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:px-3 sm:text-sm`,style:{borderColor:`var(--border-strong)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-primary)`},children:[(0,M.jsx)(nt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{className:`hidden xs:inline sm:inline`,children:`导入文章`})]}),(0,M.jsx)(`button`,{id:`btn-toggle-theme`,type:`button`,onClick:r,title:n===`day`?`切换深灰夜间模式`:`切换米白纸张日间模式`,"aria-label":n===`day`?`切换深灰夜间模式`:`切换米白纸张日间模式`,className:`flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-elevated)`,color:`var(--text-secondary)`},children:n===`day`?(0,M.jsx)(Xe,{className:`h-4 w-4`}):(0,M.jsx)(mt,{className:`h-4 w-4`})})]})]})})}var Tn={SETTINGS:`kaoyan_reader_settings_v1`,IMPORTED:`kaoyan_reader_imported_v1`,SAVED_FEED:`kaoyan_reader_saved_feed_v1`,FEED_CACHE:`kaoyan_reader_feed_cache_v1`,VOCAB:`kaoyan_reader_vocab_v1`,ACTIVE_ARTICLE:`kaoyan_reader_active_article_v1`,ESSAY_PROGRESS:`kaoyan_reader_essay_progress_v1`},En={theme:`day`,fontSize:18,bilingual:!1,radarEnabled:!1,rhythmEnabled:!1,accent:`en-GB`};function Dn(e,t){try{let n=window.localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function On(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}function kn(){return{...En,...Dn(Tn.SETTINGS,{})}}function An(e){On(Tn.SETTINGS,e)}function jn(){return Dn(Tn.IMPORTED,[])}function Mn(e){On(Tn.IMPORTED,e)}function Nn(){return Dn(Tn.SAVED_FEED,[])}function Pn(e){On(Tn.SAVED_FEED,e)}function Fn(){return Dn(Tn.FEED_CACHE,[])}function In(e){On(Tn.FEED_CACHE,e)}function Ln(){return Dn(Tn.VOCAB,[])}function Rn(e){On(Tn.VOCAB,e)}function zn(){try{return window.localStorage.getItem(Tn.ACTIVE_ARTICLE)}catch{return null}}function Bn(e){try{window.localStorage.setItem(Tn.ACTIVE_ARTICLE,e)}catch{}}function Vn(){let e=Dn(Tn.ESSAY_PROGRESS,{});return{selectedDay:typeof e.selectedDay==`number`&&e.selectedDay>=1&&e.selectedDay<=12?e.selectedDay:1,completedDays:Array.isArray(e.completedDays)?e.completedDays:[],masteredIds:Array.isArray(e.masteredIds)?e.masteredIds:[],weakIds:Array.isArray(e.weakIds)?e.weakIds:[]}}function Hn(e){On(Tn.ESSAY_PROGRESS,e)}function Un(e,t){let n=``,r=`text/plain;charset=utf-8`,i=new Date().toISOString().slice(0,10),a=`kaoyan-vocab-${i}.${t}`;if(t===`json`)n=JSON.stringify(e,null,2),r=`application/json;charset=utf-8`;else if(t===`csv`){let t=e=>`"${(e||``).replace(/"/g,`""`)}"`,i=[`词条`,`原型`,`音标`,`中文释义`,`英英近义词`,`词源拆解`,`原句语境`,`文章来源`,`掌握状态`],a=e.map(e=>[t(e.term),t(e.lemma),t(e.phonetic||``),t(e.zh+(e.secondaryZh?`（熟词僻义：${e.secondaryZh}）`:``)),t(e.simpleSynonyms.join(` / `)),t(e.etymology?e.etymology.evolution:``),t(e.contextSentence),t(e.articleTitle),t(e.mastered?`已掌握`:`待复习`)]);n=`﻿`+[i.join(`,`),...a.map(e=>e.join(`,`))].join(`
`),r=`text/csv;charset=utf-8`}else a=`kaoyan-vocab-${i}.md`,n=[`# 考研外刊语境生词本 (${i})`,``,...e.map(e=>{let t=e.etymology?.blocks.map(e=>`\`${e.text}\``).join(` + `);return[`## ${e.term}${e.phonetic?` \`${e.phonetic}\``:``} ${e.mastered?`✓ 已掌握`:``}`,`- **释义**：${e.zh}${e.secondaryZh?` ｜ **熟词僻义**：${e.secondaryZh}`:``}`,e.simpleSynonyms.length>0?`- **英英近义**：${e.simpleSynonyms.join(` / `)}`:null,e.etymology?`- **词源积木**：${t} — ${e.etymology.evolution}`:null,`- **原句语境**：> ${e.contextSentence}`,`- **来源**：${e.articleTitle}`,``].filter(e=>e!==null).join(`
`)})].join(`
`),r=`text/markdown;charset=utf-8`;let o=new Blob([n],{type:r}),s=URL.createObjectURL(o),c=document.createElement(`a`);c.href=s,c.download=a,document.body.appendChild(c),c.click(),document.body.removeChild(c),URL.revokeObjectURL(s)}function Wn(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function Gn({sentence:e,term:t}){if(!e)return null;let n=t.trim();if(!n)return(0,M.jsx)(`span`,{children:e});let r=RegExp(`(${Wn(n)})`,`ig`),i=e.split(r);return(0,M.jsx)(M.Fragment,{children:i.map((e,t)=>e.toLowerCase()===n.toLowerCase()?(0,M.jsx)(`mark`,{className:`rounded px-1.5 py-0.5 font-semibold`,style:{backgroundColor:`var(--hl-word-bg)`,color:`var(--accent-primary)`,boxShadow:`inset 0 -2px 0 var(--accent-primary)`},children:e},t):(0,M.jsx)(`span`,{children:e},t))})}function Kn({items:e,accent:t,onToggleMastered:n,onDeleteItem:r,onGoToReader:i}){let[a,o]=(0,l.useState)(`cards`),[s,c]=(0,l.useState)(`pending`),[u,d]=(0,l.useState)(0),[f,p]=(0,l.useState)(!1),[m,h]=(0,l.useState)(``),g=(0,l.useMemo)(()=>e.filter(e=>!e.mastered).length,[e]),_=e.length-g,v=(0,l.useMemo)(()=>{let t=e.filter(e=>s===`pending`?!e.mastered:s!==`mastered`||e.mastered);if(!m.trim())return t;let n=m.toLowerCase().trim();return t.filter(e=>e.term.toLowerCase().includes(n)||e.zh.toLowerCase().includes(n)||e.contextSentence.toLowerCase().includes(n))},[e,s,m]),y=v.length>0?Math.min(u,v.length-1):0,b=v[y]||null;return(0,l.useEffect)(()=>{if(a!==`cards`||!b)return;let e=e=>{e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||(e.code===`Space`?(e.preventDefault(),p(e=>!e)):e.key===`ArrowRight`?(p(!1),d(e=>(e+1)%v.length)):e.key===`ArrowLeft`&&(p(!1),d(e=>(e-1+v.length)%v.length)))};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[a,b,v.length]),e.length===0?(0,M.jsxs)(`main`,{className:`mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center`,children:[(0,M.jsx)(`div`,{className:`mb-4 flex h-12 w-12 items-center justify-center rounded-full border`,style:{borderColor:`var(--border-strong)`,backgroundColor:`var(--bg-surface)`,color:`var(--accent-primary)`},children:(0,M.jsx)(ft,{className:`h-5 w-5`})}),(0,M.jsx)(`h1`,{className:`font-zh-serif text-xl font-semibold`,style:{color:`var(--text-primary)`},children:`语境生词本尚为空白`}),(0,M.jsx)(`p`,{className:`mt-2.5 max-w-md text-sm leading-relaxed`,style:{color:`var(--text-secondary)`},children:`在「外刊精读」中点击任意单词或短语并点击「收藏」，词条将连同词源积木与当前原句一并归档于此，供语境卡片复习。`}),(0,M.jsx)(`button`,{type:`button`,onClick:i,className:`mt-6 rounded-md px-5 py-2 text-sm font-medium cursor-pointer`,style:{backgroundColor:`var(--accent-primary)`,color:`#faf7f0`},children:`返回外刊精读`})]}):(0,M.jsxs)(`main`,{className:`mx-auto max-w-4xl px-5 py-8 sm:px-8`,children:[(0,M.jsxs)(`div`,{className:`mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5`,style:{borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`h1`,{className:`font-zh-serif text-2xl font-semibold`,style:{color:`var(--text-primary)`},children:`语境生词本与卡片复习`}),(0,M.jsxs)(`p`,{className:`mt-1 text-xs`,style:{color:`var(--text-muted)`},children:[`共收藏 `,e.length,` 条 · 待复习 `,g,` 条 · 已掌握 `,_,` 条`]})]}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,M.jsxs)(`div`,{className:`flex rounded-md border p-0.5 text-xs`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`},children:[(0,M.jsx)(`button`,{id:`btn-review-mode-cards`,type:`button`,onClick:()=>o(`cards`),className:`rounded px-3 py-1 font-medium transition-colors cursor-pointer`,style:{backgroundColor:a===`cards`?`var(--bg-elevated)`:`transparent`,color:a===`cards`?`var(--text-primary)`:`var(--text-muted)`},children:`卡片复习`}),(0,M.jsx)(`button`,{id:`btn-review-mode-list`,type:`button`,onClick:()=>o(`list`),className:`rounded px-3 py-1 font-medium transition-colors cursor-pointer`,style:{backgroundColor:a===`list`?`var(--bg-elevated)`:`transparent`,color:a===`list`?`var(--text-primary)`:`var(--text-muted)`},children:`生词清单`})]}),(0,M.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,M.jsxs)(`button`,{id:`btn-export-csv`,type:`button`,onClick:()=>Un(e,`csv`),className:`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},title:`导出为 CSV 表格（可用于 Excel / Anki）`,children:[(0,M.jsx)(Ae,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`CSV`})]}),(0,M.jsx)(`button`,{id:`btn-export-json`,type:`button`,onClick:()=>Un(e,`json`),className:`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},title:`导出为 JSON 备份数据`,children:(0,M.jsx)(`span`,{children:`JSON`})}),(0,M.jsx)(`button`,{id:`btn-export-md`,type:`button`,onClick:()=>Un(e,`md`),className:`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},title:`导出为 Markdown 笔记`,children:(0,M.jsx)(`span`,{children:`MD`})})]})]})]}),(0,M.jsxs)(`div`,{className:`mb-6 flex flex-wrap items-center justify-between gap-3`,children:[(0,M.jsx)(`div`,{className:`flex items-center gap-1.5 text-xs`,children:[[`pending`,`待复习 (${g})`],[`all`,`全部 (${e.length})`],[`mastered`,`已掌握 (${_})`]].map(([e,t])=>(0,M.jsx)(`button`,{type:`button`,onClick:()=>{c(e),d(0),p(!1)},className:`rounded-md border px-3 py-1 font-medium transition-colors cursor-pointer`,style:{borderColor:s===e?`var(--accent-primary)`:`var(--border-subtle)`,backgroundColor:s===e?`var(--accent-primary-soft)`:`var(--bg-surface)`,color:s===e?`var(--accent-primary)`:`var(--text-secondary)`},children:t},e))}),a===`list`&&(0,M.jsxs)(`div`,{className:`relative w-full sm:w-64`,children:[(0,M.jsx)(ut,{className:`pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2`,style:{color:`var(--text-muted)`}}),(0,M.jsx)(`input`,{type:`text`,value:m,onChange:e=>h(e.target.value),placeholder:`检索词条、释义或原句...`,className:`w-full rounded-md border py-1.5 pr-3 pl-8 text-xs outline-none`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`,color:`var(--text-primary)`}})]})]}),a===`cards`&&(0,M.jsx)(`div`,{children:b?(0,M.jsxs)(`div`,{className:`space-y-5`,children:[(0,M.jsxs)(`div`,{className:`flex items-center justify-between text-xs`,style:{color:`var(--text-muted)`},children:[(0,M.jsxs)(`span`,{className:`tabular-nums`,children:[`第 `,y+1,` / `,v.length,` 张`]}),(0,M.jsx)(`span`,{children:`快捷键：Space 翻转 · ← / → 切换`})]}),(0,M.jsxs)(`div`,{id:`review-flashcard`,onClick:()=>p(e=>!e),role:`button`,tabIndex:0,onKeyDown:e=>{e.key===`Enter`&&p(e=>!e)},className:`min-h-[340px] rounded-xl border p-6 transition-colors cursor-pointer sm:p-9`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-strong)`},children:[(0,M.jsxs)(`div`,{className:`mb-6 flex items-center justify-between gap-3`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsx)(`span`,{className:`rounded px-2 py-0.5 text-[11px] font-medium`,style:{backgroundColor:b.isPhrase?`var(--accent-secondary-soft)`:`var(--bg-elevated)`,color:b.isPhrase?`var(--accent-secondary)`:`var(--text-secondary)`},children:b.isPhrase?`固定短语`:`外刊词汇`}),(0,M.jsx)(`span`,{className:`truncate text-xs max-w-[240px] sm:max-w-[400px]`,style:{color:`var(--text-muted)`},children:b.articleTitle})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:e=>{e.stopPropagation(),sn(b.term,t)},className:`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`,color:`var(--text-secondary)`},title:`朗读目标词`,children:[(0,M.jsx)(vt,{className:`h-3.5 w-3.5`}),(0,M.jsx)(`span`,{children:`朗读`})]})]}),(0,M.jsxs)(`div`,{className:`space-y-4`,children:[(0,M.jsx)(`div`,{className:`text-[11px] font-semibold tracking-wider uppercase`,style:{color:`var(--text-muted)`},children:`原句语境 · 结合上下文回忆含义`}),(0,M.jsx)(`blockquote`,{className:`font-editorial text-lg leading-[1.85] sm:text-[21px]`,style:{color:`var(--text-primary)`},children:(0,M.jsx)(Gn,{sentence:b.contextSentence,term:b.term})})]}),f?(0,M.jsxs)(`div`,{className:`animate-reveal mt-8 space-y-5 border-t pt-6`,style:{borderColor:`var(--border-subtle)`},onClick:e=>e.stopPropagation(),children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-3`,children:[(0,M.jsx)(`span`,{className:`font-editorial text-2xl font-bold`,style:{color:`var(--accent-primary)`},children:b.term}),b.phonetic&&(0,M.jsx)(`span`,{className:`font-mono text-xs`,style:{color:`var(--text-muted)`},children:b.phonetic})]}),b.simpleSynonyms.length>0&&(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs`,children:[(0,M.jsx)(`span`,{style:{color:`var(--text-muted)`},children:`英英直觉：`}),b.simpleSynonyms.map(e=>(0,M.jsx)(`span`,{className:`font-editorial rounded border px-2 py-0.5`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`,color:`var(--text-primary)`},children:e},e))]}),b.etymology&&(0,M.jsxs)(`div`,{className:`rounded-lg border p-3.5 text-xs`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-page)`},children:[(0,M.jsx)(`div`,{className:`mb-2 flex flex-wrap gap-1.5`,children:b.etymology.blocks.map((e,t)=>(0,M.jsx)(`span`,{className:`font-editorial rounded border px-2 py-0.5 font-semibold`,style:{borderColor:`var(--border-strong)`,backgroundColor:`var(--bg-surface)`,color:e.type===`root`?`var(--accent-primary)`:`var(--text-primary)`},children:e.text},t))}),(0,M.jsx)(`p`,{className:`leading-relaxed`,style:{color:`var(--text-secondary)`},children:b.etymology.evolution})]}),(0,M.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,M.jsx)(`p`,{className:`font-zh-serif text-base font-medium`,style:{color:`var(--text-primary)`},children:b.zh}),b.secondaryZh&&(0,M.jsxs)(`p`,{className:`text-xs font-medium`,style:{color:`var(--accent-primary)`},children:[`熟词僻义：`,b.secondaryZh]})]})]}):(0,M.jsxs)(`div`,{className:`mt-10 flex items-center justify-center gap-2 rounded-lg border border-dashed py-4 text-xs`,style:{borderColor:`var(--border-strong)`,color:`var(--text-muted)`},children:[(0,M.jsx)(Ie,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`点击卡片或按空格键翻转，核对英英近义词、词源拆解与中文释义`})]})]}),(0,M.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,M.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,M.jsxs)(`button`,{type:`button`,onClick:()=>{p(!1),d(e=>(e-1+v.length)%v.length)},className:`inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(ye,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:`上一张`})]}),(0,M.jsxs)(`button`,{type:`button`,onClick:()=>{p(!1),d(e=>(e+1)%v.length)},className:`inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`,color:`var(--text-secondary)`},children:[(0,M.jsx)(`span`,{children:`下一张`}),(0,M.jsx)(xe,{className:`h-4 w-4`})]})]}),(0,M.jsx)(`div`,{className:`flex items-center gap-2`,children:(0,M.jsxs)(`button`,{id:`btn-mark-mastered`,type:`button`,onClick:()=>{n(b.id),p(!1)},className:`inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-xs font-medium transition-colors cursor-pointer`,style:{borderColor:b.mastered?`var(--border-strong)`:`var(--accent-secondary)`,backgroundColor:b.mastered?`var(--bg-elevated)`:`var(--accent-secondary)`,color:b.mastered?`var(--text-primary)`:`#faf7f0`},children:[(0,M.jsx)(O,{className:`h-4 w-4`}),(0,M.jsx)(`span`,{children:b.mastered?`取消已掌握`:`标记已掌握`})]})})]})]}):(0,M.jsxs)(`div`,{className:`rounded-xl border px-6 py-16 text-center`,style:{borderColor:`var(--border-subtle)`,backgroundColor:`var(--bg-surface)`},children:[(0,M.jsx)(`p`,{className:`font-zh-serif text-base font-medium`,style:{color:`var(--text-primary)`},children:s===`pending`?`当前待复习词条已全部标记掌握`:`该筛选条件下暂无词条`}),s===`pending`&&e.length>0&&(0,M.jsxs)(`button`,{type:`button`,onClick:()=>c(`all`),className:`mt-4 inline-flex items-center gap-1.5 rounded-md border px-4 py-1.5 text-xs font-medium cursor-pointer`,style:{borderColor:`var(--border-strong)`,color:`var(--text-primary)`},children:[(0,M.jsx)(ct,{className:`h-3.5 w-3.5`}),(0,M.jsxs)(`span`,{children:[`回顾全部 `,e.length,` 条记录`]})]})]})}),a===`list`&&(0,M.jsx)(`div`,{className:`space-y-3`,children:v.map(e=>(0,M.jsxs)(`div`,{className:`rounded-lg border p-4 transition-colors`,style:{backgroundColor:`var(--bg-surface)`,borderColor:`var(--border-subtle)`},children:[(0,M.jsxs)(`div`,{className:`flex items-start justify-between gap-3`,children:[(0,M.jsxs)(`div`,{className:`space-y-1`,children:[(0,M.jsxs)(`div`,{className:`flex flex-wrap items-baseline gap-2`,children:[(0,M.jsx)(`span`,{className:`font-editorial text-lg font-bold`,style:{color:`var(--text-primary)`},children:e.term}),e.phonetic&&(0,M.jsx)(`span`,{className:`font-mono text-xs`,style:{color:`var(--text-muted)`},children:e.phonetic}),e.isPhrase&&(0,M.jsx)(`span`,{className:`rounded px-1.5 py-0.5 text-[10px]`,style:{backgroundColor:`var(--accent-secondary-soft)`,color:`var(--accent-secondary)`},children:`固定短语`})]}),(0,M.jsxs)(`p`,{className:`font-zh-serif text-sm`,style:{color:`var(--text-primary)`},children:[e.zh,e.secondaryZh&&(0,M.jsxs)(`span`,{className:`ml-2 text-xs font-sans font-medium`,style:{color:`var(--accent-primary)`},children:[`[熟词僻义：`,e.secondaryZh,`]`]})]})]}),(0,M.jsxs)(`div`,{className:`flex shrink-0 items-center gap-1.5`,children:[(0,M.jsx)(`button`,{type:`button`,onClick:()=>sn(e.term,t),title:`朗读`,className:`rounded p-1.5 cursor-pointer`,style:{color:`var(--text-secondary)`},children:(0,M.jsx)(vt,{className:`h-4 w-4`})}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>n(e.id),title:e.mastered?`已掌握（点击恢复待复习）`:`标记为已掌握`,className:`rounded p-1.5 cursor-pointer`,style:{color:e.mastered?`var(--accent-secondary)`:`var(--text-muted)`},children:e.mastered?(0,M.jsx)(O,{className:`h-4 w-4`}):(0,M.jsx)(De,{className:`h-4 w-4`})}),(0,M.jsx)(`button`,{type:`button`,onClick:()=>r(e.id),title:`移除该词条`,className:`rounded p-1.5 cursor-pointer`,style:{color:`var(--text-muted)`},children:(0,M.jsx)(gt,{className:`h-4 w-4`})})]})]}),e.simpleSynonyms.length>0&&(0,M.jsxs)(`div`,{className:`mt-2 flex flex-wrap items-center gap-1.5 text-xs`,style:{color:`var(--text-secondary)`},children:[(0,M.jsx)(`span`,{style:{color:`var(--text-muted)`},children:`近义：`}),(0,M.jsx)(`span`,{className:`font-editorial`,children:e.simpleSynonyms.join(` · `)})]}),e.etymology&&(0,M.jsx)(`p`,{className:`mt-2 rounded px-2.5 py-1.5 text-xs leading-relaxed`,style:{backgroundColor:`var(--bg-page)`,color:`var(--text-secondary)`},children:e.etymology.evolution}),(0,M.jsx)(`p`,{className:`font-editorial mt-2.5 border-l-2 pl-3 text-xs leading-relaxed italic`,style:{borderColor:`var(--border-strong)`,color:`var(--text-secondary)`},children:(0,M.jsx)(Gn,{sentence:e.contextSentence,term:e.term})})]},e.id))})]})}function qn(e){return e.reduce((e,t)=>e+t.en.trim().split(/\s+/).filter(Boolean).length,0)}function Jn(e){let t=qn(e.paragraphs);return{...e,wordCount:t,readMinutes:Math.max(2,Math.round(t/180))}}var Yn=[Jn({id:`curated-tech-ethics`,title:`The Algorithmic Mirror: When Predictive Models Reshape Human Agency`,subtitle:`Why delegating institutional judgment to opaque software quietly narrows the scope of moral responsibility.`,source:`curated`,sourceName:`外刊精编 · 科技伦理`,category:`科技伦理`,date:`2025-11-18`,paragraphs:[{id:`te-p1`,en:`Across hospitals, courtrooms, and corporate hiring offices, predictive algorithms have moved swiftly from experimental curiosities to quiet arbiters of everyday opportunity. Proponents hail these systems as impartial instruments capable of eliminating human prejudice and processing vast datasets at unprecedented speed. Yet a growing body of empirical evidence suggests that automated scoring rarely erases bias; rather, it tends to codify historical inequities under a veneer of mathematical neutrality.`,zh:`在医院、法庭与企业招聘部门中，预测算法已迅速从实验性的新鲜事物，演变为日常机会的幕后裁决者。支持者将这些系统盛赞为公正的工具，认为它们能够消除人为偏见，以前所未有的速度处理海量数据。然而，越来越多的实证研究表明，自动化评分很少真正抹平偏见；相反，它往往披着数学中立的外衣，将历史遗留的不平等固化下来。`},{id:`te-p2`,en:`The root of the dilemma does not stem from malicious engineering alone, nor can it be attributed to defective code. Predictive models are trained on archives of past decisions, and those archives inevitably mirror the blind spots of the institutions that produced them. In light of this dependency, a recruiting tool designed to identify promising candidates may inadvertently penalize applicants whose career trajectories diverge from an entrenched corporate norm, thereby reproducing the very exclusion it was meant to remedy.`,zh:`这一困境的根源并不单纯来自恶意设计，也不能归咎于代码缺陷。预测模型是在过往决策的档案上训练出来的，而这些档案不可避免地折射出原机构的盲区。鉴于这种依赖性，一款原本用于发掘潜力候选人的招聘工具，可能会无意中惩罚那些职业轨迹偏离固有企业常态的申请者，从而复制了它本欲纠正的排斥现象。`},{id:`te-p3`,en:`Even more troubling is what sociologists describe as the subtle erosion of human accountability. When a loan officer or a clinician defers routinely to a risk score, professional judgment gives way to procedural compliance. Overturning a machine recommendation demands time, documentation, and personal exposure; accepting it requires scarcely a single keystroke. Consequently, institutions become prone to "automation complacency," a state in which human oversight exists largely on paper while substantive authority migrates to proprietary software.`,zh:`更令人担忧的是社会学家所称的“人类问责制的悄然侵蚀”。当信贷员或临床医生习惯性地听从风险评分时，专业判断便让位于程序合规。推翻机器的建议需要耗费时间、提交书面说明并承担个人风险；而采纳建议则几乎只需轻敲一下键盘。因此，机构很容易陷入“自动化自满”——人类的监督大多流于纸面，实质性的裁量权却已悄然转移至专有软件手中。`},{id:`te-p4`,en:`Critics remain rightly skeptical of voluntary industry pledges to build "transparent" artificial intelligence. Proprietary models are fiercely guarded as commercial assets, and even their own architects sometimes struggle to account for why a deep neural network arrived at a particular verdict. Although technical audits can expose statistical disparities after the fact, they offer at best a partial safeguard unless affected citizens hold an enforceable right to contest automated decisions.`,zh:`批评者对科技行业自愿打造“透明”人工智能的承诺保持审慎怀疑，这不无道理。专有模型被作为核心商业资产严密保护，甚至连开发者自身有时也难以解释深度神经网络为何得出某一特定结论。尽管技术审计能在事后揭露统计偏差，但除非受影响的公民拥有可依法行使的申诉权以质疑自动决策，否则这些审计充其量只是一种局部的保障。`},{id:`te-p5`,en:`None of this warrants a wholesale retreat from computational tools, which have undeniably yielded breakthroughs in medical imaging and fraud detection. Nonetheless, technological efficiency should by no means be pursued at the expense of civic dignity. Preserving genuine human agency requires treating algorithms not as infallible oracles, but as fallible advisors whose verdicts must remain subject to public scrutiny, intelligible explanation, and meaningful revision.`,zh:`上述忧虑并不意味着应当全面摒弃计算工具——它们在医学影像和欺诈检测领域无疑带来了重大突破。尽管如此，技术效率绝不应以牺牲公民尊严为代价去换取。要维系真正的人类自主权，就不能将算法奉为永不犯错的神谕，而应视其为同样可能出错的顾问：它的每一项判断，都必须始终接受公众审视、提供清晰可懂的解释，并保留切实纠偏的余地。`}]}),Jn({id:`curated-business-econ`,title:`The Fragility of Frictionless Markets`,subtitle:`Decades of relentless optimization trimmed corporate fat, yet left global supply chains vulnerable to cascading shocks.`,source:`curated`,sourceName:`外刊精编 · 商业经济`,category:`商业经济`,date:`2025-11-12`,paragraphs:[{id:`be-p1`,en:`For nearly four decades, the reigning orthodoxy in global business was unmistakable: eliminate inventory, compress delivery windows, and consolidate suppliers into the leanest possible network. Under this "just-in-time" creed, idle warehouses and backup factories were dismissed as costly relics of an inefficient era. Investors rewarded executives who stripped out redundancy, driving up quarterly margins while steadily narrowing the margin for error.`,zh:`在近四十年的时间里，全球商界奉行的主流信条清晰无误：压减库存、压缩交付周期、将供应商整合为尽可能精简的网络。在这种“准时制”信条之下，闲置仓库与备用工厂被斥为低效时代的昂贵遗物。投资者嘉奖那些削减冗余的高管，在推高季度利润率的同时，也不断收窄了体系的容错空间。`},{id:`be-p2`,en:`Recent disruptions, however, have exposed a flaw embedded at the heart of hyper-optimization. When a single semiconductor plant halts production or a maritime chokepoint closes for a fortnight, the resulting paralysis ripples across continents within days. What looked like exemplary efficiency during calm seasons turns out to be acute fragility once external turbulence strikes. Efficiency and resilience, economists increasingly acknowledge, are rarely synonymous; in many industries, they stand directly at odds with one another.`,zh:`然而，近年来的供应链中断暴露了过度优化核心处潜藏的缺陷。当一家半导体工厂停产，或某一海运咽喉要道关闭两周，由此引发的瘫痪便会在数日内波及各大洲。在风平浪静时期看似典范的高效率，一旦遭遇外部动荡，便显露出剧烈的脆弱性。经济学家日益承认，效率与韧性很少同义；在许多行业里，二者往往处于直接张力之中。`},{id:`be-p3`,en:`In response, multinational corporations have begun experimenting with "just-in-case" strategies—diversifying sourcing regions, holding modest buffer stocks, and investing in domestic assembly capacity. Yet translating boardroom rhetoric into durable practice has proved far more arduous than anticipated. Replicating intricate supplier ecosystems takes years of capital commitment, and consumers accustomed to bargain prices are notoriously reluctant to absorb the higher retail costs that redundancy entails.`,zh:`作为回应，跨国企业已开始试水“以防万一”策略——分散采购区域、保留适度缓冲库存，并投资本土组装产能。然而，将董事会的口号转化为持久实践，远比预想中艰难。复制错综复杂的供应商生态需要多年的资本投入，而早已习惯低廉价格的消费者，出了名地不愿承担冗余所带来的更高零售成本。`},{id:`be-p4`,en:`Meanwhile, fierce capital-market pressure continues to undermine long-term caution. As soon as shipping lanes clear and component prices stabilize, activist shareholders routinely press management to cut inventory buffers and resume share buybacks. Because financial rewards accrue immediately while systemic crises strike only intermittently, corporate incentives remain heavily skewed toward short-term leanness rather than structural endurance.`,zh:`与此同时，来自资本市场的猛烈压力仍在持续削弱企业的长期审慎。一旦航运通道恢复畅通、零部件价格趋于稳定，激进股东便会照例向管理层施压，要求削减库存缓冲并重启股票回购。由于财务回报立竿见影，而系统性危机只是间歇爆发，企业的激励机制依然严重偏向短期精简，而非结构性耐力。`},{id:`be-p5`,en:`Rebuilding durable commerce will therefore hinge on redefining what counts as prudent management. Rather than treating slack solely as waste, regulators and investors alike must learn to value spare capacity as an essential form of collective insurance. In an era marked by geopolitical friction and climatic volatility, the most competitive enterprises may no longer be those that run fastest in fair weather, but those capable of weathering the storm without breaking stride.`,zh:`因此，重塑稳健的商业体系，关键在于重新定义何为审慎经营。无论是监管者还是投资者，都不应再将余量单纯视为浪费，而应学会将富余产能珍视为一种不可或缺的集体保险。在一个地缘摩擦与气候波动交织的时代，最具竞争力的企业或许不再是顺风时跑得最快的那批，而是能够顶住风暴而不乱阵脚的先行者。`}]}),Jn({id:`curated-social-psych`,title:`The Quiet Erosion of Solitude in an Age of Perpetual Feedback`,subtitle:`Constant digital connectivity promises belonging, yet it may deprive the mind of the unstructured quiet needed for independent thought.`,source:`curated`,sourceName:`外刊精编 · 社会心理`,category:`社会心理`,date:`2025-11-05`,paragraphs:[{id:`sp-p1`,en:`For much of human history, moments of unmediated solitude were neither a luxury nor a deliberate discipline; they were simply woven into the ordinary intervals of daily life. Waiting for a train, walking along a quiet street, or sitting beside a window naturally invited the mind to wander without an audience. Today, however, such pauses have virtually vanished, filled almost reflexively by the luminous screen in one’s pocket.`,zh:`在人类历史的大部分时间里，不受打扰的独处既非奢侈品，也非刻意的修行，而是自然编织在日常生活的普通间隙之中。候车、漫步静街、临窗而坐，都会自然地引诱思绪在没有观众的状态下自由漫游。然而时至今日，这类留白几乎已销声匿迹，往往在近乎本能的反应中，被口袋里那块发亮的屏幕填满。`},{id:`sp-p2`,en:`Psychologists draw a sharp distinction between loneliness—the painful sensation of unwanted isolation—and solitude, the restorative freedom of being alone with one’s own thoughts. Whereas chronic loneliness takes a measurable toll on physical and emotional health, voluntary solitude serves a vital cognitive function. Free from the subtle pressure to perform, react, or conform, the mind consolidates memory, reconciles conflicting emotions, and arrives at convictions that are genuinely its own.`,zh:`心理学家严格区分了“孤独感”与“独处”：前者是被迫孤立带来的痛苦感受，后者则是与自我思绪相伴的修复性自由。长期孤独感会对身心健康造成可量化的损耗，而主动独处却承担着至关重要的认知功能。摆脱了表现、回应或从众的微妙压力后，大脑得以整合记忆、调和冲突的情绪，并沉淀出真正属于自己的信念。`},{id:`sp-p3`,en:`Social platforms, by contrast, operate on an architecture of perpetual feedback. Every observation can be broadcast instantly and measured within seconds through likes, shares, and terse replies. Albeit seemingly benign, this continuous evaluative loop gradually alters how individuals relate to their inner lives. Ideas are seldom allowed to ripen privately; instead, they are prematurely shaped to attract swift approval or deflect online hostility, leaving little room for tentative curiosity or intellectual humility.`,zh:`与之形成对照的是，社交平台建立在一套持续反馈的机制之上。每一句感悟都能瞬间广播出去，并在几秒内经由点赞、转发与简短回复接受度量。这种不间断的评价循环看似无害，却在潜移默化中改变了人们与内心世界相处的方式。想法很少有机会在私密中慢慢成熟，而是过早地被塑形以博取迅速认可或规避网络敌意，几乎不再为试探性的好奇心与智识上的谦逊留出空间。`},{id:`sp-p4`,en:`Neuroscience research adds further weight to this concern. When attention is fractured by intermittent notifications, the brain’s executive network remains locked in a reactive mode, scanning perpetually for the next minor stimulus. Even when a smartphone lies silent on a desk, studies indicate that its mere presence can modestly diminish available working memory. Over time, a habit of fleeing mild boredom may weaken our tolerance for sustained reflection and complex reading.`,zh:`神经科学的研究为这一担忧增添了新的分量。当注意力被间歇性的通知切碎时，大脑的执行网络便始终锁定在应激模式中，不停地搜寻下一个微小刺激。研究表明，即便智能手机静默地平放在书桌上，单是它的存在本身就会在一定程度上削弱可用的工作记忆。长此以往，一遇些许无聊便急于逃避的习惯，可能会削弱我们对持久反思与复杂阅读的耐受力。`},{id:`sp-p5`,en:`Reclaiming quiet intervals does not entail renouncing digital life or retreating to a remote cabin. It begins with recognizing that attention is a finite resource worthy of deliberate stewardship. By carving out modest pockets of device-free time—whether during a morning walk or an unhurried evening—individuals can restore the mental breathing room on which empathy, creativity, and authentic self-knowledge quietly depend.`,zh:`重拾宁静的间隙，并不意味着要割舍数字生活或隐居偏远木屋。它的起点在于认清：注意力是一种有限的资源，值得我们审慎守护。无论是晨间散步还是不疾不徐的夜晚，只要主动留出几段远离电子设备的时光，人们便能重新找回那份精神上的呼吸空间——而同理心、创造力与真正的自我认知，恰恰静静地依附于此。`}]}),Jn({id:`curated-env-science`,title:`Rewilding the Carbon Ledger: Beyond Simple Tree-Planting`,subtitle:`Ecologists warn that monoculture plantations often fall short of climate promises, whereas intact ecosystems store carbon with far greater stability.`,source:`curated`,sourceName:`外刊精编 · 环境科学`,category:`环境科学`,date:`2025-10-29`,paragraphs:[{id:`es-p1`,en:`Few climate solutions have captured the public imagination as effortlessly as mass tree-planting. Governments pledge billions of saplings, airlines invite passengers to offset flights with a small surcharge, and corporations proudly advertise newly funded woodlands in annual sustainability reports. At first glance, the arithmetic appears reassuringly straightforward: trees absorb atmospheric carbon dioxide, so planting more of them ought to cool a warming planet.`,zh:`很少有气候解决方案能像大规模植树那样，如此轻而易举地俘获公众的想象。各国政府承诺栽种数十亿棵树苗，航空公司邀请乘客支付少量附加费以抵消航班碳排放，企业则在年度可持续发展报告中自豪地宣传新近资助的林地。乍看之下，这笔账显得令人安心地直白：树木吸收大气中的二氧化碳，因此多种树理应能让变暖的地球降温。`},{id:`es-p2`,en:`Field ecologists, however, caution that this appealing narrative overlooks critical biological realities. A vast share of commercial offset projects rely on monoculture plantations—uniform rows of fast-growing timber species such as eucalyptus or pine—rather than diverse native forests. Although monocultures accumulate biomass rapidly in their first decade, they harbor scant biodiversity and prove acutely vulnerable to drought, pests, and wildfire. When a single blight sweeps through a uniform stand, decades of stored carbon can return to the atmosphere in a matter of weeks.`,zh:`然而，野外生态学家警告称，这一颇具吸引力的叙事忽视了关键的生物学现实。相当大比例的商业碳抵消项目依赖单一树种人工林——整齐划一的速生用材树种（如桉树或松树）——而非多样的本土森林。尽管单一人工林在最初十年能迅速积累生物量，但其生物多样性极其贫乏，在干旱、病虫害和野火面前显得格外脆弱。一旦某种病害席卷整齐的林分，数十年封存的碳便可能在短短数周内重返大气。`},{id:`es-p3`,en:`Worse still, poorly sited plantations can actively undermine existing carbon sinks. Grasslands, savannas, and peatlands are frequently misclassified as "degraded" or empty land simply because they lack a dense canopy. Yet ancient soils beneath native prairies and peat bogs often lock away far more carbon per hectare than young forests, and they do so below ground where flames rarely reach. Draining a peatland or plowing a meadow to install rows of trees can thereby trigger a net release of greenhouse gases rather than a reduction.`,zh:`更糟糕的是，选址不当的人工林还可能主动破坏现有的碳汇。草原、稀树草原和泥炭地往往仅仅因为缺乏茂密树冠，就被误判为“退化土地”或荒地。然而，本土草原与泥炭沼泽下的古老土壤，每公顷封存的碳量常常远超年轻森林，且深埋地下，不易受山火波及。为栽种成排树木而排干泥炭地或翻耕草甸，反而可能引发温室气体的净排放，而非净削减。`},{id:`es-p4`,en:`In light of these findings, conservation biologists increasingly advocate shifting focus from sheer sapling counts to ecological restoration—a practice commonly termed rewilding. Allowing native woodland to regenerate naturally around remnant forest patches requires lower expenditure and yields far richer soil fungal networks, which stabilize carbon for centuries. Crucially, intact ecosystems also provide collateral benefits that narrow carbon accounting fails to capture: they regulate regional rainfall, filter freshwater, and shelter pollinators essential to agriculture.`,zh:`鉴于这些发现，保护生物学家日益呼吁将重心从单纯的树苗数量转向生态修复——这一做法通常被称为“再野化”。让本土林地在残存森林斑块周边自然再生，不仅成本更低，还能孕育更为丰富的土壤真菌网络，将碳稳定封存数百年。尤为关键的是，完整的生态系统还能提供狭隘碳核算难以衡量的多重收益：调节区域降水、净化淡水，并为农业所必需的授粉生物提供栖息地。`},{id:`es-p5`,en:`Ultimately, biological restoration can serve only as a complement to rapid decarbonization, never as a license to prolong fossil-fuel extraction. As long as corporate offsets allow emitters to claim "carbon neutrality" without curbing smokestack pollution, the ledger remains fundamentally flawed. Credible climate stewardship demands both phasing out emissions at the source and respecting the intricate living systems that have quietly buffered Earth’s climate for millennia.`,zh:`归根结底，生物修复只能作为快速脱碳的补充，绝不能沦为延长化石燃料开采的通行证。只要企业碳抵消仍允许排放方在不削减烟囱污染的情况下宣称“碳中和”，这本碳账就存在根本缺陷。可信的气候治理需要双管齐下：既从源头逐步淘汰排放，又敬畏那些数千年来默默缓冲地球气候的精密生命系统。`}]})],Xn=new Map;async function Zn(e,t=4500){let n=new AbortController,r=window.setTimeout(()=>n.abort(),t);try{return await fetch(e,{signal:n.signal})}finally{window.clearTimeout(r)}}function Qn(e){let t=e.toLowerCase().replace(/[^a-z-]/g,``),n=Mt.get(t),r=Lt(t);return n?{lemma:r,entry:n}:{lemma:r,entry:Mt.get(r)}}async function $n(e){let t=e.toLowerCase().trim();if(!t)return{definitions:[],simpleSynonyms:[],offline:!1};let n=Xn.get(t);if(n)return n;let r=`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(t)}`,i=`https://api.datamuse.com/words?ml=${encodeURIComponent(t)}&max=8`,[a,o]=await Promise.allSettled([Zn(r,4500).then(e=>e.ok?e.json():null),Zn(i,4e3).then(e=>e.ok?e.json():null)]),s,c,l=[],u=!1;if(a.status===`fulfilled`&&Array.isArray(a.value)){let e=a.value[0];if(e){s=e.phonetic||e.phonetics?.find(e=>e.text&&e.text.trim())?.text,c=e.phonetics?.find(e=>e.audio&&e.audio.trim())?.audio;for(let t of e.meanings||[])t.partOfSpeech&&t.definitions?.length&&l.push({partOfSpeech:t.partOfSpeech,definitions:t.definitions.filter(e=>e.definition).slice(0,2).map(e=>({definition:e.definition,example:e.example}))})}}else a.status===`rejected`&&(u=!0);let d=[],f=!1;o.status===`fulfilled`&&Array.isArray(o.value)?d=o.value.map(e=>e.word?.trim().toLowerCase()).filter(e=>!!e&&e!==t&&e.length<=16&&/^[a-z\s-]+$/.test(e)).slice(0,5):o.status===`rejected`&&(f=!0);let p={phonetic:s,audioUrl:c,definitions:l.slice(0,3),simpleSynonyms:d,offline:u&&f};return p.offline||Xn.set(t,p),p}var er=[...[[`ab`,`方向`,`离开、偏离`,`从基准点向外抽离或背离`],[`abs`,`方向`,`远离、脱离`,`ab- 在 c/t 前的变体，表抽离`],[`ad`,`方向`,`朝向、靠近、加强`,`指向目标或使动作趋向集中`],[`ac`,`方向`,`朝向、加强`,`ad- 在 c/q 前同化，表趋近与加强`],[`af`,`方向`,`朝向、附着`,`ad- 在 f 前同化，表附着或趋向`],[`ag`,`方向`,`朝向、聚集`,`ad- 在 g 前同化，表汇聚加强`],[`al`,`方向`,`朝向、归向`,`ad- 在 l 前同化，表指向与趋近`],[`ap`,`方向`,`朝向、接近`,`ad- 在 p 前同化，表贴近或附着`],[`ar`,`方向`,`朝向、抵达`,`ad- 在 r 前同化，表到达与加强`],[`as`,`方向`,`朝向、趋近`,`ad- 在 s 前同化，表趋同或加强`],[`at`,`方向`,`朝向、触及`,`ad- 在 t 前同化，表趋近与加强`],[`ana`,`方向`,`向上、回溯、拆开`,`希腊语前缀，表向上或逐层剖析`],[`apo`,`方向`,`远离、分离`,`希腊语前缀，表脱离或源自`],[`cata`,`方向`,`向下、彻底`,`希腊语前缀，表向下倾泻或贯穿`],[`circum`,`方向`,`环绕、周围`,`围绕外圈旋转或包覆`],[`de`,`方向`,`向下、去除、反转`,`向下剥离、削减或撤销原有状态`],[`dia`,`方向`,`穿过、横贯`,`从一端穿透至另一端`],[`e`,`方向`,`向外、出来`,`ex- 的简式，表向外涌出或显露`],[`ec`,`方向`,`向外、偏出`,`希腊语前缀，表偏离中心向外`],[`ef`,`方向`,`向外、发出`,`ex- 在 f 前同化，表向外释放`],[`ex`,`方向`,`向外、超出、前任`,`从内部移出、延展或脱离原职`],[`exo`,`方向`,`外部、向外`,`希腊语前缀，表处于外侧`],[`extra`,`方向`,`超出、在……之外`,`越过常规界限之外`],[`in`,`方向`,`向内、进入、在其中`,`进入内部、嵌入或施加于其上`],[`im`,`方向`,`向内、进入`,`in- 在 b/m/p 前同化，表进入或施加`],[`il`,`方向`,`向内、进入`,`in- 在 l 前同化，表点亮或注入`],[`ir`,`方向`,`向内、进入`,`in- 在 r 前同化，表渗入或照射`],[`intro`,`方向`,`向内部、向里`,`转向内在空间或内心审视`],[`intra`,`方向`,`在内部、之内`,`限定在单一体系或边界内部`],[`endo`,`方向`,`内部、内在`,`希腊语前缀，表从内部产生`],[`en`,`方向`,`使进入、置于……之中`,`把事物放入某种状态或范围`],[`em`,`方向`,`使进入、包覆`,`en- 在 b/p 前变体，表赋予或嵌入`],[`ob`,`方向`,`迎面、对抗、朝向`,`面对面迎上，常引申为阻挡或面向`],[`oc`,`方向`,`迎面、朝向`,`ob- 在 c 前同化，表遭遇或占据`],[`of`,`方向`,`迎面、对向`,`ob- 在 f 前同化，表呈上或冒犯`],[`op`,`方向`,`相对、反对`,`ob- 在 p 前同化，表对立或压迫`],[`out`,`方向`,`向外、胜过、超出`,`越出边界或在程度上压过对手`],[`per`,`方向`,`穿透、自始至终`,`从头到尾完全贯穿，常表彻底`],[`peri`,`方向`,`四周、外围`,`环绕边缘或外周`],[`pro`,`方向`,`向前、预先、支持`,`朝前方推进、伸出或站在正面立场`],[`pur`,`方向`,`向前、彻底`,`古法语 pro- 变体，表追踪或推进`],[`re`,`方向`,`向回、再次、反抗`,`折返原点、重复发生或反向抵制`],[`retro`,`方向`,`向后、追溯`,`倒回过去或向后方运动`],[`se`,`方向`,`分开、独自`,`拉离群体、单独分离出来`],[`sub`,`方向`,`在下方、次级、暗中`,`位于底层、从属或悄然发生`],[`suc`,`方向`,`自下而上、接续`,`sub- 在 c 前同化，表承接或成功`],[`suf`,`方向`,`在下方、承受`,`sub- 在 f 前同化，表从下方支撑`],[`sug`,`方向`,`在下方、暗中递上`,`sub- 在 g 前同化，表委婉提示`],[`sup`,`方向`,`在下方、支撑`,`sub- 在 p 前同化，表托起或替代`],[`sus`,`方向`,`自下托住、悬起`,`sub- 在 p/t/c 前变体，表承托维系`],[`super`,`方向`,`在上方、超越`,`居于顶层或凌驾常规之上`],[`sur`,`方向`,`在上方、超出`,`法语 super- 变体，表越过或俯瞰`],[`supra`,`方向`,`超越、在……之上`,`凌驾于边界或体系之上`],[`trans`,`方向`,`跨越、转移、转变`,`横渡界限并带来形态或位置转化`],[`tra`,`方向`,`跨越、穿过`,`trans- 的简式，表贯穿或传递`],[`up`,`方向`,`向上、彻底`,`抬升、反转或向上维持`],[`down`,`方向`,`向下、降低`,`下沉、缩减或趋弱`],[`back`,`方向`,`向后、回溯`,`退回、支持或反向作用`],[`forth`,`方向`,`向前、向外`,`向前推进或显露出来`],[`with`,`方向`,`向后、对抗`,`古英语表“反对/向回”，如抵挡或撤回`],[`un`,`否定`,`不、非、撤销动作`,`最常见否定或反向解开原有状态`],[`non`,`否定`,`非、无`,`客观中性地排除某类属性`],[`in`,`否定`,`不、无、非`,`拉丁语否定前缀，常与词根结合`],[`im`,`否定`,`不、非`,`否定前缀 in- 在 b/m/p 前的同化`],[`il`,`否定`,`不、非`,`否定前缀 in- 在 l 前的同化`],[`ir`,`否定`,`不、无`,`否定前缀 in- 在 r 前的同化`],[`dis`,`否定`,`分离、否定、去除`,`拆散整体或转向相反状态`],[`dif`,`否定`,`分散、不同`,`dis- 在 f 前同化，表向四处散开`],[`di`,`否定`,`分开、脱离`,`dis- 在部分辅音前的简式，表拆离`],[`a`,`否定`,`无、缺乏`,`希腊语否定前缀，表不具备某特质`],[`an`,`否定`,`无、非`,`希腊语否定前缀 a- 在元音前形式`],[`anti`,`否定`,`反对、抗衡`,`站在对立面进行抵制或中和`],[`ant`,`否定`,`反对、相对`,`anti- 在元音前的缩略形式`],[`contra`,`否定`,`相反、违背`,`正面相逆或互相抵触`],[`contro`,`否定`,`相反、争辩`,`contra- 变体，表针锋相对`],[`counter`,`否定`,`反击、对应、抵消`,`以对等力量回击或平衡`],[`mis`,`否定`,`错误、不当`,`偏离正确轨道、误判或失当`],[`mal`,`否定`,`坏、恶劣、失调`,`带有负面、缺陷或运转不良色彩`],[`male`,`否定`,`恶、有害`,`拉丁语“恶”，表恶意或不良`],[`dys`,`否定`,`功能障碍、不良`,`希腊语前缀，表失调或艰难`],[`pseudo`,`否定`,`伪、假冒`,`表面相似但缺乏真实内核`],[`quasi`,`否定`,`准、看似`,`接近某类性质却未完全成立`],[`neg`,`否定`,`否认、没有`,`直接拒斥或归零`],[`no`,`否定`,`无、非`,`彻底排除存在性`],[`over`,`程度`,`过度、凌驾、覆盖`,`超出合理限度或从上方罩住`],[`under`,`程度`,`不足、在下方`,`低于应有标准或位于底层`],[`hyper`,`程度`,`极度、过亢`,`远超常态的强烈程度`],[`hypo`,`程度`,`偏低、不足、在下`,`低于正常水平或隐藏其下`],[`ultra`,`程度`,`极端、超越`,`突破既有界限达到极致`],[`arch`,`程度`,`首要的、头等的`,`居于最高等级或主导位置`],[`mega`,`程度`,`巨大、百万`,`规模极其庞大`],[`macro`,`程度`,`宏观、大尺度`,`从整体或大系统层面观察`],[`micro`,`程度`,`微观、极小`,`聚焦极细微的尺度`],[`mini`,`程度`,`微型、缩减`,`体量显著缩小`],[`max`,`程度`,`最大、极致`,`触及上限`],[`bene`,`程度`,`好、善、有益`,`带来正面价值或善意`],[`bon`,`程度`,`良好、优厚`,`拉丁语“好”，表奖励或优渥`],[`eu`,`程度`,`优美、良好`,`希腊语前缀，表悦耳或妥善`],[`well`,`程度`,`良好地、充分地`,`达到妥善或充足状态`],[`ill`,`程度`,`不良、失当`,`带有受损或欠妥意味`],[`all`,`程度`,`全部、彻底`,`覆盖整体范围`],[`omni`,`程度`,`全部、无所不`,`囊括一切维度或范围`],[`pan`,`程度`,`泛、全范围`,`横跨整个领域或全体`],[`holo`,`程度`,`完整、整体`,`不可分割的完整形态`],[`hemi`,`程度`,`一半`,`希腊语“半”，对分整体`],[`semi`,`程度`,`半、部分`,`拉丁语“半”，达到一半程度`],[`demi`,`程度`,`半、次级`,`法语“半”，规模或等级减半`],[`iso`,`程度`,`相等、同一`,`保持同等数值或形态`],[`equi`,`程度`,`均等、平衡`,`两端权重或距离相等`],[`homo`,`程度`,`相同、同类`,`结构或属性保持一致`],[`hetero`,`程度`,`异质、多样`,`由不同性质成分组成`],[`auto`,`程度`,`自我、自动`,`无需外力、由自身驱动`],[`self`,`程度`,`自身、自主`,`指向主体自身`],[`proto`,`程度`,`原始、原型`,`处于最初形态或起点`],[`neo`,`程度`,`新、复兴`,`焕新或以新形态回归`],[`paleo`,`程度`,`古老、远古`,`源自遥远历史时期`],[`ortho`,`程度`,`正统、笔直`,`遵循传统规范或正确方向`],[`meta`,`程度`,`超越、变化、高阶`,`跳出原层进行反思或转换`],[`pre`,`时间`,`预先、在……之前`,`时间或逻辑上早一步发生`],[`ante`,`时间`,`在先、先前`,`位于时间序列之前`],[`fore`,`时间`,`预先、前方`,`提前预见或处于前端`],[`post`,`时间`,`在……之后、后继`,`紧随某事件或时代之后`],[`mid`,`时间`,`中间、正值`,`处于时段或空间中段`],[`step`,`时间`,`继、后继亲属`,`通过后续关系建立联系`],[`prime`,`时间`,`最初、首要`,`时间或重要性居首位`],[`inter`,`空间`,`在……之间、相互`,`连接多个节点或交互发生`],[`epi`,`空间`,`在表面、附着其上`,`位于表层、外缘或随之而来`],[`para`,`空间`,`在旁、并行、辅助`,`并列在侧翼或超越常规`],[`tele`,`空间`,`遥远、远程`,`跨越长距离传输或作用`],[`off`,`空间`,`离开、偏离、衍生`,`脱离主干或处于之外`],[`by`,`空间`,`在旁、附带、次要`,`位于主线一侧或顺带产生`],[`side`,`空间`,`侧面、附带`,`偏离中心主轴`],[`cross`,`空间`,`交叉、跨领域`,`跨越不同类别或边界`],[`trans`,`空间`,`横跨、彼岸`,`跨越空间界限`],[`infra`,`空间`,`在下方、基础层`,`构成底层支撑结构`],[`subter`,`空间`,`在暗处、底下`,`隐蔽于表象之下`],[`ambi`,`空间`,`双向、两侧`,`同时朝向两个方向或兼有两面`],[`amphi`,`空间`,`两栖、环绕`,`兼跨两种环境或围绕两侧`],[`uni`,`数量`,`单一、统一`,`拉丁语“一”，归为一整体`],[`mono`,`数量`,`单一、独自`,`希腊语“一”，仅此一份`],[`sol`,`数量`,`单独、唯一`,`孤立或独一存在`],[`bi`,`数量`,`二、双倍`,`拉丁语“二”，成双或每两单位`],[`di`,`数量`,`二、双`,`希腊语“二”，一分为二或双份`],[`du`,`数量`,`二、双重`,`成对或具有两面性`],[`tri`,`数量`,`三、三重`,`由三部分构成`],[`quad`,`数量`,`四、四倍`,`分为四份或具四边`],[`tetra`,`数量`,`四`,`希腊语“四”`],[`penta`,`数量`,`五`,`希腊语“五”`],[`quint`,`数量`,`五`,`拉丁语“五”`],[`hex`,`数量`,`六`,`希腊语“六”`],[`sept`,`数量`,`七`,`拉丁语“七”`],[`oct`,`数量`,`八`,`拉丁/希腊语“八”`],[`dec`,`数量`,`十`,`十进制或十分之一`],[`cent`,`数量`,`百、百分之一`,`以百为尺度`],[`milli`,`数量`,`千、千分之一`,`极细微的千分尺度`],[`kilo`,`数量`,`千`,`放大一千倍`],[`multi`,`数量`,`多、多元`,`包含多种维度或大量个体`],[`poly`,`数量`,`多、复合`,`希腊语“多”，多元并存`],[`pluri`,`数量`,`复数、多种`,`不止一个、多元共存`],[`myria`,`数量`,`无数、极多`,`数量庞大难以尽数`],[`co`,`关系`,`共同、一起`,`协作、同步或并存`],[`col`,`关系`,`共同、聚集`,`com- 在 l 前同化，表汇集一起`],[`com`,`关系`,`共同、完全`,`汇聚到一处或强化动作`],[`con`,`关系`,`共同、完全`,`一起结合或加强语义`],[`cor`,`关系`,`共同、相互`,`com- 在 r 前同化，表彼此呼应`],[`sym`,`关系`,`共同、同步`,`希腊语前缀，在 b/m/p 前表共鸣整合`],[`syn`,`关系`,`共同、综合`,`希腊语前缀，表合为一体`],[`syl`,`关系`,`共同、联合`,`syn- 在 l 前同化，表并合`],[`be`,`关系`,`使成为、覆盖、围绕`,`古英语前缀，常将名词/形容词转为动作`],[`vice`,`关系`,`副、代理`,`替代或居于次席`],[`bio`,`关系`,`生命、生物`,`与生命体或生态过程相关`],[`geo`,`关系`,`大地、地理`,`与地球表层或地缘相关`],[`eco`,`关系`,`生态、家园`,`源于希腊语“居所”，指环境与经济系统`],[`techno`,`关系`,`技术、工艺`,`与现代技术体系相连`],[`socio`,`关系`,`社会、群体`,`涉及社会结构与群体关系`],[`psycho`,`关系`,`心理、心智`,`涉及精神活动与内心机制`],[`neuro`,`关系`,`神经、脑机制`,`与神经系统或认知回路相关`],[`cyber`,`关系`,`网络、控制论`,`源自“掌舵”，现指数字与信息空间`],[`chrono`,`关系`,`时间、时序`,`按时间维度展开`],[`hydro`,`关系`,`水、流体`,`与水体或液压相关`],[`thermo`,`关系`,`热、温度`,`与热量变化相关`],[`photo`,`关系`,`光、影像`,`由光线触发或成像`],[`anthropo`,`关系`,`人类、人文`,`以人类社会或特征为核心`],[`ethno`,`关系`,`族群、文化`,`涉及民族与文化背景`],[`philo`,`关系`,`热爱、亲近`,`怀有深厚倾向或喜爱`]].map(([e,t,n,r])=>({form:e,category:t,meaning:n,sense:r}))].sort((e,t)=>t.form.length-e.form.length),tr=[[`act`,[`ag`,`act`,`ig`],`拉丁语`,`驱赶牲畜前进、推动执行`,`原指牧人挥杆驱赶前进，引申为“行动、驱动与发挥效力”`,[[`agency`,`n.`,`自主权；代理机构`],[`agitate`,`v.`,`鼓动；搅动`],[`interact`,`v.`,`相互作用`],[`navigate`,`v.`,`航行；应对`]]],[`alt`,[`alt`,`ali`,`alter`],`拉丁语`,`高处 / 另一方`,`拉丁语 altus 意为“高深”，alter 意为“两者中的另一个”`,[[`alter`,`v.`,`改变`],[`alternative`,`n./adj.`,`替代方案`],[`altruism`,`n.`,`利他主义`],[`altitude`,`n.`,`海拔高度`]]],[`am`,[`am`,`amat`,`amor`,`amic`],`拉丁语`,`喜爱、亲善`,`原指亲密情谊与喜爱，引申为友好、业余爱好与和睦`,[[`amateur`,`n.`,`业余爱好者`],[`amicable`,`adj.`,`友善的`],[`enamored`,`adj.`,`倾心的`]]],[`anim`,[`anim`],`拉丁语`,`微风、气息、灵魂`,`古人以呼吸为生命之源，由“气息”演变为“心智、勇气与生气”`,[[`animate`,`v.`,`赋予生气`],[`unanimous`,`adj.`,`全体一致的`],[`animosity`,`n.`,`敌意；憎恨`],[`magnanimous`,`adj.`,`宽宏大量的`]]],[`ann`,[`ann`,`enn`],`拉丁语`,`圆环、一年轮回`,`原指四季首尾相连的圆环，引申为“年度、周年与持久”`,[[`annual`,`adj.`,`年度的`],[`perennial`,`adj.`,`长年的；反复出现的`],[`millennium`,`n.`,`千年`]]],[`apt`,[`apt`,`ept`,`att`],`拉丁语`,`扣合、契合适配`,`原指榫卯或绳结紧密贴合，引申为“恰当、适应与天赋”`,[[`adapt`,`v.`,`适应；改编`],[`aptitude`,`n.`,`天资；倾向`],[`inept`,`adj.`,`笨拙的；不胜任的`]]],[`arch`,[`arch`,`archi`],`希腊语`,`起点、首领、统御`,`兼具“最初起源”与“居首统领”双重画面，构成政体与典藏词族`,[[`archive`,`n.`,`档案；文献库`],[`hierarchy`,`n.`,`等级制度`],[`monarchy`,`n.`,`君主制`],[`architect`,`n.`,`建筑师；缔造者`]]],[`art`,[`art`],`拉丁语`,`拼接、手作技艺`,`原指将木石严丝合缝拼接的工艺，引申为技艺、人造与巧计`,[[`artificial`,`adj.`,`人工的；人造的`],[`artifact`,`n.`,`人工制品；器物`],[`artisan`,`n.`,`工匠`]]],[`aud`,[`aud`,`audit`],`拉丁语`,`倾听、听觉`,`直接指向耳朵接收声音，引申为听众、审计（听取账目报告）`,[[`audit`,`n./v.`,`审计；核查`],[`audience`,`n.`,`受众；观众`],[`audible`,`adj.`,`可听见的`]]],[`aug`,[`aug`,`auct`,`auth`],`拉丁语`,`生长、增殖、扩充`,`原指作物抽长壮大，引申为“扩大、权威（促使增长者）与拍卖”`,[[`augment`,`v.`,`增大；扩充`],[`authority`,`n.`,`权威；裁量权`],[`authentic`,`adj.`,`真实的；可信的`],[`auction`,`n.`,`拍卖`]]],[`bar`,[`bar`,`barr`],`古法语/拉丁语`,`横木、门闩`,`原指拦在门前或路口的粗木杠，引申为屏障、禁令与法庭栏杆`,[[`barrier`,`n.`,`障碍；壁垒`],[`embargo`,`n.`,`禁运；封锁`],[`barren`,`adj.`,`贫瘠的`]]],[`bell`,[`bell`,`belli`],`拉丁语`,`战事、争斗`,`直接源自拉丁语战争，引申为反叛、好斗与对抗`,[[`rebel`,`v./n.`,`反叛；反抗者`],[`belligerent`,`adj.`,`好战的；敌对的`],[`antebellum`,`adj.`,`战前的`]]],[`ben`,[`ben`,`bene`,`bon`],`拉丁语`,`良善、美好、惠泽`,`由“善好”引申为受益、温和无害与慷慨馈赠`,[[`benefit`,`n./v.`,`益处；受益`],[`benign`,`adj.`,`温和的；无害的`],[`benevolent`,`adj.`,`仁慈的`],[`bonus`,`n.`,`奖金；额外好处`]]],[`bio`,[`bio`],`希腊语`,`生命历程、有机体`,`指鲜活的生命运作，广泛进入生态、生物与传记词族`,[[`biodiversity`,`n.`,`生物多样性`],[`biomass`,`n.`,`生物量`],[`biology`,`n.`,`生物学`],[`symbiosis`,`n.`,`共生关系`]]],[`brev`,[`brev`,`brief`],`拉丁语`,`短促、剪短`,`由空间或时间的短促引申为言辞精炼、简报与缩略`,[[`brief`,`adj./n.`,`简短的；概要`],[`abbreviate`,`v.`,`缩写；缩短`],[`brevity`,`n.`,`简洁；短暂`]]],[`cad`,[`cad`,`cas`,`cid`],`拉丁语`,`坠落、降临、巧遇`,`原指重物下落或骰子落地，引申为事件发生、衰落与级联`,[[`cascade`,`n./v.`,`级联；倾泻`],[`coincide`,`v.`,`巧合；同时发生`],[`decay`,`v./n.`,`衰败；腐朽`],[`casualty`,`n.`,`伤亡；受害者`]]],[`cand`,[`cand`,`cend`],`拉丁语`,`炽白发光、燃烧`,`原指火焰烧至发白发亮，引申为坦诚（心如明镜）与候选（穿白袍者）`,[[`candidate`,`n.`,`候选人；申请者`],[`candid`,`adj.`,`坦率的`],[`incentive`,`n.`,`激励（点燃热情之物）`]]],[`cap`,[`cap`,`capt`,`cept`,`cip`,`ceiv`],`拉丁语`,`伸手抓取、容纳`,`最核心高频词根之一：从“用手抓牢”演变为“捕获、理解、接受与能力”`,[[`capable`,`adj.`,`有能力的`],[`capture`,`v.`,`捕获；刻画`],[`perceive`,`v.`,`感知；看待`],[`concept`,`n.`,`概念`],[`anticipate`,`v.`,`预期`]]],[`capit`,[`capit`,`capt`,`chief`],`拉丁语`,`头颅、顶端`,`由人体头部引申为首都、资本（本金之首）、章节与首要人物`,[[`capital`,`n.`,`资本；首都`],[`chief`,`adj./n.`,`首要的；首领`],[`achieve`,`v.`,`抵达顶端；实现`]]],[`carn`,[`carn`],`拉丁语`,`血肉、肉身`,`原指肌体肉身，引申为化身、肉食与狂欢（告别肉食）`,[[`incarnate`,`v./adj.`,`化身；具象化的`],[`carnivore`,`n.`,`食肉动物`],[`carnage`,`n.`,`大屠杀`]]],[`ced`,[`ced`,`ceed`,`cess`],`拉丁语`,`迈步、行进、退让`,`既表“向前推进”，亦表“向后让步”，衍生出数十个考研核心词`,[[`precede`,`v.`,`先于；领先`],[`unprecedented`,`adj.`,`史无前例的`],[`recede`,`v.`,`退去；减弱`],[`concede`,`v.`,`承认；让步`],[`process`,`n./v.`,`过程；处理`]]],[`celer`,[`celer`],`拉丁语`,`疾驰、迅捷`,`形容奔跑迅疾，引申为加速与减速`,[[`accelerate`,`v.`,`加速；促进`],[`decelerate`,`v.`,`减速`],[`celerity`,`n.`,`迅速`]]],[`centr`,[`centr`,`center`],`希腊语`,`圆规尖针、圆心`,`原指画圆时定在纸上的铁针，引申为汇聚核心与权力集中`,[[`concentrate`,`v.`,`集中；专注`],[`central`,`adj.`,`核心的`],[`eccentric`,`adj.`,`古怪的；偏离中心的`]]],[`cern`,[`cern`,`cert`,`creet`,`cret`],`拉丁语`,`用筛子筛分、辨别`,`原指农人用筛子分离谷壳与米粒，引申为“甄别、确定、审慎与危机”`,[[`discern`,`v.`,`辨别；洞察`],[`concern`,`n./v.`,`关切；忧虑`],[`certain`,`adj.`,`确定的`],[`discrete`,`adj.`,`离散的；分离的`]]],[`chron`,[`chron`],`希腊语`,`时间长河`,`指时间流逝，引申为长期慢性、编年与同步`,[[`chronic`,`adj.`,`长期的；慢性的`],[`synchronize`,`v.`,`同步`],[`chronicle`,`n.`,`编年史`]]],[`cid`,[`cid`,`cis`],`拉丁语`,`挥刀切割、剪断`,`原指利刃一刀斩断，引申为决断（斩断犹豫）、精准与简明`,[[`decide`,`v.`,`决定；裁决`],[`precise`,`adj.`,`精确的`],[`concise`,`adj.`,`简明扼要的`],[`incisive`,`adj.`,`犀利的；一针见血的`]]],[`circ`,[`circ`,`cycl`],`拉丁语`,`圆环、轮转`,`描绘闭合环形轨迹，引申为循环、境遇（环绕四周之境）与周期`,[[`circumstance`,`n.`,`境遇；情况`],[`circulate`,`v.`,`流通；传播`],[`cycle`,`n.`,`周期；循环`],[`recycle`,`v.`,`回收利用`]]],[`cit`,[`cit`,`cite`],`拉丁语`,`高声呼唤、催动`,`原指传唤出庭或唤起情绪，引申为引用、激发与背诵`,[[`cite`,`v.`,`引用；举出`],[`excite`,`v.`,`激发；使兴奋`],[`incite`,`v.`,`煽动；促发`],[`solicit`,`v.`,`恳求；征求`]]],[`civ`,[`civ`],`拉丁语`,`城邦公民、市民`,`原指享有城邦权利的居民，引申为公民社会、文明与礼貌`,[[`civic`,`adj.`,`公民的；市政的`],[`civilization`,`n.`,`文明`],[`civil`,`adj.`,`公民的；民用的`]]],[`clam`,[`clam`,`claim`],`拉丁语`,`大声呼喊、宣称`,`由放声呼喊引申为公开主张、索取权利、盛赞与夺回`,[[`claim`,`v./n.`,`声称；索赔`],[`reclaim`,`v.`,`重拾；收回`],[`proclaim`,`v.`,`宣告`],[`acclaim`,`v./n.`,`盛赞；喝彩`]]],[`clar`,[`clar`,`clear`],`拉丁语`,`清澈明亮、响亮`,`原指光线澄明或声音清亮，引申为阐明、清晰与宣告`,[[`clarify`,`v.`,`阐明；澄清`],[`declare`,`v.`,`声明；宣布`],[`clarity`,`n.`,`清晰度`]]],[`clud`,[`clud`,`clus`,`clos`],`拉丁语`,`关门落锁、合拢`,`原指将门扉合上并上闩，引申为包含、排斥、结论与披露`,[[`exclude`,`v.`,`排斥；排除`],[`include`,`v.`,`包含`],[`conclude`,`v.`,`得出结论`],[`disclose`,`v.`,`披露；揭露`],[`exclusive`,`adj.`,`排他的；专有的`]]],[`clin`,[`clin`],`拉丁语`,`斜靠、倾侧`,`描绘身体或平面倾斜的角度，引申为倾向、衰退与临床（床边倾身）`,[[`decline`,`v./n.`,`衰退；婉拒`],[`incline`,`v.`,`倾向于；倾斜`],[`clinician`,`n.`,`临床医生`]]],[`cogn`,[`cogn`,`gnos`,`not`],`拉丁语`,`识破、知晓、标记`,`由辨认记号演变为认知思维、诊断与知名`,[[`cognitive`,`adj.`,`认知的`],[`recognize`,`v.`,`认出；认可`],[`diagnose`,`v.`,`诊断`],[`notorious`,`adj.`,`臭名昭著的`]]],[`cord`,[`cord`,`cour`],`拉丁语`,`心脏、内心`,`古人视心脏为情感与意志中心，引申为一致、记录（铭记于心）与勇气`,[[`accord`,`n./v.`,`一致；协议`],[`concord`,`n.`,`和谐`],[`encourage`,`v.`,`鼓励`],[`record`,`n./v.`,`记录`]]],[`corp`,[`corp`,`corpor`],`拉丁语`,`躯体、实体`,`由人体躯干引申为法人团体（公司）、整合纳入与实体`,[[`corporate`,`adj.`,`企业的；法人的`],[`incorporate`,`v.`,`纳入；合并`],[`corporation`,`n.`,`大型公司`]]],[`cosm`,[`cosm`],`希腊语`,`井然秩序、宇宙`,`古希腊人认为宇宙是秩序之美，衍生出宏观、微观与世界主义`,[[`cosmos`,`n.`,`宇宙；秩序`],[`cosmopolitan`,`adj.`,`世界性的`],[`microcosm`,`n.`,`缩影`]]],[`crac`,[`crac`,`crat`],`希腊语`,`执掌权柄、统治`,`表权力归属与治理形态，构成政治与组织词族`,[[`democracy`,`n.`,`民主制度`],[`bureaucracy`,`n.`,`官僚体制`],[`meritocracy`,`n.`,`精英治理`]]],[`cre`,[`cre`,`creas`,`cresc`],`拉丁语`,`萌芽生长、壮大`,`原指植物抽枝繁茂，引申为创造、增加、累积与具体成形`,[[`create`,`v.`,`创造`],[`increase`,`v.`,`增长`],[`accrue`,`v.`,`累积；自然增长`],[`concrete`,`adj.`,`具体的`]]],[`cred`,[`cred`],`拉丁语`,`交付信赖、确信`,`原指“把心托付给某人”，引申为可信度、信用、信条与轻信`,[[`credible`,`adj.`,`可信的`],[`creed`,`n.`,`信条；信念`],[`credit`,`n./v.`,`信用；归功于`],[`incredible`,`adj.`,`难以置信的`]]],[`crit`,[`crit`,`cris`],`希腊语`,`切分评判、转折点`,`与 cern 同源，指医学上的生死关头或思想上的敏锐评判`,[[`critic`,`n.`,`批评者`],[`critical`,`adj.`,`关键的；审慎批评的`],[`crisis`,`n.`,`危机`],[`criterion`,`n.`,`评判标准`]]],[`cruc`,[`cruc`,`crux`],`拉丁语`,`十字路口、交叉木架`,`原指道路交叉的决断处，引申为“生死攸关的”与核心症结`,[[`crucial`,`adj.`,`至关重要的`],[`crux`,`n.`,`核心症结`],[`excruciating`,`adj.`,`极度痛苦的`]]],[`cult`,[`cult`],`拉丁语`,`翻土耕作、悉心照料`,`原指耕耘农田，后引申为培育心智（文化）、农业与崇拜`,[[`culture`,`n.`,`文化`],[`cultivate`,`v.`,`培养；耕作`],[`agriculture`,`n.`,`农业`],[`monoculture`,`n.`,`单一作物种植`]]],[`cur`,[`cur`,`curr`,`curs`],`拉丁语`,`奔跑、水流流动`,`描绘疾走或溪流奔涌，引申为当前流通、发生、课程与先驱`,[[`current`,`adj./n.`,`当前的；水流`],[`currency`,`n.`,`货币；流传`],[`occur`,`v.`,`发生`],[`concur`,`v.`,`一致同意`],[`precursor`,`n.`,`先驱`]]],[`cure`,[`cur`,`cure`],`拉丁语`,`忧心照料、看护`,`由细心看管引申为治愈、精准无误、安全无忧与好奇`,[[`accurate`,`adj.`,`准确的`],[`secure`,`adj./v.`,`安全的；确保`],[`curiosity`,`n.`,`好奇心；新奇事物`],[`procure`,`v.`,`设法获得`]]],[`dam`,[`dam`,`demn`],`拉丁语`,`损失、惩戒`,`原指财物受损或判罚赔偿，引申为谴责、损害与赔偿保障`,[[`damage`,`n./v.`,`损害`],[`condemn`,`v.`,`谴责；判刑`],[`indemnify`,`v.`,`赔偿；保障`]]],[`deb`,[`deb`,`du`,`dut`],`拉丁语`,`欠负、应尽`,`原指欠人钱财或义务，引申为债务、职责与到期应得`,[[`debt`,`n.`,`债务`],[`duty`,`n.`,`职责`],[`due`,`adj.`,`到期的；应得的`]]],[`dem`,[`dem`],`希腊语`,`普通民众、乡里`,`指人群与大众，引申为民主、人口统计与席卷人群的流行病`,[[`democracy`,`n.`,`民主`],[`demographic`,`adj.`,`人口结构的`],[`epidemic`,`n.`,`流行病；蔓延`],[`pandemic`,`n.`,`大流行`]]],[`dict`,[`dict`,`dic`],`拉丁语`,`开口言说、宣告`,`原指口头宣示，引申为预测、裁决、矛盾、指令与奉献`,[[`predict`,`v.`,`预测`],[`verdict`,`n.`,`裁决；结论`],[`contradict`,`v.`,`反驳；矛盾`],[`indicate`,`v.`,`表明；指示`],[`dedicate`,`v.`,`致力于`]]],[`doc`,[`doc`,`doct`],`拉丁语`,`点拨教导、传授`,`原指师长指点学徒，引申为文献（用以佐证之物）、教条与温顺`,[[`document`,`n./v.`,`文献；记录`],[`doctrine`,`n.`,`学说；信条`],[`docile`,`adj.`,`温顺的`]]],[`dom`,[`dom`,`domin`],`拉丁语`,`家宅、一家之主`,`由居所与家长引申为国内的、主导地位、领域与驯化`,[[`domestic`,`adj.`,`国内的；家庭的`],[`dominate`,`v.`,`主导；支配`],[`predominant`,`adj.`,`占主导的`],[`domain`,`n.`,`领域`]]],[`don`,[`don`,`dot`,`dow`],`拉丁语`,`伸手赠予、给予`,`由慷慨施予引申为捐赠、天赋禀赋与宽恕`,[[`donate`,`v.`,`捐赠`],[`endow`,`v.`,`赋予；资助`],[`pardon`,`v./n.`,`原谅`],[`anecdote`,`n.`,`轶事`]]],[`dox`,[`dox`,`dogm`],`希腊语`,`看法、信念、声誉`,`原指所持观念与评价，引申为正统信条、悖论与教条`,[[`orthodoxy`,`n.`,`主流信条；正统`],[`paradox`,`n.`,`悖论；自相矛盾`],[`dogma`,`n.`,`教条`]]],[`duc`,[`duc`,`duct`],`拉丁语`,`牵引带路、疏导`,`核心高频词根：描绘领路人牵引前行，衍生出引导、生产、演绎、削减等大词族`,[[`conduct`,`v./n.`,`实施；行为`],[`produce`,`v.`,`生产；产生`],[`induce`,`v.`,`诱发；促使`],[`reduce`,`v.`,`削减`],[`conducive`,`adj.`,`有助于……的`]]],[`dur`,[`dur`],`拉丁语`,`坚硬如石、经久`,`由质地坚硬引申为持久耐用、忍耐与持续时长`,[[`durable`,`adj.`,`持久的；耐用的`],[`endure`,`v.`,`忍受；持久`],[`endurance`,`n.`,`耐力；持久力`],[`duration`,`n.`,`持续时间`]]],[`dyn`,[`dyn`,`dynam`],`希腊语`,`潜藏力量、动能`,`指驱动运转的内在力量，引申为动态变化与王朝`,[[`dynamic`,`adj.`,`动态的；有活力的`],[`dynasty`,`n.`,`王朝`],[`thermodynamics`,`n.`,`热力学`]]],[`eco`,[`eco`],`希腊语`,`家园、居所管理`,`原指家庭账房与居住环境，分化出“经济”与“生态”两大核心领域`,[[`economy`,`n.`,`经济`],[`ecology`,`n.`,`生态学`],[`ecosystem`,`n.`,`生态系统`],[`economist`,`n.`,`经济学家`]]],[`empt`,[`em`,`empt`,`eem`],`拉丁语`,`伸手取拿、买下`,`原指从货架或队列中挑选取出，引申为豁免、典范、赎回与先发制人`,[[`exemplary`,`adj.`,`典范的`],[`exempt`,`adj./v.`,`豁免的`],[`preempt`,`v.`,`先发制人`],[`redeem`,`v.`,`挽回；兑现`]]],[`equ`,[`equ`,`iqu`],`拉丁语`,`水平拉平、均等`,`原指天平两端齐平，引申为公平、等同、不平等与平衡`,[[`equity`,`n.`,`公平；股权`],[`inequity`,`n.`,`不平等`],[`adequate`,`adj.`,`充足的`],[`equilibrium`,`n.`,`平衡`]]],[`erg`,[`erg`,`org`,`urg`],`希腊语`,`劳作、运转、能量`,`原指动手操作产生功用，引申为能量、协同效应与器官组织`,[[`energy`,`n.`,`能量`],[`synergy`,`n.`,`协同效应`],[`organize`,`v.`,`组织`]]],[`err`,[`err`],`拉丁语`,`漫无目的徘徊、偏离`,`原指旅人偏离正道迷失方向，引申为误差、反常与漂泊`,[[`error`,`n.`,`误差；错误`],[`erratic`,`adj.`,`反复无常的`],[`aberration`,`n.`,`反常现象`]]],[`ess`,[`ess`,`est`,`ent`],`拉丁语`,`存在、本真`,`指事物的客观存在，引申为本质、不可或缺与独立实体`,[[`essence`,`n.`,`本质；精髓`],[`essential`,`adj.`,`必不可少的`],[`entity`,`n.`,`实体`],[`absent`,`adj.`,`缺席的`]]],[`eth`,[`eth`],`希腊语`,`习俗、品格底色`,`原指族群长期形成的惯习与品性，引申为伦理道德与精神气质`,[[`ethics`,`n.`,`伦理；道德规范`],[`ethical`,`adj.`,`合乎伦理的`],[`ethos`,`n.`,`精神气质`]]],[`ev`,[`ev`,`aev`],`拉丁语`,`漫长世代、寿数`,`指时间跨度与生命长度，引申为长寿、中世纪与同时代`,[[`longevity`,`n.`,`长寿；持久`],[`medieval`,`adj.`,`中世纪的`],[`coeval`,`adj.`,`同时代的`]]],[`fac`,[`fac`,`fact`,`fect`,`fic`,`fy`],`拉丁语`,`动手制作、促成`,`英语产量最高的词根之一：从“亲手造出”延伸到影响、缺陷、效率、设施等`,[[`factor`,`n.`,`因素`],[`affect`,`v.`,`影响`],[`defect`,`n.`,`缺陷`],[`efficiency`,`n.`,`效率`],[`beneficial`,`adj.`,`有益的`]]],[`fall`,[`fall`,`fals`,`fail`],`拉丁语`,`绊倒、欺瞒、落空`,`原指脚下打滑或设套骗人，引申为谬误、会犯错的与虚假`,[[`fallacy`,`n.`,`谬误`],[`fallible`,`adj.`,`易犯错的`],[`infallible`,`adj.`,`永不犯错的`],[`false`,`adj.`,`虚假的`]]],[`fend`,[`fend`,`fens`],`拉丁语`,`挥臂格挡、击打`,`原指迎面出击或举盾挡开，引申为防御、冒犯与辩护`,[[`defend`,`v.`,`保卫；辩护`],[`offend`,`v.`,`冒犯；触犯`],[`defensive`,`adj.`,`防御性的`]]],[`fer`,[`fer`,`lat`],`拉丁语`,`肩扛手提、运载、生出`,`高频大词根：原指搬运承载，引申为推论、参考、顺从、差异、忍受与转移`,[[`defer`,`v.`,`听从；推迟`],[`refer`,`v.`,`提及；参考`],[`infer`,`v.`,`推断`],[`differ`,`v.`,`不同`],[`transfer`,`v.`,`转移`],[`suffer`,`v.`,`遭受`]]],[`fid`,[`fid`,`feal`],`拉丁语`,`信赖、托付忠诚`,`原指彼此守信的誓约，引申为信心、机密、忠实与反抗`,[[`confident`,`adj.`,`自信的`],[`confidential`,`adj.`,`机密的`],[`fidelity`,`n.`,`忠实；保真度`],[`defy`,`v.`,`违抗；挑战`]]],[`fig`,[`fig`,`fict`,`feign`],`拉丁语`,`揉捏陶土、塑形`,`原指陶匠用手捏塑器型，引申为轮廓形象、虚构与构型`,[[`figure`,`n./v.`,`数字；形象；领悟`],[`fiction`,`n.`,`虚构`],[`configure`,`v.`,`配置；构建`]]],[`fin`,[`fin`],`拉丁语`,`田埂界碑、尽头`,`原指划定土地边界的石头，引申为有限、定义（划清界限）、精细与终结`,[[`finite`,`adj.`,`有限的`],[`define`,`v.`,`界定；定义`],[`refine`,`v.`,`提炼；完善`],[`confine`,`v.`,`限制；局限`]]],[`firm`,[`firm`],`拉丁语`,`稳固扎根、坚实`,`原指地基稳固不动摇，引申为证实、坚定信念与公司商号`,[[`confirm`,`v.`,`证实`],[`affirm`,`v.`,`断言；肯定`],[`firmly`,`adv.`,`坚定地`]]],[`fix`,[`fix`,`fig`],`拉丁语`,`钉牢、固定不动`,`原指用钉子铆紧，引申为固定、前缀后缀与执念`,[[`fix`,`v.`,`固定；修复`],[`prefix`,`n.`,`前缀`],[`affix`,`v.`,`附着；贴上`]]],[`flect`,[`flect`,`flex`],`拉丁语`,`弯折、折返`,`原指弯曲枝条或光线折回，引申为反思、灵活与偏转`,[[`reflect`,`v.`,`反映；反思`],[`reflection`,`n.`,`反思；倒影`],[`deflect`,`v.`,`转移；规避`],[`flexible`,`adj.`,`灵活的`]]],[`flict`,[`flict`],`拉丁语`,`猛烈撞击`,`描绘迎头碰撞，引申为冲突、折磨与施加痛苦`,[[`conflict`,`n./v.`,`冲突；矛盾`],[`afflict`,`v.`,`折磨；困扰`],[`inflict`,`v.`,`施加（打击、损失）`]]],[`flu`,[`flu`,`flux`,`fluct`],`拉丁语`,`河水奔流、起伏`,`描绘水流顺畅或波浪涌动，引申为影响（如水流入）、流畅与波动`,[[`influence`,`n./v.`,`影响`],[`affluent`,`adj.`,`富裕的`],[`fluctuate`,`v.`,`波动`],[`fluent`,`adj.`,`流畅的`]]],[`form`,[`form`],`拉丁语`,`模具、外形轮廓`,`原指铸造器物的模子，引申为塑造、改革、从众（套入同一模子）与通知`,[[`conform`,`v.`,`顺从；符合`],[`reform`,`v./n.`,`改革`],[`transform`,`v.`,`转变`],[`uniform`,`adj.`,`整齐划一的`]]],[`fort`,[`fort`,`forc`],`拉丁语`,`坚固堡垒、气力`,`原指强壮稳固的工事，引申为努力、强制、慰藉与巩固`,[[`effort`,`n.`,`努力`],[`enforce`,`v.`,`强制执行`],[`comfort`,`n./v.`,`慰藉`],[`reinforce`,`v.`,`强化`]]],[`frag`,[`frag`,`fract`,`frang`],`拉丁语`,`脆裂破碎`,`描绘瓷器或玻璃碎裂，引申为脆弱、片段、断裂与违背`,[[`fragile`,`adj.`,`脆弱的`],[`fragility`,`n.`,`脆弱性`],[`fracture`,`v./n.`,`切碎；断裂`],[`fragment`,`n.`,`碎片`]]],[`front`,[`front`],`拉丁语`,`额头、迎面阵线`,`由人脸正前方引申为正视对抗、前沿阵地与边界`,[[`confront`,`v.`,`直面；对抗`],[`frontier`,`n.`,`前沿；边界`],[`affront`,`n./v.`,`冒犯`]]],[`frug`,[`frug`,`fruct`,`fruit`],`拉丁语`,`农田果实、收获`,`原指土地产出的谷果，引申为成果、节俭与丰产`,[[`fruitful`,`adj.`,`卓有成效的`],[`frugal`,`adj.`,`节俭的`],[`fructose`,`n.`,`果糖`]]],[`fug`,[`fug`],`拉丁语`,`转身逃离、避难`,`描绘疾步逃离险境，引申为避难所、难民与逃避现实`,[[`refuge`,`n.`,`庇护所`],[`refugee`,`n.`,`难民`],[`subterfuge`,`n.`,`托词；诡计`]]],[`fund`,[`fund`,`found`],`拉丁语`,`地基底部、根底`,`原指建筑物最底层的基石，引申为根基、深远、资金与创立`,[[`fundamental`,`adj.`,`根本的`],[`profound`,`adj.`,`深远的；深刻的`],[`foundation`,`n.`,`基础；基金会`],[`funding`,`n.`,`资金`]]],[`fus`,[`fus`,`fut`],`拉丁语`,`倾倒液体、熔融混合`,`描绘金属熔化或液体倾注，引申为混淆、拒绝（倒回）、扩散与驳斥`,[[`confuse`,`v.`,`混淆`],[`diffuse`,`v.`,`扩散；弥漫`],[`refuse`,`v.`,`拒绝`],[`refute`,`v.`,`驳斥`]]],[`gen`,[`gen`,`gener`,`gn`],`希腊语`,`诞育出生、血脉种类`,`核心大词根：原指繁衍诞生，引申为产生、世代、普遍、基因与真诚纯正`,[[`generate`,`v.`,`产生；引发`],[`regenerate`,`v.`,`自然再生`],[`genuine`,`adj.`,`真正的；真诚的`],[`general`,`adj.`,`普遍的`],[`indigenous`,`adj.`,`本土的`]]],[`geo`,[`geo`],`希腊语`,`大地、疆土`,`指地球与地理空间，构成地质、地缘与地理词族`,[[`geopolitical`,`adj.`,`地缘政治的`],[`geography`,`n.`,`地理`],[`geology`,`n.`,`地质学`]]],[`ger`,[`ger`,`gest`],`拉丁语`,`怀抱承载、带来`,`原指双手捧持运送，引申为消化、暗示（暗中递上）、充斥与拥堵`,[[`suggest`,`v.`,`表明；建议`],[`digest`,`v.`,`消化；领会`],[`gesture`,`n.`,`姿态；手势`],[`congestion`,`n.`,`拥堵`]]],[`glob`,[`glob`],`拉丁语`,`圆球、团块`,`描绘球形立体，引申为全球范围与大块聚合`,[[`global`,`adj.`,`全球的`],[`globalization`,`n.`,`全球化`]]],[`grad`,[`grad`,`gress`,`gred`],`拉丁语`,`迈开步伐、台阶`,`描绘一级级踏步前行，引申为逐步、进展、退化与激进进犯`,[[`gradual`,`adj.`,`逐步的`],[`progress`,`n./v.`,`进展`],[`degrade`,`v.`,`退化；贬低`],[`aggressive`,`adj.`,`激进的；具攻击性的`],[`ingredient`,`n.`,`成分`]]],[`graph`,[`graph`,`gram`],`希腊语`,`刻刀划写、绘制记录`,`原指在泥板或石面上刻痕记录，引申为图表、段落、程序与传记`,[[`paragraph`,`n.`,`段落`],[`demographic`,`adj.`,`人口统计的`],[`program`,`n.`,`程序；计划`],[`diagram`,`n.`,`示意图`]]],[`grat`,[`grat`,`grac`,`gree`],`拉丁语`,`欢喜感恩、顺心`,`原指令人愉悦与心怀谢意，引申为感激、优雅、免费与达成一致`,[[`grateful`,`adj.`,`感激的`],[`gratitude`,`n.`,`感恩`],[`agree`,`v.`,`同意`],[`congratulate`,`v.`,`祝贺`]]],[`grav`,[`grav`,`griev`],`拉丁语`,`沉甸甸的重物`,`原指沉重下坠，引申为引力、严峻、加剧恶化与悲痛`,[[`gravity`,`n.`,`重力；严重性`],[`aggravate`,`v.`,`加剧；恶化`],[`grievance`,`n.`,`不满；委屈`]]],[`greg`,[`greg`],`拉丁语`,`成群牲畜、群聚`,`原指结群而行的羊群，引申为汇聚、隔离与骇人听闻（脱离常群）`,[[`aggregate`,`n./v.`,`总计；聚合`],[`segregate`,`v.`,`隔离；分离`],[`congregate`,`v.`,`聚集`]]],[`hab`,[`hab`,`hibit`],`拉丁语`,`手握拥有、居留`,`原指握在手中或定居其间，引申为习惯、栖息地、抑制与展示`,[[`habit`,`n.`,`习惯`],[`habitat`,`n.`,`栖息地`],[`inhibit`,`v.`,`抑制；阻碍`],[`exhibit`,`v./n.`,`展现；展品`],[`prohibit`,`v.`,`禁止`]]],[`her`,[`her`,`hes`],`拉丁语`,`紧紧粘附、贴合`,`描绘两物胶合难分，引申为坚守信条、连贯一致与犹豫（停步粘滞）`,[[`adhere`,`v.`,`坚持；粘附`],[`coherent`,`adj.`,`连贯一致的`],[`inherent`,`adj.`,`固有的；内在的`],[`hesitate`,`v.`,`犹豫`]]],[`hum`,[`hum`],`拉丁语`,`脚下泥土、尘世之人`,`古人认为人由泥土所造，由此衍生出人类、谦逊（贴近大地）与幽默`,[[`human`,`adj./n.`,`人类的；人`],[`humility`,`n.`,`谦逊`],[`humble`,`adj.`,`谦卑的`],[`exhume`,`v.`,`发掘`]]],[`hydr`,[`hydr`],`希腊语`,`流动之水`,`指水体与水分，构成水电、脱水与碳水化合物词族`,[[`hydrate`,`v.`,`补水`],[`dehydrate`,`v.`,`脱水`],[`hydraulic`,`adj.`,`液压的`]]],[`integr`,[`integr`,`entire`],`拉丁语`,`未经触碰的完整状态`,`原指未被割裂玷污的整体，引申为整合、正直诚信与全部`,[[`integrate`,`v.`,`整合；融入`],[`integrity`,`n.`,`完整；正直`],[`entire`,`adj.`,`全部的`]]],[`it`,[`it`],`拉丁语`,`起步走过、穿行`,`虽极短却是高频词根：描绘走过一段路径，衍生出初始、过渡、退出、野心与巡回`,[[`initial`,`adj.`,`最初的`],[`transition`,`n.`,`过渡；转型`],[`exit`,`n./v.`,`退出`],[`ambition`,`n.`,`抱负（四处游说拉票）`],[`inevitable`,`adj.`,`不可避免的`]]],[`ject`,[`ject`,`jet`],`拉丁语`,`用力抛掷、投射`,`原指将石块或标枪掷出，引申为拒绝、反对、预测投射、客体与受制于`,[[`subject`,`adj./n.`,`易受影响的；主题`],[`object`,`n./v.`,`目标；反对`],[`project`,`n./v.`,`项目；预测投射`],[`reject`,`v.`,`拒绝`],[`trajectory`,`n.`,`轨迹`]]],[`junct`,[`junct`,`join`,`jug`],`拉丁语`,`套上牛轭、连接扣合`,`原指将两物用木轭扣连，引申为结合、协同、枢纽与连词`,[[`conjunction`,`n.`,`结合；协同`],[`junction`,`n.`,`交汇点`],[`adjunct`,`n.`,`附属物`]]],[`jur`,[`jur`,`just`,`jud`],`拉丁语`,`宣誓、法度、裁断`,`源于古代法庭宣誓与裁决，衍生出公正、判断、偏见、管辖权与伤害`,[[`justice`,`n.`,`公正；司法`],[`judgment`,`n.`,`判断力；裁决`],[`prejudice`,`n.`,`偏见（预先裁断）`],[`justify`,`v.`,`证明合理`]]],[`labor`,[`labor`],`拉丁语`,`吃力劳作、耕耘`,`原指弯腰负重劳作，引申为劳动力、合作、详尽阐述与实验室`,[[`collaborate`,`v.`,`协作`],[`elaborate`,`v./adj.`,`详述；精密的`],[`laboratory`,`n.`,`实验室`]]],[`laps`,[`laps`],`拉丁语`,`脚下打滑、塌落`,`描绘失去支撑滑落坍塌，引申为崩溃、失误与时间流逝`,[[`collapse`,`v./n.`,`崩溃；坍塌`],[`elapse`,`v.`,`（时间）流逝`],[`relapse`,`v./n.`,`复发；退回旧态`]]],[`lat`,[`lat`],`拉丁语`,`搬运带来 / 宽阔侧面`,`既是 fer 的完成态“带到某处”，亦指“宽广侧面”，衍生出关联、翻译与附带`,[[`relate`,`v.`,`关联；相处`],[`translate`,`v.`,`转化；翻译`],[`collateral`,`adj.`,`附带的；并行的`],[`legislate`,`v.`,`立法`]]],[`lax`,[`lax`,`leas`],`拉丁语`,`松开绳索、放宽`,`原指将绷紧的弓弦或缰绳松弛，引申为放松、宽松懈怠与释放`,[[`relax`,`v.`,`放松`],[`release`,`v./n.`,`释放；发布`],[`lax`,`adj.`,`松懈的`]]],[`lect`,[`lect`,`leg`,`lig`],`拉丁语`,`弯腰拾穗、挑选、诵读`,`核心高频词根：从“挑出优穗”演变为选举、搜集、理智（挑选分辨）、疏忽与精英`,[[`collect`,`v.`,`收集；集体`],[`select`,`v.`,`挑选`],[`intellectual`,`adj.`,`智识的；脑力的`],[`neglect`,`v.`,`忽视`],[`eligible`,`adj.`,`有资格的`]]],[`leg`,[`leg`,`loy`],`拉丁语`,`成文法条、委派`,`源自古罗马法律与公职委派，引申为合法、立法、特权与委派代表`,[[`legal`,`adj.`,`合法的`],[`delegate`,`v./n.`,`委派；代表`],[`privilege`,`n.`,`特权`],[`legitimate`,`adj.`,`合理的；合法的`]]],[`lev`,[`lev`,`liev`],`拉丁语`,`轻盈、向上托举`,`描绘把重物抬起或变得轻省，引申为提升、缓解、杠杆与相关（浮出水面）`,[[`elevate`,`v.`,`抬升；提高`],[`alleviate`,`v.`,`缓解；减轻`],[`leverage`,`n./v.`,`杠杆；充分利用`],[`relevant`,`adj.`,`相关的`]]],[`liber`,[`liber`,`liver`],`拉丁语`,`解开束缚、自由人`,`原指不受奴役的自由民，引申为自由、解放、审慎权衡与交付`,[[`liberty`,`n.`,`自由`],[`liberal`,`adj.`,`开明的；自由的`],[`deliberate`,`adj./v.`,`深思熟虑的；蓄意的`],[`deliver`,`v.`,`交付；履行`]]],[`lig`,[`lig`,`li`,`ly`],`拉丁语`,`绳索捆绑、缔约`,`描绘用绳紧缚或契约约束，引申为义务、依赖、联盟与宗教`,[[`oblige`,`v.`,`迫使；尽义务`],[`rely`,`v.`,`依赖`],[`ally`,`n./v.`,`盟友；结盟`],[`liable`,`adj.`,`易受……的；负有责任的`]]],[`limin`,[`limin`,`limit`],`拉丁语`,`门框门槛、田界`,`原指跨进房屋的门槛，引申为界限、消除（逐出门外）与初步的`,[[`limit`,`n./v.`,`限制`],[`eliminate`,`v.`,`消除；淘汰`],[`preliminary`,`adj.`,`初步的`]]],[`lin`,[`lin`,`line`],`拉丁语`,`亚麻细线、准绳`,`原指拉直的麻绳，引申为线条、对齐一致、轮廓与线性推进`,[[`linear`,`adj.`,`线性的`],[`align`,`v.`,`对齐；保持一致`],[`outline`,`n./v.`,`轮廓；概述`]]],[`lingu`,[`lingu`,`langu`],`拉丁语`,`舌头、口语`,`由发声器官舌头引申为语言、双语与语言学`,[[`language`,`n.`,`语言`],[`bilingual`,`adj.`,`双语的`],[`linguistic`,`adj.`,`语言的`]]],[`linqu`,[`linqu`,`lict`],`拉丁语`,`留在身后、弃置`,`描绘转身离去将旧物留在原地，引申为遗物、放弃与失职`,[[`relic`,`n.`,`遗物；陈迹`],[`relinquish`,`v.`,`放弃；交出`],[`derelict`,`adj.`,`荒废的`]]],[`liter`,[`liter`],`拉丁语`,`刻写的字母、文辞`,`由单个字母引申为识字、字面含义与文学作品`,[[`literal`,`adj.`,`字面的`],[`literacy`,`n.`,`读写能力；素养`],[`literature`,`n.`,`文学；文献`]]],[`loc`,[`loc`],`拉丁语`,`固定处所、位置`,`描绘地图上的具体点位，引申为本土、分配安置与移位`,[[`local`,`adj.`,`本土的；局部的`],[`allocate`,`v.`,`分配；拨给`],[`relocate`,`v.`,`迁址`]]],[`log`,[`log`,`loqu`,`locut`],`希腊语`,`言说、理性法则`,`希腊语 logos 既指话语又指内在规律，衍生出逻辑、对话、类比与学科词尾`,[[`logic`,`n.`,`逻辑`],[`analogy`,`n.`,`类比`],[`eloquent`,`adj.`,`雄辩的；有说服力的`],[`sociologist`,`n.`,`社会学家`]]],[`long`,[`long`],`拉丁语`,`漫长延伸`,`描绘时间或空间拉长，引申为延长、长寿与渴望`,[[`prolong`,`v.`,`延长；拖延`],[`longevity`,`n.`,`长寿；持久`],[`belong`,`v.`,`归属`]]],[`luc`,[`luc`,`lum`,`lustr`],`拉丁语`,`清澈光芒、照亮`,`原指晨光或烛火普照，引申为发光、阐释说明与显赫辉煌`,[[`luminous`,`adj.`,`发亮的；明澈的`],[`illuminate`,`v.`,`照亮；阐明`],[`illustrate`,`v.`,`说明；例证`],[`lucid`,`adj.`,`清晰易懂的`]]],[`lud`,[`lud`,`lus`],`拉丁语`,`嬉戏玩耍、假扮`,`原指剧场游戏或戏法，引申为幻觉、暗指、前奏与逃避`,[[`illusion`,`n.`,`幻觉；错觉`],[`elude`,`v.`,`逃避；使困惑`],[`allude`,`v.`,`暗指`],[`collude`,`v.`,`勾结`]]]].map(([e,t,n,r,i,a])=>({root:e,variants:t,origin:n,imagery:r,evolution:i,family:a.map(([e,t,n])=>({word:e,pos:t,zh:n}))})),nr=[[`magn`,[`magn`,`maj`,`max`],`拉丁语`,`宏大、高广`,`描绘体量或格局宏伟，引申为放大、多数、极致与气量`,[[`magnitude`,`n.`,`规模；重要性`],[`magnify`,`v.`,`放大；夸大`],[`majority`,`n.`,`大多数`],[`maximize`,`v.`,`最大化`]]],[`man`,[`man`,`manu`],`拉丁语`,`人的双手`,`原指十指操作，引申为操纵、手工制造、管理（牵马缰）与显而易见（触手可及）`,[[`manipulate`,`v.`,`操纵；摆布`],[`manage`,`v.`,`管理；设法应对`],[`manufacture`,`v.`,`制造`],[`manifest`,`v./adj.`,`显现；明显的`]]],[`mand`,[`mand`,`mend`],`拉丁语`,`交托入手、下令`,`由 manus(手)+dare(给) 合成，原指郑重交托，引申为要求、指令、委托与推荐`,[[`demand`,`v./n.`,`要求；需求`],[`mandate`,`n./v.`,`授权；强制要求`],[`recommend`,`v.`,`推荐；建议`],[`command`,`v./n.`,`掌控；命令`]]],[`mar`,[`mar`,`mer`],`拉丁语`,`浩瀚海洋`,`直接指向海域，构成海运、海洋生态与潜艇词族`,[[`maritime`,`adj.`,`海运的；海事的`],[`marine`,`adj.`,`海洋的`],[`submarine`,`n.`,`潜艇`]]],[`matur`,[`matur`],`拉丁语`,`果实熟透、恰逢其时`,`描绘农作物成熟饱满，引申为心智成熟与过早未熟`,[[`mature`,`adj./v.`,`成熟的`],[`premature`,`adj.`,`过早的；草率的`],[`immature`,`adj.`,`不成熟的`]]],[`med`,[`med`,`medi`,`mid`],`拉丁语`,`居于正中、调停居中`,`描绘站在两端之间，引申为媒介、调解、立刻（中间无间隔）与平庸`,[[`immediate`,`adj.`,`立即的；直接的`],[`mediate`,`v.`,`调解；居间传达`],[`medium`,`n.`,`媒介；手段`],[`remedy`,`n./v.`,`补救措施；纠正`]]],[`memor`,[`memor`,`mem`],`拉丁语`,`铭记于心、追忆`,`指大脑留存过往印记，衍生出记忆、纪念与备忘`,[[`memory`,`n.`,`记忆`],[`commemorate`,`v.`,`纪念`],[`memoir`,`n.`,`回忆录`]]],[`mens`,[`mens`,`meas`,`metr`,`meter`],`拉丁语`,`拿尺丈量、尺度`,`原指用绳尺测量田地或器物，引申为衡量、尺寸、指标与无可估量`,[[`measure`,`v./n.`,`衡量；措施`],[`measurable`,`adj.`,`可量化的`],[`dimension`,`n.`,`维度；规模`],[`metric`,`n.`,`指标；度量标准`],[`immense`,`adj.`,`巨大的`]]],[`ment`,[`ment`],`拉丁语`,`心智、思索`,`指头脑中的思考与意念，引申为精神层面、提及与评述`,[[`mental`,`adj.`,`心理的；精神的`],[`mention`,`v.`,`提及`],[`comment`,`n./v.`,`评论`]]],[`merc`,[`merc`,`merch`],`拉丁语`,`集市货物、交易`,`源自罗马商神墨丘利，引申为商业、商品、市场与仁慈（酬报）`,[[`commerce`,`n.`,`商业；贸易`],[`commercial`,`adj.`,`商业的`],[`commodity`,`n.`,`商品`],[`mercy`,`n.`,`仁慈；摆布`]]],[`merg`,[`merg`,`mers`],`拉丁语`,`潜入水中、没入`,`描绘物体沉入水面或破水而出，引申为浮现、沉浸、合并与紧急情况`,[[`emerge`,`v.`,`浮现；兴起`],[`immerse`,`v.`,`沉浸于`],[`merge`,`v.`,`合并；融合`],[`emergency`,`n.`,`紧急状态`]]],[`migr`,[`migr`],`拉丁语`,`背起行囊迁徙`,`原指候鸟或部族更换居所，引申为迁移、移民与权力转移`,[[`migrate`,`v.`,`迁移；转移`],[`immigrant`,`n.`,`移民`],[`emigrate`,`v.`,`移居国外`]]],[`min`,[`min`],`拉丁语`,`微小 / 凸出耸立`,`一组双源词根：表“小”衍生出削弱与极小；表“高耸突出”衍生出显赫与迫近`,[[`diminish`,`v.`,`削弱；减少`],[`minor`,`adj.`,`微小的；次要的`],[`prominent`,`adj.`,`突出的；著名的`],[`imminent`,`adj.`,`迫在眉睫的`]]],[`mir`,[`mir`],`拉丁语`,`睁眼惊叹、凝望`,`原指目睹奇观而赞叹，引申为镜子（映照之物）、奇迹与钦佩`,[[`mirror`,`v./n.`,`反映；镜子`],[`admire`,`v.`,`钦佩`],[`miracle`,`n.`,`奇迹`]]],[`mit`,[`mit`,`miss`,`mes`],`拉丁语`,`挥手送出、派遣`,`高频大词根：原指派信使出发或投出器物，衍生出承诺、排放、传递、轻视、允许与提交`,[[`promise`,`v./n.`,`承诺；前景`],[`commit`,`v.`,`投入；犯下`],[`dismiss`,`v.`,`轻视；解雇`],[`emit`,`v.`,`排放；发出`],[`intermittent`,`adj.`,`间歇性的`],[`transmit`,`v.`,`传输`]]],[`mod`,[`mod`],`拉丁语`,`标尺、节度、方式`,`原指量取谷物的斗与建筑比例，引申为模式、模型、适度、调整与商品`,[[`model`,`n.`,`模型；典范`],[`mode`,`n.`,`模式`],[`modest`,`adj.`,`适度的；谦逊的`],[`modify`,`v.`,`修改；调整`],[`accommodate`,`v.`,`容纳；适应`]]],[`mon`,[`mon`,`monit`],`拉丁语`,`轻拍提醒、警示`,`原指在耳旁提点警醒，引申为监控、告诫、纪念碑与召唤`,[[`monitor`,`v./n.`,`监测；监控`],[`admonish`,`v.`,`告诫`],[`summon`,`v.`,`召唤；鼓起`]]],[`monstr`,[`monstr`],`拉丁语`,`伸手指明、示众`,`与 mon 同源，原指神谕显现或展示，引申为论证、示威与庞然大物`,[[`demonstrate`,`v.`,`证明；展示`],[`remonstrate`,`v.`,`抗议；规劝`]]],[`mor`,[`mor`],`拉丁语`,`世代风俗、品性`,`原指群体长期奉行的行止准则，引申为道德伦理与士气`,[[`moral`,`adj.`,`道德的`],[`morale`,`n.`,`士气`],[`mores`,`n.`,`风俗惯例`]]],[`morph`,[`morph`],`希腊语`,`外形轮廓、形貌`,`指事物的外在构造，引申为蜕变变形与无定形`,[[`metamorphosis`,`n.`,`蜕变；质变`],[`amorphous`,`adj.`,`无定形的`],[`morphology`,`n.`,`形态学`]]],[`mort`,[`mort`],`拉丁语`,`死亡、终结`,`直接指向生命终点，引申为凡人必死的、死亡率与抵押（死契）`,[[`mortal`,`adj.`,`凡人的；致命的`],[`mortality`,`n.`,`死亡率`],[`mortgage`,`n.`,`抵押贷款`]]],[`mot`,[`mot`,`mov`,`mob`],`拉丁语`,`推拉移动、触动`,`原指位置挪动，引申为情绪（内心触动）、促进、偏远、动机与流动`,[[`emotion`,`n.`,`情绪`],[`promote`,`v.`,`促进；推广`],[`remote`,`adj.`,`偏远的；微小的`],[`motive`,`n.`,`动机`],[`mobility`,`n.`,`流动性`]]],[`mun`,[`mun`,`muni`],`拉丁语`,`城墙防御、公共义务`,`原指城邦居民共同分担的守城职责，引申为社区、沟通、免疫（免除义务）与市政`,[[`community`,`n.`,`社区；群体`],[`communicate`,`v.`,`沟通；传达`],[`immune`,`adj.`,`免疫的；不受影响的`],[`municipal`,`adj.`,`市政的`]]],[`mut`,[`mut`],`拉丁语`,`互换、改变形态`,`描绘两者对调或悄然变样，引申为相互的、变异、通勤与不变`,[[`mutual`,`adj.`,`相互的；共同的`],[`mutate`,`v.`,`变异`],[`commute`,`v.`,`通勤；减刑`],[`immutable`,`adj.`,`不可改变的`]]],[`nat`,[`nat`,`nasc`,`nai`],`拉丁语`,`降生出世、天成`,`原指生命呱呱坠地，引申为自然、本土原生、与生俱来与新兴萌芽`,[[`native`,`adj.`,`本土的；原生的`],[`nature`,`n.`,`自然；本性`],[`innate`,`adj.`,`天生的`],[`nascent`,`adj.`,`初生的；新兴的`]]],[`nav`,[`nav`,`naut`],`拉丁语`,`木船、航行`,`原指海上行舟，引申为领航应对、海军与宇航`,[[`navigate`,`v.`,`导航；应对`],[`navy`,`n.`,`海军`],[`astronaut`,`n.`,`宇航员`]]],[`nect`,[`nect`,`nex`],`拉丁语`,`打结、系连`,`描绘用绳索打结相连，引申为连接、纽带与并吞`,[[`connect`,`v.`,`连接`],[`connectivity`,`n.`,`连通性`],[`nexus`,`n.`,`核心纽带`],[`annex`,`v.`,`兼并；附加`]]],[`neg`,[`neg`],`拉丁语`,`摇头说不、否定`,`直接表拒绝或排除，衍生出负面、忽视与谈判（不闲着）`,[[`negative`,`adj.`,`负面的；否定的`],[`neglect`,`v.`,`忽视`],[`negotiate`,`v.`,`谈判；协商`],[`deny`,`v.`,`否认`]]],[`neur`,[`neur`,`nerv`],`希腊语`,`弓弦、肌腱、神经`,`原指紧绷的弓弦与筋络，引申为神经网络、神经科学与紧张`,[[`neural`,`adj.`,`神经的`],[`neuroscience`,`n.`,`神经科学`],[`nerve`,`n.`,`神经；勇气`]]],[`noc`,[`noc`,`nox`,`nic`],`拉丁语`,`刺伤、损害`,`原指造成创伤与危害，引申为无辜（无害）、无害与极具危害的`,[[`innocent`,`adj.`,`无辜的`],[`innocuous`,`adj.`,`无害的`],[`pernicious`,`adj.`,`极具危害的`],[`noxious`,`adj.`,`有毒害的`]]],[`nom`,[`nom`,`nym`,`nomin`],`希腊语`,`名号 / 分配法则`,`双源词根：拉丁语 nomen 指“名称”，希腊语 nomos 指“法则治理”`,[[`autonomy`,`n.`,`自主权；自治`],[`economy`,`n.`,`经济（家政法则）`],[`synonymous`,`adj.`,`同义的`],[`nominal`,`adj.`,`名义上的`],[`nominate`,`v.`,`提名`]]],[`norm`,[`norm`],`拉丁语`,`木工直角尺、准绳`,`原指木匠校准直角的角尺，引申为常态规范、巨大与反常`,[[`norm`,`n.`,`常态；规范`],[`normal`,`adj.`,`正常的`],[`enormous`,`adj.`,`庞大的`],[`abnormal`,`adj.`,`反常的`]]],[`not`,[`not`,`nounc`,`nunci`],`拉丁语`,`记号知晓 / 传信宣告`,`由“标出记号让人知晓”引申为值得注意、通知、放弃与公开宣布`,[[`notable`,`adj.`,`值得注意的`],[`notification`,`n.`,`通知；提醒`],[`renounce`,`v.`,`宣布放弃`],[`denounce`,`v.`,`公开抨击`]]],[`nov`,[`nov`],`拉丁语`,`崭新、初现`,`描绘刚刚出现的新事物，引申为创新、新奇与翻新`,[[`innovate`,`v.`,`创新`],[`novel`,`adj./n.`,`新颖的；小说`],[`renovate`,`v.`,`翻新`]]],[`nul`,[`nul`,`nihil`],`拉丁语`,`归零、空无一物`,`表彻底归零，引申为无效废止与彻底摧毁`,[[`nullify`,`v.`,`使无效`],[`annihilate`,`v.`,`彻底毁灭`]]],[`numer`,[`numer`],`拉丁语`,`点数计数`,`指逐一计数，引申为众多、列举与数值`,[[`numerous`,`adj.`,`众多的`],[`enumerate`,`v.`,`列举`],[`innumerable`,`adj.`,`数不清的`]]],[`nutri`,[`nutri`,`nurt`],`拉丁语`,`哺育滋养`,`原指喂养幼童使其健壮，引申为营养、培育与滋养`,[[`nurture`,`v./n.`,`培育；养育`],[`nutrition`,`n.`,`营养`],[`nourish`,`v.`,`滋养`]]],[`oper`,[`oper`],`拉丁语`,`动手运作、操办`,`原指工匠干活运转，引申为运行、合作与作品`,[[`operate`,`v.`,`运转；操作`],[`cooperate`,`v.`,`合作`],[`operational`,`adj.`,`运行中的`]]],[`opt`,[`opt`,`opin`],`拉丁语`,`审视抉择、期盼`,`原指睁眼挑选最合心意者，引申为选项、采纳、最优与乐观`,[[`option`,`n.`,`选择`],[`adopt`,`v.`,`采纳；收养`],[`optimize`,`v.`,`优化`],[`optimism`,`n.`,`乐观`]]],[`or`,[`or`,`orat`],`拉丁语`,`张口陈辞、祈愿`,`原指在集会中发言或祈求，引申为口头、演说、神谕与敬仰`,[[`oracle`,`n.`,`神谕；权威预言者`],[`oral`,`adj.`,`口头的`],[`adore`,`v.`,`崇敬`]]],[`ord`,[`ord`,`ordin`],`拉丁语`,`织布排线、次序`,`原指织布机上井然排列的经线，引申为秩序、普通、协调与从属`,[[`ordinary`,`adj.`,`普通的`],[`coordinate`,`v.`,`协调`],[`subordinate`,`adj.`,`从属的`],[`extraordinary`,`adj.`,`非凡的`]]],[`ori`,[`ori`,`ort`],`拉丁语`,`旭日初升、发端`,`描绘太阳从东方升起，引申为起源、定向（找准东方）与流产夭折`,[[`origin`,`n.`,`起源`],[`orient`,`v.`,`使朝向；定位`],[`abort`,`v.`,`中止`]]],[`pac`,[`pac`,`peas`,`pact`],`拉丁语`,`打桩定约、息争平息`,`原指双方立桩立约停战，引申为和平、冲击、契约与安抚`,[[`impact`,`n./v.`,`冲击；影响`],[`compact`,`adj./n.`,`紧凑的；契约`],[`pacify`,`v.`,`安抚；平息`],[`appease`,`v.`,`姑息；安抚`]]],[`par`,[`par`,`pair`,`peer`],`拉丁语`,`相等成双 / 备妥显现`,`三组高频同形源：平等（disparity）、筹备（prepare）、显露（appear）`,[[`disparity`,`n.`,`差距；不平等`],[`compare`,`v.`,`比较`],[`prepare`,`v.`,`准备`],[`apparent`,`adj.`,`显而易见的`],[`transparent`,`adj.`,`透明的`]]],[`part`,[`part`,`port`],`拉丁语`,`切分份额、一部分`,`原指把整体分成若干份，引申为局部、公正（不偏袒一方）、参与与比例`,[[`partial`,`adj.`,`局部的；偏袒的`],[`impartial`,`adj.`,`公正的；不偏不倚的`],[`participate`,`v.`,`参与`],[`proportion`,`n.`,`比例`],[`depart`,`v.`,`离开；偏离`]]],[`pass`,[`pass`,`pat`,`path`],`拉丁语`,`忍受经历 / 迈步走过`,`希腊语 pathos 表“深切感受”，拉丁语 passus 表“步伐”，衍生出同理心、被动与超越`,[[`empathy`,`n.`,`同理心`],[`sympathy`,`n.`,`同情`],[`passive`,`adj.`,`被动的`],[`surpass`,`v.`,`超越`],[`compassion`,`n.`,`怜悯`]]],[`patr`,[`patr`,`pater`],`拉丁语`,`父辈、庇护者`,`由家长延伸为祖国、资助人与模式范本`,[[`pattern`,`n.`,`模式；规律`],[`patron`,`n.`,`资助人；常客`],[`patriot`,`n.`,`爱国者`]]],[`ped`,[`ped`,`pod`],`拉丁语`,`双脚、足迹`,`原指迈步之足，引申为阻碍（绊脚）、加速（解开脚镣）与行人`,[[`impede`,`v.`,`阻碍；妨碍`],[`expedite`,`v.`,`加快；促进`],[`pedestrian`,`n./adj.`,`行人；平淡无奇的`]]],[`pel`,[`pel`,`puls`],`拉丁语`,`挥手驱赶、猛推`,`描绘推力驱使物体向前或弹开，引申为有说服力、冲动、迫使与驱逐`,[[`compelling`,`adj.`,`有说服力的；引人注目的`],[`compel`,`v.`,`迫使`],[`impulse`,`n.`,`冲动`],[`propel`,`v.`,`推动`],[`dispel`,`v.`,`驱散`]]],[`pend`,[`pend`,`pens`,`pond`],`拉丁语`,`悬于秤钩、称重付钱`,`古代交易须称量金属重量，由此串联“悬挂、依赖、花费、权衡、补偿与反思”`,[[`depend`,`v.`,`依赖；取决于`],[`dependency`,`n.`,`依赖性`],[`expense`,`n.`,`代价；花费`],[`expenditure`,`n.`,`开支`],[`compensate`,`v.`,`弥补`],[`suspend`,`v.`,`暂停；悬挂`],[`ponder`,`v.`,`沉思`]]],[`pet`,[`pet`,`peat`],`拉丁语`,`展翅冲向、追寻`,`原指猛禽俯冲或奋力追逐，引申为竞争（共同追逐）、永恒不息、重复与请愿`,[[`compete`,`v.`,`竞争`],[`competitive`,`adj.`,`具竞争力的`],[`perpetual`,`adj.`,`持续不断的`],[`impetus`,`n.`,`推动力`],[`appetite`,`n.`,`欲望；胃口`]]],[`phan`,[`phan`,`phen`,`fan`],`希腊语`,`在光下显现`,`原指事物浮现眼前，引申为现象、强调与幻想`,[[`phenomenon`,`n.`,`现象`],[`emphasis`,`n.`,`强调`],[`fantasy`,`n.`,`幻想`]]],[`phil`,[`phil`],`希腊语`,`深爱、向往`,`指内心亲近与热忱，构成哲学（爱智慧）与慈善词族`,[[`philosophy`,`n.`,`哲学；理念`],[`philanthropy`,`n.`,`慈善事业`]]],[`phon`,[`phon`],`希腊语`,`声波、嗓音`,`指发出声响，衍生出电话、交响与语音`,[[`smartphone`,`n.`,`智能手机`],[`symphony`,`n.`,`交响曲`],[`phonetic`,`adj.`,`语音的`]]],[`phys`,[`phys`],`希腊语`,`万物生长之自然`,`指自然界与有形肌体，引申为物理的、身体的与医师`,[[`physical`,`adj.`,`身体的；物理的`],[`physician`,`n.`,`内科医生`],[`physiology`,`n.`,`生理学`]]],[`pict`,[`pict`,`paint`],`拉丁语`,`提笔着色描绘`,`原指用颜料勾勒画面，引申为刻画、画面与生动`,[[`depict`,`v.`,`描绘；刻画`],[`picture`,`n.`,`图景`]]],[`plac`,[`plac`,`pleas`],`拉丁语`,`抚平水面、使欣慰`,`原指令波涛归于平静，引申为自满（过度自我满足）、温和与取悦`,[[`complacency`,`n.`,`自满；掉以轻心`],[`complacent`,`adj.`,`自满的`],[`placate`,`v.`,`安抚`]]],[`plan`,[`plan`,`plain`],`拉丁语`,`摊平展开、平坦地面`,`描绘一览无余的平地，引申为解释（摊开讲清）、明显与平原`,[[`explain`,`v.`,`解释`],[`explanation`,`n.`,`解释说明`],[`plain`,`adj.`,`平白的；明显的`]]],[`plaud`,[`plaud`,`plaus`,`plod`],`拉丁语`,`双手击掌喝彩`,`原指剧场观众拍手叫好，引申为看似合理（值得鼓掌）、赞许与爆发`,[[`plausible`,`adj.`,`看似合理的；有理的`],[`applaud`,`v.`,`鼓掌赞许`],[`explode`,`v.`,`爆发；激增`]]],[`ple`,[`ple`,`plen`,`plet`,`ply`],`拉丁语`,`注满容器、充盈`,`描绘把器皿填满，引申为补充、顺从（装满要求）、完成与充沛`,[[`complement`,`n./v.`,`补充；相辅相成`],[`compliance`,`n.`,`合规；顺从`],[`deplete`,`v.`,`耗尽`],[`supply`,`n./v.`,`供应`],[`implement`,`v.`,`实施`]]],[`plic`,[`plic`,`plex`,`ply`,`ploy`],`拉丁语`,`反复折叠、编织`,`原指将布料层层折起，引申为复杂（折在一起）、复制、暗示、显式与雇佣`,[[`complex`,`adj.`,`复杂的`],[`replicate`,`v.`,`复制；重现`],[`imply`,`v.`,`暗示；意味`],[`explicit`,`adj.`,`明确的`],[`apply`,`v.`,`应用；申请`],[`employ`,`v.`,`雇佣；采用`]]],[`pol`,[`pol`,`polis`,`polit`],`希腊语`,`城邦、公共治理`,`古希腊城邦 polis 为政治与政策的起点，引申为政策、政治与都会`,[[`policy`,`n.`,`政策`],[`political`,`adj.`,`政治的`],[`metropolis`,`n.`,`大都市`]]],[`pon`,[`pon`,`pos`,`pound`],`拉丁语`,`伸手摆放、安放`,`核心高频词根：描绘放置于某处，衍生出提出、反对、暴露、构成、强加与支持者`,[[`proponent`,`n.`,`支持者；倡导者`],[`expose`,`v.`,`暴露；揭露`],[`impose`,`v.`,`强加；征收`],[`oppose`,`v.`,`反对`],[`component`,`n.`,`零部件；成分`],[`compose`,`v.`,`构成`]]],[`popul`,[`popul`,`publ`],`拉丁语`,`街市民众、公众`,`直接指向全体大众，引申为公众、普及、人口与发表`,[[`public`,`adj./n.`,`公众的；公共的`],[`popular`,`adj.`,`流行的；大众的`],[`population`,`n.`,`人口；种群`]]],[`port`,[`port`],`拉丁语`,`肩扛运送 / 港湾门户`,`双源词根：搬运（export/report/support）与港口门户（opportunity 顺风进港）`,[[`report`,`n./v.`,`报告`],[`support`,`v./n.`,`支持`],[`opportunity`,`n.`,`机会`],[`transport`,`v./n.`,`运输`],[`import`,`v./n.`,`进口；要义`]]],[`pot`,[`pot`,`poss`],`拉丁语`,`握有气力、能够`,`表内在潜能与权势，衍生出可能、潜力、强效与无力`,[[`potential`,`adj./n.`,`潜在的；潜力`],[`possible`,`adj.`,`可能的`],[`potent`,`adj.`,`强有力的`]]],[`prec`,[`prec`,`prais`,`pric`],`拉丁语`,`估价珍视 / 祈求`,`由“估量价值”与“恳切祈求”衍生出赞赏、贬值、宝贵与摇摇欲坠（靠祈祷维系）`,[[`appreciate`,`v.`,`赏识；理解；增值`],[`precious`,`adj.`,`珍贵的`],[`precarious`,`adj.`,`不稳固的；危险的`],[`depreciate`,`v.`,`贬值`]]],[`prehend`,[`prehend`,`prehens`,`pris`],`拉丁语`,`伸臂抱住、牢牢抓住`,`描绘将事物一把抓牢，引申为全面、理解、企业（敢于抓取承接）与惊奇`,[[`comprehensive`,`adj.`,`全面的`],[`comprehend`,`v.`,`领会`],[`enterprise`,`n.`,`企业；事业`],[`apprehension`,`n.`,`忧虑；理解`]]],[`press`,[`press`],`拉丁语`,`重手按压、挤紧`,`原指榨汁或印章下压，引申为压缩、压力、表达（挤出心声）与抑制`,[[`compress`,`v.`,`压缩`],[`pressure`,`n.`,`压力`],[`express`,`v.`,`表达`],[`suppress`,`v.`,`压制；抑制`],[`depress`,`v.`,`使低迷`]]],[`prim`,[`prim`,`prin`,`prem`],`拉丁语`,`排在第一、初始`,`指序列首位，衍生出首要、原则（最初基石）、原始与主要`,[[`primary`,`adj.`,`主要的；首要的`],[`principle`,`n.`,`原则；原理`],[`primitive`,`adj.`,`原始的`],[`premise`,`n.`,`前提`]]],[`priv`,[`priv`],`拉丁语`,`单独个人、剥离公域`,`原指脱离大众的个人领域，引申为私密、剥夺与特权`,[[`private`,`adj.`,`私密的；私人的`],[`deprive`,`v.`,`剥夺`],[`privilege`,`n.`,`特权`]]],[`prob`,[`prob`,`prov`],`拉丁语`,`试金石检验、验明成色`,`原指用试金石检测金属真伪，引申为证明、赞许、概率与诚实`,[[`prove`,`v.`,`证明`],[`approval`,`n.`,`认可；批准`],[`probable`,`adj.`,`很可能的`],[`probe`,`v./n.`,`探究；探查`]]],[`propri`,[`propri`,`proper`],`拉丁语`,`归属己有、恰如其分`,`原指专属于某人的事物，引申为专有的、财产与恰当`,[[`proprietary`,`adj.`,`专有的；专利保护的`],[`property`,`n.`,`财产；属性`],[`appropriate`,`adj.`,`恰当的`]]],[`proxim`,[`proxim`],`拉丁语`,`紧挨身旁、近邻`,`描绘距离极近，引申为近似与邻近`,[[`approximate`,`adj./v.`,`近似的；接近`],[`proximity`,`n.`,`邻近；接近`]]],[`psych`,[`psych`],`希腊语`,`蝴蝶、灵魂、心智`,`古希腊人以破茧蝴蝶象征灵魂，引申为心理与精神世界`,[[`psychologist`,`n.`,`心理学家`],[`psychology`,`n.`,`心理学`],[`psychological`,`adj.`,`心理上的`]]],[`punct`,[`punct`,`pung`,`point`],`拉丁语`,`针尖轻刺、落点`,`原指用尖针刺出小点，引申为要点、标点、刺痛与准时（恰中时刻点）`,[[`point`,`n./v.`,`要点；指出`],[`punctual`,`adj.`,`准时的`],[`poignant`,`adj.`,`尖锐的；令人痛心的`]]],[`put`,[`put`],`拉丁语`,`修剪枝杈、估算思考`,`原指修剪果树以理清枝条，引申为计算、声誉、争论与归咎`,[[`computational`,`adj.`,`计算的`],[`reputation`,`n.`,`声誉`],[`dispute`,`n./v.`,`争议`],[`impute`,`v.`,`归咎于`]]],[`quer`,[`quer`,`quir`,`quest`,`quis`],`拉丁语`,`叩门寻访、追问`,`描绘一路打听探寻，衍生出需要、获得、追问、精巧与征服`,[[`require`,`v.`,`需要；要求`],[`acquire`,`v.`,`获得；习得`],[`inquire`,`v.`,`探究；询问`],[`question`,`n./v.`,`质疑；问题`],[`prerequisite`,`n.`,`先决条件`]]],[`qui`,[`qui`,`quiet`,`quit`],`拉丁语`,`停歇安宁、静默`,`描绘喧嚣停息归于平静，引申为宁静、默许与安宁`,[[`quiet`,`adj./n.`,`安静的；宁静`],[`acquiesce`,`v.`,`默许`],[`tranquil`,`adj.`,`平静的`]]],[`radic`,[`radic`,`rad`],`拉丁语`,`植物根系 / 车轮辐条`,`既指深扎泥土的根须（彻底根除），又指中心放射的射线（辐射）`,[[`radical`,`adj.`,`根本的；激进的`],[`eradicate`,`v.`,`根除`],[`radiate`,`v.`,`散发；辐射`]]],[`rap`,[`rap`,`rapt`,`rav`],`拉丁语`,`疾速抓夺、席卷`,`描绘迅猛掠取，引申为迅速、着迷与肆虐`,[[`rapid`,`adj.`,`迅速的`],[`rapidly`,`adv.`,`迅速地`],[`rapture`,`n.`,`狂喜`]]],[`rat`,[`rat`,`reas`],`拉丁语`,`筹码清算、理性权衡`,`原指用算筹核算比例，引申为理性、比率、理由与合理化`,[[`rational`,`adj.`,`理性的`],[`ratio`,`n.`,`比率`],[`reason`,`n.`,`理由；理性`],[`rate`,`n./v.`,`比率；评估`]]],[`rect`,[`rect`,`reg`,`rig`],`拉丁语`,`拉直标线、统领规制`,`原指画直线与执掌国政，衍生出直接、监管、政权、规则、正确与僵硬`,[[`direct`,`adj./v.`,`直接的；引导`],[`regulate`,`v.`,`调节；监管`],[`regulator`,`n.`,`监管者`],[`regime`,`n.`,`体制；政权`],[`rigid`,`adj.`,`僵硬的；死板的`]]],[`rod`,[`rod`,`ros`],`拉丁语`,`牙啃水蚀、日渐磨损`,`描绘水流或鼠齿一点点啃噬边缘，引申为侵蚀、腐蚀与逐渐瓦解`,[[`erosion`,`n.`,`侵蚀；削弱`],[`erode`,`v.`,`侵蚀；削弱`],[`corrode`,`v.`,`腐蚀`]]],[`rog`,[`rog`],`拉丁语`,`伸手发问、请求`,`源自古罗马议会提案发问，引申为傲慢（擅自索取）、质询与废除`,[[`arrogant`,`adj.`,`傲慢的`],[`interrogate`,`v.`,`审问；质询`],[`prerogative`,`n.`,`特权`]]],[`rupt`,[`rupt`],`拉丁语`,`撕裂崩断`,`描绘绳索崩断或堤坝决口，引申为中断、腐败（内心崩坏）、突兀与破产`,[[`disruption`,`n.`,`中断；扰乱`],[`disrupt`,`v.`,`打乱；中断`],[`corrupt`,`adj./v.`,`腐败的；腐蚀`],[`abrupt`,`adj.`,`突然的`],[`bankrupt`,`adj.`,`破产的`]]],[`sal`,[`sal`,`sult`,`sil`],`拉丁语`,`腾空跃起、弹跳`,`描绘受力后纵身弹起，引申为韧性（受压回弹）、结果（跳出之果）、突出与冒犯`,[[`resilient`,`adj.`,`有韧性的；能迅速恢复的`],[`resilience`,`n.`,`韧性；恢复力`],[`result`,`n./v.`,`结果；导致`],[`salient`,`adj.`,`显著突出的`]]],[`sat`,[`sat`,`satis`],`拉丁语`,`装满吃饱、足量`,`原指饱足不再渴求，引申为满足、饱和与资产`,[[`satisfy`,`v.`,`满足`],[`saturate`,`v.`,`使饱和`],[`asset`,`n.`,`资产（足以抵债之物）`]]],[`scend`,[`scend`,`scent`,`scal`],`拉丁语`,`扶梯攀登、步步登高`,`描绘沿阶梯上下移动，引申为上升、超越、规模与逐步升级`,[[`transcend`,`v.`,`超越`],[`ascend`,`v.`,`上升`],[`descend`,`v.`,`下降`],[`escalate`,`v.`,`逐步升级`],[`scale`,`n./v.`,`规模；攀登`]]],[`sci`,[`sci`],`拉丁语`,`剖开看清、知晓`,`原指剖分以洞察内情，衍生出科学、意识、良知与全知`,[[`science`,`n.`,`科学`],[`conscious`,`adj.`,`有意识的`],[`conscience`,`n.`,`良知`],[`omniscient`,`adj.`,`无所不知的`]]],[`scop`,[`scop`,`skept`],`希腊语`,`登高远眺、细察`,`原指哨兵登台四望，引申为范围视野、怀疑（反复审视不轻信）与望远镜`,[[`scope`,`n.`,`范围；视野`],[`skeptical`,`adj.`,`持怀疑态度的`],[`microscope`,`n.`,`显微镜`]]],[`scrib`,[`scrib`,`script`],`拉丁语`,`用铁笔刻写、书写`,`原指在蜡板上刻字，衍生出描述、认同（签名画押）、处方与稿件`,[[`describe`,`v.`,`描述`],[`subscribe`,`v.`,`认同；订阅`],[`prescribe`,`v.`,`规定；开处方`],[`manuscript`,`n.`,`手稿`]]],[`sec`,[`sec`,`sect`,`seg`],`拉丁语`,`利刃切分、锯断`,`描绘一刀划开截面，引申为板块、部门、片段与交错`,[[`section`,`n.`,`部分；板块`],[`sector`,`n.`,`行业；部门`],[`segment`,`n.`,`片段；细分市场`],[`intersect`,`v.`,`交叉`]]],[`sed`,[`sed`,`sid`,`sess`],`拉丁语`,`稳坐其上、落定`,`描绘坐下安顿或沉淀水底，衍生出居住、补助（坐在后方托底）、沉迷（被团团围坐）与评估`,[[`subsidy`,`n.`,`补贴；资助`],[`reside`,`v.`,`居住；存在于`],[`assess`,`v.`,`评估`],[`obsess`,`v.`,`使痴迷；困扰`],[`possess`,`v.`,`拥有`]]],[`sens`,[`sens`,`sent`],`拉丁语`,`感官触觉、内心感受`,`原指感官接收外界信号，衍生出感觉、共识、情绪、赞同与敏锐`,[[`sensation`,`n.`,`感受；轰动`],[`consensus`,`n.`,`共识`],[`consent`,`n./v.`,`同意`],[`resent`,`v.`,`怨恨`],[`sensitive`,`adj.`,`敏感的`]]],[`sequ`,[`sequ`,`secut`,`su`],`拉丁语`,`紧跟脚印、尾随`,`描绘一步步紧随其后，衍生出后果、执行（贯彻到底）、追求与次序`,[[`consequence`,`n.`,`后果`],[`consequently`,`adv.`,`因此；结果`],[`executive`,`adj./n.`,`执行的；高管`],[`pursue`,`v.`,`追求`],[`subsequent`,`adj.`,`随后的`]]],[`serv`,[`serv`],`拉丁语`,`留心看守、保全`,`原指牧人守望羊群，引申为保护、维系、观察、保留与服务`,[[`preserve`,`v.`,`维系；保护`],[`conservation`,`n.`,`生态保护`],[`observe`,`v.`,`观察；遵守`],[`reserve`,`v./n.`,`保留；储备`],[`deserve`,`v.`,`值得`]]],[`sign`,[`sign`],`拉丁语`,`印记标记、旗帜`,`原指刻在器物上的徽记，引申为设计、显著重要、指定与信号`,[[`design`,`v./n.`,`设计；意图`],[`significant`,`adj.`,`显著的；重大的`],[`assign`,`v.`,`指派；分配`],[`signal`,`n./v.`,`信号；预示`]]],[`simil`,[`simil`,`simul`,`sembl`],`拉丁语`,`彼此相仿、同一时刻`,`描绘两物外貌酷似或同时发生，引申为相似、模拟、组装与仿佛`,[[`similar`,`adj.`,`相似的`],[`simulate`,`v.`,`模拟`],[`simultaneous`,`adj.`,`同时的`],[`assemble`,`v.`,`组装；聚集`],[`resemble`,`v.`,`类似`]]],[`sist`,[`sist`,`stat`,`st`,`stitut`],`拉丁语`,`双脚站定、屹立不倒`,`英语最庞大的根系之一：描绘站立与竖立，衍生出机构、状态、坚持、抵制、存在与实质`,[[`institution`,`n.`,`机构；制度`],[`status`,`n.`,`地位；状态`],[`resist`,`v.`,`抵制`],[`consist`,`v.`,`由……构成`],[`substantive`,`adj.`,`实质性的`],[`stabilize`,`v.`,`稳定`],[`constitute`,`v.`,`构成`]]],[`soci`,[`soci`],`拉丁语`,`结伴同行者`,`原指并肩前行的伙伴，衍生出社会、关联、社团与社会学家`,[[`society`,`n.`,`社会`],[`social`,`adj.`,`社会的；社交的`],[`associate`,`v.`,`关联；联想`],[`sociologist`,`n.`,`社会学家`]]],[`sol`,[`sol`],`拉丁语`,`孤身一人 / 稳固 / 太阳`,`核心义为“独自唯一”（solitude 独处，solely 仅仅），亦衍生出“稳固整合”（consolidate）`,[[`solitude`,`n.`,`独处`],[`solely`,`adv.`,`仅仅；单纯地`],[`consolidate`,`v.`,`整合；巩固`],[`isolated`,`adj.`,`孤立的`]]],[`solv`,[`solv`,`solut`],`拉丁语`,`解开绳结、松散化开`,`描绘把缠绕的死结解开，引申为解决、溶解、决心与绝对`,[[`solution`,`n.`,`解决方案`],[`resolve`,`v.`,`解决；下决心`],[`dissolve`,`v.`,`溶解；瓦解`],[`absolute`,`adj.`,`绝对的`]]],[`spec`,[`spec`,`spic`,`spect`],`拉丁语`,`凝神张望、审视`,`核心高频词根：描绘目光投射细看，衍生出视角、怀疑、方面、预期、尊重与物种`,[[`perspective`,`n.`,`视角；观点`],[`aspect`,`n.`,`方面`],[`respect`,`n./v.`,`尊重；方面`],[`prospect`,`n.`,`前景`],[`suspect`,`v.`,`怀疑`],[`species`,`n.`,`物种`],[`conspicuous`,`adj.`,`显眼的`]]],[`spir`,[`spir`],`拉丁语`,`一呼一吸、吐纳气息`,`原指胸腔起伏呼吸，引申为精神、启发、抱负与合谋（同声喘息）`,[[`spirit`,`n.`,`精神`],[`inspire`,`v.`,`启发；激励`],[`aspire`,`v.`,`渴望；立志`],[`conspire`,`v.`,`合谋；共同促成`]]],[`spond`,[`spond`,`spons`],`拉丁语`,`举杯立誓、庄重许诺`,`源自古罗马缔约仪式，引申为回应、责任、对应与赞助`,[[`respond`,`v.`,`回应`],[`response`,`n.`,`回应；反应`],[`responsibility`,`n.`,`责任`],[`correspond`,`v.`,`对应；符合`]]],[`stinct`,[`stinct`,`sting`,`stimul`],`拉丁语`,`尖刺戳刺、刻下印记`,`原指用尖刺驱赶或刻痕辨识，引申为区分、刺激、本能与灭绝`,[[`distinction`,`n.`,`区分；差别`],[`distinct`,`adj.`,`截然不同的`],[`stimulus`,`n.`,`刺激物`],[`instinct`,`n.`,`本能`],[`extinct`,`adj.`,`灭绝的`]]],[`string`,[`string`,`strict`,`strain`],`拉丁语`,`拉紧绞索、束紧`,`描绘用力勒紧绳索，引申为严格、限制、克制与压力张力`,[[`strict`,`adj.`,`严格的`],[`restrict`,`v.`,`限制`],[`constrain`,`v.`,`约束；限制`],[`restrain`,`v.`,`克制；抑制`],[`strain`,`n./v.`,`张力；压力`]]],[`struct`,[`struct`,`stru`],`拉丁语`,`垒石搭木、构筑`,`原指一层层堆砌房屋，引申为结构、基础架构、指导、阻碍与摧毁`,[[`structure`,`n.`,`结构`],[`structural`,`adj.`,`结构性的`],[`infrastructure`,`n.`,`基础设施`],[`construct`,`v.`,`构建`],[`obstruct`,`v.`,`阻碍`]]],[`sum`,[`sum`,`sumpt`],`拉丁语`,`伸手拿取、归总`,`原指取用或加总账目，衍生出消费、假设、恢复与总计`,[[`consumer`,`n.`,`消费者`],[`consume`,`v.`,`消耗；消费`],[`assume`,`v.`,`假定；承担`],[`resume`,`v.`,`重启；恢复`],[`presume`,`v.`,`推定`]]],[`tact`,[`tact`,`tang`,`tig`,`tag`],`拉丁语`,`指尖轻触、贴合`,`描绘直接触碰，引申为完整无损（未被触碰）、可触摸、接触与传染`,[[`intact`,`adj.`,`完整无损的`],[`tangible`,`adj.`,`有形的；切实的`],[`contact`,`n./v.`,`接触`],[`contagious`,`adj.`,`具传染性的`]]],[`tain`,[`tain`,`ten`,`tin`,`tent`],`拉丁语`,`紧握掌中、持守`,`超高频词根：描绘牢牢握住，衍生出持续、包含、维持、内容、保留与薄弱`,[[`sustain`,`v.`,`维系；支撑`],[`sustainable`,`adj.`,`可持续的`],[`sustained`,`adj.`,`持久的`],[`maintain`,`v.`,`维持`],[`contain`,`v.`,`包含；遏制`],[`retain`,`v.`,`保留`],[`entail`,`v.`,`牵涉；必然带来`]]],[`techn`,[`techn`],`希腊语`,`巧手技艺、匠艺`,`原指工匠的精湛手法，衍生出技术、工艺与技巧`,[[`technology`,`n.`,`技术`],[`technical`,`adj.`,`技术的`],[`technique`,`n.`,`技巧；方法`]]],[`tect`,[`tect`,`teg`],`拉丁语`,`屋顶覆瓦、遮盖`,`原指为房屋盖顶遮蔽，引申为保护、侦测（揭去遮盖）与建筑`,[[`protect`,`v.`,`保护`],[`detect`,`v.`,`检测；察觉`],[`detection`,`n.`,`检测；发现`]]],[`temp`,[`temp`,`tempor`],`拉丁语`,`时节流转 / 调和节度`,`双源交织：指“时间”（contemporary 当代），亦指“调和恰当”（temper 缓和）`,[[`contemporary`,`adj.`,`当代的`],[`temporary`,`adj.`,`暂时的`],[`temper`,`v./n.`,`缓和；性情`]]],[`tend`,[`tend`,`tens`,`tent`],`拉丁语`,`拉弓伸展、朝向伸出`,`描绘把弦或手臂向前拉开，衍生出倾向、注意（伸心专注）、意图、紧张与延伸`,[[`tend`,`v.`,`往往；倾向于`],[`attention`,`n.`,`注意力`],[`intend`,`v.`,`意图`],[`extend`,`v.`,`延伸；扩展`],[`tentative`,`adj.`,`试探性的`],[`intense`,`adj.`,`强烈的`]]],[`term`,[`term`,`termin`],`拉丁语`,`边界石碑、端点`,`源自罗马疆界之神，引申为术语（界定之词）、决定（划清界限）、期限与终止`,[[`determine`,`v.`,`决定；查明`],[`term`,`n./v.`,`术语；期限；称作`],[`terminate`,`v.`,`终止`]]],[`terr`,[`terr`],`拉丁语`,`广袤大地、疆域`,`原指干燥陆地，衍生出领土、地形与地中海`,[[`territory`,`n.`,`领土；领域`],[`terrain`,`n.`,`地形`],[`terrestrial`,`adj.`,`陆生的`]]],[`test`,[`test`],`拉丁语`,`立于一旁作证之人`,`原指法庭上的目击证人，引申为质疑抗辩、证实与证词`,[[`contest`,`v./n.`,`质疑；申诉；竞争`],[`protest`,`v./n.`,`抗议`],[`attest`,`v.`,`证实；证明`]]],[`text`,[`text`],`拉丁语`,`穿梭织布、编织纹理`,`原指经纬线交织成布，引申为文本、语境（前后交织）与质地`,[[`context`,`n.`,`语境；背景`],[`text`,`n.`,`文本`],[`pretext`,`n.`,`借口`]]],[`tol`,[`tol`,`toler`],`拉丁语`,`肩扛重担、承受`,`描绘扛起重荷而不倒，引申为耐受力、宽容与忍受`,[[`tolerance`,`n.`,`耐受力；宽容`],[`tolerate`,`v.`,`容忍；经受`],[`intolerable`,`adj.`,`难以忍受的`]]],[`tort`,[`tort`,`torqu`],`拉丁语`,`用力拧转、扭曲`,`描绘把绳索或金属拧弯，引申为歪曲、折磨与反驳`,[[`distort`,`v.`,`歪曲；扭曲`],[`retort`,`v.`,`反驳`],[`extort`,`v.`,`勒索`]]],[`tract`,[`tract`,`trai`,`treat`],`拉丁语`,`套车拉拽、牵引`,`高频核心词根：描绘沿路拖曳，衍生出吸引、开采提取、抽象（抽出）、契约、撤退与分散`,[[`attract`,`v.`,`吸引`],[`extract`,`v.`,`开采；提取`],[`extraction`,`n.`,`开采；提取`],[`abstract`,`adj.`,`抽象的`],[`contract`,`n./v.`,`契约；收缩`],[`retreat`,`n./v.`,`退却；撤退`],[`distract`,`v.`,`分散注意力`]]],[`trib`,[`trib`],`拉丁语`,`部族分摊、交付分配`,`源自古罗马三大部族分摊赋税，衍生出归因于、贡献与分配`,[[`attribute`,`v.`,`把……归因于`],[`contribute`,`v.`,`贡献；促成`],[`distribute`,`v.`,`分配；分布`]]],[`trud`,[`trud`,`trus`],`拉丁语`,`用力推挤、闯入`,`描绘向外推或挤入缝隙，引申为侵入、突出与晦涩`,[[`intrude`,`v.`,`侵入；打扰`],[`obtrusive`,`adj.`,`突兀碍眼的`],[`protrude`,`v.`,`突出`]]],[`turb`,[`turb`],`拉丁语`,`人群骚动、水流翻涌`,`描绘平静水面被搅浑卷起漩涡，引申为动荡、打扰与涡轮`,[[`turbulence`,`n.`,`动荡；湍流`],[`disturb`,`v.`,`打扰；扰乱`],[`turbulent`,`adj.`,`动荡不安的`]]],[`ultim`,[`ultim`],`拉丁语`,`远端尽头、最终`,`指漫长路途的终点，衍生出归根结底与最后通牒`,[[`ultimately`,`adv.`,`归根结底；最终`],[`ultimate`,`adj.`,`最终的；根本的`]]],[`us`,[`us`,`ut`,`util`],`拉丁语`,`取来使用、效用`,`原指将工具派上用场，引申为利用、滥用与实用设施`,[[`utilize`,`v.`,`利用`],[`utility`,`n.`,`效用；公用事业`],[`abuse`,`v./n.`,`滥用`]]],[`vac`,[`vac`,`van`,`void`],`拉丁语`,`空荡无人、清空`,`描绘空无一物的器皿或房间，衍生出消失、空缺、徒劳与避免`,[[`vanish`,`v.`,`消失；销声匿迹`],[`vacant`,`adj.`,`空缺的`],[`avoid`,`v.`,`避免`],[`devoid`,`adj.`,`缺乏的`]]],[`vad`,[`vad`,`vas`],`拉丁语`,`迈步涉水、走入`,`描绘大步跨入或绕开，引申为弥漫、逃避与入侵`,[[`pervasive`,`adj.`,`无处不在的；弥漫的`],[`evade`,`v.`,`规避；逃避`],[`invade`,`v.`,`侵入`]]],[`val`,[`val`,`vail`],`拉丁语`,`体魄强健、有分量价值`,`由“强壮有力”演变为价值、有效、评估、盛行与可用`,[[`value`,`n./v.`,`价值；珍视`],[`valid`,`adj.`,`有效的；站得住脚的`],[`evaluate`,`v.`,`评价；评估`],[`evaluative`,`adj.`,`评价性的`],[`available`,`adj.`,`可用的`],[`prevail`,`v.`,`盛行；占上风`]]],[`var`,[`var`,`vari`],`拉丁语`,`斑斓花色、参差变化`,`原指表面花纹各异，引申为变化、多样与变量`,[[`vary`,`v.`,`变化；不同`],[`various`,`adj.`,`多样的`],[`variable`,`n./adj.`,`变量；易变的`],[`invariably`,`adv.`,`总是；不变地`]]],[`ven`,[`ven`,`vent`],`拉丁语`,`阔步走来、抵达`,`高频大词根：描绘走到面前，衍生出干预、发明（走入发现）、预防、惯例与收益`,[[`intervene`,`v.`,`干预；介入`],[`prevent`,`v.`,`阻止；预防`],[`convention`,`n.`,`惯例；大会`],[`revenue`,`n.`,`财政收入`],[`advent`,`n.`,`到来；出现`]]],[`ver`,[`ver`],`拉丁语`,`真实无伪`,`直接指客观真实，衍生出裁决（道出真相）、核实与真实性`,[[`verdict`,`n.`,`裁决；结论`],[`verify`,`v.`,`核实；查证`],[`veracity`,`n.`,`真实性`]]],[`vert`,[`vert`,`vers`],`拉丁语`,`转身旋转、倒转`,`高频大词根：描绘转动方向，衍生出多样、偏离、逆转、争议、无意中与逆境`,[[`diverse`,`adj.`,`多样的`],[`diversify`,`v.`,`使多元化`],[`diverge`,`v.`,`偏离；分叉`],[`inadvertently`,`adv.`,`无意中`],[`reverse`,`v./adj.`,`逆转；相反的`],[`controversy`,`n.`,`争议`],[`conversely`,`adv.`,`相反地`]]],[`vi`,[`vi`,`via`,`voy`],`拉丁语`,`石板大道、路径`,`原指罗马大道，衍生出明显（就在路中央）、偏离、先前与琐碎（三岔路口闲谈）`,[[`obvious`,`adj.`,`明显的`],[`previous`,`adj.`,`先前的`],[`deviate`,`v.`,`偏离`],[`trivial`,`adj.`,`琐碎的`]]],[`vid`,[`vid`,`vis`,`view`],`拉丁语`,`睁眼看见、目睹`,`超高频词根：由肉眼看见延伸为证据、提供（预先看见）、修正、个人（不可分）与审慎`,[[`evidence`,`n.`,`证据`],[`provide`,`v.`,`提供`],[`revision`,`n.`,`修订；纠偏`],[`prudent`,`adj.`,`审慎的`],[`supervise`,`v.`,`监督`],[`envision`,`v.`,`设想`]]],[`vinc`,[`vinc`,`vict`],`拉丁语`,`攻克征服、胜出`,`原指沙场获胜，引申为说服（思想征服）、信念与胜利`,[[`convince`,`v.`,`说服；使确信`],[`conviction`,`n.`,`信念；定罪`],[`victory`,`n.`,`胜利`]]],[`vir`,[`vir`,`virt`],`拉丁语`,`刚毅德行、内在效力`,`原指力量与美德，衍生出实质上（凭内在效力）、美德与凭借`,[[`virtue`,`n.`,`美德；效力`],[`virtually`,`adv.`,`几乎；实质上`],[`virtual`,`adj.`,`虚拟的；实质上的`]]],[`viv`,[`viv`,`vit`,`vig`],`拉丁语`,`鲜活生命、生机`,`描绘跃动的生命力，衍生出至关重要、存活、复苏与生动`,[[`vital`,`adj.`,`至关重要的`],[`survive`,`v.`,`存活；挺过`],[`revive`,`v.`,`复苏`],[`vivid`,`adj.`,`生动的`]]],[`voc`,[`voc`,`vok`,`vow`],`拉丁语`,`放声呼喊、召唤`,`描绘出声呼吁，衍生出倡导、挑起引发、唤起与词汇`,[[`advocate`,`v./n.`,`倡导；拥护者`],[`provoke`,`v.`,`引发；激起`],[`evoke`,`v.`,`唤起`],[`revoke`,`v.`,`撤销`],[`vocal`,`adj.`,`直言不讳的`]]],[`vol`,[`vol`],`拉丁语`,`内心意愿 / 轻盈飞翔`,`双源词根：表“意愿”（voluntary 自愿）与表“飞翔易挥发”（volatility 剧烈波动）`,[[`voluntary`,`adj.`,`自愿的`],[`volatility`,`n.`,`波动性；不稳定性`],[`volatile`,`adj.`,`易变的；动荡的`],[`benevolent`,`adj.`,`仁慈的`]]],[`volv`,[`volv`,`volut`],`拉丁语`,`卷轴滚动、翻转`,`原指展开或卷起羊皮卷轴，引申为演化、涉及、变革与围绕`,[[`evolve`,`v.`,`演化；发展`],[`involve`,`v.`,`涉及；卷入`],[`revolve`,`v.`,`围绕……旋转`],[`revolution`,`n.`,`变革；革命`]]],[`vulner`,[`vulner`],`拉丁语`,`刀剑创口、伤痕`,`原指战场上容易受伤之处，引申为脆弱易受冲击`,[[`vulnerable`,`adj.`,`脆弱的；易受冲击的`],[`vulnerability`,`n.`,`脆弱性`],[`invulnerable`,`adj.`,`无懈可击的`]]]].map(([e,t,n,r,i,a])=>({root:e,variants:t,origin:n,imagery:r,evolution:i,family:a.map(([e,t,n])=>({word:e,pos:t,zh:n}))})),rr=[...[[`ation`,`抽象名词`,`将动作转为“过程、机制或结果”`],[`ition`,`抽象名词`,`将动作转为“状态、行为或结果”`],[`ution`,`抽象名词`,`将动作转为“演化结果或状态”`],[`tion`,`抽象名词`,`将动作收束为“概念、现象或结果”`],[`sion`,`抽象名词`,`将动作收束为“状态、行为或结果”`],[`ment`,`抽象名词`,`将动作转为“具体产物、措施或状态”`],[`ness`,`抽象名词`,`将性状抽离为“某种性质或程度”`],[`ity`,`抽象名词`,`将特质凝练为“抽象属性或状态”`],[`ety`,`抽象名词`,`将特质凝练为“抽象状态”（-ity 变体）`],[`ty`,`抽象名词`,`将性质转为抽象概念或状态`],[`ance`,`抽象名词`,`表“持续的状态、表现或行为”`],[`ence`,`抽象名词`,`表“性质、存在状态或作用”`],[`ancy`,`抽象名词`,`表“状态、趋势或特质”`],[`ency`,`抽象名词`,`表“稳定状态、能力或倾向”`],[`cy`,`抽象名词`,`表“身份、体制或抽象状态”`],[`ism`,`抽象名词`,`表“主义、学说、风气或系统倾向”`],[`ist`,`人物名词`,`表“持某种立场者或专业从业者”`],[`ian`,`人物/属性词`,`表“精通某领域者或所属群体”`],[`eer`,`人物名词`,`表“从事某行当或主导某事的人”`],[`er`,`人物/工具名词`,`表“发出动作的人、载体或装置”`],[`or`,`人物/工具名词`,`表“执行者、机构或作用因素”`],[`ar`,`人物/属性词`,`表“从事者”或“带有……性质的”`],[`ee`,`人物名词`,`表“动作的承受者或处于某状态的人”`],[`ant`,`人物/性质词`,`表“实施动作的个体/物质”或“具有该倾向的”`],[`ent`,`人物/性质词`,`表“行动主体/因素”或“呈现该状态的”`],[`ship`,`抽象名词`,`表“身份、关系、资格或技艺”`],[`hood`,`抽象名词`,`表“时期、群体身份或状态”`],[`dom`,`抽象名词`,`表“领域、境遇或整体状态”`],[`age`,`集合/抽象名词`,`表“集合、过程、费用或结果状态”`],[`ure`,`抽象名词`,`表“动作的成果、制度或状态”`],[`ture`,`抽象名词`,`表“成形后的结构、结果或状态”`],[`ary`,`名词/性质词`,`表“场所、汇编”或“与……相关的”`],[`ory`,`名词/性质词`,`表“场所、载体”或“具有该功能的”`],[`ery`,`抽象/场所名词`,`表“行当、场所、集合或特质”`],[`ry`,`抽象/集合名词`,`表“行业、状态或总称”`],[`tude`,`抽象名词`,`表“程度、规模或心境状态”`],[`logy`,`学科名词`,`表“关于……的系统研究或学说”`],[`graphy`,`学科/方式名词`,`表“记录方式、描绘或专门学问”`],[`metry`,`学科名词`,`表“测量法或定量体系”`],[`nomy`,`学科/法则名词`,`表“管理法则或系统规律”`],[`pathy`,`抽象名词`,`表“感受共鸣或病态倾向”`],[`cracy`,`体制名词`,`表“由某群体主导的治理形态”`],[`ling`,`小称名词`,`表“幼小个体、从属者或细微之物”`],[`able`,`性质形容词`,`表“能够被……的”或“倾向于……的”`],[`ible`,`性质形容词`,`表“可被……的”或“易受……影响的”`],[`ative`,`性质形容词`,`表“具有某种推动力或倾向的”`],[`itive`,`性质形容词`,`表“带有某种属性或功能的”`],[`ive`,`性质形容词`,`表“具有……倾向、性质或作用的”`],[`ious`,`性质形容词`,`表“充满……的、呈现出……特质的”`],[`eous`,`性质形容词`,`表“具有……质地或特征的”`],[`ous`,`性质形容词`,`表“富有……的、带有……属性的”`],[`ical`,`属性形容词`,`表“属于某体系或具有某特征的”`],[`ic`,`属性形容词`,`表“与……相关的、带有……色彩的”`],[`al`,`属性形容词/名词`,`转为“与……有关的”；有时亦表动作结果`],[`ful`,`性质形容词`,`表“充满……的、带来……效果的”`],[`less`,`否定形容词`,`表“缺乏……的、免于……的”`],[`ish`,`性质形容词`,`表“略带……色彩的、近似的”`],[`like`,`性质形容词`,`表“如同……一般的”`],[`some`,`性质形容词`,`表“容易引发某种感受或倾向的”`],[`worthy`,`性质形容词`,`表“值得……的、配得上……的”`],[`ulent`,`性质形容词`,`表“充盈或饱含某种特质的”`],[`ile`,`性质形容词`,`表“易于……的、能够……的”`],[`id`,`性质形容词`,`表“处于某种鲜明状态的”`],[`y`,`性质形容词`,`表“多……的、呈现出……样貌的”`],[`ize`,`动作词`,`表“使成为……、以……方式化入”`],[`ise`,`动作词`,`英式拼写，表“使成为……、实现……化”`],[`ify`,`动作词`,`表“使变为……、赋予……特质”`],[`fy`,`动作词`,`表“造成、使……化”`],[`ate`,`动作/性质词`,`常表“促使产生、施行”；亦可用于性质词或身份词`],[`en`,`动作词`,`表“使变得更……、增强某属性”`],[`ly`,`方式/程度词`,`转为修饰方式、程度或评判立场`],[`ward`,`方向词`,`表“朝向某一方向推进”`],[`wards`,`方向词`,`表“朝向……方向”`],[`wise`,`方式/视角词`,`表“在……方面”或“按……方式”`]].map(([e,t,n])=>({form:e,posResult:t,shift:n}))].sort((e,t)=>t.form.length-e.form.length),ir={ubiquitous:{word:`ubiquitous`,isCurated:!0,blocks:[{type:`root`,text:`ubique`,label:`拉丁语词根`,detail:`到处、处处（ubi 何处 + -que 任何）`,origin:`拉丁语`},{type:`suffix`,text:`-ous`,label:`性质形容词`,detail:`表“充满……属性的”`}],evolution:`拉丁语 ubique 原指“无论何处皆在”→ 加上性质词尾 → 形容某事物像空气一样无处不在、随处可见。`,family:[{word:`ubiquity`,pos:`n.`,zh:`无处不在；普遍存在`},{word:`pervasive`,pos:`adj.`,zh:`弥漫的；无孔不入的`},{word:`omnipresent`,pos:`adj.`,zh:`无所不在的`}]},algorithm:{word:`algorithm`,isCurated:!0,blocks:[{type:`root`,text:`al-Khwarizmi`,label:`阿拉伯语人名源`,detail:`9世纪波斯数学家花拉子米之名拉丁化`,origin:`拉丁语`},{type:`suffix`,text:`-thm`,label:`音变融合`,detail:`受希腊语 arithmos（数字）影响定型`}],evolution:`原指花拉子米传入欧洲的“十进制演算规则”，后演变为按步骤求解问题的“算法”。`,family:[{word:`algorithmic`,pos:`adj.`,zh:`算法的；由算法驱动的`},{word:`arithmetic`,pos:`n.`,zh:`算术`},{word:`logarithm`,pos:`n.`,zh:`对数`}]},unprecedented:{word:`unprecedented`,isCurated:!0,blocks:[{type:`prefix`,text:`un-`,label:`否定前缀`,detail:`不、未曾`},{type:`prefix`,text:`pre-`,label:`时间前缀`,detail:`在……之前`},{type:`root`,text:`ced`,label:`拉丁语词根`,detail:`迈步、行进`,origin:`拉丁语`},{type:`suffix`,text:`-ented`,label:`性质词尾`,detail:`转为“带有先例状态的”`}],evolution:`未曾(un-) + 在先(pre-) + 走过(ced) → 前面从未有人走过的路 → 史无前例的、前所未有的。`,family:[{word:`precede`,pos:`v.`,zh:`先于；在……之前`},{word:`precedent`,pos:`n.`,zh:`先例；惯例`},{word:`recede`,pos:`v.`,zh:`退去；减弱`},{word:`concede`,pos:`v.`,zh:`让步；承认`}]},inadvertently:{word:`inadvertently`,isCurated:!0,blocks:[{type:`prefix`,text:`in-`,label:`否定前缀`,detail:`不、未`},{type:`prefix`,text:`ad-`,label:`方向前缀`,detail:`朝向`},{type:`root`,text:`vert`,label:`拉丁语词根`,detail:`转向、转头`,origin:`拉丁语`},{type:`suffix`,text:`-ent + -ly`,label:`方式词尾`,detail:`转为描述动作方式`}],evolution:`没有(in-) + 朝目标(ad-) + 转过注意力(vert) → 未留心之际 → 无意中、不经意地。`,family:[{word:`inadvertent`,pos:`adj.`,zh:`无意的；疏忽的`},{word:`divert`,pos:`v.`,zh:`转移；使转向`},{word:`revert`,pos:`v.`,zh:`恢复原状；重提`},{word:`adverse`,pos:`adj.`,zh:`不利的；逆向的`}]},complacency:{word:`complacency`,isCurated:!0,blocks:[{type:`prefix`,text:`com-`,label:`加强前缀`,detail:`完全、充分`},{type:`root`,text:`plac`,label:`拉丁语词根`,detail:`抚平水面、使欣慰满足`,origin:`拉丁语`},{type:`suffix`,text:`-ency`,label:`抽象名词`,detail:`表持续的状态或倾向`}],evolution:`完全(com-) + 感到安稳惬意(plac) → 过度自我满足而放松警惕 → 自满、掉以轻心。`,family:[{word:`complacent`,pos:`adj.`,zh:`自满的；得过且过的`},{word:`placate`,pos:`v.`,zh:`安抚；平息`},{word:`placid`,pos:`adj.`,zh:`平静的；温和的`}]},proprietary:{word:`proprietary`,isCurated:!0,blocks:[{type:`root`,text:`propri`,label:`拉丁语词根`,detail:`专属于己的、固有的`,origin:`拉丁语`},{type:`suffix`,text:`-etary`,label:`属性词尾`,detail:`表“属于某种权属的”`}],evolution:`拉丁语 proprius 意为“唯独归自己所有”→ 引申为受专利或商业机密保护的“专有的、独家的”。`,family:[{word:`property`,pos:`n.`,zh:`财产；特性`},{word:`appropriate`,pos:`adj./v.`,zh:`恰当的；拨出占用`},{word:`proprietor`,pos:`n.`,zh:`所有者；业主`}]},accountability:{word:`accountability`,isCurated:!0,blocks:[{type:`prefix`,text:`ac-`,label:`方向前缀`,detail:`朝向、归向`},{type:`root`,text:`count (put)`,label:`拉丁语词根`,detail:`清算核账（computare）`,origin:`拉丁语`},{type:`suffix`,text:`-ability`,label:`抽象名词`,detail:`表“能够承担……的属性”`}],evolution:`能够(able) + 交出清晰账目与交代(account) → 需对后果作出解释并担责 → 问责制、责任归属。`,family:[{word:`accountable`,pos:`adj.`,zh:`负有责任的；须作出交代的`},{word:`account`,pos:`n./v.`,zh:`账目；解释；占比`},{word:`unaccountable`,pos:`adj.`,zh:`难以解释的；不负责任的`}]},orthodoxy:{word:`orthodoxy`,isCurated:!0,blocks:[{type:`prefix`,text:`ortho-`,label:`程度前缀`,detail:`笔直的、正统的`},{type:`root`,text:`dox`,label:`希腊语词根`,detail:`观点、信念、评价`,origin:`希腊语`},{type:`suffix`,text:`-y`,label:`抽象名词`,detail:`凝练为体系或状态`}],evolution:`端正笔直的(ortho-) + 信念观念(dox) → 被公认为唯一正确的教义 → 正统观念、主流信条。`,family:[{word:`orthodox`,pos:`adj.`,zh:`正统的；传统的`},{word:`paradox`,pos:`n.`,zh:`悖论；反常之理`},{word:`unorthodox`,pos:`adj.`,zh:`非正统的；另类的`}]},redundancy:{word:`redundancy`,isCurated:!0,blocks:[{type:`prefix`,text:`red- (re-)`,label:`方向前缀`,detail:`向回、反复`},{type:`root`,text:`und`,label:`拉丁语词根`,detail:`波浪翻涌（unda）`,origin:`拉丁语`},{type:`suffix`,text:`-ancy`,label:`抽象名词`,detail:`表状态或现象`}],evolution:`波浪(und) + 一次次漫过堤岸溢出(red-) → 超过常规所需而多出来的余量 → 冗余、富余备份（工程中可作缓冲保障）。`,family:[{word:`redundant`,pos:`adj.`,zh:`多余的；被裁员的`},{word:`abundant`,pos:`adj.`,zh:`丰沛的；充裕的`},{word:`inundate`,pos:`v.`,zh:`淹没；使应接不暇`}]},resilience:{word:`resilience`,isCurated:!0,blocks:[{type:`prefix`,text:`re-`,label:`方向前缀`,detail:`向回、反弹`},{type:`root`,text:`sil (sal)`,label:`拉丁语词根`,detail:`跃起、弹跳`,origin:`拉丁语`},{type:`suffix`,text:`-ience`,label:`抽象名词`,detail:`表稳定特质或能力`}],evolution:`受压后向回(re-) + 弹跳归位(sil) → 原指材料受压恢复原形 → 韧性、抗冲击与快速恢复力。`,family:[{word:`resilient`,pos:`adj.`,zh:`有韧性的；能迅速恢复的`},{word:`salient`,pos:`adj.`,zh:`跳入眼帘的；显著的`},{word:`result`,pos:`n.`,zh:`跳出之果；结果`}]},resilient:{word:`resilient`,isCurated:!0,blocks:[{type:`prefix`,text:`re-`,label:`方向前缀`,detail:`向回、反弹`},{type:`root`,text:`sil (sal)`,label:`拉丁语词根`,detail:`跃起、弹跳`,origin:`拉丁语`},{type:`suffix`,text:`-ient`,label:`性质形容词`,detail:`表呈现某种特质的`}],evolution:`受挤压后迅速回弹(re- + sil) → 有韧性的、经得起打击并能迅速复原的。`,family:[{word:`resilience`,pos:`n.`,zh:`韧性；复原力`},{word:`salient`,pos:`adj.`,zh:`显著突出的`},{word:`result`,pos:`n.`,zh:`结果`}]},undermine:{word:`undermine`,isCurated:!0,blocks:[{type:`prefix`,text:`under-`,label:`空间前缀`,detail:`在下方、暗中`},{type:`root`,text:`mine`,label:`古法语/拉丁语`,detail:`挖地道、掘矿坑`,origin:`古法语/拉丁语`}],evolution:`原指攻城时在城墙下方(under-)偷偷挖掘地道(mine)使墙基坍塌 → 暗中削弱、从根基上动摇。`,family:[{word:`underlying`,pos:`adj.`,zh:`潜在的；深层的`},{word:`underpin`,pos:`v.`,zh:`从下方支撑；巩固`},{word:`underestimate`,pos:`v.`,zh:`低估`}]},overlook:{word:`overlook`,isCurated:!0,blocks:[{type:`prefix`,text:`over-`,label:`方向前缀`,detail:`从上方掠过、越过`},{type:`root`,text:`look`,label:`古英语词根`,detail:`注视、观看`,origin:`古法语/拉丁语`}],evolution:`目光从高处掠过(over- + look) → 一面指“俯瞰”，另一面指视线滑过而未察觉 → 忽视、忽略；宽容不计。`,family:[{word:`oversight`,pos:`n.`,zh:`监督；疏漏（一词两面）`},{word:`overstate`,pos:`v.`,zh:`夸大其词`},{word:`overwhelm`,pos:`v.`,zh:`淹没；压倒`}]},skeptical:{word:`skeptical`,isCurated:!0,blocks:[{type:`root`,text:`skept (scop)`,label:`希腊语词根`,detail:`登高细察、审视思索`,origin:`希腊语`},{type:`suffix`,text:`-ical`,label:`属性形容词`,detail:`表“带有某种态度的”`}],evolution:`希腊语 skeptesthai 原意并非盲目否定，而是“停下来仔细审视”→ 引申为不轻信的、持审慎怀疑态度的。`,family:[{word:`skepticism`,pos:`n.`,zh:`怀疑态度；审慎质疑`},{word:`scope`,pos:`n.`,zh:`视野；范围`},{word:`microscope`,pos:`n.`,zh:`显微镜`}]},empirical:{word:`empirical`,isCurated:!0,blocks:[{type:`prefix`,text:`em- (en-)`,label:`方向前缀`,detail:`置于其中`},{type:`root`,text:`pir (per)`,label:`希腊语词根`,detail:`尝试、亲身经历`,origin:`希腊语`},{type:`suffix`,text:`-ical`,label:`属性形容词`,detail:`表“基于……的”`}],evolution:`置身亲身试验之中(em- + pir) → 与纯理论推演相对 → 以观察和实验为依据的、实证的。`,family:[{word:`experience`,pos:`n.`,zh:`亲身经历；经验`},{word:`experiment`,pos:`n.`,zh:`实验`},{word:`expert`,pos:`n.`,zh:`久经试炼者；专家`}]},impartial:{word:`impartial`,isCurated:!0,blocks:[{type:`prefix`,text:`im-`,label:`否定前缀`,detail:`不、非`},{type:`root`,text:`part`,label:`拉丁语词根`,detail:`份额、一方阵营`,origin:`拉丁语`},{type:`suffix`,text:`-ial`,label:`属性形容词`,detail:`表“偏向某方的”`}],evolution:`不(im-) + 站队某一方(part) → 不偏袒任何一方 → 公正的、不偏不倚的。`,family:[{word:`partial`,pos:`adj.`,zh:`局部的；偏袒的`},{word:`impartiality`,pos:`n.`,zh:`公正；中立`},{word:`partisan`,pos:`adj./n.`,zh:`党派偏见的；死忠拥护者`}]},prejudice:{word:`prejudice`,isCurated:!0,blocks:[{type:`prefix`,text:`pre-`,label:`时间前缀`,detail:`预先、尚未查明之前`},{type:`root`,text:`jud (jur)`,label:`拉丁语词根`,detail:`法度裁断`,origin:`拉丁语`},{type:`suffix`,text:`-ice`,label:`抽象名词`,detail:`表行为或心理状态`}],evolution:`事实尚未呈现之前(pre-) + 就已定案裁决(jud) → 先入为主的成见 → 偏见、损害。`,family:[{word:`judgment`,pos:`n.`,zh:`判断力；裁决`},{word:`judicial`,pos:`adj.`,zh:`司法的；公正审慎的`},{word:`justify`,pos:`v.`,zh:`证明合理`}]},inequity:{word:`inequity`,isCurated:!0,blocks:[{type:`prefix`,text:`in-`,label:`否定前缀`,detail:`不、失衡`},{type:`root`,text:`equ`,label:`拉丁语词根`,detail:`天平拉平、均等`,origin:`拉丁语`},{type:`suffix`,text:`-ity`,label:`抽象名词`,detail:`表抽象属性或状态`}],evolution:`天平不再水平(in- + equ) → 结构性的不公与失衡 → 不平等、不公正。`,family:[{word:`equity`,pos:`n.`,zh:`公平；股权`},{word:`adequate`,pos:`adj.`,zh:`充足的`},{word:`equilibrium`,pos:`n.`,zh:`均衡状态`}]},trajectory:{word:`trajectory`,isCurated:!0,blocks:[{type:`prefix`,text:`tra- (trans-)`,label:`方向前缀`,detail:`跨越、横穿空间`},{type:`root`,text:`ject`,label:`拉丁语词根`,detail:`抛掷、投射`,origin:`拉丁语`},{type:`suffix`,text:`-ory`,label:`抽象名词`,detail:`表路径或场所`}],evolution:`物体被抛掷出去(ject) + 划过空中跨越空间(tra-) → 抛物线弹道 → 引申为人生或趋势的“发展轨迹”。`,family:[{word:`project`,pos:`v./n.`,zh:`投射；预测；项目`},{word:`subject`,pos:`adj./n.`,zh:`受制于；主题`},{word:`reject`,pos:`v.`,zh:`抛回；拒绝`}]},infallible:{word:`infallible`,isCurated:!0,blocks:[{type:`prefix`,text:`in-`,label:`否定前缀`,detail:`绝不`},{type:`root`,text:`fall`,label:`拉丁语词根`,detail:`绊倒、出错、欺瞒`,origin:`拉丁语`},{type:`suffix`,text:`-ible`,label:`性质形容词`,detail:`表“可能……的”`}],evolution:`绝不(in-) + 可能绊倒失误(fall-ible) → 永不犯错的、绝对可靠的。`,family:[{word:`fallible`,pos:`adj.`,zh:`会犯错的；难免失误的`},{word:`fallacy`,pos:`n.`,zh:`谬误`},{word:`false`,pos:`adj.`,zh:`虚假的`}]},scrutiny:{word:`scrutiny`,isCurated:!0,blocks:[{type:`root`,text:`scrut`,label:`拉丁语词根`,detail:`在废墟碎布中逐一翻检（scruta）`,origin:`拉丁语`},{type:`suffix`,text:`-iny`,label:`抽象名词`,detail:`表行为过程`}],evolution:`拉丁语 scrutari 原指“翻捡碎物不放过任何细节”→ 演变为极其细致严格的审查与公众审视。`,family:[{word:`scrutinize`,pos:`v.`,zh:`仔细审查；细查`},{word:`inscrutable`,pos:`adj.`,zh:`难以捉摸的；高深莫测的`}]},synonymous:{word:`synonymous`,isCurated:!0,blocks:[{type:`prefix`,text:`syn-`,label:`关系前缀`,detail:`共同、同一`},{type:`root`,text:`onym (nom)`,label:`希腊语词根`,detail:`名字、称呼`,origin:`希腊语`},{type:`suffix`,text:`-ous`,label:`性质形容词`,detail:`表具有该属性的`}],evolution:`共用同一个名字(syn- + onym) → 含义相通或密不可分 → 同义的、等同于……的。`,family:[{word:`synonym`,pos:`n.`,zh:`近义词`},{word:`anonymous`,pos:`adj.`,zh:`匿名的（无名）`},{word:`autonomy`,pos:`n.`,zh:`自主权（自我立法）`}]},monoculture:{word:`monoculture`,isCurated:!0,blocks:[{type:`prefix`,text:`mono-`,label:`数量前缀`,detail:`单一、唯一`},{type:`root`,text:`cult`,label:`拉丁语词根`,detail:`翻土耕作、培育`,origin:`拉丁语`},{type:`suffix`,text:`-ure`,label:`抽象名词`,detail:`表耕作方式或体系`}],evolution:`只耕种单一品种(mono- + cult) → 生态学中指单一树种/单一作物种植，常因缺乏多样性而脆弱。`,family:[{word:`cultivate`,pos:`v.`,zh:`耕作；培养`},{word:`agriculture`,pos:`n.`,zh:`农业`},{word:`monopoly`,pos:`n.`,zh:`垄断（单一售卖）`}]},biodiversity:{word:`biodiversity`,isCurated:!0,blocks:[{type:`prefix`,text:`bio-`,label:`关系前缀`,detail:`生命、生物`},{type:`prefix`,text:`di-`,label:`方向前缀`,detail:`分开、朝向不同方向`},{type:`root`,text:`vers (vert)`,label:`拉丁语词根`,detail:`转向、演化方向`,origin:`拉丁语`},{type:`suffix`,text:`-ity`,label:`抽象名词`,detail:`表抽象属性`}],evolution:`生命体(bio-) + 朝不同方向分化演化(di- + vers) → 生物多样性。`,family:[{word:`diverse`,pos:`adj.`,zh:`多样的`},{word:`diversify`,pos:`v.`,zh:`使多元化`},{word:`biomass`,pos:`n.`,zh:`生物量`}]},decarbonization:{word:`decarbonization`,isCurated:!0,blocks:[{type:`prefix`,text:`de-`,label:`方向前缀`,detail:`去除、剥离`},{type:`root`,text:`carbon`,label:`拉丁语词根`,detail:`木炭、碳元素（carbo）`,origin:`拉丁语`},{type:`suffix`,text:`-ization`,label:`抽象名词`,detail:`表“系统推进……的过程”`}],evolution:`剥离去除(de-) + 碳排放(carbon) + 进程(-ization) → 能源与产业体系的全面脱碳。`,family:[{word:`carbon`,pos:`n.`,zh:`碳；碳排放`},{word:`degrade`,pos:`v.`,zh:`退化；降级`},{word:`deplete`,pos:`v.`,zh:`耗尽`}]},solitude:{word:`solitude`,isCurated:!0,blocks:[{type:`root`,text:`sol`,label:`拉丁语词根`,detail:`独自一人、唯一`,origin:`拉丁语`},{type:`suffix`,text:`-itude`,label:`抽象名词`,detail:`表心境或持续状态`}],evolution:`独自一人(sol) + 心境状态(-itude) → 不同于痛苦的孤独(loneliness)，常指主动、修复性的“独处”。`,family:[{word:`solely`,pos:`adv.`,zh:`仅仅；单纯地`},{word:`isolated`,pos:`adj.`,zh:`孤立的`},{word:`consolidate`,pos:`v.`,zh:`整合；巩固`}]},reconcile:{word:`reconcile`,isCurated:!0,blocks:[{type:`prefix`,text:`re-`,label:`方向前缀`,detail:`再次、向回`},{type:`prefix`,text:`con-`,label:`关系前缀`,detail:`共同、汇合`},{type:`root`,text:`cil (cal)`,label:`拉丁语词根`,detail:`呼唤聚集`,origin:`拉丁语`}],evolution:`再次(re-) + 唤回聚到一处(con- + cal) → 化解裂痕重归于好 → 调和、使一致、接受现实。`,family:[{word:`reconciliation`,pos:`n.`,zh:`和解；调和`},{word:`council`,pos:`n.`,zh:`议会；委员会`},{word:`conciliatory`,pos:`adj.`,zh:`安抚性的；调解的`}]},perpetual:{word:`perpetual`,isCurated:!0,blocks:[{type:`prefix`,text:`per-`,label:`方向前缀`,detail:`穿透、自始至终`},{type:`root`,text:`pet`,label:`拉丁语词根`,detail:`冲向、追寻前行`,origin:`拉丁语`},{type:`suffix`,text:`-ual`,label:`属性形容词`,detail:`表持续性质的`}],evolution:`从头到尾(per-) + 不停向前奔赴(pet) → 永不中断 → 持续不断的、永恒的。`,family:[{word:`perpetuate`,pos:`v.`,zh:`使长期延续`},{word:`compete`,pos:`v.`,zh:`共同追逐；竞争`},{word:`impetus`,pos:`n.`,zh:`推动力`}]},intermittent:{word:`intermittent`,isCurated:!0,blocks:[{type:`prefix`,text:`inter-`,label:`空间前缀`,detail:`在……之间、间隔`},{type:`root`,text:`mit`,label:`拉丁语词根`,detail:`送出、放开`,origin:`拉丁语`},{type:`suffix`,text:`-ent`,label:`性质形容词`,detail:`表呈现某种状态的`}],evolution:`在中间(inter-) + 时而放开停顿(mit) → 停停走走、断断续续 → 间歇性的。`,family:[{word:`intermittently`,pos:`adv.`,zh:`间歇性地`},{word:`emit`,pos:`v.`,zh:`排放；发出`},{word:`transmit`,pos:`v.`,zh:`传输`}]},stewardship:{word:`stewardship`,isCurated:!0,blocks:[{type:`root`,text:`steward`,label:`古英语合成源`,detail:`家宅看守人（stig 厅堂 + weard 看护）`,origin:`古法语/拉丁语`},{type:`suffix`,text:`-ship`,label:`抽象名词`,detail:`表职责、身份或管理技艺`}],evolution:`原指替主人尽心照看庄园的大管家 → 现代外刊高频用于生态、注意力和资源的“审慎守护与治理”。`,family:[{word:`steward`,pos:`n.`,zh:`管理者；守护者`},{word:`ward`,pos:`n.`,zh:`看护；选区`},{word:`safeguard`,pos:`n./v.`,zh:`保障措施；保护`}]},collateral:{word:`collateral`,isCurated:!0,blocks:[{type:`prefix`,text:`col- (com-)`,label:`关系前缀`,detail:`共同、并行`},{type:`root`,text:`later`,label:`拉丁语词根`,detail:`侧面、一侧（latus）`,origin:`拉丁语`},{type:`suffix`,text:`-al`,label:`属性形容词`,detail:`表“处于并列关系的”`}],evolution:`并排在侧翼同行(col- + later) → 顺带伴随产生的 → 附带的、间接的；金融中指并列担保的“抵押品”。`,family:[{word:`bilateral`,pos:`adj.`,zh:`双边的`},{word:`unilateral`,pos:`adj.`,zh:`单方面的`},{word:`multilateral`,pos:`adj.`,zh:`多边的`}]},prudent:{word:`prudent`,isCurated:!0,blocks:[{type:`prefix`,text:`pro-`,label:`时间前缀`,detail:`提前、向前`},{type:`root`,text:`vid (ud)`,label:`拉丁语词根`,detail:`看见（providens 缩合）`,origin:`拉丁语`},{type:`suffix`,text:`-ent`,label:`性质形容词`,detail:`表具备该品格的`}],evolution:`由拉丁语 providens（提前看见未来风险）缩合而来 → 深谋远虑、审慎稳健的。`,family:[{word:`prudence`,pos:`n.`,zh:`审慎；远见`},{word:`provide`,pos:`v.`,zh:`预先准备；提供`},{word:`evidence`,pos:`n.`,zh:`清晰可见之物；证据`}]},verdict:{word:`verdict`,isCurated:!0,blocks:[{type:`root`,text:`ver`,label:`拉丁语词根`,detail:`真实无伪（verus）`,origin:`拉丁语`},{type:`root`,text:`dict`,label:`拉丁语词根`,detail:`宣说、判定`,origin:`拉丁语`}],evolution:`道出(dict) + 真相(ver) → 原指陪审团宣布的真实裁断 → 裁决、最终定论。`,family:[{word:`verify`,pos:`v.`,zh:`核实；查证`},{word:`predict`,pos:`v.`,zh:`预先说出；预测`},{word:`contradict`,pos:`v.`,zh:`反驳；矛盾`}]},consolidate:{word:`consolidate`,isCurated:!0,blocks:[{type:`prefix`,text:`con-`,label:`关系前缀`,detail:`共同、聚拢`},{type:`root`,text:`solid`,label:`拉丁语词根`,detail:`坚实整块（solidus）`,origin:`拉丁语`},{type:`suffix`,text:`-ate`,label:`动作词`,detail:`表“使成为……”`}],evolution:`把分散各处聚拢(con-) + 铸成坚实一整块(solid) → 整合（供应链/记忆）、巩固（地位）。`,family:[{word:`solidarity`,pos:`n.`,zh:`团结一致`},{word:`solid`,pos:`adj.`,zh:`坚实的；可靠的`},{word:`consolidation`,pos:`n.`,zh:`整合；巩固`}]},warrant:{word:`warrant`,isCurated:!0,blocks:[{type:`root`,text:`war (guar)`,label:`古法语/拉丁语`,detail:`守护、担保（与 guarantee 同源）`,origin:`古法语/拉丁语`},{type:`suffix`,text:`-ant`,label:`名词/动作源`,detail:`担保者、正当凭证`}],evolution:`原指充当保护与担保的凭证 → 考研高频作动作词：提供充分理由证明合理 → 使……正当、值得。`,family:[{word:`unwarranted`,pos:`adj.`,zh:`缺乏依据的；不必要的`},{word:`warranty`,pos:`n.`,zh:`保修；担保`},{word:`guarantee`,pos:`n./v.`,zh:`保证；担保`}]},dubious:{word:`dubious`,isCurated:!0,blocks:[{type:`root`,text:`du (bi)`,label:`拉丁语词根`,detail:`二、两头摇摆（与 doubt 同源）`,origin:`拉丁语`},{type:`suffix`,text:`-ious`,label:`性质形容词`,detail:`表充满该状态的`}],evolution:`站在岔路口在两种可能(du)之间摇摆不定 → 令人存疑的、靠不住的。`,family:[{word:`doubt`,pos:`n./v.`,zh:`怀疑`},{word:`dual`,pos:`adj.`,zh:`双重的`},{word:`undoubtedly`,pos:`adv.`,zh:`毫无疑问地`}]}},ar=[...tr,...nr],or=(()=>{let e=[];for(let t of ar){let n=new Set;for(let r of[t.root,...t.variants]){let i=r.toLowerCase().trim();i.length>=2&&!n.has(i)&&(n.add(i),e.push({variant:i,root:t}))}}return e.sort((e,t)=>t.variant.length-e.variant.length)})();function sr(e,t=2){let n=[{prefixes:[],rest:e}];if(t<=0||e.length<4)return n;let r=new Set;for(let i of er)if(!r.has(i.form)&&e.startsWith(i.form)&&e.length-i.form.length>=3){r.add(i.form);let a=e.slice(i.form.length);if(n.push({prefixes:[{text:i.form,meta:i}],rest:a}),t>=2&&a.length>=5){let e=new Set;for(let t of er)e.has(t.form)||a.startsWith(t.form)&&a.length-t.form.length>=3&&(e.add(t.form),n.push({prefixes:[{text:i.form,meta:i},{text:t.form,meta:t}],rest:a.slice(t.form.length)}))}}return n}function cr(e,t=2){let n=[{suffixes:[],stem:e}];if(t<=0||e.length<4)return n;for(let r of rr)if(e.endsWith(r.form)&&e.length-r.form.length>=2){let i=e.slice(0,-r.form.length);if(n.push({suffixes:[{text:r.form,meta:r}],stem:i}),t>=2&&i.length>=4)for(let e of rr)i.endsWith(e.form)&&i.length-e.form.length>=2&&n.push({suffixes:[{text:e.form,meta:e},{text:r.form,meta:r}],stem:i.slice(0,-e.form.length)})}return n}function lr(e){let t=e.toLowerCase().replace(/[^a-z]/g,``);if(t.length<3)return null;if(ir[t])return ir[t];let n=sr(t,2),r=null;for(let e of n){let n=cr(e.rest,2);for(let i of n){let n=i.stem;if(!(n.length<2))for(let a of or){let o=a.variant,s=-1;if(n===o||n===o+`e`||n+`e`===o?s=0:o.length>=3&&n.length<=o.length+2&&(n.startsWith(o)||n.endsWith(o))?s=Math.abs(n.length-o.length):o.length>=4&&n.length<=o.length+3&&n.includes(o)&&(s=n.length-o.length),s<0)continue;let c=o.length*14-s*10;s===0&&(c+=22),e.prefixes.length>0&&(c+=8),i.suffixes.length>0&&(c+=8),e.prefixes.length===2&&(c-=3),i.suffixes.length===2&&(c-=2);let l=a.root.family.some(e=>e.word.toLowerCase()===t||t.startsWith(e.word.toLowerCase().slice(0,-1)));l&&(c+=35),o.length===2&&!l&&(s>0||e.prefixes.length===0&&i.suffixes.length===0)&&(c-=40),(!r||c>r.score)&&(r={prefixes:e.prefixes,root:{text:n,meta:a.root},suffixes:i.suffixes,residueChars:s,score:c})}}}if(r&&r.score>=38){let e=[];for(let t of r.prefixes)e.push({type:`prefix`,text:`${t.text}-`,label:`${t.meta.category}前缀`,detail:`${t.meta.meaning}（${t.meta.sense}）`});e.push({type:`root`,text:r.root.text,label:`${r.root.meta.origin}词根 ${r.root.meta.root}`,detail:r.root.meta.imagery,origin:r.root.meta.origin});for(let t of r.suffixes)e.push({type:`suffix`,text:`-${t.text}`,label:t.meta.posResult,detail:t.meta.shift});let n=[];r.prefixes.length>0&&n.push(r.prefixes.map(e=>`${e.text}-（${e.meta.meaning}）`).join(` + `)),n.push(`词根 ${r.root.meta.root}（${r.root.meta.imagery}）`),r.suffixes.length>0&&n.push(r.suffixes.map(e=>`-${e.text}（${e.meta.posResult}）`).join(` + `));let i=`${n.join(` + `)} → ${r.root.meta.evolution}。`,a=r.root.meta.family.filter(e=>e.word.toLowerCase()!==t).slice(0,4);return{word:t,blocks:e,evolution:i,family:a.length>0?a:r.root.meta.family.slice(0,4)}}let i=[],a=t,o=null,s=null;for(let e of er)if(e.form.length>=2&&a.startsWith(e.form)&&a.length-e.form.length>=4){o=e,a=a.slice(e.form.length);break}for(let e of rr)if(e.form.length>=2&&a.endsWith(e.form)&&a.length-e.form.length>=3){s=e,a=a.slice(0,-e.form.length);break}return(o||s)&&a.length>=3?(o&&i.push({type:`prefix`,text:`${o.form}-`,label:`${o.category}前缀`,detail:`${o.meaning}（${o.sense}）`}),i.push({type:`root`,text:a,label:`核心词干`,detail:`承载该词的基本意象与核心语义`}),s&&i.push({type:`suffix`,text:`-${s.form}`,label:s.posResult,detail:s.shift}),{word:t,blocks:i,evolution:`由 ${[o?`${o.form}-（${o.meaning}）`:null,`词干 ${a}`,s?`-${s.form}（${s.shift}）`:null].filter(Boolean).join(` + `)} 组合构成，顺着前后缀的方向与性质转变即可直觉推知词义。`,family:[]}):null}function ur(e,t){let n=new Set,r=[];for(let i of[t||[],e||[]])for(let e of i){let t=e.trim().toLowerCase();if(t&&!n.has(t)&&(n.add(t),r.push(t)),r.length>=5)return r}return r}function dr(){let[e,t]=(0,l.useState)(`reader`),[n,r]=(0,l.useState)(()=>kn()),[i,a]=(0,l.useState)(()=>typeof window<`u`?window.innerWidth>=1180:!0),[o,s]=(0,l.useState)(!1),[c,u]=(0,l.useState)(()=>Fn()),[d,f]=(0,l.useState)(()=>Nn()),[p,m]=(0,l.useState)(()=>jn()),[h,g]=(0,l.useState)(`all`),[_,v]=(0,l.useState)(!1),[y,b]=(0,l.useState)(null),ee=(0,l.useMemo)(()=>new Set(d.map(e=>e.id)),[d]),te=(0,l.useMemo)(()=>{let e=new Map;for(let t of[Yn,d,p,c])for(let n of t)e.has(n.id)||e.set(n.id,n);return[...e.values()]},[d,p,c]),[x,S]=(0,l.useState)(()=>zn()||Yn[0].id),C=(0,l.useMemo)(()=>te.find(e=>e.id===x)||Yn[0],[te,x]),ne=(0,l.useMemo)(()=>C.paragraphs.some(e=>!!e.zh?.trim()),[C]),[w,re]=(0,l.useState)(null),[T,ie]=(0,l.useState)(null),ae=(0,l.useRef)(0),[oe,se]=(0,l.useState)(()=>Ln()),[ce,E]=(0,l.useState)(()=>Vn()),le=(0,l.useCallback)(e=>{E(t=>{let n=e(t);return Hn(n),n})},[]);(0,l.useEffect)(()=>{let e=document.documentElement;n.theme===`night`?e.classList.add(`dark`):e.classList.remove(`dark`),An(n)},[n]),(0,l.useEffect)(()=>{Bn(C.id)},[C.id]);let ue=(0,l.useCallback)(e=>{r(t=>({...t,...e}))},[]),de=(0,l.useCallback)(e=>{let t=++ae.current;if(e.matchedPhrase&&!e.inspectingSingleWord&&e.matchedPhrase){ie({term:e.matchedPhrase.phrase,lemma:e.matchedPhrase.phrase.toLowerCase(),surface:e.surfaceText,isPhrase:!0,phraseEntry:e.matchedPhrase,apiDefinitions:[],simpleSynonyms:e.matchedPhrase.en.split(/[;,]/).map(e=>e.trim()).filter(Boolean).slice(0,4),etymology:null,radarInfo:e.radarInfo,isLoadingApi:!1});return}let n=e.clickedWord.replace(/[’']/g,`'`).replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g,``),r=Lt(n),{entry:i}=Qn(n),a=lr(n)||lr(r);ie({term:i?.word||r||n.toLowerCase(),lemma:r||n.toLowerCase(),surface:n,isPhrase:!1,localEntry:i,apiDefinitions:[],simpleSynonyms:i?.simpleSynonyms||[],etymology:a,radarInfo:e.radarInfo,isLoadingApi:!0}),$n(r||n.toLowerCase()).then(e=>{ae.current===t&&ie(t=>t&&{...t,phonetic:e.phonetic||t.phonetic,audioUrl:e.audioUrl,apiDefinitions:e.definitions,simpleSynonyms:ur(t.localEntry?.simpleSynonyms,e.simpleSynonyms),isLoadingApi:!1,apiOffline:e.offline})})},[]),fe=(0,l.useCallback)(e=>{re(e),de(e)},[de]),pe=(0,l.useCallback)(()=>{if(!w||!w.matchedPhrase)return;let e={...w,inspectingSingleWord:!w.inspectingSingleWord};re(e),de(e)},[w,de]),me=(0,l.useCallback)(e=>{let t=e.trim().split(/\s+/)[0];if(!t)return;let n={paragraphId:w?.paragraphId||``,startTokenIndex:w?.startTokenIndex??-1,endTokenIndex:w?.endTokenIndex??-1,clickedTokenIndex:w?.clickedTokenIndex??-1,surfaceText:t,clickedWord:t,contextSentence:w?.contextSentence||``,inspectingSingleWord:!0};re(n),de(n)},[w,de]),he=(0,l.useCallback)(e=>{e.source===`feed`&&f(t=>{if(t.some(t=>t.id===e.id))return t;let n=[{...e,savedAt:Date.now()},...t];return Pn(n),n}),S(e.id),re(null),ie(null),window.scrollTo({top:0,behavior:`smooth`})},[]),ge=(0,l.useCallback)(async e=>{let t=e??h;v(!0),b(null);let{articles:n,error:r}=await rn(t);v(!1),n.length>0?(u(n),In(n),b(`已拉取 ${n.length} 篇 The Conversation 全文外刊，点开即自动永久保存。`)):r&&b(r)},[h]),_e=(0,l.useCallback)(e=>{g(e),ge(e)},[ge]),ve=(0,l.useCallback)(e=>{f(t=>{let n=t.filter(t=>t.id!==e);return Pn(n),n}),x===e&&S(Yn[0].id)},[x]),ye=(0,l.useCallback)(e=>{m(t=>{let n=[e,...t];return Mn(n),n}),S(e.id),t(`reader`),re(null),ie(null),e.paragraphs.some(e=>!!e.zh?.trim())&&r(e=>({...e,bilingual:!0}))},[]),be=(0,l.useCallback)(e=>{m(t=>{let n=t.filter(t=>t.id!==e);return Mn(n),n}),x===e&&S(Yn[0].id)},[x]),xe=T?.term.toLowerCase()||``,Se=(0,l.useMemo)(()=>!!xe&&oe.some(e=>e.term.toLowerCase()===xe),[oe,xe]),Ce=(0,l.useCallback)(()=>{if(!T||!w)return;let e=T.term.toLowerCase();se(t=>{let n=t.some(t=>t.term.toLowerCase()===e),r;if(n)r=t.filter(t=>t.term.toLowerCase()!==e);else{let e=T.isPhrase&&T.phraseEntry?T.phraseEntry.zh:T.localEntry?.zh||T.apiDefinitions[0]?.definitions[0]?.definition||`（见英英释义与词源拆解）`;r=[{id:`vocab-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,term:T.term,lemma:T.lemma,isPhrase:T.isPhrase,phonetic:T.phonetic,zh:e,secondaryZh:T.localEntry?.secondaryZh,simpleSynonyms:T.simpleSynonyms,etymology:T.etymology,contextSentence:w.contextSentence||T.surface,articleTitle:C.title,savedAt:Date.now(),mastered:!1,reviewCount:0},...t]}return Rn(r),r})},[T,w,C.title]),D=(0,l.useCallback)(e=>{se(t=>{let n=t.map(t=>t.id===e?{...t,mastered:!t.mastered,reviewCount:t.reviewCount+1}:t);return Rn(n),n})},[]),O=(0,l.useCallback)(e=>{se(t=>{let n=t.filter(t=>t.id!==e);return Rn(n),n})},[]),we=(0,l.useMemo)(()=>oe.filter(e=>!e.mastered).length,[oe]);return(0,M.jsxs)(`div`,{className:`min-h-screen flex flex-col`,children:[(0,M.jsx)(wn,{activeTab:e,onTabChange:t,theme:n.theme,onToggleTheme:()=>ue({theme:n.theme===`day`?`night`:`day`}),onOpenImport:()=>s(!0),onToggleSidebar:()=>a(e=>!e),sidebarOpen:i,unmasteredCount:we,totalVocabCount:oe.length,essayCompletedDaysCount:ce.completedDays.length}),e===`reader`?(0,M.jsxs)(`div`,{className:`mx-auto flex w-full max-w-[1480px] flex-1 items-start`,children:[(0,M.jsx)(on,{open:i,onClose:()=>a(!1),curatedArticles:Yn,feedArticles:c,savedFeedArticles:d,importedArticles:p,savedFeedIds:ee,activeArticleId:C.id,activeFeedTopic:h,onSelectArticle:he,onSelectFeedTopic:_e,onRefreshFeed:ge,isFetchingFeed:_,feedNotice:y,onDeleteSavedFeed:ve,onDeleteImported:be,onOpenImport:()=>s(!0)}),(0,M.jsxs)(`main`,{className:`min-w-0 flex-1`,children:[(0,M.jsx)(Cn,{settings:n,hasTranslation:ne,onUpdateSettings:ue}),(0,M.jsx)(Zt,{article:C,settings:n,selection:w,onSelectToken:fe})]}),(0,M.jsx)(cn,{selection:w,result:T,accent:n.accent,onToggleAccent:()=>ue({accent:n.accent===`en-GB`?`en-US`:`en-GB`}),onClose:()=>{re(null),ie(null)},onSwitchPhraseOrWord:pe,onLookupRelatedWord:me,isSaved:Se,onToggleSave:Ce})]}):e===`review`?(0,M.jsx)(`div`,{className:`flex-1`,children:(0,M.jsx)(Kn,{items:oe,accent:n.accent,onToggleMastered:D,onDeleteItem:O,onGoToReader:()=>t(`reader`)})}):(0,M.jsx)(`div`,{className:`flex-1`,children:(0,M.jsx)(yn,{progress:ce,accent:n.accent,onToggleAccent:()=>ue({accent:n.accent===`en-GB`?`en-US`:`en-GB`}),onUpdateProgress:le})}),(0,M.jsx)(xn,{open:o,onClose:()=>s(!1),onImport:ye})]})}(0,u.createRoot)(document.getElementById(`root`)).render((0,M.jsx)(l.StrictMode,{children:(0,M.jsx)(dr,{})}));