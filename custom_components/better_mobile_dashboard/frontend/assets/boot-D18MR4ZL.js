var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}}var S=!1,C=-1,w=5,ee=-1;function T(){return g?!0:!(e.unstable_now()-ee<w)}function te(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&T());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(te)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=te,ne=function(){ie.postMessage(null)}}else ne=function(){_(te,0)};function ae(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=T,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator,h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function te(e){return typeof e==`object`&&!!e&&e.$$typeof===t}var ne=/\/+/g;function re(e,t){return typeof e==`object`&&e&&e.key!=null?function(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}(``+e.key):t.toString(36)}function ie(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ae(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ae(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+re(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ne,`$&/`)+`/`),ae(o,r,i,``,function(e){return e})):o!=null&&(te(o)&&(o=function(e,t){return T(e.type,t,e.props)}(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ne,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+re(a,u),c+=ae(a,r,i,s,o);else if(typeof(u=function(e){return typeof e!=`object`||!e?null:typeof(e=m&&e[m]||e[`@@iterator`])==`function`?e:null}(e))==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+re(a,u++),c+=ae(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ae(ie(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function oe(e,t,n){if(e==null)return e;var r=[],i=0;return ae(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function E(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ce(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,se)}catch(e){se(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function le(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ce(le.bind(null,e))}var ue={map:oe,forEach:function(e,t,n){oe(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return oe(e,function(){t++}),t},toArray:function(e){return oe(e,function(e){return e})||[]},only:function(e){if(!te(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=ue,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=le,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=te,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:E}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ce,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=f();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`),c=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function l(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return function(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}(e,t,null,r)},e.flushSync=function(e){var t=c.T,n=i.p;try{if(c.T=null,i.p=2,e)return e()}finally{c.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=l(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=l(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=l(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},e.useFormStatus=function(){return c.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=u(),n=f(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){for(var t=e,n=t;n&&!n.alternate;)(t=n).flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function o(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function s(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate)!==null&&(t=e.memoizedState),t!==null)return t.dehydrated}return null}function c(e){if(a(e)!==e)throw Error(i(188))}function l(e){var t=e.alternate;if(!t){if((t=a(e))===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var s=o.alternate;if(s===null){if((r=o.return)!==null){n=r;continue}break}if(o.child===s.child){for(s=o.child;s;){if(s===n)return c(o),e;if(s===r)return c(o),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=o,r=s;else{for(var l=!1,u=o.child;u;){if(u===n){l=!0,n=o,r=s;break}if(u===r){l=!0,r=o,n=s;break}u=u.sibling}if(!l){for(u=s.child;u;){if(u===n){l=!0,n=s,r=o;break}if(u===r){l=!0,r=s,n=o;break}u=u.sibling}if(!l)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if((t=d(e))!==null)return t;e=e.sibling}return null}function p(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&p(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function h(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function g(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function _(e){var t=[null,null],n=h(e);return n===null||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function y(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var b=null,x=null;function S(e,t,n){return e===n||e===t&&(b=e,!0)}function C(e,t,n){return e===n?(x=e,!1):e===t&&(x!==null&&(b=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ee(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,te=Symbol.for(`react.element`),ne=Symbol.for(`react.transitional.element`),re=Symbol.for(`react.portal`),ie=Symbol.for(`react.fragment`),ae=Symbol.for(`react.strict_mode`),oe=Symbol.for(`react.profiler`),E=Symbol.for(`react.consumer`),se=Symbol.for(`react.context`),ce=Symbol.for(`react.forward_ref`),le=Symbol.for(`react.suspense`),ue=Symbol.for(`react.suspense_list`),de=Symbol.for(`react.memo`),fe=Symbol.for(`react.lazy`),pe=Symbol.for(`react.activity`),me=Symbol.for(`react.legacy_hidden`),he=Symbol.for(`react.memo_cache_sentinel`),ge=Symbol.for(`react.view_transition`),_e=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:typeof(e=ve&&e[ve]||e[`@@iterator`])==`function`?e:null}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ie:return`Fragment`;case oe:return`Profiler`;case ae:return`StrictMode`;case le:return`Suspense`;case ue:return`SuspenseList`;case pe:return`Activity`;case ge:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case re:return`Portal`;case se:return e.displayName||`Context`;case E:return(e._context.displayName||`Context`)+`.Consumer`;case ce:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``)===``?`ForwardRef`:`ForwardRef(`+e+`)`;case de:return(t=e.displayName||null)===null?xe(e.type)||`Memo`:t;case fe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},we=[],Te=-1;function Ee(e){return{current:e}}function et(e){0>Te||(e.current=we[Te],we[Te]=null,Te--)}function tt(e,t){Te++,we[Te]=e.current,e.current=t}var nt=Ee(null),rt=Ee(null),it=Ee(null),at=Ee(null);function ot(e,t){switch(tt(it,t),tt(rt,e),tt(nt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ab(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ab(t),e=ob(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}et(nt),tt(nt,e)}function st(){et(nt),et(rt),et(it)}function ct(e){var t=e.memoizedState;t!==null&&(v5._currentValue=t.memoizedState,tt(at,e)),t=nt.current;var n=ob(t,e.type);t!==n&&(tt(rt,e),tt(nt,n))}function lt(e){rt.current===e&&(et(nt),et(rt)),at.current===e&&(et(at),v5._currentValue=Ce)}var ut,dt;function ft(e){if(ut===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);ut=t&&t[1]||``,dt=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+ut+e+dt}var pt=!1;function mt(e,t){if(!e||pt)return``;pt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{pt=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ft(n):``}function ht(e,t){switch(e.tag){case 26:case 27:case 5:return ft(e.type);case 16:return ft(`Lazy`);case 13:return e.child!==t&&t!==null?ft(`Suspense Fallback`):ft(`Suspense`);case 19:return ft(`SuspenseList`);case 0:case 15:return mt(e.type,!1);case 11:return mt(e.type.render,!1);case 1:return mt(e.type,!0);case 31:return ft(`Activity`);case 30:return ft(`ViewTransition`);default:return``}}function gt(e){try{var t=``,n=null;do t+=ht(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var _t=Object.prototype.hasOwnProperty,k=t.unstable_scheduleCallback,vt=t.unstable_cancelCallback,yt=t.unstable_shouldYield,bt=t.unstable_requestPaint,xt=t.unstable_now,St=t.unstable_getCurrentPriorityLevel,Ct=t.unstable_ImmediatePriority,wt=t.unstable_UserBlockingPriority,Tt=t.unstable_NormalPriority,Et=t.unstable_LowPriority,en=t.unstable_IdlePriority,tn=t.log,nn=t.unstable_setDisableYieldValue,rn=null,an=null;function on(e){if(typeof tn==`function`&&nn(e),an&&typeof an.setStrictMode==`function`)try{an.setStrictMode(rn,e)}catch{}}var sn=Math.clz32?Math.clz32:function(e){return(e>>>=0)==0?32:31-(cn(e)/ln|0)|0},cn=Math.log,ln=Math.LN2,un=256,dn=262144,fn=4194304;function pn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function mn(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a)===0?o===0?n||(n=r&~e)!==0&&(i=pn(n)):i=pn(o):i=pn(s):(r=s&~a)===0?(o&=s)===0?n||(n=s&~e)!==0&&(i=pn(n)):i=pn(o):i=pn(r),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function hn(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function gn(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-sn(n),i=1<<r;t|=e[r],n&=~i}return t}function _n(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function vn(){var e=fn;return!((fn<<=1)&62914560)&&(fn=4194304),e}function yn(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function xn(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-sn(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&Sn(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function Sn(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-sn(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function Cn(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-sn(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function wn(e,t){var n=t&-t;return((n=n&42?1:Tn(n))&(e.suspendedLanes|t))===0?n:0}function Tn(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function En(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function er(){var e=O.p;return e===0?(e=window.event)===void 0?32:o7(e.type):e}function tr(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var nr=Math.random().toString(36).slice(2),rr=`__reactFiber$`+nr,ir=`__reactProps$`+nr,ar=`__reactContainer$`+nr,or=`__reactEvents$`+nr,sr=`__reactListeners$`+nr,cr=`__reactHandles$`+nr,lr=`__reactResources$`+nr,ur=`__reactMarker$`+nr,dr=`__reactLoad$`+nr;function fr(e){delete e[rr],delete e[ir],delete e[sr],delete e[cr]}function pr(e){var t;if(t=e[rr])return t;for(var n=e.parentNode;n;){if(t=n[ar]||n[rr]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ox(e);e!==null;){if(n=e[rr])return n;e=ox(e)}return t}e=n,n=e.parentNode}return null}function mr(e){if(e=e[rr]||e[ar]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function hr(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function gr(e){var t=e[lr];return t||=e[lr]={hoistableStyles:new Map,hoistableScripts:new Map}}function _r(e){e[ur]=!0}function vr(e){e[dr]=void 0}var yr=new Set,br={};function xr(e,t){Sr(e,t),Sr(e+`Capture`,t)}function Sr(e,t){for(br[e]=t,e=0;e<t.length;e++)yr.add(t[e])}var Cr=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),wr={},Tr={};function Er(e){return _t.call(Tr,e)?!0:_t.call(wr,e)?!1:Cr.test(e)?Tr[e]=!0:(wr[e]=!0,!1)}var A=!1;function ei(){var e=A;return A=!1,e}function ti(e,t,n){if(Er(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function ni(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function ri(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function ii(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function ai(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function oi(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function si(e){if(!e._valueTracker){var t=ai(e)?`checked`:`value`;e._valueTracker=oi(e,t,``+e[t])}}function ci(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=ai(e)?e.checked?`true`:`false`:e.value),(e=r)!==n&&(t.setValue(e),!0)}var li=/[\n"\\]/g;function ui(e){return e.replace(li,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function di(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+ii(t)):e.value!==``+ii(t)&&(e.value=``+ii(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):pi(e,ii(n)):o===`number`&&e.value==t?pi(e,ii(e.value)):pi(e,ii(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+ii(s):e.removeAttribute(`name`)}function fi(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){si(e);return}n=n==null?``:``+ii(n),t=t==null?n:``+ii(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),si(e)}function pi(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function mi(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+ii(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function hi(e,t,n){t!=null&&((t=``+ii(t))!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+ii(n)}function gi(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Se(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}t=n??=``}n=ii(t),e.defaultValue=n,(r=e.textContent)===n&&r!==``&&r!==null&&(e.value=r),si(e)}function _i(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vi=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function yi(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||vi.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function bi(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,A=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(yi(e,a,r),A=!0)}else for(var o in t)t.hasOwnProperty(o)&&yi(e,o,t[o])}function xi(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Si=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Ci=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wi(e){return Ci.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Ti(){}var Ei=null;function ea(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ta=null,na=null;function ra(e){var t=mr(e);if(t&&(e=t.stateNode)){var n=e[ir]||null;switch(e=t.stateNode,t.type){case`input`:if(di(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+ui(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ir]||null;if(!a)throw Error(i(90));di(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&ci(r)}break;case`textarea`:hi(e,n.value,n.defaultValue);break;case`select`:(t=n.value)!=null&&mi(e,!!n.multiple,t,!1)}}}var ia=!1;function aa(e,t,n){if(ia)return e(t,n);ia=!0;try{return e(t)}finally{if(ia=!1,(ta!==null||na!==null)&&(l4(),ta&&(t=ta,e=na,na=ta=null,ra(t),e)))for(t=0;t<e.length;t++)ra(e[t])}}function oa(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ir]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var sa=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,ca=!1;if(sa)try{var la={};Object.defineProperty(la,"passive",{get:function(){ca=!0}}),window.addEventListener(`test`,la,la),window.removeEventListener(`test`,la,la)}catch{ca=!1}var ua=null,da=null,fa=null;function pa(){if(fa)return fa;var e,t=da,n=t.length,r,i=`value`in ua?ua.value:ua.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return fa=i.slice(e,1<r?1-r:void 0)}function ma(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode)===0&&t===13&&(e=13):e=t,e===10&&(e=13),32<=e||e===13?e:0}function j(){return!0}function ha(){return!1}function ga(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?j:ha,this.isPropagationStopped=ha,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=j)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=j)},persist:function(){},isPersistent:j}),t}var _a={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},va=ga(_a),ya=T({},_a,{view:0,detail:0}),M=ga(ya),ba,xa,Sa,Ca=T({},ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:io,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Sa&&(Sa&&e.type===`mousemove`?(ba=e.screenX-Sa.screenX,xa=e.screenY-Sa.screenY):xa=ba=0,Sa=e),ba)},movementY:function(e){return`movementY`in e?e.movementY:xa}}),wa=ga(Ca),Ta=ga(T({},Ca,{dataTransfer:0})),N=ga(T({},ya,{relatedTarget:0})),Ea=ga(T({},_a,{animationName:0,elapsedTime:0,pseudoElement:0})),eo=ga(T({},_a,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),to=ga(T({},_a,{data:0})),P={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},no={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ro={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function F(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ro[e])?!!t[e]:!1}function io(){return F}var I=ga(T({},ya,{key:function(e){if(e.key){var t=P[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=ma(e))===13?`Enter`:String.fromCharCode(e):e.type===`keydown`||e.type===`keyup`?no[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:io,charCode:function(e){return e.type===`keypress`?ma(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?ma(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),ao=ga(T({},Ca,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),oo=ga(T({},_a,{submitter:0})),L=ga(T({},ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:io})),so=ga(T({},_a,{propertyName:0,elapsedTime:0,pseudoElement:0})),co=ga(T({},Ca,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),lo=ga(T({},_a,{newState:0,oldState:0,source:0})),uo=[9,13,27,32],fo=sa&&`CompositionEvent`in window,po=null;sa&&`documentMode`in document&&(po=document.documentMode);var mo=sa&&`TextEvent`in window&&!po,ho=sa&&(!fo||po&&8<po&&11>=po),go=` `,R=!1;function _o(e,t){switch(e){case`keyup`:return uo.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function vo(e){return typeof(e=e.detail)==`object`&&`data`in e?e.data:null}var yo=!1;function bo(e,t){switch(e){case`compositionend`:return vo(t);case`keypress`:return t.which===32?(R=!0,go):null;case`textInput`:return(e=t.data)===go&&R?null:e;default:return null}}function xo(e,t){if(yo)return e===`compositionend`||!fo&&_o(e,t)?(e=pa(),fa=da=ua=null,yo=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ho&&t.locale!==`ko`?null:t.data;default:return null}}var So={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Co(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!So[e.type]:t===`textarea`}function wo(e,t,n,r){ta?na?na.push(r):na=[r]:ta=r,t=h6(t,`onChange`),0<t.length&&(n=new va(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var To=null,Eo=null;function es(e){c6(e,0)}function ts(e){if(ci(hr(e)))return e}function ns(e,t){if(e===`change`)return t}var rs=!1;if(sa){var is;if(sa){var as=`oninput`in document;if(!as){var os=document.createElement(`div`);os.setAttribute(`oninput`,`return;`),as=typeof os.oninput==`function`}is=as}else is=!1;rs=is&&(!document.documentMode||9<document.documentMode)}function ss(){To&&(To.detachEvent(`onpropertychange`,cs),Eo=To=null)}function cs(e){if(e.propertyName===`value`&&ts(Eo)){var t=[];wo(t,Eo,e,ea(e)),aa(es,t)}}function ls(e,t,n){e===`focusin`?(ss(),To=t,Eo=n,To.attachEvent(`onpropertychange`,cs)):e===`focusout`&&ss()}function us(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return ts(Eo)}function ds(e,t){if(e===`click`)return ts(t)}function fs(e,t){if(e===`input`||e===`change`)return ts(t)}var ps=typeof Object.is==`function`?Object.is:function(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t};function ms(e,t){if(ps(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_t.call(t,i)||!ps(e[i],t[i]))return!1}return!0}function hs(e){if((e||=typeof document<`u`?document:void 0)===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function gs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function z(e,t){var n=gs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=gs(n)}}function _s(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?_s(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function vs(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=hs(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=hs(e.document)}return t}function ys(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var bs=sa&&`documentMode`in document&&11>=document.documentMode,xs=null,Ss=null,Cs=null,ws=!1;function Ts(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ws||xs==null||xs!==hs(r)||(r=xs,`selectionStart`in r&&ys(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Cs&&ms(Cs,r)||(Cs=r,r=h6(Ss,`onSelect`),0<r.length&&(t=new va(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=xs)))}function Es(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ec={animationend:Es(`Animation`,`AnimationEnd`),animationiteration:Es(`Animation`,`AnimationIteration`),animationstart:Es(`Animation`,`AnimationStart`),transitionrun:Es(`Transition`,`TransitionRun`),transitionstart:Es(`Transition`,`TransitionStart`),transitioncancel:Es(`Transition`,`TransitionCancel`),transitionend:Es(`Transition`,`TransitionEnd`)},tc={},nc={};sa&&(nc=document.createElement(`div`).style,`AnimationEvent`in window||(delete ec.animationend.animation,delete ec.animationiteration.animation,delete ec.animationstart.animation),`TransitionEvent`in window||delete ec.transitionend.transition);function rc(e){if(tc[e])return tc[e];if(!ec[e])return e;var t=ec[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nc)return tc[e]=t[n];return e}var ic=rc(`animationend`),ac=rc(`animationiteration`),oc=rc(`animationstart`),sc=rc(`transitionrun`),cc=rc(`transitionstart`),lc=rc(`transitioncancel`),uc=rc(`transitionend`),dc=new Map,fc=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);fc.push(`scrollEnd`);function pc(e,t){dc.set(e,t),xr(t,[e])}var mc=0;function hc(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=_2.identifierPrefix;var n=mc++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function gc(e){if(e==null||typeof e==`string`)return e;var t=null,n=T2;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function _c(e,t){return e=gc(e),(t=gc(t))==null?e===`auto`?null:e:t===`auto`?null:t}var vc=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},yc=[],bc=0,xc=0;function Sc(){for(var e=bc,t=xc=bc=0;t<e;){var n=yc[t];yc[t++]=null;var r=yc[t];yc[t++]=null;var i=yc[t];yc[t++]=null;var a=yc[t];if(yc[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ec(n,i,a)}}function Cc(e,t,n,r){yc[bc++]=e,yc[bc++]=t,yc[bc++]=n,yc[bc++]=r,xc|=r,e.lanes|=r,(e=e.alternate)!==null&&(e.lanes|=r)}function wc(e,t,n,r){return Cc(e,t,n,r),el(e)}function Tc(e,t){return Cc(e,null,null,t),el(e)}function Ec(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,(r=a.alternate)!==null&&(r.childLanes|=n),a.tag===22&&((e=a.stateNode)===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-sn(n),e=a.hiddenUpdates,(r=e[i])===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function el(e){if(50<E2)throw E2=0,e4=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var tl={};function nl(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rl(e,t,n,r){return new nl(e,t,n,r)}function il(e){return!(!(e=e.prototype)||!e.isReactComponent)}function al(e,t){var n=e.alternate;return n===null?(n=rl(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ol(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function sl(e,t,n,r,a,o){var s=0;if(typeof(r=e)==`function`)il(r)&&(s=1);else if(typeof r==`string`)s=i5(e,n,nt.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case pe:return e=rl(31,n,t,a),e.elementType=pe,e.lanes=o,e;case ie:return cl(n.children,a,o,t);case ae:s=8,a|=24;break;case oe:return e=rl(12,n,t,a|2),e.elementType=oe,e.lanes=o,e;case le:return e=rl(13,n,t,a),e.elementType=le,e.lanes=o,e;case ue:return e=rl(19,n,t,a),e.elementType=ue,e.lanes=o,e;case me:case ge:return e=a|32,e=rl(30,n,t,e),e.elementType=ge,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case se:s=10;break e;case E:s=9;break e;case ce:s=11;break e;case de:s=14;break e;case fe:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=rl(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function cl(e,t,n,r){return e=rl(7,e,r,t),e.lanes=n,e}function B(e,t,n){return e=rl(6,e,null,t),e.lanes=n,e}function ll(e){var t=rl(18,null,null,0);return t.stateNode=e,t}function ul(e,t,n){return t=rl(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var dl=new WeakMap;function fl(e,t){if(typeof e==`object`&&e){var n=dl.get(e);return n===void 0?(t={value:e,source:t,stack:gt(t)},dl.set(e,t),t):n}return{value:e,source:t,stack:gt(t)}}var pl=[],ml=0,hl=null,gl=0,_l=[],vl=0,yl=null,bl=1,xl=``;function Sl(e,t){pl[ml++]=gl,pl[ml++]=hl,hl=e,gl=t}function Cl(e,t,n){_l[vl++]=bl,_l[vl++]=xl,_l[vl++]=yl,yl=e;var r=bl;e=xl;var i=32-sn(r)-1;r&=~(1<<i),n+=1;var a=32-sn(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,bl=1<<32-sn(t)+i|n<<i|r,xl=a+e}else bl=1<<a|n<<i|r,xl=e}function wl(e){e.return!==null&&(Sl(e,1),Cl(e,1,0))}function Tl(e){for(;e===hl;)hl=pl[--ml],pl[ml]=null,gl=pl[--ml],pl[ml]=null;for(;e===yl;)yl=_l[--vl],_l[vl]=null,xl=_l[--vl],_l[vl]=null,bl=_l[--vl],_l[vl]=null}function El(e,t){_l[vl++]=bl,_l[vl++]=xl,_l[vl++]=yl,bl=t.id,xl=t.overflow,yl=e}var eu=null,tu=null,V=!1,nu=null,ru=!1,iu=Error(i(519));function H(e){throw uu(fl(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),iu}function au(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[rr]=e,t[ir]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<o6.length;n++)Q(o6[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),fi(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),gi(t,r.value,r.defaultValue,r.children)}typeof(n=r.children)!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||x6(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Ti),t=!0):t=!1,t||H(e,!0)}function ou(e){for(eu=e.return;eu;)switch(eu.tag){case 5:case 31:case 13:ru=!1;return;case 27:case 3:ru=!0;return;default:eu=eu.return}}function su(e){if(e!==eu)return!1;if(!V)return ou(e),V=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||cb(e.type,e.memoizedProps)),n=!n),n&&tu&&H(e),ou(e),t===13){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));tu=ax(e)}else if(t===31){if(e=e.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(317));tu=ax(e)}else t===27?(t=tu,gb(e.type)?(e=ix,ix=null,tu=e):tu=t):tu=eu?rx(e.stateNode.nextSibling):null;return!0}function cu(){tu=eu=null,V=!1}function lu(){var e=nu;return e!==null&&(l2===null?l2=e:l2.push.apply(l2,e),nu=null),e}function uu(e){nu===null?nu=[e]:nu.push(e)}var du=Ee(null),fu=null,pu=null;function mu(e,t,n){tt(du,t._currentValue),t._currentValue=n}function hu(e){e._currentValue=du.current,et(du)}function gu(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function _u(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,(c=o.alternate)!==null&&(c.lanes|=n),gu(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if((s=a.return)===null)throw Error(i(341));s.lanes|=n,(o=s.alternate)!==null&&(o.lanes|=n),gu(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,(s=a.alternate)!==null&&(s.lanes|=n),gu(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if((a=s.sibling)!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function vu(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if((s=s.memoizedProps)!==null){var c=a.type;ps(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===at.current){if((s=a.alternate)===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[v5]:e.push(v5))}a=a.return}return e!==null&&_u(t,e,n,r),t.flags|=262144,e!==null}function yu(e){for(e=e.firstContext;e!==null;){if(!ps(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function bu(e){fu=e,pu=null,(e=e.dependencies)!==null&&(e.firstContext=null)}function U(e){return Su(fu,e)}function xu(e,t){return fu===null&&bu(e),Su(e,t)}function Su(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},pu===null){if(e===null)throw Error(i(308));pu=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else pu=pu.next=t;return n}var Cu=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},wu=t.unstable_scheduleCallback,Tu=t.unstable_NormalPriority,W={$$typeof:se,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Eu(){return{controller:new Cu,data:new Map,refCount:0}}function ed(e){e.refCount--,e.refCount===0&&wu(Tu,function(){e.controller.abort()})}function td(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var nd=null,rd=null,id=0,ad=0,od=null;function sd(e,t){if(rd===null){var n=rd=[];id=0,ad=t6(),od={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return id++,t.then(cd,cd),t}function cd(){if(--id===0&&(nd=null,rd!==null)){od!==null&&(od.status=`fulfilled`);var e=rd;rd=null,ad=0,od=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ld(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ud=D.S;D.S=function(e,t){if(f2=xt(),typeof t==`object`&&t&&typeof t.then==`function`&&sd(e,t),nd!==null)for(var n=h3;n!==null;)td(n,nd),n=n.next;if((n=e.types)!==null){for(var r=h3;r!==null;)td(r,n),r=r.next;if(ad!==0){(r=nd)===null&&(r=nd=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}ud!==null&&ud(e,t)};var dd=Ee(null);function fd(){var e=dd.current;return e===null?Sy.pooledCache:e}function pd(e,t){t===null?tt(dd,dd.current):tt(dd,t.pool)}function md(){var e=fd();return e===null?null:{parent:W._currentValue,pool:e}}var hd=Error(i(460)),gd=Error(i(474)),_d=Error(i(542)),vd={then:function(){}};function yd(e){return(e=e.status)===`fulfilled`||e===`rejected`}function bd(e,t,n){switch((n=e[n])===void 0?e.push(t):n!==t&&(t.then(Ti,Ti),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Cd(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Ti,Ti);else{if((e=Sy)!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Cd(e),e}throw G=t,hd}}function xd(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(G=e,hd):e}}var G=null;function Sd(){if(G===null)throw Error(i(459));var e=G;return G=null,e}function Cd(e){if(e===hd||e===_d)throw Error(i(483))}var wd=null,Td=0;function Ed(e){var t=Td;return Td+=1,wd===null&&(wd=[]),bd(wd,e,t)}function ef(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function tf(e,t){throw t.$$typeof===te?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function nf(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=al(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate)===null?(t.flags|=0x8000002,n):(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=B(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ie?(e=d(e,t,n.props.children,r,n.key),ef(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===fe&&xd(i)===t.type)?(t=a(t,n.props),ef(t,n),t.return=e,t):(t=sl(n.type,n.key,n.props,null,e.mode,r),ef(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=ul(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=cl(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=B(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ne:return n=sl(t.type,t.key,t.props,null,e.mode,n),ef(n,t),n.return=e,n;case re:return t=ul(t,e.mode,n),t.return=e,t;case fe:return t=xd(t),f(e,t,n)}if(Se(t)||ye(t))return t=cl(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ed(t),n);if(t.$$typeof===se)return f(e,xu(e,t),n);tf(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ne:return n.key===i?l(e,t,n,r):null;case re:return n.key===i?u(e,t,n,r):null;case fe:return n=xd(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ed(n),r);if(n.$$typeof===se)return p(e,t,xu(e,n),r);tf(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ne:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case re:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case fe:return r=xd(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ed(r),i);if(r.$$typeof===se)return m(e,t,n,xu(t,r),i);tf(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),V&&Sl(i,h),l;if(d===null){for(;h<s.length;h++)(d=f(i,s[h],c))!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return V&&Sl(i,h),l}for(d=r(d);h<s.length;h++)(g=m(d,i,h,s[h],c))!==null&&(e&&(_=g.alternate)!==null&&d.delete(_.key===null?h:_.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),V&&Sl(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),V&&Sl(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())(v=f(a,v.value,l))!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return V&&Sl(a,g),u}for(h=r(h);!v.done;g++,v=c.next())(v=m(h,a,g,v.value,l))!==null&&(e&&(_=v.alternate)!==null&&h.delete(_.key===null?g:_.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),V&&Sl(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ie&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ne:e:{for(var l=o.key;r!==null;){if(r.key===l){if((l=o.type)===ie){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),ef(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===fe&&xd(l)===r.type){n(e,r.sibling),c=a(r,o.props),ef(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ie?(c=cl(o.props.children,e.mode,c,o.key),ef(c,o),c.return=e,e=c):(c=sl(o.type,o.key,o.props,null,e.mode,c),ef(c,o),c.return=e,e=c)}return s(e);case re:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=ul(o,e.mode,c),c.return=e,e=c}return s(e);case fe:return o=xd(o),_(e,r,o,c)}if(Se(o))return h(e,r,o,c);if(ye(o)){if(typeof(l=ye(o))!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,Ed(o),c);if(o.$$typeof===se)return _(e,r,xu(e,o),c);tf(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=B(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Td=0;var i=_(e,t,n,r);return wd=null,i}catch(t){if(t===hd||t===_d)throw t;var a=rl(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var rf=nf(!0),af=nf(!1),of=!1;function sf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function lf(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function uf(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,J&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=el(e),Ec(e,null,n),t}return Cc(e,r,t,n),el(e)}function df(e,t,n){if((t=t.updateQueue)!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}function ff(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if((n=n.firstBaseUpdate)!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else(e=n.lastBaseUpdate)===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var pf=!1;function mf(){if(pf){var e=od;if(e!==null)throw e}}function hf(e,t,n,r){pf=!1;var i=e.updateQueue;of=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,(s=u.lastBaseUpdate)!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(X&f)===f:(r&f)===f){f!==0&&f===ad&&(pf=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(typeof(m=h.payload)==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,(f=typeof m==`function`?m.call(g,d,f):m)==null)break e;d=T({},d,f);break e;case 2:of=!0}}(f=s.callback)!==null&&(e.flags|=64,p&&(e.flags|=8192),(p=i.callbacks)===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if((s=s.next)===null){if((s=i.shared.pending)===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),r2|=o,e.lanes=o,e.memoizedState=d}}function gf(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function _f(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)gf(n[e],t)}var vf=Ee(null),yf=Ee(0);function bf(e,t){e=t2,tt(yf,e),tt(vf,t),t2=e|t.baseLanes}function xf(){tt(yf,t2),tt(vf,vf.current)}function Sf(){t2=yf.current,et(vf),et(yf)}var Cf=Ee(null),wf=null;function Tf(e){var t=e.alternate;tt(rp,rp.current&1),tt(Cf,e),wf===null&&(t===null||vf.current!==null||t.memoizedState!==null)&&(wf=e)}function Ef(e){tt(rp,rp.current),tt(Cf,e),wf===null&&(wf=e)}function ep(e){e.tag===22?(tt(rp,rp.current),tt(Cf,e),wf===null&&(wf=e)):tp()}function tp(){tt(rp,rp.current),tt(Cf,Cf.current)}function np(e){et(Cf),wf===e&&(wf=null),et(rp)}var rp=Ee(0);function ip(e,t){tt(Cf,Cf.current),tt(rp,t)}function ap(e){et(rp),et(Cf),wf===e&&(wf=null)}function op(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&((n=n.dehydrated)===null||ex(n)||tx(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var sp=0,K=null,cp=null,lp=null,up=!1,dp=!1,fp=!1,pp=0,mp=0,hp=null,gp=0;function _p(){throw Error(i(321))}function vp(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ps(e[n],t[n]))return!1;return!0}function yp(e,t,n,r,i,a){return sp=a,K=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?lg:ug,fp=!1,a=n(r,i),fp=!1,dp&&(a=xp(t,n,r,i)),bp(e),a}function bp(e){D.H=cg;var t=cp!==null&&cp.next!==null;if(sp=0,lp=cp=K=null,up=!1,mp=0,hp=null,t)throw Error(i(300));e===null||e_||(e=e.dependencies)!==null&&yu(e)&&(e_=!0)}function xp(e,t,n,r){K=e;var a=0;do{if(dp&&(hp=null),mp=0,dp=!1,25<=a)throw Error(i(301));if(a+=1,lp=cp=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=dg,o=t(n,r)}while(dp);return o}function Sp(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?nm(t):t,e=e.useState()[0],(cp===null?null:cp.memoizedState)!==e&&(K.flags|=1024),t}function Cp(){var e=pp!==0;return pp=0,e}function wp(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Tp(e){if(up){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}up=!1}sp=0,lp=cp=K=null,dp=!1,mp=pp=0,hp=null}function Ep(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return lp===null?K.memoizedState=lp=e:lp=lp.next=e,lp}function em(){if(cp===null){var e=K.alternate;e=e===null?null:e.memoizedState}else e=cp.next;var t=lp===null?K.memoizedState:lp.next;if(t!==null)lp=t,cp=e;else{if(e===null)throw K.alternate===null?Error(i(467)):Error(i(310));cp=e,e={memoizedState:cp.memoizedState,baseState:cp.baseState,baseQueue:cp.baseQueue,queue:cp.queue,next:null},lp===null?K.memoizedState=lp=e:lp=lp.next=e}return lp}function tm(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function nm(e){var t=mp;return mp+=1,hp===null&&(hp=[]),e=bd(hp,e,t),t=K,(lp===null?t.memoizedState:lp.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?lg:ug),e}function rm(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return nm(e);if(e.$$typeof===_e)return;if(e.$$typeof===se)return U(e)}throw Error(i(438,String(e)))}function im(e){var t=null,n=K.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=K.alternate;r!==null&&(r=r.updateQueue)!==null&&(r=r.memoCache)!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})}if(t??={data:[],index:0},n===null&&(n=tm(),K.updateQueue=n),n.memoCache=t,(n=t.data[t.index])===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=he;return t.index++,n}function am(e,t){return typeof t==`function`?t(e):t}function om(e){return sm(em(),cp,e)}function sm(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(sp&f)===f:(X&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ad&&(d=!0);else if((sp&p)===p){u=u.next,p===ad&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,K.lanes|=p,r2|=p;f=u.action,fp&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,K.lanes|=f,r2|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!ps(o,e.memoizedState)&&(e_=!0,d&&(n=od)!==null))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function cm(e){var t=em(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);ps(o,t.memoizedState)||(e_=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function lm(e,t,n){var r=K,a=em(),o=V;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!ps((cp||a).memoizedState,n);if(s&&(a.memoizedState=n,e_=!0),a=a.queue,sh(fm.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||lp!==null&&!!(lp.memoizedState.tag&1),nh(e?9:8,{destroy:void 0},dm.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Sy===null)throw Error(i(349));o||sp&127||um(r,t,n)}return n}function um(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},(t=K.updateQueue)===null?(t=tm(),K.updateQueue=t,t.stores=[e]):(n=t.stores)===null?t.stores=[e]:n.push(e)}function dm(e,t,n,r){t.value=n,t.getSnapshot=r,pm(t)&&mm(e)}function fm(e,t,n){return n(function(){pm(t)&&mm(e)})}function pm(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ps(e,n)}catch{return!0}}function mm(e){var t=Tc(e,2);t!==null&&i4(t,e,2)}function hm(e){var t=Ep();if(typeof e==`function`){var n=e;if(e=n(),fp){on(!0);try{n()}finally{on(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:am,lastRenderedState:e},t}function gm(e,t,n,r){return e.baseState=n,sm(e,cp,typeof r==`function`?r:am)}function _m(e,t,n,r,a){if(ag(e))throw Error(i(485));if((e=t.action)!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),(n=t.pending)===null?(o.next=t.pending=o,vm(t,o)):(o.next=n.next,t.pending=n.next=o)}}function vm(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),ym(e,t,s)}catch(n){xm(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),ym(e,t,a)}catch(n){xm(e,t,n)}}function ym(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){bm(e,t,n)},function(n){return xm(e,t,n)}):bm(e,t,n)}function bm(e,t,n){t.status=`fulfilled`,t.value=n,Sm(t),e.state=n,(t=e.pending)!==null&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,vm(e,n)))}function xm(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,Sm(t),t=t.next;while(t!==r)}e.action=null}function Sm(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Cm(e,t){return t}function wm(e,t){if(V){var n=Sy.formState;if(n!==null){e:{var r=K;if(V){if(tu){t:{for(var i=tu,a=ru;i.nodeType!==8;)if(!a||(i=rx(i.nextSibling))===null){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){tu=rx(i.nextSibling),r=i.data===`F!`;break e}}H(r)}r=!1}r&&(t=n[0])}}return n=Ep(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cm,lastRenderedState:t},n.queue=r,n=ng.bind(null,K,r),r.dispatch=n,r=hm(!1),a=ig.bind(null,K,!1,r.queue),r=Ep(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=_m.bind(null,K,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Tm(e){return Em(em(),cp,e)}function Em(e,t,n){if(t=sm(e,t,Cm)[0],e=om(am)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=nm(t)}catch(e){throw e===hd?_d:e}else r=t;t=em();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(K.flags|=2048,nh(9,{destroy:void 0},eh.bind(null,i,n),null)),[r,a,e]}function eh(e,t){e.action=t}function th(e){var t=em(),n=cp;if(n!==null)return Em(t,n,e);em(),t=t.memoizedState,n=em();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function nh(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},(t=K.updateQueue)===null&&(t=tm(),K.updateQueue=t),(n=t.lastEffect)===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function rh(){return em().memoizedState}function ih(e,t,n,r){var i=Ep();K.flags|=e,i.memoizedState=nh(1|t,{destroy:void 0},n,r===void 0?null:r)}function ah(e,t,n,r){var i=em();r=r===void 0?null:r;var a=i.memoizedState.inst;cp!==null&&r!==null&&vp(r,cp.memoizedState.deps)?i.memoizedState=nh(t,a,n,r):(K.flags|=e,i.memoizedState=nh(1|t,a,n,r))}function oh(e,t){ih(8390656,8,e,t)}function sh(e,t){ah(2048,8,e,t)}function ch(e){K.flags|=4;var t=K.updateQueue;if(t===null)t=tm(),K.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function lh(e){var t=em().memoizedState;return ch({ref:t,nextImpl:e}),function(){if(J&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function uh(e,t){return ah(4,2,e,t)}function dh(e,t){return ah(4,4,e,t)}function fh(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ph(e,t,n){n=n==null?null:n.concat([e]),ah(4,4,fh.bind(null,t,e),n)}function mh(){}function hh(e,t){var n=em();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&vp(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function gh(e,t){var n=em();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&vp(t,r[1]))return r[0];if(r=e(),fp){on(!0);try{e()}finally{on(!1)}}return n.memoizedState=[r,t],r}function _h(e,t,n){return n===void 0||sp&0x40000000&&!(X&261930)?e.memoizedState=t:(e.memoizedState=n,e=n4(),K.lanes|=e,r2|=e,n)}function vh(e,t,n,r){return ps(n,t)?n:vf.current===null?!(sp&106)||sp&0x40000000&&!(X&261930)?(e_=!0,e.memoizedState=n):(e=n4(),K.lanes|=e,r2|=e,t):(e=_h(e,n,r),ps(e,t)||(e_=!0),e)}function yh(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,ig(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?rg(e,t,ld(c,r),t4(e)):rg(e,t,r,t4(e))}catch(n){rg(e,t,{then:function(){},status:`rejected`,reason:n},t4())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function bh(){}function xh(e,t,n,r){if(e.tag!==5)throw Error(i(476));yh(e,Sh(e).queue,t,Ce,n===null?bh:function(){return Ch(e),n(r)})}function Sh(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:am,lastRenderedState:Ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:am,lastRenderedState:n},next:null},e.memoizedState=t,(e=e.alternate)!==null&&(e.memoizedState=t),t}function Ch(e){var t=Sh(e);t.next===null&&(t=e.alternate.memoizedState),rg(e,t.next.queue,{},t4())}function wh(){return U(v5)}function Th(){return em().memoizedState}function Eh(){return em().memoizedState}function eg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=t4();e=lf(n);var r=uf(t,e,n);r!==null&&(i4(r,t,n),df(r,t,n)),t={cache:Eu()},e.payload=t;return}t=t.return}}function tg(e,t,n){var r=t4();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ag(e)?og(t,n):(n=wc(e,t,n,r))!==null&&(i4(n,e,r),sg(n,t,r))}function ng(e,t,n){rg(e,t,n,t4())}function rg(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ag(e))og(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer)!==null)try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,ps(s,o))return Cc(e,t,i,0),Sy===null&&Sc(),!1}catch{}if((n=wc(e,t,i,r))!==null)return i4(n,e,r),sg(n,t,r),!0}return!1}function ig(e,t,n,r){if(r={lane:2,revertLane:t6(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ag(e)){if(t)throw Error(i(479))}else(t=wc(e,n,r,2))!==null&&i4(t,e,2)}function ag(e){var t=e.alternate;return e===K||t!==null&&t===K}function og(e,t){dp=up=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function sg(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Cn(e,n)}}var cg={readContext:U,use:rm,useCallback:_p,useContext:_p,useEffect:_p,useImperativeHandle:_p,useLayoutEffect:_p,useInsertionEffect:_p,useMemo:_p,useReducer:_p,useRef:_p,useState:_p,useDebugValue:_p,useDeferredValue:_p,useTransition:_p,useSyncExternalStore:_p,useId:_p,useHostTransitionStatus:_p,useFormState:_p,useActionState:_p,useOptimistic:_p,useMemoCache:_p,useCacheRefresh:_p,useEffectEvent:_p},lg={readContext:U,use:rm,useCallback:function(e,t){return Ep().memoizedState=[e,t===void 0?null:t],e},useContext:U,useEffect:oh,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ih(4194308,4,fh.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ih(4194308,4,e,t)},useInsertionEffect:function(e,t){ih(4,2,e,t)},useMemo:function(e,t){var n=Ep();t=t===void 0?null:t;var r=e();if(fp){on(!0);try{e()}finally{on(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ep();if(n!==void 0){var i=n(t);if(fp){on(!0);try{n(t)}finally{on(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=tg.bind(null,K,e),[r.memoizedState,e]},useRef:function(e){var t=Ep();return e={current:e},t.memoizedState=e},useState:function(e){e=hm(e);var t=e.queue,n=ng.bind(null,K,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:mh,useDeferredValue:function(e,t){return _h(Ep(),e,t)},useTransition:function(){var e=hm(!1);return e=yh.bind(null,K,e.queue,!0,!1),Ep().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=K,a=Ep();if(V){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Sy===null)throw Error(i(349));X&127||um(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,oh(fm.bind(null,r,o,e),[e]),r.flags|=2048,nh(9,{destroy:void 0},dm.bind(null,r,o,n,t),null),n},useId:function(){var e=Ep(),t=Sy.identifierPrefix;if(V){var n=xl,r=bl;n=(r&~(1<<32-sn(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=pp++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=gp++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:wh,useFormState:wm,useActionState:wm,useOptimistic:function(e){var t=Ep();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ig.bind(null,K,!0,n),n.dispatch=t,[e,t]},useMemoCache:im,useCacheRefresh:function(){return Ep().memoizedState=eg.bind(null,K)},useEffectEvent:function(e){var t=Ep(),n={impl:e};return t.memoizedState=n,function(){if(J&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},ug={readContext:U,use:rm,useCallback:hh,useContext:U,useEffect:sh,useImperativeHandle:ph,useInsertionEffect:uh,useLayoutEffect:dh,useMemo:gh,useReducer:om,useRef:rh,useState:function(){return om(am)},useDebugValue:mh,useDeferredValue:function(e,t){return vh(em(),cp.memoizedState,e,t)},useTransition:function(){var e=om(am)[0],t=em().memoizedState;return[typeof e==`boolean`?e:nm(e),t]},useSyncExternalStore:lm,useId:Th,useHostTransitionStatus:wh,useFormState:Tm,useActionState:Tm,useOptimistic:function(e,t){return gm(em(),cp,e,t)},useMemoCache:im,useCacheRefresh:Eh,useEffectEvent:lh},dg={readContext:U,use:rm,useCallback:hh,useContext:U,useEffect:sh,useImperativeHandle:ph,useInsertionEffect:uh,useLayoutEffect:dh,useMemo:gh,useReducer:cm,useRef:rh,useState:function(){return cm(am)},useDebugValue:mh,useDeferredValue:function(e,t){var n=em();return cp===null?_h(n,e,t):vh(n,cp.memoizedState,e,t)},useTransition:function(){var e=cm(am)[0],t=em().memoizedState;return[typeof e==`boolean`?e:nm(e),t]},useSyncExternalStore:lm,useId:Th,useHostTransitionStatus:wh,useFormState:th,useActionState:th,useOptimistic:function(e,t){var n=em();return cp===null?(n.baseState=e,[e,n.queue.dispatch]):gm(n,cp,e,t)},useMemoCache:im,useCacheRefresh:Eh,useEffectEvent:lh};function fg(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var pg={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=t4(),i=lf(r);i.payload=t,n!=null&&(i.callback=n),(t=uf(e,i,r))!==null&&(i4(t,e,r),df(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=t4(),i=lf(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),(t=uf(e,i,r))!==null&&(i4(t,e,r),df(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=t4(),r=lf(n);r.tag=2,t!=null&&(r.callback=t),(t=uf(e,r,n))!==null&&(i4(t,e,n),df(t,e,n))}};function mg(e,t,n,r,i,a,o){return typeof(e=e.stateNode).shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!ms(n,r)||!ms(i,a):!0}function hg(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&pg.enqueueReplaceState(t,t.state,null)}function gg(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function _g(e){vc(e)}function vg(e){console.error(e)}function yg(e){vc(e)}function bg(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function xg(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Sg(e,t,n){return n=lf(n),n.tag=3,n.payload={element:null},n.callback=function(){bg(e,t)},n}function Cg(e){return e=lf(e),e.tag=3,e}function wg(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){xg(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){xg(t,n,r),typeof i!=`function`&&(h2===null?h2=new Set([this]):h2.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Tg(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if((t=n.alternate)!==null&&vu(t,n,a,!0),(n=Cf.current)!==null){switch(n.tag){case 31:case 13:case 19:return wf===null?g4():n.alternate===null&&n2===0&&(n2=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===vd?n.flags|=16384:((t=n.updateQueue)===null?n.updateQueue=new Set([r]):t.add(r),u3(e,r,a)),!1;case 22:return n.flags|=65536,r===vd?n.flags|=16384:((t=n.updateQueue)===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue)===null?t.retryQueue=new Set([r]):n.add(r),u3(e,r,a)),!1}throw Error(i(435,n.tag))}return u3(e,r,a),g4(),!1}if(V)return(t=Cf.current)===null?(r!==iu&&(t=Error(i(423),{cause:r}),uu(fl(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=fl(r,n),a=Sg(e.stateNode,r,a),ff(e,a),n2!==4&&(n2=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==iu&&(e=Error(i(422),{cause:r}),uu(fl(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=fl(o,n),c2===null?c2=[o]:c2.push(o),n2!==4&&(n2=2),t===null)return!0;r=fl(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Sg(n.stateNode,r,e),ff(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(h2===null||!h2.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Cg(a),wg(a,e,n,r),ff(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Eg=Error(i(461)),e_=!1;function t_(e,t,n,r){t.child=e===null?af(t,null,n,r):rf(t,e.child,n,r)}function n_(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return bu(t),r=yp(e,t,n,o,a,i),s=Cp(),e!==null&&!e_?(wp(e,t,i),r1(e,t,i)):(V&&s&&wl(t),t.flags|=1,t_(e,t,r,i),t.child)}function r_(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!il(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,i_(e,t,a,r,i)):(e=sl(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!i1(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?ms:n,n(o,r)&&e.ref===t.ref)return r1(e,t,i)}return t.flags|=1,e=al(a,r),e.ref=t.ref,e.return=t,t.child=e}function i_(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(ms(a,r)&&e.ref===t.ref){if(e_=!1,t.pendingProps=r=a,i1(e,i))e.flags&131072&&(e_=!0);else return t.lanes=e.lanes,r1(e,t,i)}}return f_(e,t,n,r,i)}function a_(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return s_(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&pd(t,a===null?null:a.cachePool),a===null?xf():bf(t,a),ep(t);else return r=t.lanes=536870912,s_(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&pd(t,null),xf(),tp()):(pd(t,a.cachePool),bf(t,a),tp(),t.memoizedState=null);return t_(e,t,i,n),t.child}function o_(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function s_(e,t,n,r,i){var a=fd();return a=a===null?null:{parent:W._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&pd(t,null),xf(),ep(t),e!==null&&vu(e,t,r,!0),t.childLanes=i,null}function c_(e,t){return t=x_({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function l_(e,t,n){return rf(t,e.child,null,n),e=c_(t,t.pendingProps),e.flags|=2,np(t),t.memoizedState=null,e}function u_(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(V){if(r.mode===`hidden`)return e=c_(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},o_(null,e);if(Ef(t),(e=tu)?(e=E8(e,ru),(e=e!==null&&e.data===`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:yl===null?null:{id:bl,overflow:xl},retryLane:536870912,hydrationErrors:null},n=ll(e),n.return=t,t.child=n,eu=t,tu=null)):e=null,e===null)throw H(t);return t.lanes=536870912,null}return c_(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Ef(t),a){if(t.flags&256)t.flags&=-257,t=l_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(e_||vu(e,t,n,!1),a=(n&e.childLanes)!==0,e_||a){if(vf.current===null){if((r=Sy)!==null&&(s=wn(r,n))!==0&&s!==o.retryLane)throw o.retryLane=s,Tc(e,s),i4(r,e,s),Eg;g4()}t=l_(e,t,n)}else e=o.treeContext,tu=rx(s.nextSibling),eu=t,V=!0,nu=null,ru=!1,e!==null&&El(t,e),t=c_(t,r),t.flags|=0x8001000;return t}return e=al(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function d_(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function f_(e,t,n,r,i){return bu(t),n=yp(e,t,n,r,void 0,i),r=Cp(),e!==null&&!e_?(wp(e,t,i),r1(e,t,i)):(V&&r&&wl(t),t.flags|=1,t_(e,t,n,i),t.child)}function p_(e,t,n,r,i,a){return bu(t),t.updateQueue=null,n=xp(t,r,n,i),bp(e),r=Cp(),e!==null&&!e_?(wp(e,t,a),r1(e,t,a)):(V&&r&&wl(t),t.flags|=1,t_(e,t,n,a),t.child)}function m_(e,t,n,r,i){if(bu(t),t.stateNode===null){var a=tl,o=n.contextType;typeof o==`object`&&o&&(a=U(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=pg,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},sf(t),o=n.contextType,a.context=typeof o==`object`&&o?U(o):tl,a.state=t.memoizedState,typeof(o=n.getDerivedStateFromProps)==`function`&&(fg(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&pg.enqueueReplaceState(a,a.state,null),hf(t,r,a,i),mf(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=gg(n,s);a.props=c;var l=a.context,u=n.contextType;o=tl,typeof u==`object`&&u&&(o=U(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&hg(t,a,r,o),of=!1;var f=t.memoizedState;a.state=f,hf(t,r,a,i),mf(),l=t.memoizedState,s||f!==l||of?(typeof d==`function`&&(fg(t,n,d,r),l=t.memoizedState),(c=of||mg(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,cf(e,t),o=t.memoizedProps,u=gg(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=tl,typeof l==`object`&&l&&(c=U(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&hg(t,a,r,c),of=!1,f=t.memoizedState,a.state=f,hf(t,r,a,i),mf();var p=t.memoizedState;o!==d||f!==p||of||e!==null&&e.dependencies!==null&&yu(e.dependencies)?(typeof s==`function`&&(fg(t,n,s,r),p=t.memoizedState),(u=of||mg(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&yu(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,d_(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=rf(t,e.child,null,i),t.child=rf(t,null,n,i)):t_(e,t,n,i),t.memoizedState=a.state,e=t.child):e=r1(e,t,i),e}function h_(e,t,n,r){return cu(),t.flags|=256,t_(e,t,n,r),t.child}var g_={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function __(e){return{baseLanes:e,cachePool:md()}}function v_(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=o2),e}function y_(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(rp.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(V){if(i?Tf(t):tp(),(e=tu)?(e=E8(e,ru),(e=e!==null&&e.data!==`&`?e:null)!==null&&(t.memoizedState={dehydrated:e,treeContext:yl===null?null:{id:bl,overflow:xl},retryLane:536870912,hydrationErrors:null},n=ll(e),n.return=t,t.child=n,eu=t,tu=null)):e=null,e===null)throw H(t);return t.lanes=tx(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(tp(),i=t.mode,a=x_({mode:`hidden`,children:a},i),r=cl(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=__(n),r.childLanes=v_(e,o,n),t.memoizedState=g_,o_(null,r)):(Tf(t),b_(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return C_(e,t,a,o,r,c,s,n)}return i?(tp(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=al(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=cl(i,a,n,null),i.flags|=2):i=al(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,o_(null,r),r=t.child,(i=e.child.memoizedState)===null?i=__(n):((a=i.cachePool)===null?a=md():(s=W._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=v_(e,o,n),t.memoizedState=g_,o_(e.child,r)):(Tf(t),n=e.child,e=n.sibling,n=al(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&((o=t.deletions)===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function b_(e,t){return t=x_({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function x_(e,t){return e=rl(22,e,null,t),e.lanes=0,e}function S_(e,t,n){return rf(t,e.child,null,n),e=b_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function C_(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Tf(t),t.flags&=-257,S_(e,t,c)):t.memoizedState===null?(tp(),o=a.fallback,s=t.mode,a=x_({mode:`visible`,children:a.children},s),o=cl(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,rf(t,e.child,null,c),a=t.child,a.memoizedState=__(c),a.childLanes=v_(e,r,c),t.memoizedState=g_,o_(null,a)):(tp(),t.child=e.child,t.flags|=128,null);if(Tf(t),tx(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return(r=l)!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,uu({value:a,source:null,stack:null})),S_(e,t,c)}if(e_||vu(e,t,c,!1),r=(c&e.childLanes)!==0,e_||r){if(vf.current!==null)return S_(e,t,c);if((r=Sy)!==null&&(a=wn(r,c))!==0&&a!==s.retryLane)throw s.retryLane=a,Tc(e,a),i4(r,e,a),Eg;return ex(o)||g4(),S_(e,t,c)}return ex(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,tu=rx(o.nextSibling),eu=t,V=!0,nu=null,ru=!1,e!==null&&El(t,e),t=b_(t,a.children),t.flags|=0x8001000,t)}function w_(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),gu(e.return,t,n)}function T_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&op(n)===null&&(t=e),e=e.sibling}return t}function E_(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function e1(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function t1(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=rp.current;if(t.flags&128)return ip(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ip(t,o),i===`backwards`&&e!==null?(e1(e),t_(e,t,r,n),e1(e)):t_(e,t,r,n),r=V?gl:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&w_(e,n,t);else if(e.tag===19)w_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:(n=T_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,e1(t)),E_(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if((e=i.alternate)!==null&&op(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}E_(t,!0,n,null,a,r);break;case`together`:E_(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:(n=T_(t.child))===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),E_(t,!1,i,n,a,r)}return t.child}function n1(e,t,n){var r=t.pendingProps;return mu(t,t.type,r.value),t_(e,t,r.children,n),t.child}function r1(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),r2|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(vu(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=al(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=al(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function i1(e,t){return(e.lanes&t)!==0||!!((e=e.dependencies)!==null&&yu(e))}function a1(e,t,n){switch(t.tag){case 3:ot(t,t.stateNode.containerInfo),mu(t,W,e.memoizedState.cache),cu();break;case 27:case 5:ct(t);break;case 4:ot(t,t.stateNode.containerInfo);break;case 10:mu(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Ef(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Tf(t),t.flags|=128,null;r=vu(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?y_(e,t,n):(Tf(t),(e=r1(e,t,n))===null?null:e.sibling)}Tf(t);break;case 19:if(t.flags&128)return t1(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(vu(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return t1(e,t,n);t.flags|=128}if((i=t.memoizedState)!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ip(t,rp.current),r)break;return null;case 22:return t.lanes=0,a_(e,t,n,t.pendingProps);case 24:mu(t,W,e.memoizedState.cache)}return r1(e,t,n)}function o1(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)e_=!0;else{if(!i1(e,n)&&!(t.flags&128))return e_=!1,a1(e,t,n);e_=!!(e.flags&131072)}}else e_=!1,V&&t.flags&1048576&&Cl(t,gl,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=xd(t.elementType),t.type=e,typeof e==`function`)il(e)?(r=gg(e,r),t.tag=1,t=m_(null,t,e,r,n)):(t.tag=0,t=f_(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ce){t.tag=11,t=n_(null,t,e,r,n);break e}if(a===de){t.tag=14,t=r_(null,t,e,r,n);break e}if(a===se){t.tag=10,t.type=e,t=n1(null,t,n);break e}}throw t=xe(e)||e,Error(i(306,t,``))}}return t;case 0:return f_(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=gg(r,t.pendingProps),m_(e,t,r,a,n);case 3:e:{if(ot(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,cf(e,t),hf(t,r,null,n);var s=t.memoizedState;if(r=s.cache,mu(t,W,r),r!==o.cache&&_u(t,[W],n,!0),mf(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=h_(e,t,r,n);break e}if(r!==a){a=fl(Error(i(424)),t),uu(a),t=h_(e,t,r,n);break e}for(e=(e=t.stateNode.containerInfo).nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,tu=rx(e.firstChild),eu=t,V=!0,nu=null,ru=!0,n=af(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(cu(),r===a){t=r1(e,t,n);break e}t_(e,t,r,n)}t=t.child}return t;case 26:return d_(e,t),e===null?(n=_x(t.type,null,t.pendingProps,null))?t.memoizedState=n:V||(t.stateNode=sb(t.type,t.pendingProps,it.current,t)):t.memoizedState=_x(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ct(t),e===null&&V&&(r=t.stateNode=cx(t.type,t.pendingProps,it.current),eu=t,ru=!0,a=tu,gb(t.type)?(ix=a,tu=rx(r.firstChild)):tu=a),t_(e,t,t.pendingProps.children,n),d_(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&V&&((a=r=tu)&&((r=w8(r,t.type,t.pendingProps,ru))===null?a=!1:(t.stateNode=r,eu=t,tu=rx(r.firstChild),ru=!1,a=!0)),a||H(t)),ct(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,cb(a,o)?r=null:s!==null&&cb(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=yp(e,t,Sp,null,null,n),v5._currentValue=a),d_(e,t),t_(e,t,r,n),t.child;case 6:return e===null&&V&&((e=n=tu)&&((n=T8(n,t.pendingProps,ru))===null?e=!1:(t.stateNode=n,eu=t,tu=null,e=!0)),e||H(t)),null;case 13:return y_(e,t,n);case 4:return ot(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=rf(t,null,r,n):t_(e,t,r,n),t.child;case 11:return n_(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,d_(e,t),t_(e,t,r,n),t.child;case 8:case 12:return t_(e,t,t.pendingProps.children,n),t.child;case 10:return n1(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,bu(t),a=U(a),r=r(a),t.flags|=1,t_(e,t,r,n),t.child;case 14:return r_(e,t,t.type,t.pendingProps,n);case 15:return i_(e,t,t.type,t.pendingProps,n);case 19:return t1(e,t,n);case 31:return u_(e,t,n);case 22:return a_(e,t,n,t.pendingProps);case 24:return bu(t),r=U(W),e===null?((a=fd())===null&&(a=Sy,o=Eu(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},sf(t),mu(t,W,a)):((e.lanes&n)!==0&&(cf(e,t),hf(t,null,null,n),mf()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,mu(t,W,r),r!==a.cache&&_u(t,[W],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),mu(t,W,r))),t_(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),(r=t.pendingProps).name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:V&&wl(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:d_(e,t),t_(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function s1(e){e.flags|=4}function c1(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?a5(t,r):a5(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(p4())e.flags|=8192;else throw G=vd,gd}}else e.flags&=-16777217}function l1(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!o5(t)){if(p4())e.flags|=8192;else throw G=vd,gd}}function u1(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:vn(),e.lanes|=t,s2|=t)}function d1(e,t){if(!V)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function f1(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function p1(e,t,n){var r=t.pendingProps;switch(Tl(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return f1(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),hu(W),st(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(su(t)?s1(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,lu())),f1(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(s1(t),o===null?(f1(t),c1(t,a,null,r,n)):(f1(t),l1(t,o))):o?o===e.memoizedState?(f1(t),t.flags&=-16777217):(s1(t),f1(t),l1(t,o)):((e=e.memoizedProps)!==r&&s1(t),f1(t),c1(t,a,e,r,n)),null;case 27:if(lt(t),n=it.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&s1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return f1(t),t.subtreeFlags&=-33554433,null}e=nt.current,su(t)?au(t,e):(e=cx(a,r,n),t.stateNode=e,s1(t))}return f1(t),t.subtreeFlags&=-33554433,null;case 5:if(lt(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&s1(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return f1(t),t.subtreeFlags&=-33554433,null}if(o=nt.current,su(t))au(t,o);else{var s=ib(it.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[rr]=t,o[ir]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,w6(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&s1(t)}}return f1(t),t.subtreeFlags&=-33554433,c1(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&s1(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=it.current,su(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,(a=eu)!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[rr]=t,(e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||x6(e.nodeValue,n)))||H(t,!0)}else e=ib(e).createTextNode(r),e[rr]=t,t.stateNode=e}return f1(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=su(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,!(e=e===null?null:e.dehydrated))throw Error(i(557));e[rr]=t}else cu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;f1(t),e=!1}else n=lu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(np(t),t):(np(t),null);if(t.flags&128)throw Error(i(558))}return f1(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=su(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,!(a=a===null?null:a.dehydrated))throw Error(i(317));a[rr]=t}else cu(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;f1(t),a=!1}else a=lu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(np(t),t):(np(t),null)}return np(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),u1(t,t.updateQueue),f1(t),null);case 4:return st(),e===null&&d6(t.stateNode.containerInfo),t.flags|=67108864,f1(t),null;case 10:return hu(t.type),f1(t),null;case 19:if(ap(t),(r=t.memoizedState)===null)return f1(t),null;if(a=!!(t.flags&128),(o=r.rendering)===null){if(a)d1(r,!1);else{if(n2!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if((o=op(e))!==null){for(t.flags|=128,d1(r,!1),e=o.updateQueue,t.updateQueue=e,u1(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)ol(n,e),n=n.sibling;return ip(t,rp.current&1|2),V&&Sl(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&xt()>p2&&(t.flags|=128,a=!0,d1(r,!1),t.lanes=4194304)}}else{if(!a){if((e=op(o))!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,u1(t,e),d1(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!V)return f1(t),null}else 2*xt()-r.renderingStartTime>p2&&n!==536870912&&(t.flags|=128,a=!0,d1(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):((e=r.last)===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=xt(),e.sibling=null,o=rp.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||V?ip(t,o):(n=o,tt(Cf,t),tt(rp,n),wf===null&&(wf=t)),V&&Sl(t,r.treeForkCount),e}return f1(t),null;case 22:case 23:return np(t),Sf(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(f1(t),t.subtreeFlags&6&&(t.flags|=8192)):f1(t),(n=t.updateQueue)!==null&&u1(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&et(dd),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),hu(W),f1(t),null;case 25:return null;case 30:return t.flags|=33554432,f1(t),null}throw Error(i(156,t.tag))}function m1(e,t){switch(Tl(t),t.tag){case 1:return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 3:return hu(W),st(),(e=t.flags)&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return lt(t),null;case 31:if(t.memoizedState!==null){if(np(t),t.alternate===null)throw Error(i(340));cu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 13:if(np(t),(e=t.memoizedState)!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));cu()}return(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 19:return ap(t),(e=t.flags)&65536?(t.flags=e&-65537|128,(e=t.memoizedState)!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return st(),null;case 10:return hu(t.type),null;case 22:case 23:return np(t),Sf(),e!==null&&et(dd),(e=t.flags)&65536?(t.flags=e&-65537|128,t):null;case 24:return hu(W),null;default:return null}}function h1(e,t){switch(Tl(t),t.tag){case 3:hu(W),st();break;case 26:case 27:case 5:lt(t);break;case 4:st();break;case 31:t.memoizedState!==null&&np(t);break;case 13:np(t);break;case 19:ap(t);break;case 10:hu(t.type);break;case 22:case 23:np(t),Sf(),e!==null&&et(dd);break;case 24:hu(W)}}function g1(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function _1(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function v1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{_f(t,n)}catch(t){Z(e,e.return,t)}}}function y1(e,t,n){n.props=gg(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function b1(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=hc(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=t8(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new n8(e);p(e.child,!1,y8,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function x1(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,(e=e.alternate)!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function S1(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)x8(e.stateNode,t[n])}function C1(e){for(var t=e.return;t!==null&&(E1(t)&&x8(e.stateNode,t.stateNode),!T1(t));)t=t.return}function w1(e){for(var t=e.return;t!==null&&(E1(t)&&S8(e.stateNode,t.stateNode),!T1(t));)t=t.return}function T1(e){return e.tag===5||e.tag===3||e.tag===27}function E1(e){return e&&e.tag===7&&e.stateNode!==null}function e0(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function t0(e,t,n){try{var r=e.stateNode;E6(r,e.type,n,t),r[ir]=t}catch(t){Z(e,e.return,t)}}function n0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&gb(e.type)||e.tag===4}function r0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||n0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&gb(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function i0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):((t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).appendChild(i),(n=n._reactRootContainer)!=null||t.onclick!==null||(t.onclick=Ti)),S1(e,r),A=!0;else if(i!==4&&(i===27&&(S1(e,r),r=null,gb(e.type)&&(n=e.stateNode,t=null)),(e=e.child)!==null))for(i0(e,t,n,r),e=e.sibling;e!==null;)i0(e,t,n,r),e=e.sibling}function a0(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),S1(e,r),A=!0;else if(i!==4&&(i===27&&(S1(e,r),r=null,gb(e.type)&&(n=e.stateNode)),(e=e.child)!==null))for(a0(e,t,n,r),e=e.sibling;e!==null;)a0(e,t,n,r),e=e.sibling}function o0(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);w6(t,r,n),t[rr]=e,t[ir]=n}catch(t){Z(e,e.return,t)}}var s0=!1,c0=null;function l0(e){(e.tag===30||e.subtreeFlags&33554432)&&(s0=!0)}var u0=null;function d0(){var e=u0;return u0=null,e}var f0=0;function p0(e,t,n,r,i){return f0=0,m0(e.child,t,n,r,i)}function m0(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Sb(o);r.push(s),s.view&&(a=!0)}else a||Sb(o).view&&(a=!0);s0=!0,yb(o,f0===0?t:t+`_`+f0,n),f0++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||m0(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function h0(e,t){for(;e!==null;)e.tag===5?bb(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||h0(e.child,t),e=e.sibling}function g0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(g0(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;(t=_c(t.default,t.share))!==`none`&&(p0(e,n,t,null,!1)||h0(e.child,!1))}e=e.sibling}}function _0(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=hc(r,n),a=_c(r.default,n.paired?r.share:r.enter);a===`none`?g0(e):p0(e,i,a,null,!1)?(g0(e),n.paired||t||r4(e,r.onEnter)):h0(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)_0(e,t),e=e.sibling;else g0(e)}function v0(e){if(c0!==null&&c0.size!==0){var t=c0;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=_c(n.default,n.share);if(a!==`none`&&(p0(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,r4(e,n.onShare)):h0(e.child,!1)),t.delete(r),t.size===0)break}}}v0(e)}e=e.sibling}}}function y0(e){if(e.tag===30){var t=e.memoizedProps,n=hc(t,e.stateNode),r=c0===null?void 0:c0.get(n),i=_c(t.default,r===void 0?t.exit:t.share);i!==`none`&&(p0(e,n,i,null,!1)?r===void 0?r4(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,c0.delete(n),r4(e,t.onShare)):h0(e.child,!1)),c0!==null&&v0(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)y0(e),e=e.sibling;else c0!==null&&v0(e)}function b0(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=hc(t,e.stateNode);t=_c(t.default,t.update),e.flags&=-5,t!==`none`&&p0(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&b0(e);e=e.sibling}}function x0(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,h0(e.child,!1))}x0(e)}e=e.sibling}}function S0(e){if(e.tag===30)e.stateNode.paired=null,h0(e.child,!1),x0(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)S0(e),e=e.sibling;else x0(e)}function C0(e){for(e=e.child;e!==null;)e.tag===30?h0(e.child,!1):e.subtreeFlags&33554432&&C0(e),e=e.sibling}function w0(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&f0<a.length){var l=a[f0],u=Sb(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&yb(c,f0===0?n:n+`_`+f0,i),s&&e.flags&4||(u0===null&&(u0=[]),u0.push(c,f0===0?r:r+`_`+f0,t.memoizedProps)),f0++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:w0(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function T0(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=hc(n,r),a=_c(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Cb)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;f0=0,i=w0(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||r4(e,n.onUpdate))}else e.subtreeFlags&33554432&&T0(e,t);e=e.sibling}}var E0=!1,q=!1,ev=!1,tv=!1,nv=typeof WeakSet==`function`?WeakSet:Set,rv=null,iv=!1,av=!1,ov=!1,sv=!1;function cv(e,t,n){if(e=e.containerInfo,nb=E5,e=vs(e),ys(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(rb={focusedElem:e,selectionRange:r},E5=!1,n=(n&335544064)===n,rv=t,t=n?9270:1024;rv!==null;){if(e=rv,n&&(r=e.deletions)!==null)for(a=0;a<r.length;a++)n&&y0(r[a]);if(e.alternate===null&&e.flags&2)n&&l0(e),lv(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&y0(r),lv(n);continue}if(r!==null&&r.memoizedState!==null){n&&l0(e),lv(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,rv=r):(n&&b0(e),lv(n))}}c0=null}function lv(e){for(;rv!==null;){var t=rv,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=gg(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,(n=r.nodeType)===9)C8(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:C8(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=hc(r.memoizedProps,r.stateNode),a=t.memoizedProps,(a=_c(a.default,a.update))!==`none`&&p0(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if((r=t.sibling)!==null){r.return=t.return,rv=r;break}rv=t.return}}function uv(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ry(e,n),r&4&&g1(5,n);break;case 1:if(ry(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=gg(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&v1(n),r&512&&b1(n,n.return);break;case 3:if(ry(e,n),r&64&&(e=n.updateQueue)!==null){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{_f(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&o0(n);case 26:case 5:ry(e,n),t===null&&r&4&&e0(n),r&512&&b1(n,n.return);break;case 12:ry(e,n);break;case 31:ry(e,n),r&4&&yv(e,n);break;case 13:ry(e,n),r&4&&bv(e,n),r&64&&(e=n.memoizedState)!==null&&(e=e.dehydrated)!==null&&(n=p3.bind(null,n),nx(e,n));break;case 22:if(!(r=n.memoizedState!==null||E0)){var a=t!==null&&t.memoizedState!==null||q;t=E0,i=q,E0=r,(q=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ay(e,n,r)):ry(e,n),E0=t,q=i}break;case 30:ry(e,n),r&512&&b1(n,n.return);break;case 7:r&512&&b1(n,n.return);default:ry(e,n)}}function dv(e,t){for(e=e.child;e!==null;)fv(e,t),e=e.sibling}function fv(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}pv(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,A=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?vb(s,!0):vb(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&dv(e,t);break;default:dv(e,t)}}function pv(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:fv(n,r);break e;case 22:n.memoizedState===null&&pv(n,r);break e;default:pv(n,r)}}e=e.sibling}}function mv(e){var t=e.alternate;t!==null&&(e.alternate=null,mv(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode)!==null&&fr(t),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var hv=null,gv=!1;function _v(e,t,n){for(n=n.child;n!==null;)vv(e,t,n),n=n.sibling}function vv(e,t,n){if(an&&typeof an.onCommitFiberUnmount==`function`)try{an.onCommitFiberUnmount(rn,n)}catch{}switch(n.tag){case 26:q||x1(n,t),_v(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!q&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:q||x1(n,t),w1(n);var r=hv,i=gv;gb(n.type)&&(hv=n.stateNode,gv=!1),_v(e,t,n),lx(n.stateNode,n.type,n.memoizedProps),hv=r,gv=i;break;case 5:q||x1(n,t),w1(n);case 6:if(n.tag===6&&w1(n),r=hv,i=gv,hv=null,_v(e,t,n),hv=r,gv=i,hv!==null){if(gv)try{(hv.nodeType===9?hv.body:hv.nodeName===`HTML`?hv.ownerDocument.body:hv).removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}else try{hv.removeChild(n.stateNode),A=!0}catch(e){Z(n,t,e)}}break;case 18:hv!==null&&(gv?(e=hv,_b(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),T7(e)):_b(hv,n.stateNode));break;case 4:r=hv,i=gv,hv=n.stateNode.containerInfo,gv=!0,_v(e,t,n),hv=r,gv=i;break;case 0:case 11:case 14:case 15:_1(2,n,t),q||_1(4,n,t),_v(e,t,n);break;case 1:q||(x1(n,t),typeof(r=n.stateNode).componentWillUnmount==`function`&&y1(n,t,r)),_v(e,t,n);break;case 21:_v(e,t,n);break;case 22:q=(r=q)||n.memoizedState!==null,_v(e,t,n),q=r;break;case 30:x1(n,t),_v(e,t,n);break;case 7:q||x1(n,t),_v(e,t,n);break;default:_v(e,t,n)}}function yv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null){e=e.dehydrated;try{T7(e)}catch(e){Z(t,t.return,e)}}}function bv(e,t){if(t.memoizedState===null&&(e=t.alternate)!==null&&(e=e.memoizedState)!==null&&(e=e.dehydrated)!==null)try{T7(e)}catch(e){Z(t,t.return,e)}}function xv(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nv),t;case 22:return e=e.stateNode,(t=e._retryCache)===null&&(t=e._retryCache=new nv),t;default:throw Error(i(435,e.tag))}}function Sv(e,t){var n=xv(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=m3.bind(null,e,t);t.then(r,r)}})}function Cv(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(gb(l.type)){hv=l.stateNode,gv=!1;break e}break;case 5:hv=l.stateNode,gv=!1;break e;case 3:case 4:hv=l.stateNode.containerInfo,gv=!0;break e}l=l.return}if(hv===null)throw Error(i(160));vv(s,c,o),hv=null,gv=!1,(s=o.alternate)!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Tv(t,e,n),t=t.sibling}var wv=null;function Tv(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,(r=r===null?null:r.events)!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Cv(t,e,n),Ev(e),a&4&&(_1(3,e,e.return),g1(3,e),_1(5,e,e.return));break;case 1:Cv(t,e,n),Ev(e),a&512&&(q||r===null||x1(r,r.return)),a&64&&E0&&(e=e.updateQueue)!==null&&(t=e.callbacks)!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t));break;case 26:if(o=wv,Cv(t,e,n),Ev(e),a&512&&(q||r===null||x1(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(E0)e.stateNode=sb(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:(!(r=a.getElementsByTagName(`title`)[0])||r[ur]||r[rr]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),w6(r,t,n),r[rr]=e,_r(r),t=r;break e;case`link`:if(o=n5(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),w6(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=n5(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if((r=o[s]).getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),w6(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[rr]=e,_r(r),t=r}e.stateNode=t}}else E0||r5(o,e.type,e.stateNode)}else e.stateNode=wx(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&t0(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode)===null||q||t.parentNode.removeChild(t):a.count--,n===null?E0||r5(o,e.type,e.stateNode):wx(o,n,e.memoizedProps))}break;case 27:Cv(t,e,n),Ev(e),a&512&&(q||r===null||x1(r,r.return)),r!==null&&a&4&&t0(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=ev,ev=!1,Cv(t,e,n),ev=o,Ev(e),a&512&&(q||r===null||x1(r,r.return)),e.flags&32){t=e.stateNode;try{_i(t,``),A=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,t0(e,t,r===null?t:r.memoizedProps)),a&1024&&(tv=!0);break;case 6:if(Cv(t,e,n),Ev(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,A=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(A=!1,t5=null,o=wv,wv=px(t.containerInfo),Cv(t,e,n),wv=o,Ev(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{T7(t.containerInfo)}catch(t){Z(e,e.return,t)}tv&&(tv=!1,ey(e)),A=!1;break;case 4:a=ev,ev=E0,r=ei(),o=wv,wv=px(e.stateNode.containerInfo),Cv(t,e,n),Ev(e),wv=o,A&&av&&(ov=!0),A=r,ev=a;break;case 12:Cv(t,e,n),Ev(e);break;case 31:Cv(t,e,n),Ev(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Sv(e,t));break;case 13:Cv(t,e,n),Ev(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(d2=xt()),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Sv(e,t));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=E0,l=q,u=ev;E0=c||o,ev=u||o,q=l||s,Cv(t,e,n),q=l,ev=u,E0=c,Ev(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||E0||q||(t=s||q,n=E0,r=q,E0=o||E0,q=t,iy(e,2),E0=n,q=r),!o&&ev||dv(e,o)),a&4&&(t=e.updateQueue)!==null&&(n=t.retryQueue)!==null&&(t.retryQueue=null,Sv(e,n));break;case 19:Cv(t,e,n),Ev(e),a&4&&(t=e.updateQueue)!==null&&(e.updateQueue=null,Sv(e,t));break;case 30:a&512&&(q||r===null||x1(r,r.return)),a=ei(),o=av,s=(n&335544064)===n,c=e.memoizedProps,av=s&&_c(c.default,c.update)!==`none`,Cv(t,e,n),Ev(e),s&&r!==null&&A&&(e.flags|=4),av=o,A=a;break;case 21:break;case 7:a&512&&(q||r===null||x1(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Cv(t,e,n),Ev(e)}}function Ev(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(n0(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(E1(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(T1(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;a0(e,r0(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(_i(l,``),n.flags&=-33),a0(e,r0(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;i0(e,r0(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function ey(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;ey(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,E5=!0,t.reset(),E5=!1),e=e.sibling}}function ty(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ny(t,e),t=t.sibling;else T0(t,!1)}function ny(e,t){var n=e.alternate;if(n===null)_0(e,!1);else switch(e.tag){case 3:if(sv=iv=!1,d0(),ty(t,e),!iv&&!ov){if((e=u0)!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];bb(n,e[r+2]),(n=n.ownerDocument.documentElement)!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,(e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),sv=!0}u0=null;break;case 5:ty(t,e);break;case 4:r=iv,iv=!1,ty(t,e),iv&&(ov=!0),iv=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?ty(t,e):_0(e,!1));break;case 30:r=iv,i=d0(),iv=!1,ty(t,e),iv&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=hc(a,o),o=hc(n.memoizedProps,o);var s=_c(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,f0=0,t=w0(e,n,t,o,s,a,!0),f0!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(r4(e,e.memoizedProps.onUpdate),u0=i):i!==null&&(i.push.apply(i,u0),u0=i),iv=e.flags&32?!0:r;break;default:ty(t,e)}}function ry(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)uv(e,t.alternate,t),t=t.sibling}function iy(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:_1(4,n,n.return),iy(n,r);break;case 1:x1(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&y1(n,n.return,i),iy(n,r);break;case 27:r&2&&lx(n.stateNode,n.type,n.memoizedProps);case 5:x1(n,n.return),n.tag!==5&&n.tag!==27||w1(n),iy(n,r);break;case 6:w1(n);break;case 26:x1(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||q||i.parentNode.removeChild(i),iy(n,r);break;case 22:n.memoizedState===null&&iy(n,r);break;case 30:x1(n,n.return),iy(n,r);break;case 7:x1(n,n.return);default:iy(n,r)}e=e.sibling}}function ay(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ay(i,a,n),g1(4,a);break;case 1:if(ay(i,a,n),r=a,typeof(i=r.stateNode).componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,(i=r.updateQueue)!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)gf(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&v1(a),b1(a,a.return);break;case 27:n&2&&o0(a);case 5:a.tag!==5&&a.tag!==27||C1(a),ay(i,a,n),s&&r===null&&o&4&&e0(a),b1(a,a.return);break;case 6:C1(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||E0||r5(px(c.ownerDocument),a.type,c),ay(i,a,n),s&&r===null&&o&4&&e0(a),b1(a,a.return);break;case 12:ay(i,a,n);break;case 31:ay(i,a,n),s&&o&4&&yv(i,a);break;case 13:ay(i,a,n),s&&o&4&&bv(i,a);break;case 22:a.memoizedState===null&&ay(i,a,n),b1(a,a.return);break;case 30:ay(i,a,n),b1(a,a.return);break;case 7:b1(a,a.return);default:ay(i,a,n)}t=t.sibling}}function oy(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ed(n))}function sy(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,e!=null&&ed(e))}function cy(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)ly(e,t,n,r),t=t.sibling;else i&&C0(t)}function ly(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&S0(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:cy(e,t,n,r),a&2048&&g1(9,t);break;case 1:cy(e,t,n,r);break;case 3:cy(e,t,n,r),i&&sv&&(e=e.containerInfo,(e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e).style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),(e=e.ownerDocument.documentElement)!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==a&&(t.refCount++,a!=null&&ed(a)));break;case 12:if(a&2048){cy(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else cy(e,t,n,r);break;case 31:case 13:cy(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&S0(t),o._visibility&2?cy(e,t,n,r):(o._visibility|=2,uy(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&S0(s),o._visibility&2?cy(e,t,n,r):dy(e,t)),a&2048&&oy(s,t);break;case 24:cy(e,t,n,r),a&2048&&sy(t.alternate,t);break;case 30:i&&(a=t.alternate)!==null&&(h0(a.child,!0),h0(t.child,!0)),cy(e,t,n,r);break;default:cy(e,t,n,r)}}function uy(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:uy(a,o,s,c,i),g1(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,uy(a,o,s,c,i)):u._visibility&2?uy(a,o,s,c,i):dy(a,o),i&&l&2048&&oy(o.alternate,o);break;case 24:uy(a,o,s,c,i),i&&l&2048&&sy(o.alternate,o);break;default:uy(a,o,s,c,i)}t=t.sibling}}function dy(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:dy(n,r),i&2048&&oy(r.alternate,r);break;case 24:dy(n,r),i&2048&&sy(r.alternate,r);break;default:dy(n,r)}t=t.sibling}}var fy=8192;function py(e,t,n){if(e.subtreeFlags&fy)for(e=e.child;e!==null;)my(e,t,n),e=e.sibling}function my(e,t,n){switch(e.tag){case 26:py(e,t,n),e.flags&fy&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&c5(n,e)):l5(n,wv,e.memoizedState,e.memoizedProps));break;case 5:py(e,t,n),e.flags&fy&&(e=e.stateNode,(t&335544128)===t&&c5(n,e));break;case 3:case 4:var r=wv;wv=px(e.stateNode.containerInfo),py(e,t,n),wv=r;break;case 22:e.memoizedState===null&&((r=e.alternate)!==null&&r.memoizedState!==null?(r=fy,fy=16777216,py(e,t,n),fy=r):py(e,t,n));break;case 30:if((e.flags&fy)!==0&&(r=e.memoizedProps.name)!=null&&r!==`auto`){var i=e.stateNode;i.paired=null,c0===null&&(c0=new Map),c0.set(r,i)}py(e,t,n);break;default:py(e,t,n)}}function hy(e){var t=e.alternate;if(t!==null&&(e=t.child)!==null){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function gy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rv=r,yy(r,e)}hy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_y(e),e=e.sibling}function _y(e){switch(e.tag){case 0:case 11:case 15:gy(e),e.flags&2048&&_1(9,e,e.return);break;case 3:case 12:gy(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,vy(e)):gy(e);break;default:gy(e)}}function vy(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];rv=r,yy(r,e)}hy(e)}for(e=e.child;e!==null;){switch((t=e).tag){case 0:case 11:case 15:_1(8,t,t.return),vy(t);break;case 22:(n=t.stateNode)._visibility&2&&(n._visibility&=-3,vy(t));break;default:vy(t)}e=e.sibling}}function yy(e,t){for(;rv!==null;){var n=rv;switch(n.tag){case 0:case 11:case 15:_1(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ed(n.memoizedState.cache)}if((r=n.child)!==null)r.return=n,rv=r;else for(n=e;rv!==null;){r=rv;var i=r.sibling,a=r.return;if(mv(r),r===n){rv=null;break}if(i!==null){i.return=a,rv=i;break}rv=a}}}var by={getCacheForType:function(e){var t=U(W),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return U(W).controller.signal}},xy=typeof WeakMap==`function`?WeakMap:Map,J=0,Sy=null,Y=null,X=0,Cy=0,wy=null,Ty=!1,Ey=!1,e2=!1,t2=0,n2=0,r2=0,i2=0,a2=0,o2=0,s2=0,c2=null,l2=null,u2=!1,d2=0,f2=0,p2=1/0,m2=null,h2=null,g2=0,_2=null,v2=null,y2=0,b2=0,x2=null,S2=null,C2=null,w2=null,T2=null,E2=0,e4=null;function t4(){return J&2&&X!==0?X&-X:D.T===null?er():t6()}function n4(){if(o2===0){if(!(X&536870912)||V){var e=dn;!((dn<<=1)&3932160)&&(dn=262144),o2=e}else o2=536870912}return(e=Cf.current)!==null&&(e.flags|=32),o2}function r4(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=t8(hc(e.memoizedProps,n))),w2===null&&(w2=[]),w2.push(t.bind(null,r))}}function i4(e,t,n){(e===Sy&&(Cy===2||Cy===9)||e.cancelPendingCommit!==null)&&(d4(e,0),c4(e,X,o2,!1)),bn(e,n),J&2&&e===Sy||(e===Sy&&(!(J&2)&&(i2|=n),n2===4&&c4(e,X,o2,!1)),x3(e))}function a4(e,t,n){if(J&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||hn(e,t),a=r?y4(e,t):_4(e,t,!0),o=r;do{if(a===0){Ey&&!r&&c4(e,t,0,!1);break}if(n=e.current.alternate,o&&!s4(n))a=_4(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=c2;var l=c.current.memoizedState.isDehydrated;if(l&&(d4(c,s).flags|=256),(s=_4(c,s,!1))!==2&&s!==6){if(e2&&!l){c.errorRecoveryDisabledLanes|=o,i2|=o,a=4;break e}o=l2,l2=a,o!==null&&(l2===null?l2=o:l2.push.apply(l2,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){d4(e,0),c4(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:c4(r,t,o2,!Ty);break e;case 2:l2=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=d2+300-xt(),10<a)){if(c4(r,t,o2,!Ty),mn(r,0,!0)!==0)break e;y2=t,r.timeoutHandle=ub(o4.bind(null,r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,`Throttled`,-0,0),a);break e}o4(r,n,l2,m2,u2,t,o2,i2,s2,Ty,o,null,-0,0)}break}}while(1);x3(e)}function o4(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ti},c0=null,my(t,a,d),h&&(m=d,h=e.containerInfo,(h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition)!=null&&(m.count++,m.waitingForViewTransition=!0,m=p5.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?d2-xt():(a&4194048)===a?f2-xt():0,(m=d5(d,m))!==null)?(y2=a,e.cancelPendingCommit=m(E4.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),c4(e,a,o,!l)):E4(e,t,a,n,r,i,o,s,c,l,u,d)}function s4(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue)!==null&&(n=n.stores)!==null)for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!ps(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function c4(e,t,n,r){t=gn(e,t),t&=~a2,t&=~i2,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-sn(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&Sn(e,n,t)}function l4(){return J&6?!0:(S3(0,!1),!1)}function u4(){if(Y!==null){if(Cy===0)var e=Y.return;else e=Y,pu=fu=null,Tp(e),wd=null,Td=0,e=Y;for(;e!==null;)h1(e.alternate,e),e=e.return;Y=null}}function d4(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,db(n)),(n=e.cancelPendingCommit)!==null&&(e.cancelPendingCommit=null,n()),y2=0,u4(),Sy=e,Y=n=al(e.current,null),X=t,Cy=0,wy=null,Ty=!1,Ey=hn(e,t),e2=!1,s2=o2=a2=i2=r2=n2=0,l2=c2=null,u2=!1,t2=gn(e,t),Sc(),n}function f4(e,t){K=null,D.H=cg,t===hd||t===_d?(t=Sd(),Cy=3):t===gd?(t=Sd(),Cy=4):Cy=t===Eg?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,wy=t,Y===null&&(n2=1,bg(e,fl(t,e.current)))}function p4(){var e=Cf.current;return e===null?!0:(X&4194048)===X?wf===null:(X&62914560)===X||X&536870912?e===wf:!1}function m4(){var e=D.H;return D.H=cg,e===null?cg:e}function h4(){var e=D.A;return D.A=by,e}function g4(){n2=4,Ty||(X&4194048)!==X&&Cf.current!==null||(Ey=!0),!(r2&0x7ffffff)&&!(i2&0x7ffffff)||Sy===null||c4(Sy,X,o2,!1)}function _4(e,t,n){var r=J;J|=2;var i=m4(),a=h4();(Sy!==e||X!==t)&&(m2=null,d4(e,t)),t=!1;var o=n2;e:do try{if(Cy!==0&&Y!==null){var s=Y,c=wy;switch(Cy){case 8:u4(),o=6;break e;case 3:case 2:case 9:case 6:Cf.current===null&&(t=!0);var l=Cy;if(Cy=0,wy=null,C4(e,s,c,l),n&&Ey){o=0;break e}break;default:l=Cy,Cy=0,wy=null,C4(e,s,c,l)}}v4(),o=n2;break}catch(t){f4(e,t)}while(1);return t&&e.shellSuspendCounter++,pu=fu=null,J=r,D.H=i,D.A=a,Y===null&&(Sy=null,X=0,Sc()),o}function v4(){for(;Y!==null;)x4(Y)}function y4(e,t){var n=J;J|=2;var r=m4(),a=h4();Sy!==e||X!==t?(m2=null,p2=xt()+500,d4(e,t)):Ey=hn(e,t);e:do try{if(Cy!==0&&Y!==null){t=Y;var o=wy;t:switch(Cy){case 1:Cy=0,wy=null,C4(e,t,o,1);break;case 2:case 9:if(yd(o)){Cy=0,wy=null,S4(t);break}t=function(){Cy!==2&&Cy!==9||Sy!==e||(Cy=7),x3(e)},o.then(t,t);break e;case 3:Cy=7;break e;case 4:Cy=5;break e;case 7:yd(o)?(Cy=0,wy=null,S4(t)):(Cy=0,wy=null,C4(e,t,o,7));break;case 5:var s=null;switch(Y.tag){case 26:s=Y.memoizedState;case 5:case 27:var c=Y;if(s?o5(s):c.stateNode.complete){Cy=0,wy=null;var l=c.sibling;if(l!==null)Y=l;else{var u=c.return;u===null?Y=null:(Y=u,w4(u))}break t}}Cy=0,wy=null,C4(e,t,o,5);break;case 6:Cy=0,wy=null,C4(e,t,o,6);break;case 8:u4(),n2=6;break e;default:throw Error(i(462))}}b4();break}catch(t){f4(e,t)}while(1);return pu=fu=null,D.H=r,D.A=a,J=n,Y===null?(Sy=null,X=0,Sc(),n2):0}function b4(){for(;Y!==null&&!yt();)x4(Y)}function x4(e){var t=o1(e.alternate,e,t2);e.memoizedProps=e.pendingProps,t===null?w4(e):Y=t}function S4(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=p_(n,t,t.pendingProps,t.type,void 0,X);break;case 11:t=p_(n,t,t.pendingProps,t.type.render,t.ref,X);break;case 5:Tp(t);var r=t;r===eu&&(V?(ou(r),r.tag===5&&r.stateNode!=null&&(tu=r.stateNode)):(ou(r),V=!0));default:h1(n,t),t=Y=ol(t,t2),t=o1(n,t,t2)}e.memoizedProps=e.pendingProps,t===null?w4(e):Y=t}function C4(e,t,n,r){pu=fu=null,Tp(t),wd=null,Td=0;var i=t.return;try{if(Tg(e,i,t,n,X)){n2=1,bg(e,fl(n,e.current)),Y=null;return}}catch(t){if(i!==null)throw Y=i,t;n2=1,bg(e,fl(n,e.current)),Y=null;return}t.flags&32768?(V||r===1?e=!0:Ey||X&536870912?e=!1:(Ty=e=!0,(r===2||r===9||r===3||r===6)&&(r=Cf.current)!==null&&r.tag===13&&(r.flags|=16384)),T4(t,e)):w4(t)}function w4(e){var t=e;do{if(t.flags&32768){T4(t,Ty);return}e=t.return;var n=p1(t.alternate,t,t2);if(n!==null){Y=n;return}if((t=t.sibling)!==null){Y=t;return}Y=t=e}while(t!==null);n2===0&&(n2=5)}function T4(e,t){do{var n=m1(e.alternate,e);if(n!==null){n.flags&=32767,Y=n;return}if((n=e.return)!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling)!==null){Y=e;return}Y=e=n}while(e!==null);n2=6,Y=null}function E4(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do s3();while(g2!==0);if(J&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Sy&&(Y=Sy=null,X=0),v2=t,_2=e,y2=n,x2=a,S2=r,e3(e,t,n,s,c,l,f)}}function e3(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(b2=s,s|=xc,xn(e,n,s,r,i,a),w2=null,(n&335544064)===n?(T2=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(T2=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,function(e,t){return k(e,t)}(Tt,function(){return c3(),null})):(e.callbackNode=null,e.callbackPriority=0),s0=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=J,J|=4;try{cv(e,t,n)}finally{J=a,O.p=i,D.T=r}}g2=1,s0?C2=Eb(o,e.containerInfo,T2,r3,i3,n3,a3,c3,t3,null,null):(r3(),i3(),a3())}function t3(e){g2!==0&&(0,_2.onRecoverableError)(e,{componentStack:null})}function n3(){g2===3&&(g2=0,ny(v2,_2),g2=4)}function r3(){if(g2===1){g2=0;var e=_2,t=v2,n=y2,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=J;J|=4;try{av=ov=!1,Tv(t,e,n),n=rb;var o=vs(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&_s(s.ownerDocument.documentElement,s)){if(c!==null&&ys(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=z(s,h),v=z(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}E5=!!nb,rb=nb=null}finally{J=a,O.p=i,D.T=r}}e.current=t,g2=2}}function i3(){if(g2===2){g2=0;var e=_2,t=v2,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=J;J|=4;try{uv(e,t.alternate,t)}finally{J=i,O.p=r,D.T=n}}g2=3}}function a3(){if(g2===4||g2===3){g2=0;var e=C2;C2=null,bt();var t=_2,n=v2,r=y2,i=S2,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?g2=5:(g2=0,v2=_2=null,o3(t,t.pendingLanes)),(a=t.pendingLanes)===0&&(h2=null),En(r),n=n.stateNode,an&&typeof an.onCommitFiberRoot==`function`)try{an.onCommitFiberRoot(rn,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=w2,o=T2,T2=null,i!==null&&(w2=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)(n=(0,i[c])(o))!==void 0&&e.finished.finally(n);y2&3&&s3(),x3(t),a=t.pendingLanes,r&261930&&a&42?t===e4?E2++:(E2=0,e4=t):(E2=0,e4=null),S3(0,!1)}}function o3(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache)!=null&&(e.pooledCache=null,ed(t))}function s3(){return C2!==null&&(C2.skipTransition(),C2=null),r3(),i3(),a3(),c3()}function c3(){if(g2!==5)return!1;var e=_2,t=b2;b2=0;var n=En(y2),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=x2,x2=null;var o=_2,s=y2;if(g2=0,v2=_2=null,y2=0,J&6)throw Error(i(331));var c=J;if(J|=4,_y(o.current),ly(o,o.current,s,n),J=c,S3(0,!1),an&&typeof an.onPostCommitFiberRoot==`function`)try{an.onPostCommitFiberRoot(rn,o)}catch{}return!0}finally{O.p=a,D.T=r,o3(e,t)}}function l3(e,t,n){t=fl(n,t),t=Sg(e.stateNode,t,2),(e=uf(e,t,2))!==null&&(bn(e,2),x3(e))}function Z(e,t,n){if(e.tag===3)l3(e,e,n);else for(;t!==null;){if(t.tag===3){l3(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(h2===null||!h2.has(r))){e=fl(n,e),n=Cg(2),(r=uf(t,n,2))!==null&&(wg(n,r,t,e),bn(r,2),x3(r));break}}t=t.return}}function u3(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new xy;var i=new Set;r.set(t,i)}else(i=r.get(t))===void 0&&(i=new Set,r.set(t,i));i.has(n)||(e2=!0,i.add(n),e=d3.bind(null,e,t,n),t.then(e,e))}function d3(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Sy===e&&(X&n)===n&&(n2===4||n2===3&&(X&62914560)===X&&300>xt()-d2?J&2?a2|=n:d4(e,0):a2|=n,s2===X&&(s2=0)),x3(e)}function f3(e,t){t===0&&(t=vn()),(e=Tc(e,t))!==null&&(bn(e,t),x3(e))}function p3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),f3(e,n)}function m3(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),f3(e,n)}var h3=null,g3=null,_3=!1,v3=!1,y3=!1,b3=0;function x3(e){e!==g3&&e.next===null&&(g3===null?h3=g3=e:g3=g3.next=e),v3=!0,_3||(_3=!0,mb(function(){J&6?k(Ct,C3):w3()}))}function S3(e,t){if(!y3&&v3){y3=!0;do for(var n=!1,r=h3;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-sn(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,e6(r,a))}else a=X,!((a=mn(r,r===Sy?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1))&3)||hn(r,a)||(n=!0,e6(r,a))}r=r.next}while(n);y3=!1}}function C3(){w3()}function w3(){v3=_3=!1;var e=0;b3!==0&&function(){var e=window.event;return e&&e.type===`popstate`?e!==lb&&(lb=e,!0):(lb=null,!1)}()&&(e=b3);for(var t=xt(),n=null,r=h3;r!==null;){var i=r.next,a=T3(r,t);a===0?(r.next=null,n===null?h3=i:n.next=i,i===null&&(g3=n)):(n=r,(e!==0||a&3)&&(v3=!0)),r=i}g2!==0&&g2!==5||S3(e,!1),b3!==0&&(b3=0)}function T3(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-sn(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=_n(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Sy,n=X,n=mn(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Cy===2||Cy===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&vt(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||hn(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(r!==null&&vt(r),En(n)){case 2:case 8:n=wt;break;case 32:n=Tt;break;case 268435456:n=en;break;default:n=Tt}return r=E3.bind(null,e),n=k(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&vt(r),e.callbackPriority=2,e.callbackNode=null,2}function E3(e,t){if(g2!==0&&g2!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(s3()&&e.callbackNode!==n)return null;var r=X;return(r=mn(e,e===Sy?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1))===0?null:(a4(e,r,t),T3(e,xt()),e.callbackNode!=null&&e.callbackNode===n?E3.bind(null,e):null)}function e6(e,t){if(s3())return null;a4(e,t,!0)}function t6(){if(b3===0){var e=ad;e===0&&(e=un,!((un<<=1)&261888)&&(un=256)),b3=e}return b3}function n6(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:wi(e)}function r6(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=n6((i[ir]||null).action),o=r.submitter;o&&(t=(t=o[ir]||null)?n6(t.formAction):o.getAttribute(`formAction`))!==null&&(a=t,o=null);var s=new va(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(b3!==0){var e=new FormData(i,o);xh(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),xh(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var i6=0;i6<fc.length;i6++){var a6=fc[i6];pc(a6.toLowerCase(),`on`+(a6[0].toUpperCase()+a6.slice(1)))}pc(ic,`onAnimationEnd`),pc(ac,`onAnimationIteration`),pc(oc,`onAnimationStart`),pc(`dblclick`,`onDoubleClick`),pc(`focusin`,`onFocus`),pc(`focusout`,`onBlur`),pc(sc,`onTransitionRun`),pc(cc,`onTransitionStart`),pc(lc,`onTransitionCancel`),pc(uc,`onTransitionEnd`),Sr(`onMouseEnter`,[`mouseout`,`mouseover`]),Sr(`onMouseLeave`,[`mouseout`,`mouseover`]),Sr(`onPointerEnter`,[`pointerout`,`pointerover`]),Sr(`onPointerLeave`,[`pointerout`,`pointerover`]),xr(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),xr(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),xr(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),xr(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),xr(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),xr(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var o6=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),s6=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(o6));function c6(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){vc(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){vc(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[or];n===void 0&&(n=t[or]=new Set);var r=e+`__bubble`;n.has(r)||(f6(t,e,2,!1),n.add(r))}function l6(e,t,n){var r=0;t&&(r|=4),f6(n,e,r,t)}var u6=`_reactListening`+Math.random().toString(36).slice(2);function d6(e){if(!e[u6]){e[u6]=!0,yr.forEach(function(t){t!==`selectionchange`&&(s6.has(t)||l6(t,!1,e),l6(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[u6]||(t[u6]=!0,l6(`selectionchange`,!1,t))}}function f6(e,t,n,r){switch(o7(t)){case 2:var i=e7;break;case 8:i=t7;break;default:i=n7}n=i.bind(null,t,n,e),i=void 0,!ca||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function p6(e,t,n,r,i){var o=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if((s=pr(c))===null)return;if((l=s.tag)===5||l===6||l===26||l===27){r=o=s;continue e}c=c.parentNode}}r=r.return}aa(function(){var r=o,i=ea(n),s=[];e:{var c=dc.get(e);if(c!==void 0){var l=va,u=e;switch(e){case`keypress`:if(ma(n)===0)break e;case`keydown`:case`keyup`:l=I;break;case`focusin`:u=`focus`,l=N;break;case`focusout`:u=`blur`,l=N;break;case`beforeblur`:case`afterblur`:l=N;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=wa;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Ta;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=L;break;case ic:case ac:case oc:l=Ea;break;case uc:l=so;break;case`scroll`:case`scrollend`:l=M;break;case`wheel`:l=co;break;case`copy`:case`cut`:case`paste`:l=eo;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=ao;break;case`submit`:l=oo;break;case`toggle`:case`beforetoggle`:l=lo}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,(g=g.tag)!==5&&g!==26&&g!==27||h===null||p===null||(g=oa(m,p))!=null&&d.push(m6(m,g,h)),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Ei&&(u=n.relatedTarget||n.fromElement)&&(pr(u)||u[ar]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,(l=l?pr(l):null)!==null&&(f=a(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=wa,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=ao,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:hr(c),h=l==null?u:hr(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,pr(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?ee(c,l,g6):null,c!==null&&_6(s,u,c,d,!1),l!==null&&f!==null&&_6(s,f,l,d,!0)))}e:{if(c=r?hr(r):window,(l=c.nodeName&&c.nodeName.toLowerCase())===`select`||l===`input`&&c.type===`file`)var _=ns;else if(Co(c)){if(rs)_=fs;else{_=us;var v=ls}}else!(l=c.nodeName)||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&xi(r.elementType)&&(_=ns):_=ds;if(_&&=_(e,r)){wo(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?hr(r):window,e){case`focusin`:(Co(v)||v.contentEditable===`true`)&&(xs=v,Ss=r,Cs=null);break;case`focusout`:Cs=Ss=xs=null;break;case`mousedown`:ws=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ws=!1,Ts(s,n,i);break;case`selectionchange`:if(bs)break;case`keydown`:case`keyup`:Ts(s,n,i)}var y;if(fo)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else yo?_o(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ho&&n.locale!==`ko`&&(yo||b!==`onCompositionStart`?b===`onCompositionEnd`&&yo&&(y=pa()):(ua=i,da=`value`in ua?ua.value:ua.textContent,yo=!0)),v=h6(r,b),0<v.length&&(b=new to(b,e,null,n,i),s.push({event:b,listeners:v}),(y||(y=vo(n))!==null)&&(b.data=y))),(y=mo?bo(e,n):xo(e,n))&&(b=h6(r,`onBeforeInput`),0<b.length&&(v=new to(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),r6(s,e,r,n,i)}c6(s,t)})}function m6(e,t,n){return{instance:e,listener:t,currentTarget:n}}function h6(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if((i=i.tag)!==5&&i!==26&&i!==27||a===null||((i=oa(e,n))!=null&&r.unshift(m6(e,i,a)),(i=oa(e,t))!=null&&r.push(m6(e,i,a))),e.tag===3)return r;e=e.return}return[]}function g6(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function _6(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=oa(n,a))!=null&&o.unshift(m6(n,l,c)):i||(l=oa(n,a))!=null&&o.push(m6(n,l,c))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var v6=/\r\n?/g,y6=/\u0000|\uFFFD/g;function b6(e){return(typeof e==`string`?e:``+e).replace(v6,`
`).replace(y6,``)}function x6(e,t){return t=b6(t),b6(e)===t}function S6(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||_i(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&_i(e,``+r);else return;break;case`className`:ni(e,`class`,r);break;case`tabIndex`:ni(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:ni(e,n,r);break;case`style`:bi(e,r,o);return;case`data`:if(t!==`object`){ni(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wi(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&S6(e,t,`name`,a.name,a,null),S6(e,t,`formEncType`,a.formEncType,a,null),S6(e,t,`formMethod`,a.formMethod,a,null),S6(e,t,`formTarget`,a.formTarget,a,null)):(S6(e,t,`encType`,a.encType,a,null),S6(e,t,`method`,a.method,a,null),S6(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wi(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Ti);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=wi(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),ti(e,`popover`,r);break;case`xlinkActuate`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:ri(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:ri(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:ri(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:ri(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:ti(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Si.get(n)||n,ti(e,n,r);else return}A=!0}function C6(e,t,n,r,a,o){switch(n){case`style`:bi(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if((n=r.__html)!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)_i(e,r);else if(typeof r==`number`||typeof r==`bigint`)_i(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Ti);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!br.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[ir]||null,typeof(t=t==null?null:t[n])==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}A=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):ti(e,n,r)}return}A=!0}function w6(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:S6(e,t,o,s,n,null)}}a&&S6(e,t,`srcSet`,n.srcSet,n,null),r&&S6(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:S6(e,t,r,d,n,null)}}fi(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a])!=null)switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:S6(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&mi(e,!!r,n,!0):mi(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s])!=null)switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:S6(e,t,s,c,n,null)}gi(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l])!=null&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:S6(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<o6.length;r++)Q(o6[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u])!=null)switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:S6(e,t,u,r,n,null)}return;default:if(xi(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d])!==void 0&&C6(e,t,d,r,n,void 0);return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c])!=null&&S6(e,t,c,r,n,null)}var T6={};function E6(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||S6(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(A=!0),o=m;break;case`name`:m!==f&&(A=!0),a=m;break;case`checked`:m!==f&&(A=!0),u=m;break;case`defaultChecked`:m!==f&&(A=!0),d=m;break;case`value`:m!==f&&(A=!0),s=m;break;case`defaultValue`:m!==f&&(A=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&S6(e,t,p,m,r,f)}}di(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||S6(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(A=!0),p=o;break;case`defaultValue`:o!==l&&(A=!0),c=o;break;case`multiple`:o!==l&&(A=!0),s=o;default:o!==l&&S6(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?mi(e,!!n,n?[]:``,!1):mi(e,!!n,t,!0)):mi(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:S6(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(A=!0),p=a;break;case`defaultValue`:a!==o&&(A=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&S6(e,t,s,a,r,o)}hi(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:S6(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(A=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):S6(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&S6(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:S6(e,t,u,p,r,m)}return;default:if(xi(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&C6(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||C6(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&S6(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||S6(e,t,f,p,r,m)}function eb(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function tb(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&eb(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&eb(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&typeof(e=navigator.connection.downlink)==`number`?e:5}var nb=null,rb=null;function ib(e){return e.nodeType===9?e:e.ownerDocument}function ab(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function ob(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function sb(e,t,n,r){return n=ib(n).createElement(e),n[rr]=r,n[ir]=t,w6(n,e,t),_r(n),n}function cb(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lb=null,ub=typeof setTimeout==`function`?setTimeout:void 0,db=typeof clearTimeout==`function`?clearTimeout:void 0,fb=typeof Promise==`function`?Promise:void 0,pb=typeof requestAnimationFrame==`function`?requestAnimationFrame:ub,mb=typeof queueMicrotask==`function`?queueMicrotask:fb===void 0?ub:function(e){return fb.resolve(null).then(e).catch(hb)};function hb(e){setTimeout(function(){throw e})}function gb(e){return e===`head`}function _b(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if((n=i.data)===`/$`||n===`/&`){if(r===0){e.removeChild(i),T7(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)ux(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,ux(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[ur]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&ux(e.ownerDocument.body)}n=i}while(n);T7(t)}function vb(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if((n=r.data)===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function yb(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),(n=getComputedStyle(e)).display===`inline`){if((t=e.getClientRects()).length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function bb(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,(n=t.margin)==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function xb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Sb(e){return xb(e.getBoundingClientRect(),getComputedStyle(e),e)}function Cb(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return xb(t,n,e)}function wb(e){return e.documentElement.clientHeight}function Tb(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Eb(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(wb(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((u+=s5(f))>u5){s.length=o;break}f=new Promise(Tb.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),(s=getComputedStyle(r.target,r.pseudoElement)).width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function e8(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}e8.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},e8.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},e8.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function t8(e){return{name:e,group:new e8(`group`,e),imagePair:new e8(`image-pair`,e),old:new e8(`old`,e),new:new e8(`new`,e)}}function n8(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}n8.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null)!==null&&r.aborted)){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(s8(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=a8(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),p(this._fragmentFiber.child,!1,r8,e,s,r)}this._eventListeners=a}};function r8(e,t,n,r){return y(e).addEventListener(t,n,r),!1}n8.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=s8(r,e,t,n))!==-1){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=a8(i.optionsOrUseCapture),p(this._fragmentFiber.child,!1,i8,e,n,i),r.splice(t,1),a!==null&&a()}};function i8(e,t,n,r){return y(e).removeEventListener(t,n,r),!1}function a8(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function o8(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function s8(e,t,n,r){if(e.length===0)return-1;r=o8(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&o8(a.optionsOrUseCapture)===r)return i}return-1}n8.prototype.dispatchEvent=function(e){var t=h(this._fragmentFiber);if(t===null)return!0;t=y(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,a8(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,a8(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},n8.prototype.focus=function(e){p(this._fragmentFiber.child,!0,c8,e,void 0,void 0)};function c8(e,t){return e.tag!==6&&(e=y(e),sx(e,t))}n8.prototype.focusLast=function(e){var t=[];p(this._fragmentFiber.child,!0,l8,t,void 0,void 0);for(var n=t.length-1;0<=n&&!c8(t[n],e);n--);};function l8(e,t){return t.push(e),!1}n8.prototype.blur=function(){var e=h(this._fragmentFiber);e!==null&&(e=y(e),(e=ib(e).activeElement)!==null&&p(this._fragmentFiber.child,!1,u8,e,void 0,void 0))};function u8(e,t){return e.tag===6?!1:(e=y(e))===t||e.contains(t)?(t.blur(),!0):!1}n8.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),p(this._fragmentFiber.child,!1,d8,e,void 0,void 0)};function d8(e,t){return e.tag===6||(e=y(e),t.observe(e)),!1}n8.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),p(this._fragmentFiber.child,!1,f8,e,void 0,void 0);for(var n=t=0;n<p8.length;n++){var r=p8[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):p8[t++]=r}p8.length=t}};function f8(e,t){return e.tag===6||(e=y(e),t.unobserve(e)),!1}var p8=[],m8=!1;function h8(e,t,n){p8.push({fragmentInstance:e,observer:t,instance:n}),m8||(m8=!0,function(e){pb(function(){pb(function(t){return e(t)})})}(function(){m8=!1;var e=p8;p8=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}n8.prototype.getClientRects=function(){var e=[];return p(this._fragmentFiber.child,!1,g8,e,void 0,void 0),e};function g8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=y(e),t.push.apply(t,e.getClientRects());return!1}n8.prototype.getRootNode=function(e){var t=h(this._fragmentFiber);return t===null?this:y(t).getRootNode(e)},n8.prototype.compareDocumentPosition=function(e){var t=h(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];p(this._fragmentFiber.child,!1,l8,n,void 0,void 0);var r=y(t);if(n.length===0){if(n=r,g(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&((n=_(t)[1])===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=y(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=y(n[0]),i=y(n[n.length-1]);var a=g(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||_8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function _8(e,t,n,r,i){var a=pr(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=h(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&((t=ee(n,a,w))===null?t=!1:(p(t,!0,S,a,n),a=b,b=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&((t=ee(r,a,w))===null?t=!1:(p(t,!0,C,a,r),a=b,x=b=null,t=a!==null)),t):!1}function v8(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}n8.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];p(this._fragmentFiber.child,!1,l8,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=_(this._fragmentFiber);if((r=n?r[1]||r[0]||h(this._fragmentFiber):r[0]||r[1])===null)return;if(r.tag===6){e=y(r),v8(e,n);return}if((r=y(r)).nodeType!==9){if(r.nodeType===11){(n=`host`in r?r.host:null)!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=y(a),v8(a,n)):y(a).scrollIntoView(e),r+=n?-1:1}};function y8(e,t){return e=y(e),b8(e,t),!1}function b8(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function x8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,a8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){for(var r=0,i=0;i<p8.length;i++){var a=p8[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(p8[r++]=a)}p8.length=r,n.observe(e)}),b8(e,t))}function S8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,a8(i.optionsOrUseCapture))}e.nodeType!==3&&((n=t._observers)!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?h8(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function C8(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:C8(n),fr(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function w8(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[ur])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if((a=e.getAttribute(`rel`))===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(((a=e.getAttribute(`src`))!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if((e=rx(e.nextSibling))===null)break}return null}function T8(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=rx(e.nextSibling))===null)return null;return e}function E8(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=rx(e.nextSibling))===null)return null;return e}function ex(e){return e.data===`$?`||e.data===`$~`}function tx(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function nx(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function rx(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if((t=e.data)===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var ix=null;function ax(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return rx(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function ox(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function sx(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function cx(e,t,n){switch(t=ib(n),e){case`html`:if(!(e=t.documentElement))throw Error(i(452));return e;case`head`:if(!(e=t.head))throw Error(i(453));return e;case`body`:if(!(e=t.body))throw Error(i(454));return e;default:throw Error(i(451))}}function lx(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&S6(e,t,r,null,T6,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Ti&&(e.onclick=null),fr(e)}function ux(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);fr(e)}var dx=new Map,fx=new Set;function px(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var mx=O.d;O.d={f:function(){var e=mx.f(),t=l4();return e||t},r:function(e){var t=mr(e);t!==null&&t.tag===5&&t.type===`form`?Ch(t):mx.r(e)},D:function(e){mx.D(e),gx(`dns-prefetch`,e,null)},C:function(e,t){mx.C(e,t),gx(`preconnect`,e,t)},L:function(e,t,n){mx.L(e,t,n);var r=hx;if(r&&e&&t){var i=`link[rel="preload"][as="`+ui(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+ui(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+ui(n.imageSizes)+`"]`)):i+=`[href="`+ui(e)+`"]`;var a=i;switch(t){case`style`:a=vx(e);break;case`script`:a=Sx(e)}if(!(dx.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),dx.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(yx(a))||t===`script`&&r.querySelector(Cx(a))))){var o=r.createElement(`link`);w6(o,`link`,e),t===`style`&&(o[dr]=!0,o.onload=o.onerror=function(){vr(o)}),_r(o),r.head.appendChild(o)}}},m:function(e,t){mx.m(e,t);var n=hx;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+ui(r)+`"][href="`+ui(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Sx(e)}if(!dx.has(a)&&(e=T({rel:`modulepreload`,href:e},t),dx.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Cx(a)))return}r=n.createElement(`link`),w6(r,`link`,e),_r(r),n.head.appendChild(r)}}},X:function(e,t){mx.X(e,t);var n=hx;if(n&&e){var r=gr(n).hoistableScripts,i=Sx(e),a=r.get(i);a||((a=n.querySelector(Cx(i)))||(e=T({src:e,async:!0},t),(t=dx.get(i))&&e5(e,t),a=n.createElement(`script`),_r(a),w6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}},S:function(e,t,n){mx.S(e,t,n);var r=hx;if(r&&e){var i=gr(r).hoistableStyles,a=vx(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(yx(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=dx.get(a))&&Ex(e,n);var c=o=r.createElement(`link`);_r(c),w6(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Tx(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}},M:function(e,t){mx.M(e,t);var n=hx;if(n&&e){var r=gr(n).hoistableScripts,i=Sx(e),a=r.get(i);a||((a=n.querySelector(Cx(i)))||(e=T({src:e,async:!0,type:`module`},t),(t=dx.get(i))&&e5(e,t),a=n.createElement(`script`),_r(a),w6(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}};var hx=typeof document>`u`?null:document;function gx(e,t,n){var r=hx;if(r&&typeof t==`string`&&t){var i=ui(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),fx.has(i)||(fx.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),w6(t,`link`,e),_r(t),r.head.appendChild(t)))}}function _x(e,t,n,r){var a=(a=it.current)?px(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=vx(n.href),t=gr(a).hoistableStyles,(r=t.get(n))||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=vx(n.href);var o=gr(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(yx(e)))?o._p||(s.instance=o,s.state.loading=5):((o=dx.get(e))||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},dx.set(e,o)),xx(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,typeof(n=n.src)==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Sx(n),t=gr(a).hoistableScripts,(r=t.get(n))||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function vx(e){return`href="`+ui(e)+`"`}function yx(e){return`link[rel="stylesheet"][`+e+`]`}function bx(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function xx(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[dr]){r.loading=1;return}}else t=e.createElement(`link`),t[dr]=!0,t.onload=t.onerror=vr.bind(null,t),w6(t,`link`,n),_r(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Sx(e){return`[src="`+ui(e)+`"]`}function Cx(e){return`script[async]`+e}function wx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+ui(n.href)+`"]`);if(r)return t.instance=r,_r(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),_r(r),w6(r,`style`,a),Tx(r,n.precedence,e),t.instance=r;case`stylesheet`:a=vx(n.href);var o=e.querySelector(yx(a));if(o)return t.state.loading|=4,t.instance=o,_r(o),o;r=bx(n),(a=dx.get(a))&&Ex(r,a),o=(e.ownerDocument||e).createElement(`link`),_r(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),w6(o,`link`,r),t.state.loading|=4,Tx(o,n.precedence,e),t.instance=o;case`script`:return o=Sx(n.src),(a=e.querySelector(Cx(o)))?(t.instance=a,_r(a),a):(r=n,(a=dx.get(o))&&(r=T({},n),e5(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),_r(a),w6(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Tx(r,n.precedence,e));return t.instance}function Tx(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n).insertBefore(e,t.firstChild)}function Ex(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function e5(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var t5=null;function n5(e,t,n){if(t5===null){var r=new Map,i=t5=new Map;i.set(n,r)}else i=t5,(r=i.get(n))||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[ur]||a[rr]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function r5(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function i5(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function a5(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function o5(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function s5(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function c5(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=s5(t),e.suspenseyImages.push(t)),e=m5.bind(e),t.decode().then(e,e))}function l5(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=vx(r.href),a=t.querySelector(yx(i));if(a){typeof(t=a._p)==`object`&&t&&typeof t.then==`function`&&(e.count++,e=p5.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,_r(a);return}a=t.ownerDocument||t,r=bx(r),(i=dx.get(i))&&Ex(r,i),a=a.createElement(`link`),_r(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),w6(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=p5.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var u5=0;function d5(e,t){return e.stylesheets&&e.count===0&&g5(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&g5(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&u5===0&&(u5=62500*tb());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&g5(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>u5?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function f5(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)g5(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function p5(){this.count--,f5(this)}function m5(){this.imgCount--,f5(this)}var h5=null;function g5(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,h5=new Map,t.forEach(_5,e),h5=null,p5.call(e))}function _5(e,t){if(!(t.state.loading&4)){var n=h5.get(e);if(n)var r=n.get(null);else{n=new Map,h5.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),(a=n.get(o)||r)===r&&n.set(null,i),n.set(o,i),this.count++,r=p5.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e).insertBefore(i,e.firstChild),t.state.loading|=4}}var v5={$$typeof:se,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function y5(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yn(0),this.hiddenUpdates=yn(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function b5(e,t,n,r,i,a,o,s,c,l,u,d){return e=new y5(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=rl(3,null,null,t),e.current=a,a.stateNode=e,t=Eu(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},sf(a),e}function x5(e,t,n,r,i,a){i=function(e){return e?e=tl:tl}(i),r.context===null?r.context=i:r.pendingContext=i,r=lf(t),r.payload={element:n},(a=a===void 0?null:a)!==null&&(r.callback=a),(n=uf(e,r,t))!==null&&(i4(n,e,t),df(n,e,t))}function S5(e,t){if((e=e.memoizedState)!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function C5(e,t){S5(e,t),(e=e.alternate)&&S5(e,t)}function w5(e){if(e.tag===13||e.tag===31){var t=Tc(e,67108864);t!==null&&i4(t,e,67108864),C5(e,67108864)}}function T5(e){if(e.tag===13||e.tag===31){var t=t4();t=Tn(t);var n=Tc(e,t);n!==null&&i4(n,e,t),C5(e,t)}}var E5=!0;function e7(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,n7(e,t,n,r)}finally{O.p=a,D.T=i}}function t7(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,n7(e,t,n,r)}finally{O.p=a,D.T=i}}function n7(e,t,n,r){if(E5){var i=r7(r);if(i===null)p6(e,t,r,i7,n),h7(e,r);else if(_7(i,e,t,n,r))r.stopPropagation();else if(h7(e,r),t&4&&-1<m7.indexOf(e)){for(;i!==null;){var a=mr(i);if(a!==null)switch(a.tag){case 3:if((a=a.stateNode).current.memoizedState.isDehydrated){var o=pn(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-sn(o);s.entanglements[1]|=c,o&=~c}x3(a),!(J&6)&&(p2=xt()+500,S3(0,!1))}}break;case 31:case 13:(s=Tc(a,2))!==null&&i4(s,a,2),l4(),C5(a,2)}if((a=r7(r))===null&&p6(e,t,r,i7,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else p6(e,t,r,null,n)}}function r7(e){return e=ea(e),a7(e)}var i7=null;function a7(e){if(i7=null,(e=pr(e))!==null){var t=a(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if((e=o(t))!==null)return e;e=null}else if(n===31){if((e=s(t))!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return i7=e,null}function o7(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(St()){case Ct:return 2;case wt:return 8;case Tt:case Et:return 32;case en:return 268435456;default:return 32}default:return 32}}var s7=!1,c7=null,l7=null,u7=null,d7=new Map,f7=new Map,p7=[],m7=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function h7(e,t){switch(e){case`focusin`:case`focusout`:c7=null;break;case`dragenter`:case`dragleave`:l7=null;break;case`mouseover`:case`mouseout`:u7=null;break;case`pointerover`:case`pointerout`:d7.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:f7.delete(t.pointerId)}}function g7(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=mr(t))!==null&&w5(t),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function _7(e,t,n,r,i){switch(t){case`focusin`:return c7=g7(c7,e,t,n,r,i),!0;case`dragenter`:return l7=g7(l7,e,t,n,r,i),!0;case`mouseover`:return u7=g7(u7,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return d7.set(a,g7(d7.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,f7.set(a,g7(f7.get(a)||null,e,t,n,r,i)),!0}return!1}function v7(e){var t=pr(e.target);if(t!==null){var n=a(t);if(n!==null){if((t=n.tag)===13){if((t=o(n))!==null){e.blockedOn=t,tr(e.priority,function(){T5(n)});return}}else if(t===31){if((t=s(n))!==null){e.blockedOn=t,tr(e.priority,function(){T5(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function y7(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=r7(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Ei=r,n.target.dispatchEvent(r),Ei=null}else return(t=mr(n))!==null&&w5(t),e.blockedOn=n,!1;t.shift()}return!0}function b7(e,t,n){y7(e)&&n.delete(t)}function x7(){s7=!1,c7!==null&&y7(c7)&&(c7=null),l7!==null&&y7(l7)&&(l7=null),u7!==null&&y7(u7)&&(u7=null),d7.forEach(b7),f7.forEach(b7)}function S7(e,n){e.blockedOn===n&&(e.blockedOn=null,s7||(s7=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,x7)))}var C7=null;function w7(e){C7!==e&&(C7=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){C7===e&&(C7=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(a7(r||n)===null)continue;break}var a=mr(n);a!==null&&(e.splice(t,3),t-=3,xh(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function T7(e){function t(t){return S7(t,e)}c7!==null&&S7(c7,e),l7!==null&&S7(l7,e),u7!==null&&S7(u7,e),d7.forEach(t),f7.forEach(t);for(var n=0;n<p7.length;n++){var r=p7[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<p7.length&&(n=p7[0]).blockedOn===null;)v7(n),n.blockedOn===null&&p7.shift();if((n=(e.ownerDocument||e).$$reactFormReplay)!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[ir]||null;if(typeof a==`function`)o||w7(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[ir]||null)s=o.formAction;else if(a7(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),w7(n)}}}function E7(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function e9(e){this._internalRoot=e}t9.prototype.render=e9.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));x5(t.current,t4(),e,t,null,null)},t9.prototype.unmount=e9.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;x5(e.current,2,null,e,null,null),l4(),t[ar]=null}};function t9(e){this._internalRoot=e}t9.prototype.unstable_scheduleHydration=function(e){if(e){var t=er();e={blockedOn:null,target:e,priority:t};for(var n=0;n<p7.length&&t!==0&&t<p7[n].priority;n++);p7.splice(n,0,e),n===0&&v7(e)}};var n9=n.version;if(n9!==`19.3.1`)throw Error(i(527,n9,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=l(t),e=e===null?null:d(e),e=e===null?null:e.stateNode};var r9={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var i9=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!i9.isDisabled&&i9.supportsFiber)try{rn=i9.inject(r9),an=i9}catch{}}e.createRoot=function(e,t){if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(i(299));var n=!1,r=``,a=_g,o=vg,s=yg;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=b5(e,1,!1,null,null,n,r,null,a,o,s,E7),e[ar]=t.current,d6(e),new e9(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`-ms-`,v=`-moz-`,y=`-webkit-`,b=`comm`,x=`rule`,S=`decl`,C=`@import`,w=`@namespace`,ee=`@keyframes`,T=`@layer`,te=Math.abs,ne=String.fromCharCode,re=Object.assign;function ie(e,t){return ce(e,0)^45?(((t<<2^ce(e,0))<<2^ce(e,1))<<2^ce(e,2))<<2^ce(e,3):0}function ae(e){return e.trim()}function oe(e,t){return(e=t.exec(e))?e[0]:e}function E(e,t,n){return e.replace(t,n)}function se(e,t,n){return e.indexOf(t,n)}function ce(e,t){return e.charCodeAt(t)|0}function le(e,t,n){return e.slice(t,n)}function ue(e){return e.length}function de(e){return e.length}function fe(e,t){return t.push(e),e}function pe(e,t){return e.map(t).join(``)}function me(e,t){return e.filter(function(e){return!oe(e,t)})}var he=1,ge=1,_e=0,ve=0,ye=0,be=``;function xe(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:he,column:ge,length:o,return:``,siblings:s}}function Se(e,t){return re(xe(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function D(e){for(;e.root;)e=Se(e.root,{children:[e]});fe(e,e.siblings)}function O(){return ye=ve>0?ce(be,--ve):0,ge--,ye===10&&(ge=1,he--),ye}function Ce(){return ye=ve<_e?ce(be,ve++):0,ge++,ye===10&&(ge=1,he++),ye}function we(){return ce(be,ve)}function Te(){return ve}function Ee(e,t){return le(be,e,t)}function et(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function tt(e){return ae(Ee(ve-1,it(e===91?e+2:e===40?e+1:e)))}function nt(e){for(;(ye=we())&&ye<33;)Ce();return et(e)>2||et(ye)>3?``:` `}function rt(e,t){for(;--t&&Ce()&&!(ye<48||ye>102||ye>57&&ye<65||ye>70&&ye<97););return Ee(e,Te()+(t<6&&we()==32&&Ce()==32))}function it(e){for(;Ce();)switch(ye){case e:return ve;case 34:case 39:e!==34&&e!==39&&it(ye);break;case 40:e===41&&it(e);break;case 92:Ce()}return ve}function at(e,t){for(;Ce()&&e+ye!==57&&(e+ye!==84||we()!==47););return`/*`+Ee(t,ve-1)+`*`+ne(e===47?e:Ce())}function ot(e){for(;!et(we());)Ce();return Ee(e,ve)}function st(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Ce()){case 40:if(m!=108&&ce(C,d-1)==58){se(C+=E(tt(v),`&`,`&\f`),`&\f`,te(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=tt(v);break;case 9:case 10:case 13:case 32:C+=nt(m);break;case 92:C+=rt(Te()-1,7);continue;case 47:switch(we()){case 42:case 47:fe(lt(at(Ce(),Te()),t,n,c),c),(et(m||1)==5||et(we()||1)==5)&&ue(C)&&le(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=ue(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=E(C,/\f/g,``)),p>0&&(ue(C)-d||h===0&&m===47)&&fe(p>32?ut(C+`;`,r,n,d-1,c):ut(E(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(fe(S=ct(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123){if(u===0)st(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(ce(C,3)===110)break;case 108:if(ce(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?st(e,S,S,r&&fe(ct(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):st(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+ue(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&O()==125)continue}switch(C+=ne(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(ue(C)-1)*_,_=1;break;case 64:we()===45&&(C+=tt(Ce())),f=we(),u=d=ue(y=C+=ot(Te())),v++;break;case 45:m===45&&ue(C)==2&&(h=0)}}return a}function ct(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=de(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=le(e,f+1,f=te(g=o[h])),b=e;v<m;++v)(b=ae(g>0?p[v]+` `+y:E(y,/&\f/g,p[v])))&&(c[_++]=b);return xe(e,t,n,i===0?x:s,c,l,u,d)}function lt(e,t,n,r){return xe(e,t,n,b,ne(ye),le(e,2,-2),0,r)}function ut(e,t,n,r,i){return xe(e,t,n,S,le(e,0,r),le(e,r+1,-1),r,i)}function dt(e,t,n){switch(ie(e,t)){case 5103:return y+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return y+e+e;case 4855:return y+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return v+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return y+e+v+e+_+e+e;case 5936:switch(ce(e,t+11)){case 114:return y+e+_+E(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return y+e+_+E(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return y+e+_+E(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return y+e+_+e+e;case 6165:return y+e+_+`flex-`+e+e;case 5187:return y+e+E(e,/(\w+).+(:[^]+)/,y+`box-$1$2`+_+`flex-$1$2`)+e;case 5443:return y+e+_+`flex-item-`+E(e,/flex-|-self/g,``)+(oe(e,/flex-|baseline/)?``:_+`grid-row-`+E(e,/flex-|-self/g,``))+e;case 4675:return y+e+_+`flex-line-pack`+E(e,/align-content|flex-|-self/g,``)+e;case 5548:return y+e+_+E(e,`shrink`,`negative`)+e;case 5292:return y+e+_+E(e,`basis`,`preferred-size`)+e;case 6060:return y+`box-`+E(e,`-grow`,``)+y+e+_+E(e,`grow`,`positive`)+e;case 4554:return y+E(e,/([^-])(transform)/g,`$1`+y+`$2`)+e;case 6187:return E(E(E(e,/(zoom-|grab)/,y+`$1`),/(image-set)/,y+`$1`),e,``)+e;case 5495:case 3959:return E(e,/(image-set\([^]*)/,y+"$1$`$1");case 4968:return E(E(e,/(.+:)(flex-)?(.*)/,y+`box-pack:$3`+_+`flex-pack:$3`),/space-between/,`justify`)+y+e+e;case 4200:if(!oe(e,/flex-|baseline/))return _+`grid-column-align`+le(e,t)+e;break;case 2592:case 3360:return _+E(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,oe(e.props,/grid-\w+-end/)})?~se(e+(n=n[t].value),`span`,0)?e:_+E(e,`-start`,``)+e+_+`grid-row-span:`+(~se(n,`span`,0)?oe(n,/\d+/):+oe(n,/\d+/)-oe(e,/\d+/))+`;`:_+E(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return oe(e.props,/grid-\w+-start/)})?e:_+E(E(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return E(e,/(.+)-inline(.+)/,y+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ue(e)-1-t>6)switch(ce(e,t+1)){case 109:if(ce(e,t+4)!==45)break;case 102:return E(e,/(.+:)(.+)-([^]+)/,`$1`+y+`$2-$3$1`+v+(ce(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~se(e,`stretch`,0)?dt(E(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return E(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return _+n+`:`+r+s+(i?_+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(ce(e,t+6)===121)return E(e,`:`,`:`+y)+e;break;case 6444:switch(ce(e,ce(e,14)===45?18:11)){case 120:return E(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+y+(ce(e,14)===45?`inline-`:``)+`box$3$1`+y+`$2$3$1`+_+`$2box$3`)+e;case 100:return E(e,`:`,`:`+_)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return E(e,`scroll-`,`scroll-snap-`)+e}return e}function ft(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function pt(e,t,n,r){switch(e.type){case T:if(e.children.length)break;case C:case w:case S:return e.return=e.return||e.value;case b:return``;case ee:return e.return=e.value+`{`+ft(e.children,r)+`}`;case x:if(!ue(e.value=e.props.join(`,`)))return``}return ue(n=ft(e.children,r))?e.return=e.value+`{`+n+`}`:``}function mt(e){var t=de(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function ht(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case S:e.return=dt(e.value,e.length,n);return;case ee:return ft([Se(e,{value:E(e.value,`@`,`@`+y)})],r);case x:if(e.length)return pe(n=e.props,function(t){switch(oe(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:D(Se(e,{props:[E(t,/:(read-\w+)/,`:`+v+`$1`)]})),D(Se(e,{props:[t]})),re(e,{props:me(n,r)});break;case`::placeholder`:D(Se(e,{props:[E(t,/:(plac\w+)/,`:`+y+`input-$1`)]})),D(Se(e,{props:[E(t,/:(plac\w+)/,`:`+v+`$1`)]})),D(Se(e,{props:[E(t,/:(plac\w+)/,_+`input-$1`)]})),D(Se(e,{props:[t]})),re(e,{props:me(n,r)})}return``})}}var gt=g(),_t=c(f()),k=c(f(),1);function vt(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var yt=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,bt=`active`,xt=`data-styled-version`,St=`6.7.0`,Ct=`/*!sc*/
`,wt=typeof window<`u`&&typeof document<`u`;if(!_t.createContext)throw vt(19);function Tt(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Et=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Tt(`REACT_APP_SC_DISABLE_SPEEDY`)??Tt(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),en=`sc-keyframes-`,tn={},nn=new Map,rn=new Map,an=1,on=e=>{if(nn.has(e))return nn.get(e);for(;rn.has(an);)an++;let t=an++;return nn.set(e,t),rn.set(t,e),t},sn=e=>rn.get(e),cn=(e,t)=>{an=t+1,nn.set(e,t),rn.set(t,e)},ln=Object.freeze([]),un=Object.freeze({});function dn(e,t,n=un){return e.theme!==n.theme&&e.theme||t||n.theme}var fn=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,pn=/(^-|-$)/g;function mn(e){return e.replace(fn,`-`).replace(pn,``)}var hn=/(a)(d)/gi,gn=e=>String.fromCharCode(e+(e>25?39:97));function _n(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=gn(t%52)+n;return(gn(t%52)+n).replace(hn,`$1-$2`)}var vn=5381,yn=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},bn=e=>yn(vn,e);function xn(e){return _n(bn(e)>>>0)}function Sn(e){return typeof e==`string`&&!0}var Cn=Symbol.for(`react.memo`),wn=Symbol.for(`react.forward_ref`),Tn={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},En={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},er={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},tr={[wn]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Cn]:er};function nr(e){return(`type`in(t=e)&&t.type.$$typeof)===Cn?er:`$$typeof`in e?tr[e.$$typeof]:Tn;var t}var rr=Object.defineProperty,ir=Object.getOwnPropertyNames,ar=Object.getOwnPropertySymbols,or=Object.getOwnPropertyDescriptor,sr=Object.getPrototypeOf,cr=Object.prototype;function lr(e,t,n){if(typeof t!=`string`){let r=sr(t);r&&r!==cr&&lr(e,r,n);let i=ir(t).concat(ar(t)),a=nr(e),o=nr(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in En||n&&n[s]||o&&s in o||a&&s in a)){let n=or(t,s);try{rr(e,s,n)}catch{}}}}return e}function ur(e){return typeof e==`function`}var dr=Symbol.for(`react.forward_ref`);function fr(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function pr(e,t){return e&&t?e+` `+t:e||t||``}function mr(e,t){return e.join(t||``)}function hr(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function gr(e,t,n=!1){if(!n&&!hr(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=gr(e[n],t[n]);else if(hr(t))for(let n in t)e[n]=gr(e[n],t[n]);return e}function _r(e,t){Object.defineProperty(e,"toString",{value:t})}var vr=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if((r<<=1)<0)throw vt(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Ct;return t}},yr=`style[${yt}][${xt}="${St}"]`,br=RegExp(`^${yt}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),xr=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Sr=e=>{if(!e)return document;if(xr(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(xr(t))return t}return document},Cr=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},wr=(e,t)=>{let n=(t.textContent??``).split(Ct),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(br);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(cn(n,t),Cr(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},Tr=e=>{let t=Sr(e.options.target).querySelectorAll(yr);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(yt)!==bt&&(wr(e,r),r.parentNode&&r.parentNode.removeChild(r))}},Er=!1;function A(){if(!1!==Er)return Er;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return Er=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return Er=t.getAttribute(`content`)||void 0}return Er=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var ei=(e,t)=>{if(typeof document>`u`)throw vt(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${yt}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(yt,bt),i.setAttribute(xt,St);let s=t||A();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},ti=class{constructor(e,t){this.element=ei(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw vt(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},ni=class{constructor(e,t){this.element=ei(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},ri=wt,ii={isServer:!wt,useCSSOMInjection:!Et},ai=class e{static registerId(e){return on(e)}constructor(e=un,t={},n){this.options=Object.assign(Object.assign({},ii),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&wt&&ri&&(ri=!1,Tr(this)),_r(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=sn(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=yt+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&wt&&Tr(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&wt&&t.target!==this.options.target&&Sr(this.options.target)!==Sr(t.target)&&Tr(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new ti(t,n):new ni(t,n))(this.options),new vr(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){on(e),e.startsWith(en)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(on(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(on(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},oi=new WeakSet,si=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function ci(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||si.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var li=47;function ui(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var di=Symbol.for(`sc-keyframes`);function fi(e){return ur(e)&&!(e.prototype&&e.prototype.isReactComponent)}var pi=e=>e==null||!1===e||e===``,mi=Symbol.for(`react.client.reference`);function hi(e){return e.$$typeof===mi}function gi(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!pi(r)&&(Array.isArray(r)&&oi.has(r)||ur(r)?t.push(ui(n)+`:`,r,`;`):hr(r)?(t.push(n+` {`),gi(r,t),t.push(`}`)):t.push(ui(n)+`: `+ci(n,r)+`;`))}}function _i(e,t,n,r,i=[]){if(pi(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return hi(e)?i:fr(e)?(i.push(`.${e.styledComponentId}`),i):fi(e)&&t?_i(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)_i(e[a],t,n,r,i);return i}if(typeof e==`object`){if(hi(e))return i;if(fr(e))return i.push(`.${e.styledComponentId}`),i;if(function(e){return typeof e==`object`&&!!e&&di in e}(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(hr(e))return e.toString===Object.prototype.toString?(gi(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var vi=bn(St),yi=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=yn(vi,t),this.baseStyle=n,ai.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(fi(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=mr(_i(r,e,t,n)))}else i+=mr(_i(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=_n(yn(yn(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=pr(r,a)}}return r}},bi=/&/g;function xi(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Si(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==li||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===li&&(o=!1,c++);else if(l!==34&&l!==39||xi(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(--i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Ci(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&Ci(a.children,t)}return e}function wi({options:e=un,plugins:t=ln}=un){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(bi,r).replace(i,a))}),e.prefix&&o.push(ht),o.push(pt);let s=[],c=mt(o.concat(function(e){return function(t){t.root||(t=t.return)&&e(t)}}(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Si(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||xi(e,o)){if(s===0){if(t===li&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==li);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===li)i+=e.substring(a,o),a=o+=2,u=!0;else if(t===li&&o+1<r&&e.charCodeAt(o+1)===li){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Si(i)):l===0?e:Si(e)}(t),d=function(e){return function(e){return be=``,e}(st(``,null,null,null,[``],e=function(e){return he=ge=1,_e=ue(be=e),ve=0,[]}(e),0,[0],e))}(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Ci(d,e.namespace)),s=[],ft(d,c),s},u=e,d=vn;for(let e=0;e<t.length;e++){if(!t[e].name)throw vt(15);d=yn(d,t[e].name)}return u!=null&&u.namespace&&(d=yn(d,u.namespace)),u!=null&&u.prefix&&(d=yn(d,`p`)),l.hash=d===vn?``:d.toString(),l}var Ti=new ai,Ei=wi(),ea=_t.createContext({shouldForwardProp:void 0,styleSheet:Ti,stylis:Ei,stylisPlugins:void 0});ea.Consumer;function ta(){return _t.useContext(ea)}function na(e){let t=ta(),{styleSheet:n}=t,r=_t.useMemo(()=>{let t=n;return e.sheet?t=e.sheet:e.target?t=t.reconstructWithOptions(e.nonce===void 0?{target:e.target}:{target:e.target,nonce:e.nonce},!1):e.nonce!==void 0&&(t=t.reconstructWithOptions({nonce:e.nonce})),e.disableCSSOMInjection&&(t=t.reconstructWithOptions({useCSSOMInjection:!1})),t},[e.disableCSSOMInjection,e.nonce,e.sheet,e.target,n]),i=_t.useMemo(()=>e.stylisPlugins===void 0&&e.namespace===void 0&&e.enableVendorPrefixes===void 0?t.stylis:wi({options:{namespace:e.namespace,prefix:e.enableVendorPrefixes},plugins:e.stylisPlugins??t.stylisPlugins}),[e.enableVendorPrefixes,e.namespace,e.stylisPlugins,t.stylis,t.stylisPlugins]),a=`shouldForwardProp`in e?e.shouldForwardProp:t.shouldForwardProp,o=e.stylisPlugins??t.stylisPlugins,s=_t.useMemo(()=>({shouldForwardProp:a,styleSheet:r,stylis:i,stylisPlugins:o}),[a,r,i,o]);return _t.createElement(ea.Provider,{value:s},e.children)}var ra=_t.createContext(void 0);ra.Consumer;function ia(){let e=_t.useContext(ra);if(!e)throw vt(18);return e}function aa(e){let t=_t.useContext(ra),n=_t.useMemo(()=>function(e,t){if(!e)throw vt(14);if(ur(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw vt(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?_t.createElement(ra.Provider,{value:n},e.children):null}var oa={};function sa(e,t){let n=typeof e==`string`?mn(e):`sc`;oa[n]=(oa[n]||0)+1;let r=n+`-`+xn(St+n+oa[n]);return t?t+`-`+r:r}function ca(e,t,n){let r=e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===dr&&(fr(e)||!0===e.styledComponentId),i=e,a=!Sn(e),{attrs:o=ln,componentId:s=sa(t.displayName,t.parentComponentId),displayName:c=Sn(e)?`styled.${e}`:`Styled(${e.displayName||e.name||`Component`})`}=t,l=t.displayName&&t.componentId?mn(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new yi(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=_t.useContext(ra),u=ta(),d=e.shouldForwardProp||u.shouldForwardProp,f=dn(t,l,a)||un,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=ur(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=pr(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=pr(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=Sn(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=pr(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),_t.createElement(g,v)}(m,e,t)}p.displayName=c;let m=_t.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?pr(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)gr(e,n,!0);return e}({},i.defaultProps,e):e}}),_r(m,()=>`.${m.styledComponentId}`),a&&lr(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var la=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function ua(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var da=e=>(oi.add(e),e);function fa(e,...t){if(ur(e)||hr(e))return da(_i(ua(ln,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?_i(n):da(_i(ua(n,t)))}function pa(e,t,n=un){if(!t)throw vt(1,t);let r=(r,...i)=>e(t,n,fa(r,...i));return r.attrs=r=>pa(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>pa(e,t,Object.assign(Object.assign({},n),r)),r}var ma=e=>pa(ca,e),j=ma;la.forEach(e=>{j[e]=ma(e)});var ha=new WeakMap,ga=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(ur(e[t]))return!1;return!0}(e),ai.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=ha.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,ha.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(ha.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=mr(_i(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=ha.get(e);t===void 0&&(t=new Map,ha.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}},_a,va=class{constructor(e,t){this[_a]=!0,this.inject=(e,t=Ei)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=en+e,this.rules=t,on(this.id),_r(this,()=>{throw vt(12,String(this.name))})}getName(e=Ei){return e.hash?this.name+_n(e.hash>>>0):this.name}};function ya(e,...t){let n=mr(fa(e,...t));return new va(xn(n),n)}_a=di,`${yt}`,`${yt}`,`${yt}`;var M=e=>`calc(var(--u) * ${e})`,ba=e=>`var(--safe-area-inset-${e}, env(safe-area-inset-${e}, 0px))`,xa={"surface-base":`rgba(255, 255, 255, 0.035)`,"surface-on":`rgba(255, 255, 255, 0.055)`,"surface-raised":`rgba(255, 255, 255, 0.06)`,"surface-icon":`rgba(255, 255, 255, 0.08)`,"surface-hover":`rgba(255, 255, 255, 0.09)`,"surface-pressed":`rgba(255, 255, 255, 0.14)`,"surface-sheet":`rgba(24, 24, 28, 0.72)`,"surface-bar":`rgba(22, 22, 26, 0.68)`,"text-primary":`rgba(255, 255, 255, 0.92)`,"text-secondary":`rgba(255, 255, 255, 0.62)`,"text-muted":`rgba(255, 255, 255, 0.4)`,temperature:`#03a9f4`,humidity:`#00ff70`,alert:`#ff4d4d`,accent:`#4aa8e0`,warm:`#ffb43c`,cover:`#b388ff`,success:`#5fce7e`,heat:`#ff8a3d`,cool:`#4fc3f7`,media:`#e57bd8`,backdrop:`rgba(0, 0, 0, 0.6)`,ink:`255, 255, 255`,strong:`#fff`,sheen:`rgba(255, 255, 255, 0.075)`,highlight:`rgba(255, 255, 255, 0.1)`,shadow:`rgba(0, 0, 0, 0.28)`,page:`#131313`,dim:`10, 10, 10`,"dim-scale":`1`,edge:`rgba(255, 255, 255, 0.08)`,fade:`14, 14, 14`,"fade-bar":`14, 14, 16`,ring:`rgba(22, 22, 26, 0.9)`,"ring-chip":`rgba(30, 30, 34, 0.9)`,marker:`#fff`,"marker-ring":`#1c1c20`,map:`#1d2126`,"tint-text":`100%`},Sa={"surface-base":`rgba(255, 255, 255, 0.34)`,"surface-on":`rgba(255, 255, 255, 0.5)`,"surface-raised":`rgba(255, 255, 255, 0.42)`,"surface-icon":`rgba(0, 0, 0, 0.055)`,"surface-hover":`rgba(255, 255, 255, 0.55)`,"surface-pressed":`rgba(0, 0, 0, 0.09)`,"surface-sheet":`rgba(244, 246, 250, 0.68)`,"surface-bar":`rgba(248, 249, 252, 0.6)`,"text-primary":`rgba(0, 0, 0, 0.87)`,"text-secondary":`rgba(0, 0, 0, 0.58)`,"text-muted":`rgba(0, 0, 0, 0.4)`,temperature:`#0288d1`,humidity:`#00a85a`,alert:`#e53935`,accent:`#1f8bd0`,warm:`#e8930c`,cover:`#8a5cf0`,success:`#2e9d55`,heat:`#f0701e`,cool:`#0a98d0`,media:`#c64fba`,backdrop:`rgba(20, 28, 40, 0.28)`,ink:`0, 0, 0`,strong:`rgba(0, 0, 0, 0.9)`,sheen:`rgba(255, 255, 255, 0.6)`,highlight:`rgba(255, 255, 255, 0.85)`,shadow:`rgba(30, 45, 70, 0.12)`,page:`#e6e9ee`,dim:`236, 239, 244`,"dim-scale":`0.45`,edge:`rgba(255, 255, 255, 0.6)`,fade:`228, 231, 237`,"fade-bar":`228, 231, 237`,ring:`rgba(250, 250, 252, 0.95)`,"ring-chip":`rgba(250, 250, 252, 0.95)`,marker:`#2a2a30`,"marker-ring":`#fff`,map:`#e8eaed`,"tint-text":`72%`},Ca=e=>`var(--bmd-${e})`,wa=e=>`color-mix(in srgb, ${e} var(--bmd-tint-text), black)`,Ta=e=>`rgba(var(--bmd-ink), ${e})`,N={font:`var(--ha-font-family-body, Roboto, Noto, sans-serif)`,surface:{base:Ca(`surface-base`),on:Ca(`surface-on`),raised:Ca(`surface-raised`),icon:Ca(`surface-icon`),hover:Ca(`surface-hover`),pressed:Ca(`surface-pressed`),sheet:Ca(`surface-sheet`),bar:Ca(`surface-bar`)},text:{primary:Ca(`text-primary`),secondary:Ca(`text-secondary`),muted:Ca(`text-muted`)},colors:{temperature:Ca(`temperature`),humidity:Ca(`humidity`),alert:Ca(`alert`),accent:Ca(`accent`),warm:Ca(`warm`),cover:Ca(`cover`),success:Ca(`success`),heat:Ca(`heat`),cool:Ca(`cool`),media:Ca(`media`)},backdrop:Ca(`backdrop`)},Ea=null,eo=new Set;function to(e){e!==Ea&&(Ea=e,eo.forEach(e=>e()))}function P(){return Ea}function no(e){return eo.add(e),()=>eo.delete(e)}function ro(e){let t=()=>e(Ea);return eo.add(t),()=>eo.delete(t)}function F(e,t){return k.useSyncExternalStore(no,()=>Ea?e(Ea):t)}function io(){return k.useSyncExternalStore(no,()=>Ea!==null)}function I(e){return F(t=>e?t.states[e]:void 0,void 0)}function ao(){return F(e=>e.locale?.language||e.language||`en`,`en`)}function oo(){return F(e=>!!e.user?.is_admin,!1)}function L(e,t,n,r){return Ea?.callService(e,t,n,r)??Promise.resolve()}function so(e){return Ea?Ea.callWS(e):Promise.reject(Error(`not connected`))}function co(){return F(e=>e.themes?.darkMode!==!1,!0)}var lo=function(e,...t){let n=fa(e,...t),r=`sc-global-${xn(JSON.stringify(n))}`,i=new ga(n,r),a=e=>{let t=ta(),n=_t.useContext(ra),a;{let e=_t.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),_t.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),_t.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,tn,n,o);else{let s=Object.assign(Object.assign({},t),{theme:dn(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return _t.memo(a)}`
  .bmd-root {
    font-family: ${({theme:e})=>e.font};
    color: ${({theme:e})=>e.text.primary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
    /* A long press opens details; it must not select text or call up the
       phone's copy menu. */
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  :where(.bmd-root) *,
  :where(.bmd-root) *::before,
  :where(.bmd-root) *::after {
    box-sizing: border-box;
  }

  :where(.bmd-root p, .bmd-root h1, .bmd-root h2, .bmd-root h3) {
    margin: 0;
  }

  /* The weather icons' clouds are near white, drawn for dark glass: in the
     light look a shade darker with a soft shadow round them, so they read. */
  .bmd-root[data-theme='light'] img[data-weather] {
    filter: brightness(0.78) saturate(1.4) drop-shadow(0 1px 2px rgba(30, 45, 70, 0.3));
  }

  :where(.bmd-root img) {
    user-select: none;
    -webkit-user-drag: none;
  }

  :where(.bmd-root button) {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    text-align: inherit;
  }

  /* A ring for the keyboard, none for a finger: a sheet focuses its first
     button as it opens, and a ring round it reads as a selection. */
  :where(.bmd-root) :focus:not(:focus-visible) {
    outline: none;
  }

  :where(.bmd-root input) {
    font: inherit;
    color: inherit;
    user-select: text;
    -webkit-user-select: text;
  }
`,uo=[`home`,`rooms`,`climate`,`security`,`media`,`intercom`,`energy`,`system`],fo=[`glance`,`travel`,`quick_actions`,`favorites`,`appliances`,`web`],po=[`people`,`alarm`,`openings`,`lights`,`media`,`updates`,`batteries`,`notifications`],mo={pages:[...uo],hidden_pages:[],home:{sections:[...fo],hidden_sections:[],chips:[...po],hidden_chips:[],status:[],weather:``,outside:[],travel:{entity:``,name:``,map_url:``,maps_api_key:``,work_zone:``,work_address:``},web:[],quick_actions:[],quick_action_names:{},favorites:[]},rooms:{order:[],hidden:[],lighting:{},show_settings:!1},hidden_entities:[],openings:[],climate:{entities:[]},security:{cameras:[],locks:[]},media:{players:[],music_assistant:``,cinemas:[]},intercom:{cameras:[],doors:[]},energy:{power:[],energy:[],water:[]},appliances:[],system:{stats:[],zigbee:[]},battery_threshold:20,confirm_unlock:!0},ho={quick_actions:[],quick_action_names:{},favorites:[],background:{image:``,dim:.8,blur:0}},go=o((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),R=o(((e,t)=>{t.exports=go()}))(),_o=`better_mobile_dashboard/subscribe`,vo=`better_mobile_dashboard/save_personal`,yo=k.createContext(null);function bo(e,t){let n=k.useRef(0),r=k.useRef(void 0),i=k.useRef(null),[a,o]=k.useState(null),s=k.useCallback(()=>{let r=P(),a=i.current;r&&a&&(n.current+=1,r.callWS({type:e,[t]:a}).catch(e=>console.warn(`Better Mobile Dashboard: not saved`,e)).finally(()=>{--n.current,n.current===0&&i.current===a&&o(null)}))},[e,t]);return{local:a,change:k.useCallback((e,t)=>{o(n=>{let r=t(n??i.current??e);return i.current=r,r}),window.clearTimeout(r.current),r.current=window.setTimeout(s,700)},[s]),forget:k.useCallback(()=>{window.clearTimeout(r.current),i.current=null,o(null)},[])}}var xo=({children:e})=>{let t=io(),[n,r]=k.useState(null),[i,a]=k.useState(null),o=bo(vo,`personal`);k.useEffect(()=>{let e=P();if(!t||!e)return;let n,i=!1;return e.connection.subscribeMessage(e=>r(e),{type:_o}).then(e=>{i?e():n=e},e=>a(e?.code===`unknown_command`?`not_loaded`:e?.message??`error`)),()=>{i=!0,n?.()}},[t]);let s=n?.config??mo,c=o.local??n?.personal??ho,l=n?.is_admin??!1,{change:u,forget:d}=o,f=n?.personal??ho,p=k.useCallback(e=>u(f,e),[u,f]),m=k.useCallback(async()=>{let e=P();e&&(d(),await e.callWS({type:`better_mobile_dashboard/reset_personal`}))},[d]),h=k.useMemo(()=>new Set(s.hidden_entities),[s.hidden_entities]),g=k.useMemo(()=>l?(e,t)=>{let n=P();if(!n)return;let r=s.hidden_entities.filter(t=>t!==e);n.callWS({type:`better_mobile_dashboard/save_config`,config:{...s,hidden_entities:t?[...r,e]:r}})}:null,[l,s]),_=k.useMemo(()=>({view:n,error:i,config:s,personal:c,isAdmin:l,updateConfig:null,updatePersonal:p,resetPersonal:m,hidden:h,setHidden:g,preview:!1}),[n,i,s,c,l,p,m,h,g]);return R.jsx(yo.Provider,{value:_,children:e})},So=({config:e,onConfig:t,personal:n,children:r})=>{let[i,a]=k.useState(n),o=k.useMemo(()=>new Set(e.hidden_entities),[e.hidden_entities]),s=k.useMemo(()=>({view:{config:e,personal:i,custom:!1,is_admin:!0},error:null,config:e,personal:i,isAdmin:!0,updateConfig:n=>t(n(e)),updatePersonal:e=>a(t=>e(t)),resetPersonal:async()=>a(n),hidden:o,setHidden:(n,r)=>t({...e,hidden_entities:r?[...e.hidden_entities.filter(e=>e!==n),n]:e.hidden_entities.filter(e=>e!==n)}),preview:!0}),[e,i,t,n,o]);return R.jsx(yo.Provider,{value:s,children:r})};function Co(){let e=k.useContext(yo);if(!e)throw Error(`useLayoutContext outside LayoutProvider`);return e}var wo=()=>Co().config,To=new URL(`background-D0ndr4z6.jpg`,import.meta.url).href,Eo=new URL(`background-light-CQZSwA_1.jpg`,import.meta.url).href,es=(e,t=0)=>fa`
  background-color: ${e};
  --own-sheen: radial-gradient(circle at 0 0, var(--bmd-sheen), transparent 190px);
  background-image: var(--own-sheen);
  ${t?`backdrop-filter: blur(${t}px) saturate(140%); -webkit-backdrop-filter: blur(${t}px) saturate(140%);`:``}
  border: 1px solid var(--bmd-edge);
  /* The fill and its sheen stop inside the edge: painted under it, the
     sheen washed the hairline out on the left, where it is brightest, and
     the card looked cut off there. */
  background-clip: padding-box;
  box-shadow:
    inset 0 1px 0 var(--bmd-highlight),
    0 4px 16px var(--bmd-shadow);
  box-sizing: border-box;
`,ts=fa`
  ${({theme:e})=>es(e.surface.base)}
  border-radius: ${M(1.4)};
`,ns=fa`
  &[data-on='true'] {
    background-color: ${({theme:e})=>e.surface.on};
    --own-sheen: radial-gradient(
      circle at 0 0,
      color-mix(in srgb, var(--on-color, ${({theme:e})=>e.colors.warm}) 12%, transparent),
      transparent 130px
    );
  }
`,rs=fa`
  transition:
    background-color 0.2s ease,
    transform 0.12s ease;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;

  @media (hover: hover) {
    &:hover:not(:disabled) {
      background-color: ${({theme:e})=>e.surface.hover};
    }
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }
`,is=new Set([`number`,`select`,`text`,`button`,`update`,`time`,`datetime`,`date`]),as=new Set([`light`,`cover`,`climate`,`fan`,`lock`,`media_player`,`vacuum`,`valve`,`humidifier`,`water_heater`,`lawn_mower`,`alarm_control_panel`,`camera`,`siren`]),os=new Set([`power`,`energy`,`current`,`voltage`,`power_factor`,`frequency`,`apparent_power`,`reactive_power`]),ss=new Set([`temperature`,`humidity`,`illuminance`,`pressure`,`atmospheric_pressure`,`carbon_dioxide`,`carbon_monoxide`,`volatile_organic_compounds`,`volatile_organic_compounds_parts`,`nitrogen_dioxide`,`pm1`,`pm25`,`pm10`,`aqi`,`moisture`,`sound_pressure`,`gas`,`ozone`,`radon`]),cs=new Set([`motion`,`occupancy`,`presence`,`moving`]),ls=new Set([`temperature`,`humidity`,`pressure`,`atmospheric_pressure`,`battery`]),us=/_action($|_)/,ds=e=>e.slice(0,e.indexOf(`.`)),fs=null;function ps(e,t){if(fs&&fs.entities===e.entities&&fs.states===t)return fs.kinds;let n=new Map;for(let[r,i]of Object.entries(e.entities))i.device_id&&!i.entity_category&&t[r]&&n.set(i.device_id,[...n.get(i.device_id)??[],r]);let r=new Map;for(let[e,i]of n){let n=e=>!!t[e]?.attributes.device_class,a=i.some(e=>as.has(ds(e))),o=i.some(e=>ds(e)===`binary_sensor`&&n(e)),s=i.some(e=>ds(e)===`sensor`&&n(e));r.set(e,{functional:a||o||s,sensorOnly:o&&!a,classified:s||o,switches:a||!o&&i.some(e=>ds(e)===`switch`),detects:i.some(e=>ds(e)===`binary_sensor`&&cs.has(t[e]?.attributes.device_class)),climateOnly:i.filter(e=>ds(e)===`sensor`&&n(e)).every(e=>ls.has(t[e]?.attributes.device_class))})}return fs={entities:e.entities,states:t,kinds:r},r}function ms(e,t,n){let r=ds(e);if(r===`sensor`&&us.test(e))return!0;let i=t.entities[e]?.device_id;if(!i)return!1;let a=ps(t,n).get(i);if(!a?.functional)return!1;if(is.has(r))return!0;if(r===`switch`)return a.sensorOnly;if(r!==`sensor`)return!1;let o=n[e]?.attributes.device_class;return o?os.has(o)?a.switches:a.sensorOnly?!ss.has(o):!1:a.classified}function hs(e,t,n){let r=t.entities[e]?.device_id;if(!r)return 1;let i=ps(t,n).get(r);return i?i.switches?3:i.detects?2:+!i.climateOnly:1}var gs=[`lights`,`climate`,`covers`,`media`,`switches`,`security`,`appliances`,`scenes`,`cameras`,`other`,`sensors`],z=e=>e.slice(0,e.indexOf(`.`)),_s=new Set([`light`,`switch`,`fan`,`input_boolean`,`siren`,`humidifier`,`automation`]),vs=new Set([`scene`,`script`,`button`,`input_button`]),ys=e=>_s.has(z(e)),bs=e=>vs.has(z(e)),xs=new Set([`door`,`window`,`garage_door`,`opening`]),Ss=new Set([`motion`,`occupancy`,`presence`]),Cs=new Set([`garage`,`gate`,`door`]);function ws(e){let t=z(e.entity_id),n=e.attributes.device_class;switch(t){case`light`:return`lights`;case`switch`:case`input_boolean`:case`fan`:return`switches`;case`climate`:case`humidifier`:case`water_heater`:return`climate`;case`cover`:return n&&Cs.has(n)?`security`:`covers`;case`valve`:return`covers`;case`media_player`:return`media`;case`lock`:case`alarm_control_panel`:return`security`;case`camera`:return`cameras`;case`scene`:case`script`:return`scenes`;case`vacuum`:case`lawn_mower`:return`appliances`;case`button`:case`input_button`:case`number`:case`input_number`:case`select`:case`input_select`:case`siren`:return`other`;case`sensor`:case`binary_sensor`:return`sensors`;default:return null}}var Ts=e=>{let t=z(e.entity_id),n=e.attributes.device_class??``;return t===`binary_sensor`?xs.has(n):t===`cover`&&Cs.has(n)},Es=e=>{let t=z(e.entity_id);return t===`binary_sensor`?e.state===`on`:t===`cover`?e.state===`open`||e.state===`opening`||e.state===`closing`:!1},ec=e=>z(e.entity_id)===`binary_sensor`&&Ss.has(e.attributes.device_class??``),tc=e=>!e||e.state===`unavailable`||e.state===`unknown`;function nc(e){if(!e)return!1;let t=z(e.entity_id),n=e.state;switch(t){case`light`:case`switch`:case`fan`:case`input_boolean`:case`siren`:case`humidifier`:case`automation`:return n===`on`;case`media_player`:return n===`playing`||n===`buffering`;case`cover`:case`valve`:return n===`open`||n===`opening`||n===`closing`;case`climate`:{let t=e.attributes.hvac_action;return t?t!==`idle`&&t!==`off`:n!==`off`&&!tc(e)}case`water_heater`:return n!==`off`&&!tc(e);case`vacuum`:case`lawn_mower`:return n===`cleaning`||n===`mowing`||n===`returning`;case`lock`:return n===`unlocked`||n===`open`||n===`opening`||n===`unlocking`;case`binary_sensor`:return n===`on`;case`alarm_control_panel`:return n!==`disarmed`&&!tc(e);default:return!1}}function rc(e,t,n,r){if(!n[e]||r.has(e))return!1;let i=t.entities[e];return!i||!i.hidden&&!i.entity_category}function ic(e,t,n,r){return!n[e]||r.has(e)?!1:!t.entities[e]?.hidden}function ac(e,t){let n=t.entities[e];return n?n.area_id?n.area_id:n.device_id?t.devices[n.device_id]?.area_id??null:null:null}function oc(e,t,n=[]){let r=e?.attributes.friendly_name||t.split(`.`)[1].replace(/_/g,` `);for(let e of n)if(e&&r.length>e.length+1&&r.toLowerCase().startsWith(e.toLowerCase()+` `)){let t=r.slice(e.length+1).trim();return t.charAt(0).toLocaleUpperCase()+t.slice(1)}return r}function sc(e,t){let n=ac(e,t),r=function(e,t){return t.entities[e]?.device_id??null}(e,t),i=r?t.devices[r]:void 0;return[n?t.areas[n]?.name:``,i?.name_by_user||i?.name||``].filter(Boolean)}function cc(e,t,n,r=!1){let i=Object.values(e.areas),a=t=>t.floor_id?e.floors[t.floor_id]?.level??0:-1e3,o=[...i].sort((e,t)=>a(t)-a(e)||e.name.localeCompare(t.name)),s=new Map(t.map((e,t)=>[e,t])),c=[...o].sort((e,t)=>{let n=s.get(e.area_id),r=s.get(t.area_id);return n!==void 0&&r!==void 0?n-r:n===void 0?r===void 0?o.indexOf(e)-o.indexOf(t):1:-1});return r?c:c.filter(e=>!n.has(e.area_id))}function lc(e,t){let n=[];for(let r of e){let e=r.floor_id?t.floors[r.floor_id]??null:null,i=n[n.length-1];i&&i.floor?.floor_id===e?.floor_id?i.areas.push(r):n.push({floor:e,areas:[r]})}return n}function uc(e,t,n,r,i){let a=new Map;for(let o of i??Object.keys(n)){if(!n[o]||ac(o,t)!==e||!rc(o,t,n,r)||e===null&&!t.entities[o])continue;let i=ws(n[o]);if(!i||i===`sensors`&&!fc(n[o]))continue;let s=a.get(i)??[];s.push(o),a.set(i,s)}for(let e of a.values())e.sort();return a}var dc=new Set([`temperature`,`humidity`,`carbon_dioxide`,`pm25`,`pm10`,`volatile_organic_compounds`,`illuminance`,`power`,`energy`,`pressure`,`moisture`,`door`,`window`,`garage_door`,`opening`,`motion`,`occupancy`,`presence`,`smoke`,`gas`,`carbon_monoxide`,`problem`,`safety`]);function fc(e){let t=e.attributes.device_class;return t?dc.has(t):z(e.entity_id)===`sensor`&&typeof e.attributes.unit_of_measurement==`string`}var pc=new Set([`unavailable`,`unknown`]);function mc(e,t,n,r,i){let a=t===`temperature`?e.temperature_entity_id:e.humidity_entity_id;if(a&&r[a])return a;let o=null,s=1/0;for(let a of[...i??Object.keys(r)].sort()){if(!a.startsWith(`sensor.`))continue;let i=r[a];if(!i||i.attributes.device_class!==t||pc.has(i.state)||ac(a,n)!==e.area_id||!rc(a,n,r,new Set))continue;let c=hs(a,n,r);c<s&&(o=a,s=c)}return o}function hc(e,t,n,r,i=rc){let a=[];for(let o of Object.keys(t))r(t[o])&&i(o,e,t,n)&&a.push(o);let o=e=>t[e].attributes.friendly_name??e;return a.sort((e,t)=>o(e).localeCompare(o(t)))}function gc(e,t,n,r){if(n.length||r.length)return[{key:`custom`,name:``,event:null,cameras:n.filter(e=>t[e]),doors:r.filter(e=>t[e])}];let i=new Map;for(let n of Object.values(e.entities)){if(!n.device_id||!t[n.entity_id]||n.hidden)continue;let e=z(n.entity_id),r=t[n.entity_id],a=i.get(n.device_id)??{event:null,cameras:[],doors:[],fermax:!1};n.platform===`fermax_blue`&&(a.fermax=!0),e===`event`&&r.attributes.device_class===`doorbell`?a.event=n.entity_id:e===`camera`&&!n.entity_category?a.cameras.push(n.entity_id):e!==`lock`&&e!==`button`||n.entity_category||a.doors.push(n.entity_id),i.set(n.device_id,a)}let a=[];for(let[n,r]of i){if(!(r.event!==null||r.fermax||r.cameras.length>0&&r.doors.some(e=>e.startsWith(`lock.`))))continue;let i=e.devices[n],o=r.doors.some(e=>e.startsWith(`lock.`))?r.doors.filter(e=>e.startsWith(`lock.`)):r.doors.filter(e=>/door|open|tür|öffn/i.test(e+` `+(t[e].attributes.friendly_name??``)));a.push({key:n,name:i?.name_by_user||i?.name||``,event:r.event,cameras:r.cameras.sort(),doors:o.sort()})}return a.sort((e,t)=>e.name.localeCompare(t.name))}function _c(e){if(e.attributes.device_class!==`battery`)return null;if(z(e.entity_id)===`binary_sensor`)return e.state===`on`?0:e.state===`off`?100:null;if(e.attributes.unit_of_measurement!==`%`)return null;let t=Number(e.state);return Number.isFinite(t)?t:null}function vc(e,t){let n=[`processor_use`,`memory_use_percent`,`disk_use_percent`,`processor_temperature`,`load_15m`],r=[];for(let i of Object.values(e.entities)){if(i.platform!==`systemmonitor`||!t[i.entity_id])continue;let e=n.indexOf(i.translation_key??``);e>=0&&r.push({id:i.entity_id,rank:e})}return r.sort((e,t)=>e.rank-t.rank||e.id.localeCompare(t.id)).map(e=>e.id)}var yc=e=>e[`sun.sun`]?.state===`below_horizon`,bc={light:`mdi:lightbulb`,switch:`mdi:toggle-switch-variant`,fan:`mdi:fan`,input_boolean:`mdi:toggle-switch-variant`,climate:`mdi:thermostat`,humidifier:`mdi:air-humidifier`,water_heater:`mdi:water-boiler`,cover:`mdi:window-shutter`,valve:`mdi:valve`,media_player:`mdi:speaker`,lock:`mdi:lock`,alarm_control_panel:`mdi:shield-home`,camera:`mdi:cctv`,scene:`mdi:palette`,script:`mdi:script-text-play`,button:`mdi:gesture-tap-button`,input_button:`mdi:gesture-tap-button`,vacuum:`mdi:robot-vacuum`,lawn_mower:`mdi:robot-mower`,sensor:`mdi:eye`,binary_sensor:`mdi:checkbox-blank-circle-outline`,person:`mdi:account`,weather:`mdi:weather-partly-cloudy`,update:`mdi:package-up`,siren:`mdi:alarm-light`,number:`mdi:ray-vertex`,select:`mdi:format-list-bulleted`,input_select:`mdi:format-list-bulleted`,input_number:`mdi:ray-vertex`,event:`mdi:bell-ring`},xc={temperature:[`mdi:thermometer`],humidity:[`mdi:water-percent`],battery:[`mdi:battery`],power:[`mdi:flash`],energy:[`mdi:lightning-bolt`],illuminance:[`mdi:brightness-5`],carbon_dioxide:[`mdi:molecule-co2`],pressure:[`mdi:gauge`],door:[`mdi:door-closed`,`mdi:door-open`],garage_door:[`mdi:garage`,`mdi:garage-open`],window:[`mdi:window-closed`,`mdi:window-open`],opening:[`mdi:square-outline`,`mdi:square-rounded-outline`],motion:[`mdi:motion-sensor-off`,`mdi:motion-sensor`],occupancy:[`mdi:home-outline`,`mdi:home`],presence:[`mdi:home-outline`,`mdi:home`],smoke:[`mdi:smoke-detector`,`mdi:smoke-detector-alert`],moisture:[`mdi:water-off`,`mdi:water`],outlet:[`mdi:power-plug-off`,`mdi:power-plug`],tv:[`mdi:television`],speaker:[`mdi:speaker`],blind:[`mdi:blinds`,`mdi:blinds-open`],shutter:[`mdi:window-shutter`,`mdi:window-shutter-open`],curtain:[`mdi:curtains-closed`,`mdi:curtains`],garage:[`mdi:garage`,`mdi:garage-open`],gate:[`mdi:gate`,`mdi:gate-open`],doorbell:[`mdi:doorbell`]};function Sc(e,t){if(e?.attributes.icon)return e.attributes.icon;let n=z(t),r=e?.attributes.device_class;if(r&&xc[r]){let[t,n]=xc[r];return(e?.state===`on`||e?.state===`open`||e?.state===`opening`)&&n||t}return n===`lock`?e?.state===`unlocked`||e?.state===`open`?`mdi:lock-open-variant`:`mdi:lock`:n===`cover`?e?.state===`open`?`mdi:window-shutter-open`:`mdi:window-shutter`:n===`light`&&e?.state!==`on`?`mdi:lightbulb-outline`:bc[n]??`mdi:help-circle-outline`}var Cc=new Set([`mdi`,`hass`]);function wc(e){let t=window;return!!(t.customIcons?.[e]??t.customIconsets?.[e])}function Tc(e){let t=e?.indexOf(`:`)??-1;if(!e||t<=0)return!1;let n=e.slice(0,t);return!Cc.has(n)&&!wc(n)}var Ec=null,el=0,tl=new Set,nl=e=>Array.from(document.querySelectorAll(`script[type="module"]`)).some(t=>t.getAttribute(`src`)===e||t.src===new URL(e,location.href).href),rl=e=>new Promise(t=>{if(nl(e))return t();let n=document.createElement(`script`);n.type=`module`,n.async=!0,n.onload=n.onerror=()=>t(),n.src=e,document.body.appendChild(n)});function il(){return Ec??=so({type:`lovelace/resources`}).then(e=>Promise.all(e.filter(e=>e.type===`module`&&e.url).map(e=>rl(e.url)))).catch(()=>void 0).then(()=>{el+=1,tl.forEach(e=>e())})}var al=e=>(tl.add(e),()=>tl.delete(e)),ol=()=>k.useSyncExternalStore(al,()=>el),sl=null,cl=({icon:e,className:t})=>{let n=sl?.(e);return R.jsx(`svg`,{className:t,viewBox:`0 0 24 24`,width:`1em`,height:`1em`,"aria-hidden":`true`,style:{display:`block`},children:n&&R.jsx(`path`,{d:n,fill:`currentColor`})})},B=k.memo(({icon:e,entity:t,entityId:n,className:r})=>{let i={display:`inline-flex`,"--mdc-icon-size":`1em`},a=e||Sc(t,t?.entity_id??n??``),o=ol(),s=Tc(a);return k.useEffect(()=>{s&&il()},[s]),t&&!e&&customElements.get(`ha-state-icon`)?R.jsx(`ha-state-icon`,{className:r,style:i,hass:P(),stateObj:t},o):customElements.get(`ha-icon`)?R.jsx(`ha-icon`,{className:r,style:i,icon:a},o):R.jsx(cl,{icon:a,className:r})}),ll=[],ul=0,dl=!1,fl=0;function pl(){if(!fl)return;let e=fl;fl=0,ul+=1;try{window.history.go(-e)}catch{--ul}}function ml(){if(ul>0){--ul;return}let e=ll.pop();e&&(e.popped=!0,e.onBack())}function hl(e){dl||=(window.addEventListener(`popstate`,ml),!0);let t={onBack:e,popped:!1};ll.push(t);try{fl>0?(--fl,window.history.replaceState({...window.history.state??{},bmd:ll.length},``)):window.history.pushState({...window.history.state??{},bmd:ll.length},``)}catch{}return()=>{if(t.popped)return;t.popped=!0;let e=ll.indexOf(t);e>=0&&ll.splice(e,1),fl+=1,setTimeout(pl,0)}}var gl={page:`home`,room:null,editing:!1,sheet:null},_l=new Set;function vl(e){gl={...gl,...e},_l.forEach(e=>e())}function yl(){return k.useSyncExternalStore(e=>(_l.add(e),()=>_l.delete(e)),()=>gl)}var bl=[];function xl(e){let t=gl.page;vl({page:e,room:null,sheet:null,editing:!1}),e!==t&&bl.push(hl(()=>{bl.pop(),vl({page:t,room:null,sheet:null,editing:!1})}))}var Sl=e=>vl({room:e}),Cl=e=>vl({editing:e}),wl=e=>vl({sheet:e}),Tl=()=>vl({sheet:null}),El=e=>vl({sheet:{kind:`entity`,entityId:e}});function eu(){(function(){for(let e of ll)e.popped=!0;ll.length=0,fl=0})(),bl.length=0,vl({page:`home`,room:null,sheet:null,editing:!1})}var tu=6e5,V=null;typeof document<`u`&&document.addEventListener(`visibilitychange`,()=>{if(document.visibilityState===`hidden`)V=Date.now();else{if(V!==null&&Date.now()-V>=tu){for(;bl.length;)bl.pop()?.();vl({page:`home`,room:null,sheet:null,editing:!1})}V=null}});var nu={loading:`Loading…`,not_loaded:`Better Mobile Dashboard is not set up. Add it under Settings → Devices & services.`,page_home:`Home`,page_rooms:`Rooms`,page_climate:`Climate`,page_security:`Security`,page_media:`Media`,page_intercom:`Intercom`,page_system:`System`,more:`More`,good_morning:`Good morning`,good_afternoon:`Good afternoon`,good_evening:`Good evening`,good_night:`Good night`,section_glance:`At a glance`,section_quick_actions:`Quick actions`,section_favorites:`Favorites`,section_active:`Active now`,section_rooms:`Rooms`,chip_people:`People`,chip_alarm:`Alarm`,chip_openings:`Open windows and doors`,chip_lights:`Lights on`,chip_media:`Playing`,chip_climate:`Heating and cooling`,chip_updates:`Updates`,chip_batteries:`Low batteries`,chip_notifications:`Notifications`,n_home:`{n} home`,nobody_home:`Nobody home`,n_open:`{n} open`,all_closed:`All closed`,n_lights:`{n} on`,n_playing:`{n} playing`,n_heating:`{n} heating`,n_heating_one:`1 heating`,n_playing_one:`1 playing`,n_updates:`{n} updates`,n_updates_one:`1 update`,n_low:`{n} low`,n_notifications:`{n} new`,favorites_empty:`Nothing pinned yet. Hold any device and tap the star to pin it here.`,quick_actions_empty:`Add scenes, scripts or modes you use often.`,active_empty:`Everything is off.`,all_off:`All off`,all_on:`All on`,lights:`Lights`,switches:`Switches`,climate:`Climate`,covers:`Covers`,media:`Media`,security:`Security`,sensors:`Sensors`,cameras:`Cameras`,other:`Other`,scenes:`Scenes and scripts`,appliances:`Appliances`,unassigned:`Other devices`,no_area:`Without a room`,rooms_empty:`No areas yet. Assign your devices to areas in Home Assistant and they appear here.`,room_empty:`Nothing to show in this room.`,back:`Back`,alarm:`Alarm`,locks:`Locks`,openings:`Windows and doors`,motion:`Motion`,security_empty:`No alarm, locks, door sensors or cameras found.`,climate_empty:`No thermostats or temperature sensors found.`,media_empty:`No media players found.`,intercom_empty:`No doorbell found. A doorbell event, or a camera with a door opener on the same device, shows up here.`,thermostats:`Thermostats`,temperatures:`Temperatures`,target:`Target`,current:`Current`,humidity:`Humidity`,temperature:`Temperature`,last_ring:`Last ring`,never:`never`,open_door:`Open`,tap_again:`Tap again`,reset_to_default:`Default`,hide_for_everyone:`Hide for everyone`,share:`Share`,rooms_show_settings:`Show devices' settings`,rooms_show_settings_hint:`Reporting intervals, sampling modes, LEDs, identify buttons: off, a room shows only what its devices are for. Zigbee2MQTT does not mark these as settings in Home Assistant.`,picker_yours:`On your home page`,picker_add:`Add more`,stat_cpu:`Processor`,stat_memory:`Memory`,stat_disk:`Disk`,stat_swap:`Swap`,stat_cpu_temperature:`CPU temperature`,stat_load:`Load`,unlock:`Unlock`,lock:`Lock`,open:`Open`,close:`Close`,stop:`Stop`,disarm:`Disarm`,arm_home:`Home`,arm_away:`Away`,arm_night:`Night`,arm_vacation:`Vacation`,arm_custom_bypass:`Custom`,enter_code:`Enter code`,updates:`Updates`,up_to_date:`Everything is up to date.`,install:`Install`,installing:`Installing…`,batteries:`Batteries`,batteries_ok:`All batteries fine.`,system_stats:`System`,notifications:`Notifications`,notifications_empty:`No notifications.`,dismiss:`Dismiss`,dismiss_all:`Dismiss all`,people:`People`,app:`This dashboard`,customize:`Customize`,customize_hint:`Pin and unpin your favourites and quick actions — saved for you on every device.`,edit:`Edit`,done:`Done`,reload:`Reload the dashboard`,reload_hint:`Fetches the newest version past the app’s cache.`,update_ready:`A new version is ready`,start_page:`Open on start on all my devices`,start_page_hint:`Home Assistant opens on this dashboard wherever you sign in.`,start_here:`Open on start on this device`,start_here_hint:`Only this phone, app or browser. Your other devices keep their start page.`,start_here_overridden:`On already, for all your devices.`,restart_ha:`Restart Home Assistant`,restart_confirm:`Tap again to restart`,ha_menu:`Home Assistant menu`,favorite:`Favorite`,unfavorite:`Unpin`,hide:`Hide`,unhide:`Show`,details:`More details`,quick_action_add:`Add to quick actions`,quick_action_remove:`Remove from quick actions`,glance_add:`Add to at a glance`,glance_remove:`Remove from at a glance`,add:`Add`,search:`Search`,pages:`Pages`,pages_hint:`The first five in the bar; the rest under More.`,home_sections:`Home page`,chips:`Status chips`,rooms_order:`Rooms`,hidden_items:`Hidden devices`,hidden_none:`Nothing hidden.`,battery_threshold:`Battery low at`,confirm_unlock:`Second tap to unlock`,confirm_unlock_hint:`Locks, garage doors and door openers ask for a second tap.`,reset_layout:`Back to the default layout`,reset_hint:`Forget your changes on all devices.`,make_default:`Use as default for everyone`,make_default_hint:`Users who have not changed theirs see this layout.`,saved:`Saved`,saved_default:`Saved as the default`,move_up:`Move up`,move_down:`Move down`,shown:`Shown`,hidden:`Hidden`,connection_lost:`Connection lost — reconnecting…`,forecast:`Forecast`,feels_like:`Feels like`,wind:`Wind`,today:`Today`,history_24h:`Last 24 hours`,brightness:`Brightness`,color_temp:`Colour temperature`,color:`Colour`,position:`Position`,volume:`Volume`,speed:`Speed`,mode:`Mode`,source:`Source`,nothing_playing:`Nothing playing`,unavailable:`Unavailable`,on:`On`,off:`Off`,min_ago:`{n} min ago`,just_now:`just now`,h_ago:`{n} h ago`,d_ago:`{n} d ago`,version:`Version`,appliance_ready:`Ready`,appliance_delayed:`Waiting to start`,appliance_running:`Running`,appliance_paused:`Paused`,appliance_attention:`Needs attention`,appliance_finished:`Done`,appliance_error:`Error`,appliance_aborting:`Stopping`,unknown:`Unknown`,not_found:`Entity not found`,appliance_left:`{time} left`,appliance_starts_at:`Starts at {time}`,appliance_door_open:`Door open`,duplicate:`Duplicate`,remove:`Remove`,rename:`Rename`,light_power:`On / off`,light_color:`Colour`,light_temperature:`Colour temperature`,light_members:`Lights`,light_presets:`Favourite colours`,settings:`Settings`,background:`Background`,background_dim:`Darken background`,background_blur:`Blur background`,travel_time:`Travel time to work`,route:`Route`,no_map:`Add a Google Maps API key (or an embed URL) in the editor to see the routes here.`,map_key_error:`The map could not be loaded with this key. Enable the Maps JavaScript API and the Routes API for it in the Google Cloud Console.`,map_blocked:`Google blocked the map for this key. Add the Maps JavaScript API to the key’s API restrictions in the Google Cloud Console.`,via:`via`,traffic_delay:`+{minutes} min traffic`,pressure:`Pressure`,pressure_low:`Lowest in 3 days`,pressure_high:`Highest in 3 days`,lightning_nearby:`Lightning nearby`,lightning_none:`None`,lightning_within:`Within {range} {unit}`,lightning_count:`{count} strikes`,lightning_nearest:`Nearest strike`,lightning_direction:`Direction`,lightning_last:`Last strike`,moon_new_moon:`New moon`,moon_waxing_crescent:`Waxing crescent`,moon_first_quarter:`First quarter`,moon_waxing_gibbous:`Waxing gibbous`,moon_full_moon:`Full moon`,moon_waning_gibbous:`Waning gibbous`,moon_last_quarter:`Last quarter`,moon_waning_crescent:`Waning crescent`,moon:`Moon`,moon_lit:`{percent} % lit`,moon_next_full:`Full moon {date}`,rain:`Rain`,uv_index:`UV index`,sunrise:`Sunrise`,sunset:`Sunset`,weather:`Weather`,thunderstorm:`Thunderstorm nearby`,forecast_daily:`Next days`,no_forecast:`This weather service provides no forecast.`,background_pick:`Picture from the media library`,background_url:`Or an address: /local/phone.jpg`,background_default:`The dashboard’s own picture`,blur_strong:`Strong`,blur_none:`None`,open_editor:`Set up the dashboard`,open_editor_hint:`Pages, rooms, weather, openings and players, for everyone in the house`,section_travel:`Way to work`,zigbee_join:`Let devices join`,zigbee_join_open:`Open: new Zigbee devices can join now`,zigbee_join_hint:`Lets a new Zigbee device pair, for a few minutes`,zigbee:`Zigbee`,blur_medium:`Medium`,section_appliances:`Appliances`,section_web:`Webcams and pages`,media_speakers:`Speakers`,speaker_active:`Playing`,speaker_silent:`Silent`,speaker_unknown:`Unknown`,speaker_unpowered:`Switched off`,speaker_FL:`Front left`,speaker_FR:`Front right`,speaker_C:`Centre`,speaker_SL:`Surround left`,speaker_SR:`Surround right`,speaker_SBL:`Surround back left`,speaker_SBR:`Surround back right`,speaker_FHL:`Front height left`,speaker_FHR:`Front height right`,speaker_TML:`Top middle left`,speaker_TMR:`Top middle right`,speaker_RHL:`Rear height left`,speaker_RHR:`Rear height right`,speaker_SW1:`Subwoofer 1 (front)`,speaker_SW2:`Subwoofer 2 (front)`,speaker_SW3:`Subwoofer 3 (rear)`,speaker_SW4:`Subwoofer 4 (rear)`,media_view_reset:`Back to the first view`,speaker_FWL:`Front wide left`,speaker_FWR:`Front wide right`,blur_light:`Light`,appliance_low_salt:`Refill salt`,appliance_low_rinse_aid:`Refill rinse aid`,appliance_low_idos1:`Refill i-DOS 1`,appliance_low_idos2:`Refill i-DOS 2`,appliance_done_at:`Done at {time}`,plug_running_for:`Running for {time}`,plug_done_at:`Done at {time}`,plug_learning_hint:`WashData is still recognising the program: the time left follows once it is sure.`,plug_power_now:`Power now`,plug_last_run:`Last run`,plug_curve:`Power`,plug_expected:`Expected`,plug_this_run:`This run`,plug_elapsed:`Running for`,plug_energy_projected:`Expected use`,plug_runs:`Runs recorded`,appliance_controls:`Run`,appliance_power:`Power`,appliance_start:`Start`,appliance_pause:`Pause`,appliance_resume:`Resume`,appliance_abort:`Stop`,appliance_program:`Program`,appliance_options:`Options`,appliance_salt:`Salt`,appliance_rinse_aid:`Rinse aid`,appliance_temperature:`Temperature`,appliance_spin:`Spin`,appliance_drying_target:`Drying target`,appliance_load:`Recommended load`,appliance_energy:`Energy (estimate)`,appliance_water:`Water (estimate)`,appliance_starts:`Runs so far`,intercom_live_view:`Live picture`,intercom_no_picture:`No picture yet`,intercom_live:`Live`,intercom_next_camera:`Next camera`,intercom_waking:`Waking the camera…`,intercom_dnd:`Do not disturb`,acp_control:`Control`,acp_sun_away:`Sun not on the window: nothing to shade yet`,acp_target:`Target`,acp_manual_until:`Manual until`,acp_automatic:`Automatic control`,acp_reset_manual:`Back to automatic`,acp_badge_auto:`Auto`,acp_badge_manual:`Manual`,acp_badge_weather:`Weather safety`,acp_badge_glare_zone:`Glare`,acp_badge_climate:`Climate`,acp_badge_cloud:`Cloudy`,acp_badge_custom_position:`Custom`,acp_badge_solar:`Solar tracking`,acp_badge_motion:`Nobody here`,acp_badge_off:`Off`,acp_badge_off_schedule:`Off schedule`,acp_status_active:`Active`,acp_status_calibrating:`Calibrating`,acp_status_outside_time_window:`Outside the schedule`,acp_status_position_delta_too_small:`Change too small`,acp_status_time_delta_too_small:`Waiting between moves`,acp_status_manual_override:`Held by hand`,acp_status_automatic_control_off:`Automatic control off`,acp_status_sun_not_visible:`Sun not on the window`,acp_status_weather_override_active:`Weather override`,acp_status_motion_timeout:`Nobody here`,acp_motion_not_configured:`Not set up`,acp_motion_motion_detected:`Someone here`,acp_motion_timeout_pending:`Leaving soon`,acp_motion_no_motion:`Nobody here`,acp_motion_holding:`Holding`,acp_motion_waiting_for_data:`Waiting for data`,acp_climate_summer_mode:`Summer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`In between`,acp_handler_weather:`Weather`,acp_handler_manual_override:`Manual`,acp_handler_custom_position:`Custom position`,acp_handler_motion_timeout:`Occupancy`,acp_handler_cloud_suppression:`Clouds`,acp_handler_climate:`Climate`,acp_handler_glare_zone:`Glare`,acp_handler_solar:`Sun`,acp_handler_default:`Default`,bl_presence:`Presence detected`,bl_nobody:`Nobody here`,bl_night:`Night mode`,bl_simulating:`Simulating presence`,bl_by_hand:`On by hand`,bl_automatic:`On automatically`,bl_switching_off:`Switching off`,bl_back_to_adaptive:`Back to adaptive`,bl_previous_scene:`Previous scene`,bl_scenes:`Scenes`,bl_next_scene:`Next scene`,previous:`Previous`,play_pause:`Play or pause`,next:`Next`,power:`Power`,cinema_presets:`Apps and inputs`,cinema_format:`Audio format`,cinema_mode:`Sound mode`,cinema_devices:`Devices`,cinema_sound:`Sound`,music_playlists:`Playlists`,music_albums:`Albums`,music_artists:`Artists`,music_tracks:`Tracks`,music_radio:`Radio`,music_queue_empty:`Nothing in the queue`,music_remove_from_queue:`Remove from the queue`,music_search:`Search Music Assistant`,music_loading:`Loading…`,music_failed:`Music Assistant did not answer.`,music_nothing_found:`Nothing here.`,music_add_to_queue:`Add to the queue`,music_play_on:`Play on`,music_queue:`Queue`,music_library:`Library`,editor_pages:`Pages in the bar`,editor_pages_hint:`The pages switched on, in this order: up to six in the bottom bar; with more, the first five and More.`,editor_status:`Status badges`,editor_status_hint:`Before the chips: a mode while it is on (away, guests, Zigbee joining), a door while it is open, or a date while it is near, such as the next bin collection.`,editor_new_badge:`New badge`,editor_entity:`Entity`,editor_name:`Name`,editor_name_hint:`Empty for its own`,editor_icon:`Icon`,editor_when:`Shown`,editor_when_on:`While on or open`,editor_days:`Days ahead`,editor_color:`Colour`,editor_color_default:`Default`,editor_add_badge:`Add a badge`,editor_new_quick_action:`New quick action`,editor_add_quick_action:`Add a quick action`,editor_home:`Home page`,editor_sections:`Blocks`,editor_chips:`Chips`,editor_weather:`Weather and outside`,editor_weather_entity:`Weather`,editor_weather_entity_hint:`Empty: the first one that forecasts`,editor_outside:`Sensors outside`,editor_outside_hint:`Your sensors outside: the first temperature and humidity are shown in the weather card, any others under it. Left empty, the ones in a balcony, garden or terrace area are used.`,editor_travel_entity:`Travel time sensor`,editor_maps_key:`Google Maps API key`,editor_maps_key_hint:`With a key the route is drawn with traffic, as on the wall dashboard`,editor_map_url:`Or a Google Maps embed URL`,editor_map_url_hint:`From Share → Embed a map`,editor_work_zone:`Work zone`,editor_work_address:`Or the work address`,editor_defaults:`Starting point for everyone`,editor_defaults_hint:`What a user who has not chosen their own sees. Each user changes theirs on their phone.`,editor_rooms:`Rooms`,editor_rooms_hint:`From Home Assistant's areas: in this order, those switched off left out.`,editor_hidden_scenes:`Scenes left out`,bl_shown_scenes_hint:`Those switched off are left out of the list and skipped by the arrows.`,bl_button_entity:`Extra button`,bl_button_entity_hint:`Any entity, as one more button beside the room: a scene, a script, a switch.`,editor_cinema:`Home cinema`,editor_cinema_main:`Main player`,editor_cinema_options:`Options`,editor_json_invalid:`Not valid JSON yet.`,editor_cinema_options_hint:`players, presets, devices, switches, more, volume, night… as Better Wall Dashboard stores them.`,editor_cinemas:`Home cinema`,editor_cinemas_hint:`Its main player, and the options of the wall dashboard's media tile: import them from there, or edit them as JSON.`,editor_add_cinema:`Add a home cinema`,editor_web_hint:`A web page in a frame on the home page, a webcam's say: an address of Home Assistant's own (a file in /config/www is /local/…) or a full one. One that needs its own styling to fit is best made a page of its own there.`,editor_web_url:`Address`,editor_web_ratio:`Height`,editor_web_ratio_hint:`In percent of the width, as in Home Assistant’s webpage card: 56 is 16:9.`,editor_add_web:`Add a page`,fullscreen:`Full screen`,editor_music_player:`Player`,editor_music_player_hint:`The one to start with. Empty: Music Assistant's first.`,editor_players:`Other players`,editor_players_hint:`Empty: every player that is not the cinema's or Music Assistant's.`,editor_stats_hint:`Empty: System Monitor's processor, memory and disk.`,editor_zigbee_hint:`Switches that let new Zigbee devices join, for admins. Empty: Zigbee2MQTT's permit join.`,editor_hidden_hint:`Left out everywhere the dashboard would show them.`,editor_json_hint:`The whole config. Applied to the draft; saved with Save.`,editor_json_apply:`Apply`,editor_openings_hint:`What counts as open: door and window contacts, and sensors that say how far a door is open, such as a balcony door's template sensor. Empty: every door, window and garage contact.`,editor_climate_hint:`Thermostats and the like. Empty: every one in the house.`,editor_cameras_hint:`Empty: every camera that is not the intercom's.`,editor_auto_hint:`Empty: found by itself.`,editor_intercom_hint:`Empty: doorbells and Fermax Blue intercoms are found by themselves, with their doors.`,editor_doors:`Door openers`,editor_appliances_hint:`One entity of each dishwasher, washer or dryer. Empty: every Home Connect appliance.`,editor_plug_appliances:`Behind a smart plug`,editor_plug_appliances_hint:`Appliances that are not smart come from WashData, by the smart plug in front of them: set them up there, and they show here by themselves.`,editor_imported:`Imported: {what}. Check, then save.`,editor_imported_nothing:`Nothing new to import.`,editor_no_wall:`Better Wall Dashboard is not set up here.`,editor_admins_only:`Only an administrator sets up the dashboard.`,editor_title:`Mobile dashboard`,editor_import_hint:`Copies status icons, openings, weather, way to work, system readings, home cinema, appliances and Better Lighting rooms from Better Wall Dashboard`,editor_import:`Import from wall dashboard`,editor_preview:`Phone preview`,editor_open_dashboard:`Open the dashboard`,editor_discard:`Discard`,save:`Save`,editor_screen_home:`Home`,editor_when_always:`Always, with its state`,editor_screen_rooms:`Rooms`,editor_when_soon:`When it is near`,editor_screen_climate:`Climate`,editor_screen_security:`Security`,editor_screen_media:`Media`,editor_screen_intercom:`Intercom`,editor_screen_system:`System`,editor_screen_appliances:`Appliances`,editor_screen_openings:`Openings`,editor_screen_pages:`Pages`,editor_screen_json:`JSON`,page_energy:`Energy`,energy_now:`Power now`,editor_energy_power_hint:`Power sensors, in watts: a smart meter, a solar inverter. Empty: those of Home Assistant's energy dashboard.`,editor_energy_meters:`Energy meters`,editor_energy_meters_hint:`Counted up for today. Empty: those of Home Assistant's energy dashboard.`,editor_water_meters:`Water meters`,editor_screen_energy:`Energy`,energy_empty:`Nothing to show yet: set up Home Assistant's energy dashboard, or choose the meters in the editor.`,energy_devices:`Used most today`,cover_up:`Up`,cover_stop:`Stop`,cover_down:`Down`,cover_open:`Open`,cover_closed:`Closed`,cover_opening:`Opening`,cover_closing:`Closing`,appliance_needs_care:`Something to refill or see to`,appliance_options_on:`{n} on`,appliance_details:`Details`,appliance_level_full:`Full`,appliance_level_low:`Low`,appliance_level_empty:`Empty`,music_party:`Party`,music_party_needs_token:`Needs a Music Assistant admin token in the integration's options`,music_party_no_plugin:`Music Assistant's Party plugin is not set up`,music_party_failed:`Music Assistant refused the change`,music_party_on_display:`On {name}`,music_party_shown:`Showing the Party dashboard`,music_party_show:`Show the Party dashboard`,music_party_scan:`Scan to add your songs`,music_party_scan_hint:`Point your phone's camera at the code: no app, no account.`,music_party_mode:`Party mode`,music_party_switching:`Switching…`,music_party_on:`Guests can join`,music_party_karaoke:`Karaoke`},ru={en:nu,de:{loading:`Wird geladen…`,not_loaded:`Better Mobile Dashboard ist nicht eingerichtet. Füge es unter Einstellungen → Geräte & Dienste hinzu.`,page_home:`Zuhause`,page_rooms:`Räume`,page_climate:`Klima`,page_security:`Sicherheit`,page_media:`Medien`,page_intercom:`Gegensprechanlage`,page_system:`System`,more:`Mehr`,good_morning:`Guten Morgen`,good_afternoon:`Guten Tag`,good_evening:`Guten Abend`,good_night:`Gute Nacht`,section_glance:`Auf einen Blick`,section_quick_actions:`Schnellaktionen`,section_favorites:`Favoriten`,section_active:`Gerade aktiv`,section_rooms:`Räume`,chip_people:`Personen`,chip_alarm:`Alarm`,chip_openings:`Offene Fenster und Türen`,chip_lights:`Lichter an`,chip_media:`Wiedergabe`,chip_climate:`Heizen und Kühlen`,chip_updates:`Updates`,chip_batteries:`Schwache Batterien`,chip_notifications:`Benachrichtigungen`,n_home:`{n} zuhause`,nobody_home:`Niemand zuhause`,n_open:`{n} offen`,all_closed:`Alles zu`,n_lights:`{n} an`,n_playing:`{n} spielen`,n_playing_one:`1 spielt`,n_heating:`{n} heizen`,n_heating_one:`1 heizt`,n_updates:`{n} Updates`,n_updates_one:`1 Update`,n_low:`{n} schwach`,n_notifications:`{n} neu`,favorites_empty:`Noch nichts angeheftet. Halte ein Gerät gedrückt und tippe auf den Stern.`,quick_actions_empty:`Füge Szenen, Skripte oder Modi hinzu, die du oft brauchst.`,active_empty:`Alles ist aus.`,all_off:`Alle aus`,all_on:`Alle an`,lights:`Licht`,switches:`Schalter`,climate:`Klima`,covers:`Beschattung`,media:`Medien`,security:`Sicherheit`,sensors:`Sensoren`,cameras:`Kameras`,other:`Sonstiges`,scenes:`Szenen und Skripte`,appliances:`Geräte`,unassigned:`Weitere Geräte`,no_area:`Ohne Raum`,rooms_empty:`Noch keine Bereiche. Weise deine Geräte in Home Assistant Bereichen zu, dann erscheinen sie hier.`,room_empty:`In diesem Raum gibt es nichts anzuzeigen.`,back:`Zurück`,alarm:`Alarmanlage`,locks:`Schlösser`,openings:`Fenster und Türen`,motion:`Bewegung`,security_empty:`Keine Alarmanlage, Schlösser, Türsensoren oder Kameras gefunden.`,climate_empty:`Keine Thermostate oder Temperatursensoren gefunden.`,media_empty:`Keine Mediaplayer gefunden.`,intercom_empty:`Keine Türklingel gefunden. Ein Klingel-Ereignis oder eine Kamera mit Türöffner am selben Gerät erscheint hier.`,thermostats:`Thermostate`,temperatures:`Temperaturen`,target:`Soll`,current:`Ist`,humidity:`Luftfeuchte`,temperature:`Temperatur`,last_ring:`Zuletzt geklingelt`,never:`nie`,open_door:`Öffnen`,tap_again:`Nochmal tippen`,reset_to_default:`Standard`,hide_for_everyone:`Für alle ausblenden`,share:`Teilen`,rooms_show_settings:`Geräte-Einstellungen zeigen`,rooms_show_settings_hint:`Meldeintervalle, Abtastmodi, LEDs, Identifizieren-Knöpfe: aus, zeigt ein Raum nur, wofür seine Geräte da sind. Zigbee2MQTT kennzeichnet diese in Home Assistant nicht als Einstellungen.`,picker_yours:`Auf deiner Startseite`,picker_add:`Hinzufügen`,stat_cpu:`Prozessor`,stat_memory:`Arbeitsspeicher`,stat_disk:`Speicher`,stat_swap:`Auslagerung`,stat_cpu_temperature:`CPU-Temperatur`,stat_load:`Last`,unlock:`Aufsperren`,lock:`Zusperren`,open:`Öffnen`,close:`Schließen`,stop:`Stopp`,disarm:`Unscharf`,arm_home:`Zuhause`,arm_away:`Abwesend`,arm_night:`Nacht`,arm_vacation:`Urlaub`,arm_custom_bypass:`Benutzerdefiniert`,enter_code:`Code eingeben`,updates:`Updates`,up_to_date:`Alles ist aktuell.`,install:`Installieren`,installing:`Wird installiert…`,batteries:`Batterien`,batteries_ok:`Alle Batterien in Ordnung.`,system_stats:`System`,notifications:`Benachrichtigungen`,notifications_empty:`Keine Benachrichtigungen.`,dismiss:`Verwerfen`,dismiss_all:`Alle verwerfen`,people:`Personen`,app:`Dieses Dashboard`,customize:`Anpassen`,customize_hint:`Favoriten und Schnellaktionen anheften und lösen — für dich gespeichert, auf jedem Gerät.`,edit:`Bearbeiten`,done:`Fertig`,reload:`Dashboard neu laden`,reload_hint:`Holt die neueste Version am Cache der App vorbei.`,update_ready:`Eine neue Version ist bereit`,start_page:`Auf allen Geräten beim Start öffnen`,start_page_hint:`Home Assistant öffnet mit diesem Dashboard, wo immer du dich anmeldest.`,start_here:`Auf diesem Gerät beim Start öffnen`,start_here_hint:`Nur dieses Handy, diese App oder dieser Browser. Deine anderen Geräte behalten ihre Startseite.`,start_here_overridden:`Schon an, für alle deine Geräte.`,restart_ha:`Home Assistant neu starten`,restart_confirm:`Zum Neustart nochmal tippen`,ha_menu:`Home-Assistant-Menü`,favorite:`Favorit`,unfavorite:`Lösen`,hide:`Ausblenden`,unhide:`Einblenden`,details:`Mehr Details`,quick_action_add:`Zu Schnellaktionen`,quick_action_remove:`Aus Schnellaktionen entfernen`,glance_add:`Zu „Auf einen Blick“`,glance_remove:`Aus „Auf einen Blick“ entfernen`,add:`Hinzufügen`,search:`Suchen`,pages:`Seiten`,pages_hint:`Die ersten fünf in der Leiste, der Rest unter Mehr.`,home_sections:`Startseite`,chips:`Status-Chips`,rooms_order:`Räume`,hidden_items:`Ausgeblendete Geräte`,hidden_none:`Nichts ausgeblendet.`,battery_threshold:`Batterie schwach ab`,confirm_unlock:`Aufsperren mit zweitem Tippen`,confirm_unlock_hint:`Schlösser, Garagentore und Türöffner verlangen ein zweites Tippen.`,reset_layout:`Zurück zum Standard`,reset_hint:`Deine Änderungen auf allen Geräten verwerfen.`,make_default:`Als Standard für alle`,make_default_hint:`Benutzer ohne eigene Anordnung sehen diese.`,saved:`Gespeichert`,saved_default:`Als Standard gespeichert`,move_up:`Nach oben`,move_down:`Nach unten`,shown:`Sichtbar`,hidden:`Ausgeblendet`,connection_lost:`Verbindung verloren — verbinde neu…`,forecast:`Vorhersage`,feels_like:`Gefühlt`,wind:`Wind`,today:`Heute`,history_24h:`Letzte 24 Stunden`,brightness:`Helligkeit`,color_temp:`Farbtemperatur`,color:`Farbe`,position:`Position`,volume:`Lautstärke`,speed:`Geschwindigkeit`,mode:`Modus`,source:`Quelle`,nothing_playing:`Keine Wiedergabe`,unavailable:`Nicht verfügbar`,on:`An`,off:`Aus`,min_ago:`vor {n} Min.`,just_now:`gerade eben`,h_ago:`vor {n} Std.`,d_ago:`vor {n} T.`,version:`Version`,appliance_ready:`Bereit`,appliance_delayed:`Startet später`,appliance_running:`Läuft`,appliance_paused:`Pausiert`,appliance_attention:`Braucht Aufmerksamkeit`,appliance_finished:`Fertig`,appliance_error:`Fehler`,appliance_aborting:`Wird abgebrochen`,unknown:`Unbekannt`,not_found:`Entität nicht gefunden`,appliance_left:`Noch {time}`,appliance_starts_at:`Startet um {time}`,appliance_door_open:`Tür offen`,duplicate:`Duplizieren`,remove:`Entfernen`,rename:`Umbenennen`,light_power:`An / Aus`,light_color:`Farbe`,light_temperature:`Farbtemperatur`,light_members:`Lampen`,light_presets:`Lieblingsfarben`,settings:`Einstellungen`,background:`Hintergrund`,background_dim:`Hintergrund abdunkeln`,background_blur:`Hintergrund weichzeichnen`,travel_time:`Fahrzeit Arbeit`,route:`Route`,no_map:`Im Editor einen Google-Maps-API-Schlüssel (oder eine Einbettungs-URL) eintragen, um die Routen hier zu sehen.`,map_key_error:`Die Karte konnte mit diesem Schlüssel nicht geladen werden. In der Google Cloud Console die Maps JavaScript API und die Routes API dafür aktivieren.`,map_blocked:`Google hat die Karte für diesen Schlüssel blockiert. In der Google Cloud Console die Maps JavaScript API zu den API-Einschränkungen des Schlüssels hinzufügen.`,via:`über`,traffic_delay:`+{minutes} Min. Verkehr`,pressure:`Luftdruck`,pressure_low:`Tiefstwert der letzten 3 Tage`,pressure_high:`Höchstwert der letzten 3 Tage`,lightning_nearby:`Blitze in der Nähe`,lightning_none:`Keine`,lightning_within:`Im Umkreis von {range} {unit}`,lightning_count:`{count} Blitze`,lightning_nearest:`Nächster Einschlag`,lightning_direction:`Richtung`,lightning_last:`Letzter Blitz`,moon_new_moon:`Neumond`,moon_waxing_crescent:`Zunehmende Sichel`,moon_first_quarter:`Erstes Viertel`,moon_waxing_gibbous:`Zunehmender Mond`,moon_full_moon:`Vollmond`,moon_waning_gibbous:`Abnehmender Mond`,moon_last_quarter:`Letztes Viertel`,moon_waning_crescent:`Abnehmende Sichel`,moon:`Mond`,moon_lit:`{percent} % beleuchtet`,moon_next_full:`Vollmond {date}`,rain:`Regen`,uv_index:`UV-Index`,sunrise:`Sonnenaufgang`,sunset:`Sonnenuntergang`,weather:`Wetter`,thunderstorm:`Gewitter in der Nähe`,forecast_daily:`Nächste Tage`,no_forecast:`Dieser Wetterdienst liefert keine Vorhersage.`,background_pick:`Bild aus der Medienbibliothek`,background_url:`Oder eine Adresse: /local/handy.jpg`,background_default:`Das Bild des Dashboards`,blur_strong:`Stark`,blur_none:`Keine`,open_editor:`Dashboard einrichten`,open_editor_hint:`Seiten, Räume, Wetter, Öffnungen und Player, für alle im Haus`,section_travel:`Arbeitsweg`,zigbee_join:`Geräte koppeln`,zigbee_join_open:`Offen: neue Zigbee-Geräte können jetzt beitreten`,zigbee_join_hint:`Lässt ein neues Zigbee-Gerät für ein paar Minuten koppeln`,zigbee:`Zigbee`,blur_medium:`Mittel`,section_appliances:`Geräte`,section_web:`Webcams und Seiten`,media_speakers:`Lautsprecher`,speaker_active:`Spielt`,speaker_silent:`Still`,speaker_unknown:`Unbekannt`,speaker_unpowered:`Ausgeschaltet`,speaker_FL:`Front links`,speaker_FR:`Front rechts`,speaker_C:`Center`,speaker_SL:`Surround links`,speaker_SR:`Surround rechts`,speaker_SBL:`Surround hinten links`,speaker_SBR:`Surround hinten rechts`,speaker_FHL:`Höhe vorne links`,speaker_FHR:`Höhe vorne rechts`,speaker_TML:`Decke Mitte links`,speaker_TMR:`Decke Mitte rechts`,speaker_RHL:`Höhe hinten links`,speaker_RHR:`Höhe hinten rechts`,speaker_SW1:`Subwoofer 1 (vorne)`,speaker_SW2:`Subwoofer 2 (vorne)`,speaker_SW3:`Subwoofer 3 (hinten)`,speaker_SW4:`Subwoofer 4 (hinten)`,media_view_reset:`Zurück zur ersten Ansicht`,speaker_FWL:`Front Wide links`,speaker_FWR:`Front Wide rechts`,blur_light:`Leicht`,appliance_low_salt:`Salz nachfüllen`,appliance_low_rinse_aid:`Klarspüler nachfüllen`,appliance_low_idos1:`i-DOS 1 nachfüllen`,appliance_low_idos2:`i-DOS 2 nachfüllen`,appliance_done_at:`Fertig um {time}`,plug_running_for:`Läuft seit {time}`,plug_done_at:`Fertig um {time}`,plug_learning_hint:`WashData erkennt das Programm noch: Die Restzeit folgt, sobald es sicher ist.`,plug_power_now:`Leistung jetzt`,plug_last_run:`Letzter Lauf`,plug_curve:`Leistung`,plug_expected:`Erwartet`,plug_this_run:`Dieser Lauf`,plug_elapsed:`Läuft seit`,plug_energy_projected:`Erwarteter Verbrauch`,plug_runs:`Aufgezeichnete Läufe`,appliance_controls:`Programmablauf`,appliance_power:`Ein/Aus`,appliance_start:`Starten`,appliance_pause:`Pausieren`,appliance_resume:`Fortsetzen`,appliance_abort:`Abbrechen`,appliance_program:`Programm`,appliance_options:`Optionen`,appliance_salt:`Salz`,appliance_rinse_aid:`Klarspüler`,appliance_temperature:`Temperatur`,appliance_spin:`Schleudern`,appliance_drying_target:`Trockenziel`,appliance_load:`Empfohlene Beladung`,appliance_energy:`Energie (Schätzung)`,appliance_water:`Wasser (Schätzung)`,appliance_starts:`Bisherige Starts`,intercom_live_view:`Live-Bild`,intercom_no_picture:`Noch kein Bild`,intercom_live:`Live`,intercom_next_camera:`Nächste Kamera`,intercom_waking:`Kamera wird geweckt…`,intercom_dnd:`Nicht stören`,acp_control:`Steuerung`,acp_sun_away:`Sonne nicht am Fenster: noch nichts zu beschatten`,acp_target:`Ziel`,acp_manual_until:`Manuell bis`,acp_automatic:`Automatik`,acp_reset_manual:`Zurück zur Automatik`,acp_badge_auto:`Auto`,acp_badge_manual:`Manuell`,acp_badge_weather:`Wetterschutz`,acp_badge_glare_zone:`Blendung`,acp_badge_climate:`Klima`,acp_badge_cloud:`Bewölkt`,acp_badge_custom_position:`Eigene Position`,acp_badge_solar:`Sonnennachführung`,acp_badge_motion:`Niemand da`,acp_badge_off:`Aus`,acp_badge_off_schedule:`Außerhalb Zeitplan`,acp_status_active:`Aktiv`,acp_status_calibrating:`Kalibriert`,acp_status_outside_time_window:`Außerhalb des Zeitplans`,acp_status_position_delta_too_small:`Änderung zu klein`,acp_status_time_delta_too_small:`Wartet zwischen Bewegungen`,acp_status_manual_override:`Von Hand gehalten`,acp_status_automatic_control_off:`Automatik aus`,acp_status_sun_not_visible:`Sonne nicht am Fenster`,acp_status_weather_override_active:`Wetterschutz aktiv`,acp_status_motion_timeout:`Niemand da`,acp_motion_not_configured:`Nicht eingerichtet`,acp_motion_motion_detected:`Jemand da`,acp_motion_timeout_pending:`Läuft ab`,acp_motion_no_motion:`Niemand da`,acp_motion_holding:`Hält`,acp_motion_waiting_for_data:`Wartet auf Daten`,acp_climate_summer_mode:`Sommer`,acp_climate_winter_mode:`Winter`,acp_climate_intermediate:`Übergang`,acp_handler_weather:`Wetter`,acp_handler_manual_override:`Manuell`,acp_handler_custom_position:`Eigene Position`,acp_handler_motion_timeout:`Anwesenheit`,acp_handler_cloud_suppression:`Wolken`,acp_handler_climate:`Klima`,acp_handler_glare_zone:`Blendung`,acp_handler_solar:`Sonne`,acp_handler_default:`Standard`,bl_presence:`Anwesenheit erkannt`,bl_nobody:`Niemand da`,bl_night:`Nachtmodus`,bl_simulating:`Anwesenheit wird simuliert`,bl_by_hand:`Von Hand an`,bl_automatic:`Automatisch an`,bl_switching_off:`Schaltet ab`,bl_back_to_adaptive:`Zurück zu adaptiv`,bl_previous_scene:`Vorherige Szene`,bl_scenes:`Szenen`,bl_next_scene:`Nächste Szene`,previous:`Zurück`,play_pause:`Wiedergabe oder Pause`,next:`Weiter`,power:`Ein/Aus`,cinema_presets:`Apps und Eingänge`,cinema_format:`Tonformat`,cinema_mode:`Klangmodus`,cinema_devices:`Geräte`,cinema_sound:`Klang`,music_playlists:`Playlists`,music_albums:`Alben`,music_artists:`Interpreten`,music_tracks:`Titel`,music_radio:`Radio`,music_queue_empty:`Die Warteschlange ist leer`,music_remove_from_queue:`Aus der Warteschlange entfernen`,music_search:`In Music Assistant suchen`,music_loading:`Wird geladen…`,music_failed:`Music Assistant hat nicht geantwortet.`,music_nothing_found:`Nichts gefunden.`,music_add_to_queue:`Zur Warteschlange hinzufügen`,music_play_on:`Abspielen auf`,music_queue:`Warteschlange`,music_library:`Mediathek`,editor_pages:`Seiten in der Leiste`,editor_pages_hint:`Die eingeschalteten Seiten, in dieser Reihenfolge: bis zu sechs in der unteren Leiste; bei mehr die ersten fünf und Mehr.`,editor_status:`Status-Badges`,editor_status_hint:`Vor den Chips: ein Modus, solange er an ist (Abwesend, Gäste, Zigbee-Kopplung), eine Tür, solange sie offen ist, oder ein Termin, solange er nahe ist, etwa die nächste Müllabfuhr.`,editor_new_badge:`Neues Badge`,editor_entity:`Entität`,editor_name:`Name`,editor_name_hint:`Leer für den eigenen`,editor_icon:`Symbol`,editor_when:`Angezeigt`,editor_when_on:`Solange an oder offen`,editor_days:`Tage vorher`,editor_color:`Farbe`,editor_color_default:`Standard`,editor_add_badge:`Badge hinzufügen`,editor_new_quick_action:`Neue Schnellaktion`,editor_add_quick_action:`Schnellaktion hinzufügen`,editor_home:`Startseite`,editor_sections:`Bereiche`,editor_chips:`Chips`,editor_weather:`Wetter und draußen`,editor_weather_entity:`Wetter`,editor_weather_entity_hint:`Leer: das erste mit Vorhersage`,editor_outside:`Sensoren draußen`,editor_outside_hint:`Deine Sensoren draußen: die erste Temperatur und Luftfeuchtigkeit stehen in der Wetterkarte, weitere darunter. Leer gelassen, werden die aus einem Balkon-, Garten- oder Terrassen-Bereich genommen.`,editor_travel_entity:`Fahrzeit-Sensor`,editor_maps_key:`Google-Maps-API-Schlüssel`,editor_maps_key_hint:`Mit Schlüssel wird die Route samt Verkehr gezeichnet, wie am Wand-Dashboard`,editor_map_url:`Oder eine Google-Maps-Einbettungs-URL`,editor_map_url_hint:`Aus Teilen → Karte einbetten`,editor_work_zone:`Zone Arbeit`,editor_work_address:`Oder die Adresse der Arbeit`,editor_defaults:`Startpunkt für alle`,editor_defaults_hint:`Was ein Benutzer ohne eigene Auswahl sieht. Jeder ändert seine am eigenen Handy.`,editor_rooms:`Räume`,editor_rooms_hint:`Aus den Bereichen von Home Assistant: in dieser Reihenfolge, ausgeschaltete weggelassen.`,editor_hidden_scenes:`Ausgeblendete Szenen`,bl_shown_scenes_hint:`Ausgeschaltete fehlen in der Liste und werden von den Pfeilen übersprungen.`,bl_button_entity:`Zusätzlicher Button`,bl_button_entity_hint:`Eine beliebige Entität als weiterer Button neben dem Raum: eine Szene, ein Skript, ein Schalter.`,editor_cinema:`Heimkino`,editor_cinema_main:`Haupt-Player`,editor_cinema_options:`Optionen`,editor_json_invalid:`Noch kein gültiges JSON.`,editor_cinema_options_hint:`players, presets, devices, switches, more, volume, night … wie Better Wall Dashboard sie speichert.`,editor_cinemas:`Heimkino`,editor_cinemas_hint:`Sein Haupt-Player und die Optionen der Medien-Kachel des Wand-Dashboards: von dort übernehmen oder als JSON bearbeiten.`,editor_add_cinema:`Heimkino hinzufügen`,editor_web_hint:`Eine Webseite in einem Rahmen auf der Startseite, etwa eine Webcam: eine Adresse von Home Assistant selbst (eine Datei in /config/www ist /local/…) oder eine vollständige. Eine, die eigenes Styling braucht, legt man am besten dort als eigene Seite an.`,editor_web_url:`Adresse`,editor_web_ratio:`Höhe`,editor_web_ratio_hint:`In Prozent der Breite, wie in Home Assistants Webseiten-Karte: 56 ist 16:9.`,editor_add_web:`Seite hinzufügen`,fullscreen:`Vollbild`,editor_music_player:`Player`,editor_music_player_hint:`Der Start-Player. Leer: der erste von Music Assistant.`,editor_players:`Weitere Player`,editor_players_hint:`Leer: jeder Player außer denen des Heimkinos und von Music Assistant.`,editor_stats_hint:`Leer: Prozessor, Speicher und Festplatte von System Monitor.`,editor_zigbee_hint:`Schalter zum Koppeln neuer Zigbee-Geräte, für Admins. Leer: permit join von Zigbee2MQTT.`,editor_hidden_hint:`Überall weggelassen, wo das Dashboard sie zeigen würde.`,editor_json_hint:`Die ganze Konfiguration. Wird in den Entwurf übernommen; Speichern speichert.`,editor_json_apply:`Übernehmen`,editor_openings_hint:`Was als offen zählt: Tür- und Fensterkontakte und Sensoren, die sagen, wie weit eine Tür offen ist, etwa der Template-Sensor einer Balkontür. Leer: alle Tür-, Fenster- und Garagenkontakte.`,editor_climate_hint:`Thermostate und Ähnliches. Leer: alle im Haus.`,editor_cameras_hint:`Leer: jede Kamera außer der Gegensprechanlage.`,editor_auto_hint:`Leer: von selbst gefunden.`,editor_intercom_hint:`Leer: Türklingeln und Fermax-Blue-Sprechanlagen werden samt Türen von selbst gefunden.`,editor_doors:`Türöffner`,editor_appliances_hint:`Je eine Entität pro Geschirrspüler, Waschmaschine oder Trockner. Leer: alle Home-Connect-Geräte.`,editor_plug_appliances:`Über einen Zwischenstecker`,editor_plug_appliances_hint:`Geräte, die nicht smart sind, kommen über ihren Zwischenstecker von WashData: Dort eingerichtet, erscheinen sie hier von selbst.`,editor_imported:`Übernommen: {what}. Prüfen, dann speichern.`,editor_imported_nothing:`Nichts Neues zu übernehmen.`,editor_no_wall:`Better Wall Dashboard ist hier nicht eingerichtet.`,editor_admins_only:`Nur ein Administrator richtet das Dashboard ein.`,editor_title:`Mobiles Dashboard`,editor_import_hint:`Übernimmt Statussymbole, Öffnungen, Wetter, Arbeitsweg, Systemwerte, Heimkino, Geräte und Better-Lighting-Räume vom Better Wall Dashboard`,editor_import:`Vom Wand-Dashboard übernehmen`,editor_preview:`Handy-Vorschau`,editor_open_dashboard:`Dashboard öffnen`,editor_discard:`Verwerfen`,save:`Speichern`,editor_screen_home:`Start`,editor_when_always:`Immer, mit Zustand`,editor_screen_rooms:`Räume`,editor_when_soon:`Wenn es bald ist`,editor_screen_climate:`Klima`,editor_screen_security:`Sicherheit`,editor_screen_media:`Medien`,editor_screen_intercom:`Gegensprechanlage`,editor_screen_system:`System`,editor_screen_appliances:`Geräte`,editor_screen_openings:`Öffnungen`,editor_screen_pages:`Seiten`,editor_screen_json:`JSON`,page_energy:`Energie`,energy_now:`Leistung jetzt`,editor_energy_power_hint:`Leistungssensoren in Watt: ein Smart Meter, ein Wechselrichter. Leer: die des Energie-Dashboards von Home Assistant.`,editor_energy_meters:`Stromzähler`,editor_energy_meters_hint:`Für heute aufsummiert. Leer: die des Energie-Dashboards von Home Assistant.`,editor_water_meters:`Wasserzähler`,editor_screen_energy:`Energie`,energy_empty:`Noch nichts zu zeigen: das Energie-Dashboard von Home Assistant einrichten oder die Zähler im Editor wählen.`,energy_devices:`Heute am meisten verbraucht`,cover_up:`Hoch`,cover_stop:`Stopp`,cover_down:`Runter`,cover_open:`Geöffnet`,cover_closed:`Geschlossen`,cover_opening:`Öffnet`,cover_closing:`Schließt`,appliance_needs_care:`Etwas nachzufüllen oder zu prüfen`,appliance_options_on:`{n} aktiv`,appliance_details:`Details`,appliance_level_full:`Voll`,appliance_level_low:`Fast leer`,appliance_level_empty:`Leer`,music_party:`Party`,music_party_needs_token:`Braucht ein Admin-Token von Music Assistant in den Optionen der Integration`,music_party_no_plugin:`Das Party-Plugin von Music Assistant ist nicht eingerichtet`,music_party_failed:`Music Assistant hat die Änderung abgelehnt`,music_party_on_display:`Auf {name}`,music_party_shown:`Zeigt das Party-Dashboard`,music_party_show:`Party-Dashboard zeigen`,music_party_scan:`Scannen und eigene Songs hinzufügen`,music_party_scan_hint:`Die Handykamera auf den Code richten: keine App, kein Konto.`,music_party_mode:`Partymodus`,music_party_switching:`Wird umgeschaltet…`,music_party_on:`Gäste können beitreten`,music_party_karaoke:`Karaoke`}};function iu(e,t,n){let r=ru[e.split(`-`)[0]]??nu,i=`${t}_one`,a=n?.n!==void 0&&Number(n.n)===1&&i in nu?i:t,o=r[a]??nu[a]??t;if(n)for(let[e,t]of Object.entries(n))o=o.replace(`{${e}}`,String(t));return o}function H(){let e=ao();return(t,n)=>iu(e,t,n)}function au(e,t){if(t===void 0||t===`unavailable`||t===`unknown`)return null;switch(e.split(`.`)[0]){case`binary_sensor`:case`input_boolean`:case`switch`:return t===`on`;case`cover`:return t===`open`||t===`opening`||t===`closing`;case`lock`:return t===`unlocked`||t===`open`||t===`opening`;default:return t.trim()!==``&&Number.isFinite(Number(t))?Number(t)>0:t!==`closed`&&t!==`off`}}function ou(e){let t=0;for(let{entityId:n,state:r}of e)n.startsWith(`sensor.`)&&r!==void 0&&Number.isFinite(Number(r))?t+=Math.max(0,Math.round(Number(r))):au(n,r)&&(t+=1);return t}var su=new Set([`homeconnect_ws`,`home_connect`,`home_connect_alt`,`miele`,`lg_thinq`,`smartthings`,`electrolux_status`,`candy`,`haier`,`hon`,`whirlpool`,`aeg`]);function cu(e,t){let n=e.entities[t];if(!n)return!1;if(n.platform&&su.has(n.platform))return!0;let r=n.device_id;return r?Object.values(e.entities).some(e=>e.device_id===r&&e.entity_id!==t&&/program|operation_state|washer|dryer|dishwasher/.test(e.translation_key??e.entity_id)):!1}function lu(e,t,n){return t.openings.length?t.openings.filter(t=>e.states[t]):Object.keys(e.states).filter(t=>Ts(e.states[t])&&rc(t,e,e.states,n)&&!cu(e,t)).sort()}function uu(e,t,n){let r=``,i=``,a=``,o=Date.now();for(let t in e.states){let n=e.states[t],s=z(t);s===`alarm_control_panel`&&n.state===`triggered`?r=N.colors.alert:s===`update`&&n.state===`on`&&e.user?.is_admin&&!e.entities[t]?.hidden?i=N.colors.accent:s===`event`&&n.attributes.device_class===`doorbell`&&o-Date.parse(n.state)<3e5&&(a=N.colors.alert)}return!r&&function(e,t,n){return lu(e,t,n).filter(t=>au(t,e.states[t]?.state)===!0)}(e,t,n).length&&(r=N.colors.warm),[r,i,a].join(`,`)}function du(e){let t=new Set(e.hidden_entities),[n,r,i]=F(n=>uu(n,e,t),`,,`).split(`,`);return{security:n,system:r,intercom:i}}var fu={home:`mdi:home-variant`,rooms:`mdi:sofa`,climate:`mdi:thermostat`,security:`mdi:shield-home`,media:`mdi:play-circle`,intercom:`mdi:doorbell-video`,energy:`mdi:lightning-bolt`,system:`mdi:cog`},pu=j.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  padding: ${M(1.8)} max(${M(1)}, ${ba(`left`)}) max(${M(1.4)}, calc(${ba(`bottom`)} + ${M(.5)}))
    max(${M(1)}, ${ba(`right`)});
  background: linear-gradient(
    to bottom,
    rgba(var(--bmd-fade-bar), 0),
    rgba(var(--bmd-fade-bar), 0.88) ${M(1.8)},
    rgba(var(--bmd-fade-bar), 0.97)
  );
  /* Swipes that start here are the system's or nobody's: never a scroll of
     the page, never a tap on what is behind. */
  touch-action: none;
`,mu=j.nav`
  max-width: ${M(38)};
  margin: 0 auto;
  padding: ${M(.5)};
  border-radius: 999px;
  ${({theme:e})=>es(e.surface.bar,22)}
  box-shadow:
    inset 0 1px 0 var(--bmd-highlight),
    0 ${M(.6)} ${M(2.4)} rgba(0, 0, 0, 0.45);
`,hu=.3,gu=j.div`
  --unit: calc((100% - ${M(hu)} * (var(--n) - 1)) / var(--n));
  position: relative;
  display: flex;
  gap: ${M(hu)};

  .highlight {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--i) * (var(--unit) + ${M(hu)}));
    width: var(--unit);
    border-radius: 999px;
    background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 26%, transparent);
    box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.07);
    transition: left 0.38s cubic-bezier(0.3, 1.2, 0.4, 1);
    pointer-events: none;
  }

  .highlight[data-hidden='true'] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .highlight {
      transition: none;
    }
  }
`,_u=j.button`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: ${M(4.2)};
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>e.text.muted};
  transition: color 0.25s ease;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;

  .icon {
    font-size: ${M(1.95)};
    transition: transform 0.2s ease;
  }

  /* No wash on hover: it would sit beside the highlight and look cut off. */
  @media (hover: hover) {
    &:hover {
      color: ${({theme:e})=>e.text.primary};
    }
  }

  &:active .icon {
    transform: scale(0.88);
  }

  &[aria-current='page'] {
    color: var(--bmd-strong);
  }

  .dot {
    position: absolute;
    top: ${M(.7)};
    left: calc(50% + ${M(.75)});
    width: ${M(.7)};
    height: ${M(.7)};
    border-radius: 50%;
    background: var(--dot, ${({theme:e})=>e.colors.alert});
    box-shadow: 0 0 0 2px var(--bmd-ring);
  }
`;function vu(e,t){if(e.length<=6)return{bar:e,more:[]};let n=e.slice(0,5),r=e.slice(5);return r.includes(t)&&(n[n.length-1]=t),{bar:n,more:r}}var yu=k.memo(({pages:e})=>{let t=H(),{page:n}=yl(),r=du(wo()),{bar:i,more:a}=vu(e,n),o=i.length+ +!!a.length,s=i.indexOf(n),c=a.some(e=>e!==n&&r[e]);return R.jsx(mu,{"aria-label":t(`pages`),children:R.jsxs(gu,{style:{"--n":o,"--i":Math.max(0,s)},children:[R.jsx(`span`,{className:`highlight`,"aria-hidden":`true`,"data-hidden":s<0}),i.map(e=>R.jsxs(_u,{type:`button`,"aria-label":t(`page_${e}`),title:t(`page_${e}`),"aria-current":n===e?`page`:void 0,onClick:()=>xl(e),children:[R.jsx(B,{className:`icon`,icon:fu[e]}),r[e]&&R.jsx(`span`,{className:`dot`,style:{"--dot":r[e]}})]},e)),a.length>0&&R.jsxs(_u,{type:`button`,"aria-label":t(`more`),title:t(`more`),"aria-haspopup":`dialog`,onClick:()=>wl({kind:`more`}),children:[R.jsx(B,{className:`icon`,icon:`mdi:dots-horizontal`}),c&&R.jsx(`span`,{className:`dot`})]})]})})}),bu=j.section`
  display: flex;
  flex-direction: column;
  gap: ${M(.9)};
  min-width: 0;
`,U=j.header`
  display: flex;
  align-items: center;
  gap: ${M(.8)};
  min-height: ${M(2.6)};
  padding: 0 ${M(.2)};

  h2 {
    flex: 1;
    min-width: 0;
    font-size: ${M(1.25)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .count {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.muted};
    font-weight: 500;
  }
`,xu=j.div`
  ${ts}
  padding: ${M(1.3)};
  min-width: 0;
`,Su=j.p`
  ${ts}
  padding: ${M(1.4)};
  font-size: ${M(1.05)};
  line-height: 1.45;
  color: ${({theme:e})=>e.text.secondary};
`,Cu=fa`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${M(14.5)}, 1fr));
  gap: ${M(.9)};
`,wu=j.div`
  ${Cu}
`;j.div`
  display: flex;
  gap: ${M(.9)};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 var(--page-pad);
  margin: 0 calc(-1 * var(--page-pad));
  padding: ${M(.2)} var(--page-pad) ${M(.6)};
  scrollbar-width: none;
  overscroll-behavior-x: contain;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    scroll-snap-align: start;
    flex: none;
  }
`;var Tu=j.button`
  ${({theme:e})=>es(e.surface.base)}
  ${rs}
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({$size:e=3.4})=>M(e)};
  height: ${({$size:e=3.4})=>M(e)};
  border-radius: 50%;
  font-size: ${({$size:e=3.4})=>M(e*.46)};
  color: ${({theme:e,$tint:t})=>t??e.text.primary};
  box-shadow: none;

  &:disabled {
    opacity: 0.4;
  }
`,W=j.button`
  ${({theme:e})=>es(e.surface.raised)}
  ${rs}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${M(.5)};
  min-height: ${M(3.2)};
  padding: 0 ${M(1.3)};
  border-radius: ${M(1.6)};
  font-size: ${M(1.05)};
  font-weight: 600;
  white-space: nowrap;
  box-shadow: none;
  color: ${({theme:e,$tint:t,$solid:n})=>n?`#111`:t??e.text.primary};
  ${({$tint:e,$solid:t})=>t&&e?`background-color: ${e}; background-image: none; border-color: transparent;`:e?`background-color: color-mix(in srgb, ${e} 16%, transparent);`:``}

  &:disabled {
    opacity: 0.45;
  }

  .icon {
    font-size: ${M(1.3)};
  }
`,Eu=j.div`
  display: flex;
  align-items: center;
  gap: ${M(1)};
  min-height: ${M(4)};
  min-width: 0;

  & + & {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  > .icon {
    flex: none;
    width: ${M(2.8)};
    height: ${M(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.35)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  > .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: ${M(.15)};
  }

  .name {
    font-size: ${M(1.1)};
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sub {
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > .end {
    flex: none;
    display: flex;
    align-items: center;
    gap: ${M(.5)};
    font-size: ${M(1.05)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,ed=j(Eu).attrs({as:`button`,type:`button`})`
  width: 100%;
  text-align: left;
  ${rs}
  border-radius: ${M(.8)};

  &:active:not(:disabled) {
    transform: none;
    background-color: ${({theme:e})=>e.surface.pressed};
  }
`,td=({checked:e,onChange:t,label:n})=>R.jsx(nd,{type:`button`,role:`switch`,"aria-checked":e,"aria-label":n,"data-on":e,onClick:()=>t(!e)}),nd=j.button`
  position: relative;
  flex: none;
  width: ${M(4.2)};
  height: ${M(2.5)};
  border-radius: ${M(1.25)};
  background: rgba(var(--bmd-ink), 0.14);
  transition: background 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    top: ${M(.25)};
    left: ${M(.25)};
    width: ${M(2)};
    height: ${M(2)};
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }

  &[data-on='true'] {
    background: ${({theme:e})=>e.colors.success};
  }

  &:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.accent};
    outline-offset: 2px;
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &[data-on='true']::after {
    transform: translateX(${M(1.7)});
  }
`,rd=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${M(.5)};

  button {
    ${({theme:e})=>es(e.surface.base)}
    ${rs}
    box-shadow: none;
    min-height: ${M(3)};
    padding: 0 ${M(1.1)};
    border-radius: ${M(1.5)};
    font-size: ${M(1)};
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
  }

  button[aria-pressed='true'] {
    background-color: color-mix(in srgb, var(--tint, #4aa8e0) 26%, transparent);
    border-color: color-mix(in srgb, var(--tint, #4aa8e0) 50%, transparent);
    color: var(--bmd-strong);
  }
`,id=j.div`
  font-size: ${M(.95)};
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({theme:e})=>e.text.muted};
  padding: 0 ${M(.2)};
`,ad=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(.8)};
`,od=j.div`
  max-width: ${M(40)};
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: ${M(.8)};
  padding: ${M(.75)} ${M(.75)} ${M(.75)} ${M(1.4)};
  border-radius: ${M(2.6)};
  ${es(`rgba(40, 32, 18, 0.8)`,22)}

  p {
    flex: 1;
    min-width: 0;
    font-size: ${M(.95)};
    line-height: 1.35;
    color: ${({theme:e})=>e.text.secondary};
  }
`,sd=()=>{let e=H();return R.jsxs(od,{children:[R.jsx(`p`,{children:e(`customize_hint`)}),R.jsx(W,{type:`button`,onClick:()=>wl({kind:`customize`}),children:R.jsx(B,{className:`icon`,icon:`mdi:tune-variant`})}),R.jsx(W,{type:`button`,$tint:N.colors.warm,$solid:!0,onClick:()=>Cl(!1),children:e(`done`)})]})},cd=ya`
  from { transform: translateY(100%); }
  to { transform: none; }
`,ld=ya`
  from { opacity: 0; }
  to { opacity: 1; }
`;(function(){let e=typeof window<`u`?window.visualViewport:null;if(!e)return;let t=()=>document.documentElement.style.setProperty(`--bmd-visible`,`${Math.round(e.height)}px`);t(),e.addEventListener(`resize`,t)})();var ud=j.dialog`
  /* In the top layer: nothing of the page can cover it or cut it off. */
  position: fixed;
  inset: auto 0 0 0;
  margin: 0 auto;
  width: 100%;
  max-width: ${M(40)};
  max-height: calc(min(var(--bmd-visible, 100dvh), 100dvh) - max(${M(3)}, calc(${ba(`top`)} + ${M(1)})));
  padding: 0;
  border-radius: ${M(2)} ${M(2)} 0 0;
  ${({theme:e})=>es(e.surface.sheet,30)}
  border-bottom: none;
  color: ${({theme:e})=>e.text.primary};
  font-family: ${({theme:e})=>e.font};
  /* The body scrolls; should the sheet still come out taller than the
     screen, the sheet itself does, rather than hiding its foot. */
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  &[open] {
    display: flex;
    flex-direction: column;
    animation: ${cd} 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &::backdrop {
    background: ${({theme:e})=>e.backdrop};
    animation: ${ld} 0.3s ease-out;
  }

  &:focus {
    outline: none;
  }

  /* Wide enough to float: a card in the middle, not a drawer -- but never
     in the editor's phone, which is a phone whatever the editor's width. */
  @media (min-width: 700px) {
    &:not([data-preview]) {
      inset: 0;
      margin: auto;
      border-radius: ${M(2)};
      border-bottom: 1px solid rgba(var(--bmd-ink), 0.08);
      max-height: min(${M(64)}, calc(min(var(--bmd-visible, 100dvh), 100dvh) - ${M(6)}));
    }
  }

  /* In the editor's phone: not in the top layer (showModal puts it over
     the whole editor), but held by the phone -- whose transform makes it
     the box a fixed element is placed in. */
  &[data-preview] {
    z-index: 20;
    max-height: calc(100% - ${M(4)});
  }
`,dd=j.div`
  position: fixed;
  inset: 0;
  z-index: 19;
  background: ${({theme:e})=>e.backdrop};
  animation: ${ld} 0.3s ease-out;
`,fd=j.div`
  flex: none;
  padding: ${M(.8)} 0 ${M(.2)};
  touch-action: none;
  cursor: grab;

  &::before {
    content: '';
    display: block;
    width: ${M(3.2)};
    height: ${M(.4)};
    margin: 0 auto;
    border-radius: ${M(.2)};
    background: rgba(var(--bmd-ink), 0.25);
  }
`,pd=j.header`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${M(1)};
  padding: ${M(.6)} ${M(1.6)} ${M(1)};
  touch-action: none;

  h2 {
    flex: 1;
    min-width: 0;
    font-size: ${M(1.45)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,md=j.button`
  flex: none;
  width: ${M(3)};
  height: ${M(3)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${M(1.4)};
  color: ${({theme:e})=>e.text.secondary};
  background: rgba(var(--bmd-ink), 0.07);
  transition: background 0.15s ease;

  &:active {
    background: rgba(var(--bmd-ink), 0.14);
  }
`,hd=j.div`
  flex: none;
  display: flex;
  flex-direction: column;
  gap: ${M(1)};
  padding: 0 ${M(1.6)} ${M(1)};
  border-bottom: 1px solid rgba(var(--bmd-ink), 0.06);
  margin-bottom: ${M(1)};
`,gd=j.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 ${M(1.6)} max(${M(1.6)}, calc(${ba(`bottom`)} + ${M(.8)}));
  display: flex;
  flex-direction: column;
  gap: ${M(1.2)};

  /* The body scrolls; what is in it keeps its height. A card that clips
     its corners (overflow: hidden) could otherwise be squeezed to fit, cut
     off with nothing to scroll -- what happened on a desktop's shorter
     window. */
  > * {
    flex-shrink: 0;
  }
`,_d=e=>e.open?R.jsx(vd,{...e}):null,vd=({onClose:e,title:t,leading:n,trailing:r,children:i,onColor:a,pinned:o})=>{let s=k.useRef(null),c=H(),l=k.useContext(yo)?.preview??!1,u=k.useRef(l),[d,f]=k.useState(0),p=k.useRef(null),m=k.useRef(e);k.useEffect(()=>{m.current=e}),k.useEffect(()=>{let e=s.current;if(!e)return;e.open||(u.current?e.show():e.showModal()),e.focus({preventScroll:!0});let t=hl(()=>m.current());return()=>{t(),e.open&&e.close()}},[]);let h=e=>{p.current=e.clientY,e.currentTarget.setPointerCapture(e.pointerId)},g=e=>{p.current!==null&&f(Math.max(0,e.clientY-p.current))},_=()=>{p.current!==null&&(p.current=null,d>90&&m.current(),f(0))},v={onPointerDown:h,onPointerMove:g,onPointerUp:_,onPointerCancel:_};return R.jsxs(R.Fragment,{children:[l&&R.jsx(dd,{onClick:()=>m.current()}),R.jsxs(ud,{ref:s,tabIndex:-1,"data-preview":l?``:void 0,"data-on":a?`true`:void 0,style:{transform:d?`translateY(${d}px)`:void 0,transition:d?`none`:`transform 0.2s ease`,...a?{"--own-sheen":`radial-gradient(circle at 0 0, color-mix(in srgb, ${a} 22%, transparent), transparent 360px)`}:{}},onCancel:e=>{e.preventDefault(),m.current()},onClick:e=>{if(e.target===e.currentTarget){let t=e.currentTarget.getBoundingClientRect();e.clientY>=t.top&&e.clientY<=t.bottom&&e.clientX>=t.left&&e.clientX<=t.right||m.current()}},children:[R.jsx(fd,{...v}),R.jsxs(pd,{...v,children:[n,R.jsx(`h2`,{children:t}),r&&R.jsx(`span`,{onPointerDown:e=>e.stopPropagation(),children:r}),R.jsx(md,{type:`button`,"aria-label":c(`close`),onPointerDown:e=>e.stopPropagation(),onClick:()=>m.current(),children:R.jsx(B,{icon:`mdi:close`})})]}),o&&R.jsx(hd,{children:o}),R.jsx(gd,{children:i})]})]})},yd=j.div`
  position: relative;
  height: ${({$height:e})=>M(e)};
  border-radius: ${({$height:e})=>M(e/2)};
  background: rgba(var(--bmd-ink), 0.08);
  overflow: hidden;
  cursor: pointer;
  /* Sideways is ours; up and down still scroll the page. */
  touch-action: pan-y;

  &[data-vertical-lock='true'] {
    touch-action: none;
  }

  .fill {
    position: absolute;
    inset: 0 auto 0 0;
    border-radius: inherit;
    background: var(--slider-color, #ffb43c);
    transition: width 0.25s ease;
  }

  &[data-dragging='true'] .fill {
    transition: none;
  }

  .label {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 ${M(1.2)};
    font-size: ${M(1.05)};
    font-weight: 600;
    color: #fff;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
    pointer-events: none;
  }
`,bd=({value:e,min:t=0,max:n=100,step:r=1,onChange:i,color:a,height:o=3.4,label:s,exclusive:c,disabled:l,ariaLabel:u})=>{let d=k.useRef(null),[f,p]=k.useState(null),m=k.useRef(i);k.useEffect(()=>{m.current=i}),k.useEffect(()=>{let i=d.current;if(!i||l)return;let a=null,o=e,s=e=>Math.min(n,Math.max(t,Math.round(e/r)*r)),c=t=>{t.stopPropagation(),a={x:t.clientX,value:e,moved:!1,id:t.pointerId},o=e},u=e=>{if(!a||e.pointerId!==a.id)return;if(e.pointerType===`mouse`&&e.buttons===0)return f(e);let r=e.clientX-a.x;!a.moved&&Math.abs(r)<6||(a.moved||(a.moved=!0,i.setPointerCapture(e.pointerId)),o=s(a.value+r/i.clientWidth*(n-t)),p(o))},f=e=>{if(a&&e.pointerId===a.id){if(e.stopPropagation(),!a.moved){let r=i.getBoundingClientRect();o=s(t+(e.clientX-r.left)/r.width*(n-t))}a=null,p(o),m.current(o),window.setTimeout(()=>p(null),1500)}},h=()=>{a=null,p(null)};return i.addEventListener(`pointerdown`,c),i.addEventListener(`pointermove`,u),i.addEventListener(`pointerup`,f),i.addEventListener(`pointercancel`,h),()=>{i.removeEventListener(`pointerdown`,c),i.removeEventListener(`pointermove`,u),i.removeEventListener(`pointerup`,f),i.removeEventListener(`pointercancel`,h)}},[e,t,n,r,l]);let h=f??e,g=(h-t)/(n-t)*100;return R.jsxs(yd,{ref:d,$height:o,role:`slider`,"aria-label":u,"aria-valuemin":t,"aria-valuemax":n,"aria-valuenow":Math.round(h),"data-dragging":f!==null,"data-vertical-lock":c?`true`:void 0,style:{"--slider-color":a,opacity:l?.4:1},onClick:e=>e.stopPropagation(),onKeyDown:a=>{(a.key===`ArrowRight`||a.key===`ArrowUp`)&&i(Math.min(n,e+r*5)),(a.key===`ArrowLeft`||a.key===`ArrowDown`)&&i(Math.max(t,e-r*5))},tabIndex:0,children:[R.jsx(`span`,{className:`fill`,style:{width:`${Math.max(0,Math.min(100,g))}%`}}),s!==void 0&&R.jsx(`span`,{className:`label`,children:s})]})},xd=k.memo(({points:e,color:t,height:n=48,current:r})=>{let i=k.useId(),a=k.useMemo(()=>{if(!e||e.length<2)return null;let t=e[0].t,i=e[e.length-1].t,a=Math.max(1,i-t),o=Array(48).fill(0),s=Array(48).fill(0);for(let n of e){let e=Math.min(47,Math.floor((n.t-t)/a*48));o[e]+=n.v,s[e]+=1}let c=[];for(let t=0;t<48;t++)c.push(s[t]?o[t]/s[t]:c[t-1]??e[0].v);typeof r==`number`&&(c[c.length-1]=r);let l=Math.min(...c),u=Math.max(...c)-l||1,d=c.map((e,t)=>[t/47*300,4+(1-(e-l)/u)*(n-8)]),f=`M${d[0][0].toFixed(1)},${d[0][1].toFixed(1)}`;for(let e=0;e<d.length-1;e++){let t=d[Math.max(0,e-1)],n=d[e],r=d[e+1],i=d[Math.min(d.length-1,e+2)],a=[n[0]+(r[0]-t[0])/6,n[1]+(r[1]-t[1])/6],o=[r[0]-(i[0]-n[0])/6,r[1]-(i[1]-n[1])/6];f+=` C${a[0].toFixed(1)},${a[1].toFixed(1)} ${o[0].toFixed(1)},${o[1].toFixed(1)} ${r[0].toFixed(1)},${r[1].toFixed(1)}`}return{line:f,area:`${f} L300,${n} L0,${n} Z`,width:300}},[e,n,r]);return a?R.jsxs(`svg`,{viewBox:`0 0 ${a.width} ${n}`,preserveAspectRatio:`none`,style:{width:`100%`,height:n,display:`block`},children:[R.jsx(`defs`,{children:R.jsxs(`linearGradient`,{id:i,x1:`0`,x2:`0`,y1:`0`,y2:`1`,children:[R.jsx(`stop`,{offset:`0%`,style:{stopColor:t},stopOpacity:`0.35`}),R.jsx(`stop`,{offset:`100%`,style:{stopColor:t},stopOpacity:`0`})]})}),R.jsx(`path`,{d:a.area,fill:`url(#${i})`}),R.jsx(`path`,{d:a.line,fill:`none`,style:{stroke:t},strokeWidth:`2.5`,strokeLinecap:`round`,vectorEffect:`non-scaling-stroke`})]}):R.jsx(`svg`,{viewBox:`0 0 300 ${n}`,preserveAspectRatio:`none`,style:{width:`100%`,height:n}})});function G(e,t,n){if(!t)return n?n(`unavailable`):``;if(e?.formatEntityState)try{return e.formatEntityState(t)}catch{}let r=t.attributes.unit_of_measurement;return t.state===`on`&&n?n(`on`):t.state===`off`&&n?n(`off`):t.state===`unavailable`&&n?n(`unavailable`):r?`${t.state} ${r}`:t.state}function Sd(e,t,n){let r=t.attributes[n];if(e?.formatEntityAttributeValue)try{return e.formatEntityAttributeValue(t,n)}catch{}return r==null?``:String(r)}var Cd=e=>{if(e==null||e===``)return null;let t=Number(e);return Number.isFinite(t)?t:null};function wd(e,t,n){let r=n??(Math.abs(e)>=100?0:1);return new Intl.NumberFormat(t,{maximumFractionDigits:r,minimumFractionDigits:Math.min(r,1)}).format(e)}function Td(e,t,n){if(!e)return t(`never`);let r=Date.parse(e);if(!Number.isFinite(r))return t(`never`);let i=Math.max(0,Math.round((n-r)/6e4));if(i<1)return t(`just_now`);if(i<60)return t(`min_ago`,{n:i});let a=Math.round(i/60);return a<24?t(`h_ago`,{n:a}):t(`d_ago`,{n:Math.round(a/24)})}function Ed(e,t=`#ffb43c`){let n=e?.rgb_color;if(Array.isArray(n)&&n.length===3){let[e,r,i]=n;return Math.min(e,r,i)>200?t:`rgb(${e}, ${r}, ${i})`}let r=e?.color_temp_kelvin;return typeof r==`number`?r>=5e3?`#d6e6ff`:r>=3800?`#ffe2b8`:t:t}var ef=e=>{if(!e||e.state!==`on`)return 0;let t=Cd(e.attributes.brightness);return t===null?100:Math.max(1,Math.round(t/255*100))};function tf(e,t){let n=t?.attributes.entity_picture_local||t?.attributes.entity_picture;if(n)return/^https?:\/\//.test(n)?n:e?.hassUrl?e.hassUrl(n):n}var nf=null,rf=e=>{nf=e},af=()=>nf;function of(e){let t=z(e);return t===`scene`?L(`scene`,`turn_on`,void 0,{entity_id:e}):t===`script`?L(`script`,`turn_on`,void 0,{entity_id:e}):t===`button`||t===`input_button`?L(t,`press`,void 0,{entity_id:e}):t===`automation`?L(`automation`,`trigger`,void 0,{entity_id:e}):t===`lock`?L(`lock`,`unlock`,void 0,{entity_id:e}):L(t,`toggle`,void 0,{entity_id:e})}function sf(e,t){let n=new Map;for(let t of e)n.set(z(t),[...n.get(z(t))??[],t]);return Promise.all([...n].map(([e,n])=>L(e,t?`turn_on`:`turn_off`,void 0,{entity_id:n})))}function cf(e){(af()??document.body).dispatchEvent(new CustomEvent(`hass-more-info`,{detail:{entityId:e},bubbles:!0,composed:!0}))}function lf(){(af()??document.body).dispatchEvent(new CustomEvent(`hass-toggle-menu`,{bubbles:!0,composed:!0}))}var uf=(e,t)=>!!((e?.attributes.supported_features??0)&t),df=480,ff=10;function pf(e,t){let n=k.useRef(null),r=()=>{n.current&&window.clearTimeout(n.current.timer),n.current=null};return{onPointerDown:e=>{if(e.button!==0)return;r();let i={x:e.clientX,y:e.clientY,long:!1,timer:0};t&&(i.timer=window.setTimeout(()=>{i.long=!0,navigator.vibrate?.(8),t()},df)),n.current=i},onPointerMove:e=>{let t=n.current;t&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>ff&&r()},onPointerUp:()=>{let t=n.current;r(),t&&!t.long&&e?.()},onPointerCancel:r,onPointerLeave:r,onContextMenu:e=>{t&&e.preventDefault()},onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),e?.())}}}function mf(e,t,n){let r=e.indexOf(t),i=r+n;if(r<0||i<0||i>=e.length)return[...e];let a=[...e];return a.splice(r,1),a.splice(i,0,t),a}function hf(e,t,n){let r=e.filter(e=>e!==t);return n?[...r,t]:r}var gf=j.div`
  ${ts}
  ${ns}
  ${rs}
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: ${M(.9)};
  min-height: ${M(8.4)};
  padding: ${M(1.05)};
  min-width: 0;
  cursor: pointer;
  outline: none;

  &[data-unavailable='true'] {
    opacity: 0.5;
  }

  &[data-hidden='true'] {
    opacity: 0.35;
  }

  .top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: ${M(.5)};
  }

  .icon {
    flex: none;
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.45)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, var(--on-color) 24%, transparent);
    color: var(--on-color);
  }

  .badge {
    font-size: ${M(.95)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    padding-top: ${M(.3)};
  }

  .text {
    min-width: 0;
  }

  .name {
    font-size: ${M(1.1)};
    font-weight: 600;
    line-height: 1.25;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .state {
    margin-top: ${M(.15)};
    font-size: ${M(.98)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &[data-confirm='true'] .state {
    color: ${({theme:e})=>e.colors.warm};
    font-weight: 600;
  }

  .edit {
    display: flex;
    gap: ${M(.3)};
  }

  .edit button {
    width: ${M(2.6)};
    height: ${M(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.3)};
    background: rgba(0, 0, 0, 0.35);
    color: ${({theme:e})=>e.text.secondary};
  }

  .edit button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.warm};
  }
`,_f={switch:N.colors.accent,input_boolean:N.colors.accent,fan:N.colors.accent,cover:N.colors.cover,valve:N.colors.cover,media_player:N.colors.media,lock:N.colors.alert,binary_sensor:N.colors.warm,vacuum:N.colors.success,lawn_mower:N.colors.success};function vf(e,t,n){let r=z(e);if(r===`light`)return Ed(t);if(r===`climate`){let e=t?.hvac_action??n;return e===`cooling`||e===`cool`?N.colors.cool:N.colors.heat}return _f[r]??N.colors.warm}var yf=(e,t,n)=>{let r=z(e);return r===`lock`?t===`locked`:r===`cover`&&(n===`garage`||n===`gate`||n===`door`)&&t===`closed`},bf=k.memo(({entityId:e,showArea:t})=>{let n=I(e),r=H(),{editing:i}=yl(),{config:a,personal:o,updatePersonal:s,updateConfig:c,hidden:l}=Co(),[u,d]=k.useState(!1),f=F(t=>sc(e,t).join(`\0`),``),p=t?f.split(`\0`)[0]:``;k.useEffect(()=>{if(!u)return;let e=window.setTimeout(()=>d(!1),3e3);return()=>window.clearTimeout(e)},[u]);let m=z(e),h=tc(n),g=nc(n),_=vf(e,n?.attributes,n?.state),v=oc(n,e,f.split(`\0`)),y=m===`light`&&Array.isArray(n?.attributes.supported_color_modes)&&n.attributes.supported_color_modes.some(e=>e!==`onoff`),b=pf(()=>{if(!i&&n){if(h)return El(e);if(m===`camera`)return cf(e);if(m===`lock`||m===`cover`){if(a.confirm_unlock&&yf(e,n.state,n.attributes.device_class)&&!u)return navigator.vibrate?.(8),d(!0);d(!1),m===`lock`?P()?.callService(`lock`,n.state===`locked`?`unlock`:`lock`,void 0,{entity_id:e}):P()?.callService(`cover`,`toggle`,void 0,{entity_id:e})}else{if(ys(e)||bs(e))return void of(e);El(e)}}},()=>!i&&El(e)),x=o.favorites.includes(e),S=l.has(e),C=G(P(),n,r);return u?C=r(`tap_again`):p&&(C=`${C} · ${p}`),R.jsxs(gf,{role:`button`,tabIndex:0,"aria-label":v,"data-on":g,"data-unavailable":h,"data-hidden":i&&S,"data-confirm":u,style:{"--on-color":_},...b,children:[R.jsxs(`div`,{className:`top`,children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{entity:n,entityId:e})}),i?R.jsxs(`span`,{className:`edit`,onPointerDown:e=>e.stopPropagation(),onPointerUp:e=>e.stopPropagation(),children:[R.jsx(`button`,{type:`button`,"aria-pressed":x,"aria-label":r(x?`unfavorite`:`favorite`),onClick:()=>s(t=>({...t,favorites:hf(t.favorites,e,!x)})),children:R.jsx(B,{icon:x?`mdi:star`:`mdi:star-outline`})}),c&&R.jsx(`button`,{type:`button`,"aria-label":r(S?`unhide`:`hide`),onClick:()=>c(t=>({...t,hidden_entities:hf(t.hidden_entities,e,!S)})),children:R.jsx(B,{icon:S?`mdi:eye-off`:`mdi:eye`})})]}):y&&g&&R.jsxs(`span`,{className:`badge`,children:[ef(n),`%`]})]}),R.jsxs(`div`,{className:`text`,children:[R.jsx(`div`,{className:`name`,children:v}),R.jsx(`div`,{className:`state`,children:C})]}),y&&!i&&R.jsx(`div`,{onPointerDown:e=>e.stopPropagation(),onPointerUp:e=>e.stopPropagation(),children:R.jsx(bd,{value:ef(n),min:0,max:100,height:1.6,color:g?_:`rgba(var(--bmd-ink), 0.25)`,onChange:t=>void function(e,t){return t<=0?L(`light`,`turn_off`,void 0,{entity_id:e}):L(`light`,`turn_on`,{brightness_pct:Math.round(t)},{entity_id:e})}(e,t),disabled:h,ariaLabel:r(`brightness`)})})]})}),xf=j.div`
  ${ts}
  display: flex;
  flex-direction: column;
  gap: ${M(1.1)};
  padding: ${M(1.3)};

  &[data-on='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, var(--on-color) 24%, transparent), transparent 260px);
  }

  .head {
    display: flex;
    align-items: center;
    gap: ${M(.8)};
  }

  .head .icon {
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.45)};
    background: color-mix(in srgb, var(--on-color) 20%, transparent);
    color: var(--on-color);
  }

  .head .text {
    flex: 1;
    min-width: 0;
  }

  .head .name {
    font-size: ${M(1.15)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .head .sub {
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .target {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${M(1)};
  }

  .value {
    text-align: center;
  }

  .value .number {
    font-size: ${M(3.2)};
    font-weight: 500;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .value .unit {
    font-size: ${M(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .value .label {
    margin-top: ${M(.3)};
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,Sf={off:`mdi:power`,heat:`mdi:fire`,cool:`mdi:snowflake`,heat_cool:`mdi:sun-snowflake-variant`,auto:`mdi:thermostat-auto`,dry:`mdi:water-percent`,fan_only:`mdi:fan`},Cf=k.memo(({entityId:e})=>{let t=I(e),n=H(),r=ao(),i=F(t=>sc(e,t).join(`\0`),``),a=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name??``:``},``),[o,s]=k.useState(null),c=k.useRef(void 0);if(k.useEffect(()=>()=>window.clearTimeout(c.current),[]),!t)return null;let l=t.attributes,u=Cd(l.target_temp_step)??(l.temperature_unit===`°F`?1:.5),d=Cd(l.min_temp)??5,f=Cd(l.max_temp)??35,p=Cd(l.temperature),m=o??p,h=Cd(l.current_temperature),g=P()?.config.unit_system.temperature??`°C`,_=l.hvac_modes??[],v=l.hvac_action,y=t.state!==`off`&&!tc(t),b=vf(e,l,t.state),x=t=>{if(m===null)return;let n=Math.min(f,Math.max(d,Math.round((m+t*u)/u)*u));s(n),window.clearTimeout(c.current),c.current=window.setTimeout(()=>{L(`climate`,`set_temperature`,{temperature:n},{entity_id:e}).finally(()=>window.setTimeout(()=>s(null),1200))},900)};return R.jsxs(xf,{"data-on":y,style:{"--on-color":b},children:[R.jsxs(`div`,{className:`head`,role:`button`,tabIndex:0,onClick:()=>El(e),children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{entity:t,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`div`,{className:`name`,children:oc(t,e,i.split(`\0`))}),R.jsx(`div`,{className:`sub`,children:[a,v?Sd(P(),t,`hvac_action`):G(P(),t,n)].filter(Boolean).join(` · `)})]})]}),m!==null&&R.jsxs(`div`,{className:`target`,children:[R.jsx(Tu,{type:`button`,$size:4,"aria-label":`-`,onClick:()=>x(-1),disabled:!y,children:R.jsx(B,{icon:`mdi:minus`})}),R.jsxs(`div`,{className:`value`,children:[R.jsx(`span`,{className:`number`,children:wd(m,r,+(u<1))}),R.jsxs(`span`,{className:`unit`,children:[` `,g]}),R.jsx(`div`,{className:`label`,children:h===null?n(`target`):`${n(`current`)} ${wd(h,r,1)} ${g}`})]}),R.jsx(Tu,{type:`button`,$size:4,"aria-label":`+`,onClick:()=>x(1),disabled:!y,children:R.jsx(B,{icon:`mdi:plus`})})]}),_.length>1&&R.jsx(rd,{style:{"--tint":b},children:_.map(r=>R.jsxs(`button`,{type:`button`,"aria-pressed":t.state===r,onClick:()=>void L(`climate`,`set_hvac_mode`,{hvac_mode:r},{entity_id:e}),children:[R.jsx(B,{icon:Sf[r]??`mdi:thermostat`}),G(P(),{...t,state:r},n)]},r))})]})}),wf=j.div`
  ${ts}
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: ${M(1)};
  padding: ${M(1.2)};
  isolation: isolate;

  .art-bg {
    position: absolute;
    inset: -20%;
    z-index: -1;
    background-size: cover;
    background-position: center;
    filter: blur(28px) saturate(140%);
    opacity: 0.45;
  }

  .top {
    display: flex;
    gap: ${M(1)};
    align-items: center;
    min-width: 0;
  }

  .art {
    flex: none;
    width: ${M(6)};
    height: ${M(6)};
    border-radius: ${M(.9)};
    background: ${({theme:e})=>e.surface.icon} center / cover;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2.4)};
    color: ${({theme:e})=>e.text.muted};
  }

  .text {
    flex: 1;
    min-width: 0;
  }

  .title {
    font-size: ${M(1.2)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .artist,
  .player {
    font-size: ${M(.98)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .player {
    color: ${({theme:e})=>e.text.muted};
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: ${M(1.2)};
  }

  .volume {
    display: flex;
    align-items: center;
    gap: ${M(.8)};
    font-size: ${M(1.3)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .volume > :last-child {
    flex: 1;
  }
`,Tf=1,Ef=4,ep=8,tp=16,np=32,rp=128,ip=256,ap=16384,op=k.memo(({entityId:e})=>{let t=I(e),n=H(),r=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name??``:``},``);if(!t)return null;let i=t.attributes,a=tf(P(),t),o=t.state===`playing`,s=t.state===`off`||t.state===`standby`||tc(t),c=i.media_title||(s?G(P(),t,n):n(`nothing_playing`)),l=i.media_artist||i.app_name||i.source,u=Cd(i.volume_level),d=(t,n)=>void L(`media_player`,t,n,{entity_id:e});return R.jsxs(wf,{children:[a&&R.jsx(`div`,{className:`art-bg`,style:{backgroundImage:`url("${a}")`}}),R.jsxs(`div`,{className:`top`,role:`button`,tabIndex:0,onClick:()=>El(e),children:[R.jsx(`span`,{className:`art`,style:a?{backgroundImage:`url("${a}")`}:void 0,children:!a&&R.jsx(B,{entity:t,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`div`,{className:`title`,children:c}),l&&R.jsx(`div`,{className:`artist`,children:l}),R.jsx(`div`,{className:`player`,children:[oc(t,e),r].filter(Boolean).join(` · `)})]}),(uf(t,rp)||uf(t,ip))&&R.jsx(Tu,{type:`button`,$size:3.2,$tint:s?N.text.secondary:N.colors.media,"aria-label":n(s?`on`:`off`),onClick:e=>{e.stopPropagation(),d(s?`turn_on`:`turn_off`)},children:R.jsx(B,{icon:`mdi:power`})})]}),!s&&R.jsxs(`div`,{className:`controls`,children:[uf(t,tp)&&R.jsx(Tu,{type:`button`,$size:3.6,"aria-label":`previous`,onClick:()=>d(`media_previous_track`),children:R.jsx(B,{icon:`mdi:skip-previous`})}),(uf(t,ap)||uf(t,Tf))&&R.jsx(Tu,{type:`button`,$size:4.6,$tint:N.colors.media,"aria-label":`play`,onClick:()=>d(`media_play_pause`),children:R.jsx(B,{icon:o?`mdi:pause`:`mdi:play`})}),uf(t,np)&&R.jsx(Tu,{type:`button`,$size:3.6,"aria-label":`next`,onClick:()=>d(`media_next_track`),children:R.jsx(B,{icon:`mdi:skip-next`})})]}),!s&&u!==null&&uf(t,Ef)&&R.jsxs(`div`,{className:`volume`,children:[R.jsx(`button`,{type:`button`,"aria-label":n(`volume`),onClick:()=>uf(t,ep)&&d(`volume_mute`,{is_volume_muted:!i.is_volume_muted}),children:R.jsx(B,{icon:i.is_volume_muted?`mdi:volume-off`:`mdi:volume-high`})}),R.jsx(bd,{value:Math.round(u*100),height:2.2,color:N.colors.media,onChange:e=>d(`volume_set`,{volume_level:e/100}),ariaLabel:n(`volume`)})]})]})}),sp=j.div`
  ${ts}
  display: flex;
  flex-direction: column;
  gap: ${M(1.2)};
  padding: ${M(1.4)};
  --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, var(--alarm) 26%, transparent), transparent 260px);

  .head {
    display: flex;
    align-items: center;
    gap: ${M(1)};
  }

  .shield {
    width: ${M(4.4)};
    height: ${M(4.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2.2)};
    color: var(--alarm);
    background: color-mix(in srgb, var(--alarm) 20%, transparent);
  }

  .state {
    font-size: ${M(1.6)};
    font-weight: 600;
  }

  .name {
    font-size: ${M(.98)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .modes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${M(7)}, 1fr));
    gap: ${M(.6)};
  }
`,K=j.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${M(.9)};

  .code {
    height: ${M(2.4)};
    font-size: ${M(1.6)};
    letter-spacing: 0.4em;
  }

  .keys {
    display: grid;
    grid-template-columns: repeat(3, ${M(5.2)});
    gap: ${M(.8)};
  }

  .keys button {
    ${({theme:e})=>es(e.surface.base)}
    ${rs}
    box-shadow: none;
    width: ${M(5.2)};
    height: ${M(5.2)};
    border-radius: 50%;
    font-size: ${M(1.7)};
    font-weight: 500;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`,cp=[{feature:1,service:`alarm_arm_home`,key:`arm_home`,icon:`mdi:shield-home`},{feature:2,service:`alarm_arm_away`,key:`arm_away`,icon:`mdi:shield-lock`},{feature:4,service:`alarm_arm_night`,key:`arm_night`,icon:`mdi:shield-moon`},{feature:32,service:`alarm_arm_vacation`,key:`arm_vacation`,icon:`mdi:shield-airplane`},{feature:16,service:`alarm_arm_custom_bypass`,key:`arm_custom_bypass`,icon:`mdi:shield-half-full`}],lp=k.memo(({entityId:e})=>{let t=I(e),n=H(),[r,i]=k.useState(null),[a,o]=k.useState(``);if(!t)return null;let s=t.state,c=s===`triggered`?N.colors.alert:s===`disarmed`?N.text.secondary:s.startsWith(`arm`)?N.colors.success:N.colors.warm,l=!!t.attributes.code_format&&t.attributes.code_arm_required!==!1,u=!!t.attributes.code_format,d=(t,n)=>{n&&!r?(i(t),o(``)):(L(`alarm_control_panel`,t,n?{code:a}:void 0,{entity_id:e}),i(null),o(``))},f=s===`disarmed`;return R.jsxs(sp,{style:{"--alarm":c},children:[R.jsxs(`div`,{className:`head`,children:[R.jsx(`span`,{className:`shield`,children:R.jsx(B,{icon:f?`mdi:shield-off-outline`:s===`triggered`?`mdi:bell-ring`:`mdi:shield-lock`})}),R.jsxs(`span`,{children:[R.jsx(`div`,{className:`state`,children:G(P(),t,n)}),R.jsx(`div`,{className:`name`,children:t.attributes.friendly_name})]})]}),r?R.jsxs(K,{children:[R.jsx(`div`,{className:`code`,children:`•`.repeat(a.length)||n(`enter_code`)}),R.jsxs(`div`,{className:`keys`,children:[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`].map(e=>R.jsx(`button`,{type:`button`,onClick:()=>o(a+e),children:e},e)),R.jsx(`button`,{type:`button`,"aria-label":n(`back`),onClick:()=>i(null),children:R.jsx(B,{icon:`mdi:close`})}),R.jsx(`button`,{type:`button`,onClick:()=>o(a+`0`),children:`0`}),R.jsx(`button`,{type:`button`,"aria-label":`OK`,onClick:()=>d(r,!0),children:R.jsx(B,{icon:`mdi:check`})})]})]}):R.jsx(`div`,{className:`modes`,children:f?cp.filter(e=>uf(t,e.feature)).map(e=>R.jsxs(W,{type:`button`,onClick:()=>d(e.service,l),children:[R.jsx(B,{className:`icon`,icon:e.icon}),n(e.key)]},e.service)):R.jsxs(W,{type:`button`,$tint:N.colors.alert,onClick:()=>d(`alarm_disarm`,u),children:[R.jsx(B,{className:`icon`,icon:`mdi:shield-off`}),n(`disarm`)]})})]})}),up=j.button`
  ${ts}
  ${rs}
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  padding: 0;
  background-color: rgba(0, 0, 0, 0.4);

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .label {
    position: absolute;
    left: ${M(.8)};
    bottom: ${M(.8)};
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
    padding: ${M(.35)} ${M(.8)};
    border-radius: ${M(1)};
    background: rgba(0, 0, 0, 0.55);
    font-size: ${M(.95)};
    font-weight: 600;
  }

  .placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(3)};
    color: ${({theme:e})=>e.text.muted};
  }
`,dp=k.memo(({entityId:e,refresh:t=10,label:n})=>{let r=I(e),[i,a]=k.useState(0);k.useEffect(()=>{let e=window.setInterval(()=>{document.visibilityState===`visible`&&a(e=>e+1)},t*1e3);return()=>window.clearInterval(e)},[t]);let o=tf(P(),r),s=o&&!tc(r)?`${o}${o.includes(`?`)?`&`:`?`}t=${i}`:void 0;return R.jsxs(up,{type:`button`,onClick:()=>cf(e),children:[s?R.jsx(`img`,{src:s,alt:``}):R.jsx(`span`,{className:`placeholder`,children:R.jsx(B,{icon:`mdi:cctv-off`})}),R.jsxs(`span`,{className:`label`,children:[R.jsx(B,{icon:`mdi:cctv`}),n??oc(r,e)]})]})}),fp=({entityId:e,label:t,unlockOnly:n})=>{let r=I(e),i=H(),{confirm_unlock:a}=wo(),[o,s]=k.useState(!1),[c,l]=k.useState(!1);return k.useEffect(()=>{if(!o&&!c)return;let e=window.setTimeout(()=>{s(!1),l(!1)},3e3);return()=>window.clearTimeout(e)},[o,c]),R.jsxs(W,{type:`button`,$tint:o?N.colors.warm:c?N.colors.success:void 0,$solid:o,onClick:()=>{if(a&&!o)return navigator.vibrate?.(8),s(!0);s(!1),l(!0),z(e)===`lock`?L(`lock`,!n&&(r?.attributes.supported_features??0)&1?`open`:`unlock`,void 0,{entity_id:e}):L(z(e),`press`,void 0,{entity_id:e})},disabled:!r,children:[R.jsx(B,{className:`icon`,icon:c?`mdi:check`:`mdi:door-open`}),o?i(`tap_again`):t??oc(r,e)]})},pp=new Map,mp=3e5;function hp(e,t=24){let[n,r]=k.useState(()=>e?pp.get(`${e}:${t}`)?.points??null:null);return k.useEffect(()=>{if(!e)return;let n=`${e}:${t}`,i=pp.get(n);if(i&&r(i.points),i&&Date.now()-i.at<mp)return;let a=P();if(!a)return;let o=!1,s=new Date,c=new Date(s.getTime()-t*36e5);return a.callWS({type:`history/history_during_period`,start_time:c.toISOString(),end_time:s.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,significant_changes_only:!1}).then(t=>{let i=(t[e]??[]).map(e=>({t:e.lu*1e3,v:Number(e.s)})).filter(e=>Number.isFinite(e.v)&&Number.isFinite(e.t));pp.set(n,{at:Date.now(),points:i}),o||r(i)}).catch(()=>{}),()=>{o=!0}},[e,t]),n}function gp(e=6e4){let[t,n]=k.useState(()=>Date.now());return k.useEffect(()=>{let t=window.setInterval(()=>n(Date.now()),e);return()=>window.clearInterval(t)},[e]),t}var _p=`adaptive_cover_pro`,vp={target:`sensor:Cover_Position`,control:`sensor:control_status`,decision:`sensor:decision_trace`,forecast:`sensor:position_forecast`,manualEnd:`sensor:manual_override_end_time`,motion:`sensor:motion_status`,climate:`sensor:climate_status`,startSun:`sensor:Start Sun`,endSun:`sensor:End Sun`,sun:`sensor:sun_position`,lastAction:`sensor:last_cover_action`,manual:`binary_sensor:manual_override`,sunInFront:`binary_sensor:sun_motion`,enabled:`switch:Integration Enabled`,automatic:`switch:Automatic Control`,climateMode:`switch:Climate Mode`,motionControl:`switch:Motion Control`,resetManual:`button:Reset Manual Override`};function yp(e,t){let n=new Map;for(let r of e){if(r.platform!==`adaptive_cover_pro`||r.config_entry_id!==t)continue;let e=`${t}_`;r.unique_id.startsWith(e)&&n.set(`${r.entity_id.split(`.`)[0]}:${r.unique_id.slice(e.length)}`,r.entity_id)}let r={};for(let[e,t]of Object.entries(vp)){let i=n.get(t);i&&(r[e]=i)}return r}function bp(e,t){for(let[n,r]of Object.entries(t)){if(!n.startsWith(`sensor.`))continue;let t=r.attributes.actual_positions;if(t&&typeof t==`object`&&e in t)return n}}var xp={auto:{icon:`mdi:autorenew`,color:`#4caf50`},manual:{icon:`mdi:hand-back-right`,color:`#ff9800`},weather:{icon:`mdi:shield-sun`,color:`#f44336`},glare_zone:{icon:`mdi:weather-sunny-alert`,color:`#f44336`},climate:{icon:`mdi:thermostat`,color:`#009688`},cloud:{icon:`mdi:weather-cloudy`,color:`#2196f3`},custom_position:{icon:`mdi:bookmark`,color:`#9c27b0`},solar:{icon:`mdi:white-balance-sunny`,color:`#4caf50`},motion:{icon:`mdi:motion-sensor`,color:`#ffeb3b`},off:{icon:`mdi:power`,color:`#9e9e9e`},off_schedule:{icon:`mdi:clock-alert-outline`,color:`#607d8b`}};function Sp(e){if(e)return e.startsWith(`custom_position`)?`custom_position`:{manual_override:`manual`,manual:`manual`,weather_override:`weather`,weather:`weather`,motion_timeout:`motion`,motion:`motion`,cloud_suppression:`cloud`,cloud:`cloud`,glare_zone:`glare_zone`,climate:`climate`,solar:`solar`}[e]}function Cp(e){if(e.enabled===!1)return`off`;if(e.automatic===!1)return null;let t=Sp(e.winner),n=e.manual&&t!==`custom_position`?`manual`:t??`auto`;if(n===`auto`){let t=e.trace.map(e=>e.matched?Sp(e.handler):void 0).find(e=>e&&e!==`motion`);t&&(n=t)}return e.inTimeWindow===!1&&n!==`manual`?`off_schedule`:n}function wp(e,t){return e.startsWith(`light.`)&&t?.bl_room_id!==void 0}function Tp(e,t){if(!e)return null;let n=Math.round((Date.parse(e)-t)/1e3);return Number.isFinite(n)&&n>0?n:null}function Ep(e,t,n){if(!e.length)return;let r=t===void 0?-1:e.indexOf(t);return r<0?n>0?e[0]:e[e.length-1]:e[(r+n+e.length)%e.length]}function em(e,t,n){let r=[];return e.bl_presence===!0&&r.push(`presence`),e.bl_presence===!1&&r.push(`nobody`),e.bl_night===!0&&r.push(`night`),e.bl_simulating===!0&&r.push(`simulating`),t&&!n&&e.bl_held_by_hand!==void 0&&r.push(e.bl_held_by_hand?`by_hand`:`automatic`),r}function tm(e,t){let n=t[e]?.attributes;return n?[n.entity_id,n.group_entities].filter(Array.isArray).flat():[]}function nm(e,t,n=new Set){for(let r of tm(e,t))typeof r!=`string`||n.has(r)||(n.add(r),nm(r,t,n));return n}function rm(e,t,n){let r=ac(e,n);if(r)return r;let i=new Map;for(let r of nm(e,t)){let e=ac(r,n);e&&i.set(e,(i.get(e)??0)+1)}let a=null;for(let[e,t]of i)(a===null||t>i.get(a))&&(a=e);return a}var im=null;function am(e,t,n){if(e===null)return[];if(!im||im.states!==t||im.entities!==n.entities){let e=new Map;for(let r of Object.keys(t).sort()){if(!wp(r,t[r]?.attributes))continue;let i=rm(r,t,n);i&&e.set(i,[...e.get(i)??[],r])}im={states:t,entities:n.entities,map:e}}return im.map.get(e)??[]}var om=null;function sm(e,t){if(om&&om.states===e&&om.entities===t.entities)return om.hidden;let n=new Set,r=Object.keys(e).filter(t=>wp(t,e[t]?.attributes));for(let t of r){n.add(t);for(let r of nm(t,e))n.add(r)}let i=Object.keys(e).filter(t=>t.startsWith(`light.`)&&tm(t,e).length>0);for(let t of i){if(n.has(t))continue;let r=nm(t,e);r.size&&[...r].every(e=>n.has(e))&&n.add(t)}for(let t of i)for(let r of nm(t,e))n.add(r);for(let[e,r]of Object.entries(t.entities))(r.platform===`better_lighting`||r.platform===`adaptive_cover_pro`)&&n.add(e);return om={states:e,entities:t.entities,hidden:n},n}function cm(e,t,n){let r=k.useRef(null),[i,a]=k.useState(null),[o,s]=k.useState(!1),c=k.useRef({pick:e,onRelease:t}),l=k.useRef(n);return k.useEffect(()=>{c.current={pick:e,onRelease:t},l.current=n}),k.useEffect(()=>{let e=r.current;if(!e)return;let t=null,n,i=0,o=t=>{n=c.current.pick(t,e.getBoundingClientRect()),a({value:n,since:l.current})},u=n=>{n.button===0&&(n.stopPropagation(),t=n.pointerId,e.setPointerCapture(t),window.clearTimeout(i),o(n),s(!0))},d=e=>{e.pointerId===t&&o(e)},f=e=>{e.pointerId===t&&n!==void 0&&(t=null,s(!1),a({value:n,since:l.current}),c.current.onRelease(n),i=window.setTimeout(()=>a(null),4e3))},p=e=>{e.pointerId===t&&(t=null,s(!1),a(null))};return e.addEventListener(`pointerdown`,u),e.addEventListener(`pointermove`,d),e.addEventListener(`pointerup`,f),e.addEventListener(`pointercancel`,p),()=>{window.clearTimeout(i),e.removeEventListener(`pointerdown`,u),e.removeEventListener(`pointermove`,d),e.removeEventListener(`pointerup`,f),e.removeEventListener(`pointercancel`,p)}},[]),{ref:r,value:i&&(o||i.since===n)?i.value:null,dragging:o}}function lm(e,t,n){let r=n===`x`?(e.clientX-t.left)/t.width:(t.bottom-e.clientY)/t.height;return Math.min(1,Math.max(0,r))}function um(e){let t=e/100,n=e=>Math.round(Math.min(255,Math.max(0,e))),r=t<=66?255:329.698727446*(t-60)**-.1332047592,i=t<=66?99.4708025861*Math.log(t)-161.1195681661:288.1221695283*(t-60)**-.0755148492,a=t>=66?255:t<=19?0:138.5177312231*Math.log(t-10)-305.0447927307;return[n(r),n(i),n(a)]}function dm(e,t){return e&&t?Math.round(t/255*100):0}var fm=new Set([`hs`,`xy`,`rgb`,`rgbw`,`rgbww`]);function pm(e){let t=e??[];return{brightness:t.some(e=>e!==`onoff`),color:t.some(e=>fm.has(e)),temperature:t.includes(`color_temp`)}}function mm([e,t],n){let r=e*Math.PI/180,i=Math.min(100,Math.max(0,t))/100*n;return{x:Math.cos(r)*i,y:Math.sin(r)*i}}function hm([e,t]){let n=t/100,r=t=>{let r=(t+e/60)%6;return Math.round(255*(1-n*Math.max(0,Math.min(r,4-r,1))))};return[r(5),r(3),r(1)]}var gm=[2e3,2700,4e3,6500],_m=[[127,172,255],[215,150,255],[255,158,243],[255,110,84]],vm=j.div`
  ${ts}
  ${ns}
  display: flex;
  flex-direction: column;
  gap: ${M(.8)};
  padding: ${M(1)};
  cursor: pointer;
  touch-action: manipulation;
  container-type: inline-size;

  .head {
    display: flex;
    align-items: center;
    gap: ${M(.5)};
    min-width: 0;
  }

  .power {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    gap: ${M(.9)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${M(3.4)};
    height: ${M(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.6)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  /* On: the icon in the room's own colour, on a wash of it -- as a light's tile. */
  &[data-on='true'] .power .icon {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    color: var(--on-color);
  }

  .text {
    min-width: 0;
  }

  .name {
    font-size: ${M(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    display: flex;
    align-items: center;
    gap: ${M(.45)};
    font-size: ${M(.98)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
  }

  .badge {
    display: inline-flex;
    font-size: ${M(1.1)};
  }

  .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${M(.15)};
    font-variant-numeric: tabular-nums;
  }

  .round {
    flex: none;
    width: ${M(3.2)};
    height: ${M(3.2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.45)};
    background-color: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.primary};
  }

  .round[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
  }

  .round.adaptive {
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
  }

  .controls {
    display: flex;
    flex-direction: column;
    gap: ${M(.6)};
  }

  .scenes {
    display: grid;
    grid-template-columns: ${M(3.2)} minmax(0, 1fr) ${M(3.2)};
    gap: ${M(.6)};
  }

  .scenes .round {
    border-radius: ${M(1.6)};
  }

  .extras {
    flex: none;
    display: flex;
    gap: ${M(.5)};
  }

  .extras:empty,
  .scenes .extras {
    display: none;
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${M(.6)};
    min-width: 0;
    height: ${M(3.2)};
    padding: 0 ${M(1)};
    border-radius: ${M(1.6)};
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.primary};
    background-color: ${({theme:e})=>e.surface.icon};
  }

  .scene .label {
    flex: 1;
    min-width: 0;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene .lead {
    font-size: ${M(1.3)};
  }

  button:disabled {
    opacity: 0.4;
  }

  /* Half a phone's width, beside another: the scene alone, picked from its
     list, and the room's buttons a little smaller. */
  @container (max-width: 240px) {
    .scenes > .round {
      display: none;
    }

    /* The room's own buttons beside the scene, clear of the name and countdown. */
    &[data-scenes='true'] .head .extras {
      display: none;
    }

    .scenes {
      display: flex;
    }

    .scene {
      flex: 1;
    }

    .scenes .extras {
      display: flex;
    }

    .scenes .extras:empty {
      display: none;
    }

    .scenes .extras .round {
      width: ${M(3.2)};
      height: ${M(3.2)};
      font-size: ${M(1.45)};
    }

    .scene {
      padding: 0 ${M(.8)};
      gap: ${M(.4)};
    }

    .head .round {
      width: ${M(2.8)};
      height: ${M(2.8)};
      font-size: ${M(1.3)};
    }

    .power {
      gap: ${M(.7)};
    }

    .icon {
      width: ${M(3)};
      height: ${M(3)};
      font-size: ${M(1.4)};
    }
  }
`,ym=j.div`
  display: flex;
  flex-direction: column;

  button {
    display: flex;
    align-items: center;
    gap: ${M(1)};
    min-height: ${M(4.4)};
    padding: 0 ${M(.4)};
    font-size: ${M(1.1)};
    text-align: left;
  }

  button + button {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .glyph {
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  .name {
    flex: 1;
  }

  button[aria-pressed='true'] .glyph,
  button[aria-pressed='true'] .check {
    color: ${({theme:e})=>e.colors.accent};
  }
`,bm={presence:{icon:`mdi:motion-sensor`,label:`bl_presence`},nobody:{icon:`mdi:motion-sensor-off`,label:`bl_nobody`},night:{icon:`mdi:weather-night`,label:`bl_night`},simulating:{icon:`mdi:home-clock`,label:`bl_simulating`},by_hand:{icon:`mdi:hand-back-right`,label:`bl_by_hand`},automatic:{icon:`mdi:auto-mode`,label:`bl_automatic`}},xm=new Set([`off`,`closed`,`idle`,`unavailable`,`unknown`,``]);function Sm(e){return F(t=>{let n=t.entities[e]?.device_id;if(n)return Object.values(t.entities).find(e=>e.device_id===n&&e.entity_id.startsWith(`select.`))?.entity_id},void 0)}var Cm=({offAt:e})=>{let t=H(),n=Tp(e,gp(1e3));return n===null?null:R.jsxs(`span`,{className:`countdown`,"aria-label":t(`bl_switching_off`),children:[R.jsx(B,{className:`badge`,icon:`mdi:timer-outline`}),function(e){let t=e=>String(e).padStart(2,`0`),n=Math.floor(e/60);return n<60?`${n}:${t(e%60)}`:`${Math.floor(n/60)}h ${t(n%60)}m`}(n)]})},wm=({entityId:e})=>{let t=I(e);if(!t)return null;let n=!xm.has(t.state);return R.jsx(`button`,{type:`button`,className:`round`,"aria-pressed":n,"aria-label":String(t.attributes.friendly_name??e),onClick:t=>{t.stopPropagation();let n=e.split(`.`)[0];n===`scene`||n===`script`?L(n,`turn_on`,void 0,{entity_id:e}):L(`homeassistant`,`toggle`,void 0,{entity_id:e})},children:R.jsx(B,{entity:t,entityId:e})})},Tm=({title:e,options:t,icons:n,current:r,onChoose:i,onClose:a})=>{let o=H();return R.jsxs(_d,{open:!0,onClose:a,title:e,leading:R.jsx(B,{icon:`mdi:palette-outline`}),children:[R.jsx(`span`,{style:{marginTop:`calc(var(--u) * -1)`,color:`rgba(var(--bmd-ink), 0.62)`},children:o(`bl_scenes`)}),R.jsx(ym,{children:t.map(e=>R.jsxs(`button`,{type:`button`,"aria-pressed":e===r,onClick:()=>{i(e),a()},children:[R.jsx(`span`,{className:`glyph`,children:R.jsx(B,{icon:n[e]??`mdi:palette`})}),R.jsx(`span`,{className:`name`,children:e}),e===r&&R.jsx(B,{className:`check`,icon:`mdi:check`})]},e))})]})},Em=({entityId:e,name:t})=>{let n=H(),r=I(e),i=wo().rooms.lighting[e],a=Sm(e),o=I(a),[s,c]=k.useState(!1),l=pf(()=>void L(`light`,`toggle`,void 0,{entity_id:e}),()=>El(e));if(!r)return null;let u=r.attributes,d=nc(r),f=ef(r),p=Ed(r.attributes),m=em(u,d,!!u.bl_off_at),h=new Set(i?.hidden_scenes??[]),g=(o?.attributes.options??[]).filter(e=>!h.has(e)),_=o?.attributes.bl_option_icons??{},v=o?.state,y=d&&g.length>1,b=t??oc(r,e),x=e=>{e&&a&&e!==v&&L(`select`,`select_option`,{option:e},{entity_id:a})},S={onPointerDown:eh,onPointerUp:eh,onClick:eh},C=R.jsxs(R.Fragment,{children:[d&&u.bl_adaptive===!1&&R.jsx(`button`,{type:`button`,className:`round adaptive`,"aria-label":n(`bl_back_to_adaptive`),...S,onClick:t=>{eh(t),L(`better_lighting`,`set_adaptive`,{entity_id:e})},children:R.jsx(B,{icon:`mdi:white-balance-sunny`})}),i?.button&&R.jsx(`span`,{...S,children:R.jsx(wm,{entityId:i.button})})]}),w=!!(a&&v);return R.jsxs(R.Fragment,{children:[s&&R.jsx(Tm,{title:b,options:g,icons:_,current:v,onChoose:x,onClose:()=>c(!1)}),R.jsxs(vm,{"data-on":d,"data-scenes":w,style:{"--on-color":p},role:`button`,tabIndex:0,"aria-pressed":d,...l,children:[R.jsxs(`div`,{className:`head`,children:[R.jsxs(`span`,{className:`power`,children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:u.icon||`mdi:lightbulb-group`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`div`,{className:`name`,children:b}),R.jsxs(`div`,{className:`state`,children:[R.jsx(`span`,{children:d?`${f} %`:n(`off`)}),m.map(e=>R.jsx(`span`,{className:`badge`,title:n(bm[e].label),"aria-label":n(bm[e].label),children:R.jsx(B,{icon:bm[e].icon})},e)),u.bl_off_at&&R.jsx(Cm,{offAt:u.bl_off_at})]})]})]}),R.jsx(`span`,{className:`extras`,children:C})]}),R.jsxs(`div`,{className:`controls`,...S,children:[R.jsx(bd,{value:d?f:0,height:2.8,color:d?p:`rgba(var(--bmd-ink), 0.25)`,ariaLabel:n(`brightness`),onChange:t=>void L(`light`,`turn_on`,{brightness_pct:t},{entity_id:e})}),w&&v&&R.jsxs(`div`,{className:`scenes`,children:[R.jsx(`button`,{type:`button`,className:`round`,"aria-label":n(`bl_previous_scene`),disabled:!y,onClick:()=>x(Ep(g,v,-1)),children:R.jsx(B,{icon:`mdi:chevron-left`})}),R.jsxs(`button`,{type:`button`,className:`scene`,onClick:()=>c(!0),children:[R.jsx(B,{className:`lead`,icon:_[v]??`mdi:palette`}),R.jsx(`span`,{className:`label`,children:v}),R.jsx(B,{icon:`mdi:chevron-down`})]}),R.jsx(`button`,{type:`button`,className:`round`,"aria-label":n(`bl_next_scene`),disabled:!y,onClick:()=>x(Ep(g,v,1)),children:R.jsx(B,{icon:`mdi:chevron-right`})}),R.jsx(`span`,{className:`extras`,children:C})]})]})]})]})},eh=e=>e.stopPropagation(),th=k.memo(Em),nh=j.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${M(1.4)};

  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(.2)};
  }

  .hero .state {
    font-size: ${M(2.4)};
    font-weight: 500;
    letter-spacing: -0.01em;
  }

  .hero .since {
    font-size: ${M(.95)};
    color: ${N.text.secondary};
  }

  .status {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: ${M(.5)};
  }

  .chip {
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
    height: ${M(2.8)};
    padding: 0 ${M(1)};
    border-radius: ${M(1.4)};
    font-size: ${M(.95)};
    color: ${N.text.secondary};
    background: ${N.surface.icon};
    font-variant-numeric: tabular-nums;
  }

  .chip .badge,
  .chip .icon {
    display: inline-flex;
    font-size: ${M(1.15)};
  }

  .chip .countdown {
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
  }

  .chip.adaptive {
    color: ${N.colors.warm};
    background: color-mix(in srgb, ${N.colors.warm} 16%, transparent);
  }

  .control {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(1.2)};
  }

  .modes {
    display: flex;
    align-items: center;
    gap: ${M(.4)};
    padding: ${M(.4)};
    border-radius: ${M(2.4)};
    background: ${N.surface.icon};
  }

  .divider {
    width: 1px;
    align-self: stretch;
    margin: ${M(.5)} ${M(.2)};
    background: rgba(var(--bmd-ink), 0.12);
  }

  .mode {
    width: ${M(3.8)};
    height: ${M(3.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.55)};
    color: ${N.text.secondary};
  }

  .mode[data-selected='true'] {
    color: ${N.text.primary};
    background: ${N.surface.pressed};
    box-shadow: inset 0 0 0 2px rgba(var(--bmd-ink), 0.8);
  }

  .mode.power[aria-pressed='true'] {
    color: var(--on-color);
  }

  /* The colour and white modes drawn as what they set, as Home Assistant's are. */
  .swatch {
    width: ${M(1.8)};
    height: ${M(1.8)};
    border-radius: 50%;
  }

  .swatch.wheel {
    background:
      radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)),
      conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  }

  .swatch.white {
    background: linear-gradient(to bottom, rgb(${um(2e3).join(`, `)}), #fff, rgb(${um(6500).join(`, `)}));
  }

  .presets {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: ${M(.8)};
  }

  .preset {
    width: ${M(3.4)};
    height: ${M(3.4)};
    border-radius: 50%;
    box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.15);
    transition: transform 0.15s ease;
  }

  .preset:active {
    transform: scale(0.9);
  }

  .section {
    display: flex;
    flex-direction: column;
    gap: ${M(.7)};
  }

  .scenes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(${M(10)}, 1fr));
    gap: ${M(.6)};
  }

  .scene {
    display: flex;
    align-items: center;
    gap: ${M(.7)};
    min-width: 0;
    height: ${M(4)};
    padding: 0 ${M(1)};
    border-radius: ${M(2)};
    font-size: ${M(1.02)};
    text-align: left;
    color: ${N.text.primary};
    background: ${N.surface.icon};
  }

  .scene .icon {
    flex: none;
    display: inline-flex;
    font-size: ${M(1.35)};
    color: ${N.text.secondary};
  }

  .scene .name {
    min-width: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .scene[aria-pressed='true'] {
    background: color-mix(in srgb, var(--on-color) 22%, transparent);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--on-color) 55%, transparent);
  }

  .scene[aria-pressed='true'] .icon {
    color: var(--on-color);
  }

  .members {
    display: flex;
    flex-direction: column;
    gap: ${M(.6)};
  }

  .member {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) minmax(0, 1.1fr);
    align-items: center;
    gap: ${M(.8)};
    min-height: ${M(3.6)};
  }

  .member[data-on='false'] {
    grid-template-columns: auto minmax(0, 1fr);
  }

  .member .toggle {
    width: ${M(3.4)};
    height: ${M(3.4)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.5)};
    color: ${N.text.secondary};
    background: ${N.surface.icon};
  }

  .member[data-on='true'] .toggle {
    color: var(--member-color);
    background: color-mix(in srgb, var(--member-color) 22%, transparent);
  }

  .member .text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .member .name {
    font-size: ${M(1.05)};
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .member .sub {
    font-size: ${M(.92)};
    color: ${N.text.secondary};
  }
`,rh=j.div`
  position: relative;
  width: ${M(9.6)};
  height: ${M(23)};
  border-radius: ${M(2.8)};
  background: ${N.surface.icon};
  overflow: hidden;
  cursor: pointer;
  /* The column takes the finger, or the sheet would scroll instead. */
  touch-action: none;
  box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.06);

  &:focus-visible {
    outline: 2px solid ${N.colors.accent};
  }

  .fill {
    position: absolute;
    inset: auto 0 0 0;
    background: color-mix(in srgb, ${({$color:e})=>e} 60%, transparent);
    transition: height 0.3s ease;
  }

  &[data-dragging='true'] .fill,
  &[data-dragging='true'] .marker {
    transition: none;
  }

  /* A grip at the top of the fill, so the level reads as something to drag. */
  .fill::after {
    content: '';
    position: absolute;
    top: ${M(.9)};
    left: 36%;
    right: 36%;
    height: ${M(.3)};
    border-radius: ${M(.2)};
    background: ${({$color:e})=>e};
  }

  .fill[data-empty='true']::after {
    display: none;
  }

  /* On the white: a bar across it where it is set. */
  .marker {
    position: absolute;
    left: ${M(1.2)};
    right: ${M(1.2)};
    height: ${M(.5)};
    border-radius: ${M(.3)};
    background: #fff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    transform: translateY(50%);
    transition: bottom 0.3s ease;
  }
`,ih=j.div`
  position: relative;
  width: ${M(23)};
  height: ${M(23)};
  border-radius: 50%;
  /* White in the middle over the hues, red to the right and on clockwise. */
  background:
    radial-gradient(circle closest-side, #fff, rgba(255, 255, 255, 0)), conic-gradient(from 90deg, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
  cursor: pointer;
  touch-action: none;

  .marker {
    position: absolute;
    width: ${M(2.4)};
    height: ${M(2.4)};
    border-radius: 50%;
    border: 3px solid #fff;
    box-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
`,ah=k.memo(({label:e,reported:t,percent:n,color:r,onChange:i})=>{let{ref:a,value:o,dragging:s}=cm((e,t)=>Math.max(1,Math.round(lm(e,t,`y`)*100)),i,t),c=o??n;return R.jsx(rh,{ref:a,$color:r,role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":1,"aria-valuemax":100,"aria-valuenow":c,"data-dragging":s,onKeyDown:e=>{(e.key===`ArrowUp`||e.key===`ArrowRight`)&&i(Math.min(100,c+5)),(e.key===`ArrowDown`||e.key===`ArrowLeft`)&&i(Math.max(1,c-5))},children:R.jsx(`span`,{className:`fill`,"data-empty":c===0,style:{height:`${c}%`}})})}),oh=k.memo(({label:e,reported:t,kelvin:n,min:r,max:i,onChange:a})=>{let{ref:o,value:s,dragging:c}=cm((e,t)=>function(e,t,n){let r=n-Math.min(1,Math.max(0,e))*(n-t);return Math.min(n,Math.max(t,Math.round(r/50)*50))}(lm(e,t,`y`),r,i),a,t),l=s??n,u=[0,.25,.5,.75,1].map(e=>`rgb(${um(r+e*(i-r)).join(`, `)})`);return R.jsx(rh,{ref:o,$color:`#fff`,style:{background:`linear-gradient(to bottom, ${u.join(`, `)})`},role:`slider`,tabIndex:0,"aria-label":e,"aria-orientation":`vertical`,"aria-valuemin":r,"aria-valuemax":i,"aria-valuenow":l,"data-dragging":c,onKeyDown:e=>{let t=Math.max(50,Math.round((i-r)/20/50)*50),n=l??r;e.key===`ArrowUp`&&a(Math.max(r,n-t)),e.key===`ArrowDown`&&a(Math.min(i,n+t))},children:l!==void 0&&R.jsx(`span`,{className:`marker`,style:{bottom:`calc(${M(.6)} + ${function(e,t,n){return n<=t?.5:Math.min(1,Math.max(0,(n-e)/(n-t)))}(l,r,i)} * (100% - ${M(1.2)}))`}})})}),sh=k.memo(({label:e,reported:t,hs:n,onChange:r})=>{let{ref:i,value:a}=cm((e,t)=>function(e,t,n){let r=(Math.atan2(t,e)*180/Math.PI+360)%360,i=Math.min(1,Math.hypot(e,t)/n)*100;return[Math.round(r),Math.round(i)]}(e.clientX-(t.left+t.width/2),e.clientY-(t.top+t.height/2),t.width/2),r,t),o=a??n,s=o?mm(o,50):null;return R.jsx(ih,{ref:i,role:`slider`,tabIndex:0,"aria-label":e,"aria-valuetext":o?`${o[0]}°, ${o[1]} %`:void 0,children:s&&o&&R.jsx(`span`,{className:`marker`,style:{left:`${50+s.x}%`,top:`${50+s.y}%`,background:`rgb(${hm(o).join(`, `)})`}})})}),ch=k.memo(({entityId:e,strip:t})=>{let n=H(),r=I(e);if(!r)return null;let i=r.state===`on`,a=r.attributes,o=Ed(a),s=dm(i,a.brightness),c=pm(a.supported_color_modes).brightness;return R.jsxs(`div`,{className:`member`,"data-on":i,style:{"--member-color":o},children:[R.jsx(`button`,{type:`button`,className:`toggle`,"aria-pressed":i,"aria-label":oc(r,e,t),onClick:()=>void L(`light`,`toggle`,void 0,{entity_id:e}),children:R.jsx(B,{entity:r,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:oc(r,e,t)}),R.jsx(`span`,{className:`sub`,children:i?c?`${s} %`:n(`on`):G(P(),r,n)})]}),i&&c&&R.jsx(bd,{value:s,min:1,height:3.2,exclusive:!0,color:o,ariaLabel:n(`brightness`),onChange:t=>void L(`light`,`turn_on`,{brightness_pct:t},{entity_id:e})})]})});function lh(e){let t=H(),n=e.entity_id,r=e.attributes,i=e.state===`on`,a=wo().rooms.lighting[n],o=Sm(n),s=I(o),c=em(r,i,!!r.bl_off_at),l=new Set(a?.hidden_scenes??[]),u=(s?.attributes.options??[]).filter(e=>!l.has(e)),d=s?.attributes.bl_option_icons??{},f=s?.state,p=i&&r.bl_adaptive===!1;return wp(n,r)?{status:c.length||r.bl_off_at||p||a?.button?R.jsxs(`div`,{className:`status`,children:[c.map(e=>R.jsxs(`span`,{className:`chip`,children:[R.jsx(B,{className:`badge`,icon:bm[e].icon}),t(bm[e].label)]},e)),r.bl_off_at&&R.jsx(`span`,{className:`chip`,children:R.jsx(Cm,{offAt:r.bl_off_at})}),p&&R.jsxs(`button`,{type:`button`,className:`chip adaptive`,onClick:()=>void L(`better_lighting`,`set_adaptive`,{entity_id:n}),children:[R.jsx(B,{className:`icon`,icon:`mdi:white-balance-sunny`}),t(`bl_back_to_adaptive`)]})]}):null,scenes:o&&u.length>0?R.jsxs(`div`,{className:`section`,children:[R.jsx(id,{children:t(`bl_scenes`)}),R.jsx(`div`,{className:`scenes`,children:u.map(e=>R.jsxs(`button`,{type:`button`,className:`scene`,"aria-pressed":e===f,onClick:()=>{e!==f&&L(`select`,`select_option`,{option:e},{entity_id:o})},children:[R.jsx(B,{className:`icon`,icon:d[e]??`mdi:palette`}),R.jsx(`span`,{className:`name`,children:e})]},e))})]}):null,extra:a?.button?R.jsx(wm,{entityId:a.button}):null}:null}function uh(e){let t=e.entity_id,n=[e.attributes.entity_id,e.attributes.group_entities].filter(Array.isArray).flat().filter(e=>typeof e==`string`&&e.startsWith(`light.`)&&e!==t),r=[...new Set(n)].join(` `);return F(e=>r.split(` `).filter(t=>t&&e.states[t]).join(` `),``).split(` `).filter(Boolean)}var dh=({entity:e,area:t})=>{let n=H(),r=gp(),i=e.entity_id,a=e.attributes,o=pm(a.supported_color_modes),[s,c]=k.useState(()=>o.brightness?`brightness`:o.color?`color`:o.temperature?`temperature`:`brightness`),l=uh(e),u=lh(e),d=e.state===`on`,f=Ed(a),p=dm(d,a.brightness),m=e=>void L(`light`,`turn_on`,e,{entity_id:i}),h=a.min_color_temp_kelvin??2e3,g=a.max_color_temp_kelvin??6500,_=[...(o.temperature?gm.filter(e=>e>=h&&e<=g):[]).map(e=>({key:`k${e}`,color:`rgb(${um(e).join(`, `)})`,label:`${e} K`,apply:()=>m({color_temp_kelvin:e})})),...(o.color?_m:[]).map(e=>({key:e.join(`,`),color:`rgb(${e.join(`, `)})`,label:`rgb(${e.join(`, `)})`,apply:()=>m({rgb_color:e})}))],v=s===`color`&&!o.color||s===`temperature`&&!o.temperature?`brightness`:s,y=d?o.brightness?`${p} %`:n(`on`):G(P(),e,n),b=(o.color||o.temperature)&&o.brightness;return R.jsxs(nh,{style:{"--on-color":d?f:N.text.secondary},children:[R.jsxs(`div`,{className:`hero`,children:[R.jsx(`div`,{className:`state`,style:d?{color:wa(f)}:void 0,children:y}),R.jsx(`div`,{className:`since`,children:Td(e.last_changed,n,r)})]}),u?.status,R.jsxs(`div`,{className:`control`,children:[v===`color`?R.jsx(sh,{label:n(`light_color`),reported:e.last_updated,hs:d?a.hs_color:void 0,onChange:e=>m({hs_color:e})}):v===`temperature`?R.jsx(oh,{label:n(`light_temperature`),reported:e.last_updated,kelvin:d?a.color_temp_kelvin:void 0,min:h,max:g,onChange:e=>m({color_temp_kelvin:e})}):o.brightness&&R.jsx(ah,{label:n(`brightness`),reported:e.last_updated,percent:p,color:f,onChange:e=>m({brightness_pct:e})}),R.jsxs(`div`,{className:`modes`,children:[R.jsx(`button`,{type:`button`,className:`mode power`,"aria-pressed":d,"aria-label":n(`light_power`),onClick:()=>void L(`light`,`toggle`,void 0,{entity_id:i}),children:R.jsx(B,{icon:`mdi:power`})}),(o.color||o.temperature)&&R.jsx(`span`,{className:`divider`}),b&&R.jsx(`button`,{type:`button`,className:`mode`,"data-selected":v===`brightness`,"aria-label":n(`brightness`),onClick:()=>c(`brightness`),children:R.jsx(B,{icon:`mdi:brightness-6`})}),o.color&&R.jsx(`button`,{type:`button`,className:`mode`,"data-selected":v===`color`,"aria-label":n(`light_color`),onClick:()=>c(`color`),children:R.jsx(`span`,{className:`swatch wheel`})}),o.temperature&&R.jsx(`button`,{type:`button`,className:`mode`,"data-selected":v===`temperature`,"aria-label":n(`light_temperature`),onClick:()=>c(`temperature`),children:R.jsx(`span`,{className:`swatch white`})}),u?.extra&&R.jsxs(R.Fragment,{children:[R.jsx(`span`,{className:`divider`}),u.extra]})]})]}),u?.scenes,_.length>0&&R.jsxs(`div`,{className:`section`,children:[R.jsx(id,{children:n(`light_presets`)}),R.jsx(`div`,{className:`presets`,children:_.map(e=>R.jsx(`button`,{type:`button`,className:`preset`,style:{background:e.color},"aria-label":e.label,onClick:e.apply},e.key))})]}),l.length>0&&R.jsxs(`div`,{className:`section`,children:[R.jsx(id,{children:n(`light_members`)}),R.jsx(`div`,{className:`members`,children:l.map(e=>R.jsx(ch,{entityId:e,strip:[t]},e))})]})]})},fh=j.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${M(.3)};
  padding: ${M(.6)} 0;

  .state {
    font-size: ${M(2.4)};
    font-weight: 500;
    letter-spacing: -0.01em;
    text-align: center;
  }

  .since {
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,ph=j.span`
  flex: none;
  width: ${M(3.4)};
  height: ${M(3.4)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${M(1.6)};
  background: color-mix(in srgb, var(--on-color) 22%, transparent);
  color: var(--on-color);
`,mh=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${M(.6)};
  padding-top: ${M(.4)};
`,hh=j.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${M(1)};
  font-size: ${M(1.1)};
  font-weight: 500;
`,gh=j.div`
  margin: 0 ${M(-1.6)};
`,_h=({entity:e})=>{let t=H(),n=e.entity_id,r=Cd(e.attributes.current_position),i=(e,t)=>void L(`cover`,e,t,{entity_id:n}),a=[`garage`,`gate`,`door`].includes(e.attributes.device_class??``);return R.jsxs(R.Fragment,{children:[a?R.jsx(fp,{entityId:n,label:e.state===`closed`?t(`open`):t(`close`)}):R.jsxs(mh,{style:{justifyContent:`center`},children:[R.jsxs(W,{type:`button`,onClick:()=>i(`open_cover`),children:[R.jsx(B,{className:`icon`,icon:`mdi:arrow-up`}),t(`open`)]}),R.jsxs(W,{type:`button`,onClick:()=>i(`stop_cover`),children:[R.jsx(B,{className:`icon`,icon:`mdi:stop`}),t(`stop`)]}),R.jsxs(W,{type:`button`,onClick:()=>i(`close_cover`),children:[R.jsx(B,{className:`icon`,icon:`mdi:arrow-down`}),t(`close`)]})]}),r!==null&&uf(e,4)&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`position`)}),R.jsx(bd,{value:r,height:4.4,exclusive:!0,color:N.colors.cover,label:R.jsxs(`span`,{children:[r,`%`]}),onChange:e=>i(`set_cover_position`,{position:e}),ariaLabel:t(`position`)})]})]})},vh=({entity:e})=>{let t=H(),n=Cd(e.attributes.percentage);return R.jsxs(R.Fragment,{children:[R.jsxs(hh,{children:[R.jsx(`span`,{children:t(`on`)}),R.jsx(td,{checked:e.state===`on`,onChange:()=>void of(e.entity_id),label:t(`on`)})]}),n!==null&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`speed`)}),R.jsx(bd,{value:n,height:4.4,exclusive:!0,step:Cd(e.attributes.percentage_step)??1,color:N.colors.accent,label:R.jsxs(`span`,{children:[n,`%`]}),onChange:t=>void L(`fan`,`set_percentage`,{percentage:t},{entity_id:e.entity_id}),ariaLabel:t(`speed`)})]})]})},yh=({entity:e})=>{let t=e.attributes.options??[],n=z(e.entity_id);return R.jsx(rd,{children:t.map(t=>R.jsx(`button`,{type:`button`,"aria-pressed":e.state===t,onClick:()=>void L(n,`select_option`,{option:t},{entity_id:e.entity_id}),children:G(P(),{...e,state:t})},t))})},bh=({entity:e})=>{let t=Cd(e.attributes.min)??0,n=Cd(e.attributes.max)??100,r=Cd(e.attributes.step)??1,i=Cd(e.state)??t;return R.jsx(bd,{value:i,min:t,max:n,step:r,height:4.4,exclusive:!0,color:N.colors.accent,label:R.jsx(`span`,{children:G(P(),e)}),onChange:t=>void L(z(e.entity_id),`set_value`,{value:t},{entity_id:e.entity_id})})},xh=({entity:e})=>{let t=H();return e.state===`locked`?R.jsx(fp,{entityId:e.entity_id,label:t(`unlock`),unlockOnly:!0}):R.jsxs(W,{type:`button`,onClick:()=>void L(`lock`,`lock`,void 0,{entity_id:e.entity_id}),children:[R.jsx(B,{className:`icon`,icon:`mdi:lock`}),t(`lock`)]})},Sh=({entity:e})=>{let t=t=>void L(`vacuum`,t,void 0,{entity_id:e.entity_id});return R.jsxs(mh,{style:{justifyContent:`center`},children:[R.jsx(W,{type:`button`,onClick:()=>t(`start`),children:R.jsx(B,{className:`icon`,icon:`mdi:play`})}),R.jsx(W,{type:`button`,onClick:()=>t(`pause`),children:R.jsx(B,{className:`icon`,icon:`mdi:pause`})}),R.jsx(W,{type:`button`,onClick:()=>t(`return_to_base`),children:R.jsx(B,{className:`icon`,icon:`mdi:home-import-outline`})})]})},Ch=({entity:e})=>{let t=H(),n=hp(e.entity_id),r=Cd(e.state);if(r===null)return null;let i=e.attributes.device_class===`humidity`?N.colors.humidity:N.colors.temperature;return R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`history_24h`)}),R.jsx(gh,{children:R.jsx(xd,{points:n,color:i,height:110,current:r})})]})};function wh(e){switch(z(e.entity_id)){case`light`:return null;case`cover`:case`valve`:return R.jsx(_h,{entity:e});case`fan`:return R.jsx(vh,{entity:e});case`select`:case`input_select`:return R.jsx(yh,{entity:e});case`number`:case`input_number`:return R.jsx(bh,{entity:e});case`vacuum`:return R.jsx(Sh,{entity:e});case`lock`:return R.jsx(xh,{entity:e});case`sensor`:return R.jsx(Ch,{entity:e});default:return null}}function Th(e){switch(z(e)){case`climate`:return R.jsx(Cf,{entityId:e});case`media_player`:return R.jsx(op,{entityId:e});case`alarm_control_panel`:return R.jsx(lp,{entityId:e});case`camera`:return R.jsx(dp,{entityId:e,refresh:3});default:return null}}var Eh=({entityId:e,onClose:t})=>{let n=I(e),r=H(),i=ao(),a=gp(),{personal:o,updatePersonal:s,setHidden:c,hidden:l}=Co(),u=F(t=>sc(e,t).join(`\0`),``),d=F(t=>{let n=z(e)===`light`?rm(e,t.states,t):ac(e,t);return n?t.areas[n]?.name??``:``},``),f=z(e),p=f===`light`&&n?R.jsx(dh,{entity:n,area:d}):null,m=vf(e,n?.attributes,n?.state),h=nc(n),g=o.favorites.includes(e),_=o.quick_actions.includes(e),v=l.has(e),y=Th(e),b=Cd(n?.state),x=f===`sensor`&&b!==null?`${wd(b,i,P()?.entities[e]?.display_precision)} ${n?.attributes.unit_of_measurement??``}`:G(P(),n,r);return R.jsxs(_d,{open:!0,onClose:t,onColor:h?m:void 0,leading:R.jsx(ph,{style:{"--on-color":h?m:N.text.secondary},children:R.jsx(B,{entity:n,entityId:e})}),title:R.jsxs(R.Fragment,{children:[oc(n,e,[d,...u.split(`\0`)]),d&&d!==oc(n,e,[d,...u.split(`\0`)])&&R.jsx(`div`,{style:{fontSize:`calc(var(--u) * 0.95)`,fontWeight:400,color:N.text.secondary},children:d})]}),children:[y??p??R.jsxs(fh,{children:[R.jsx(`div`,{className:`state`,style:h?{color:m}:void 0,children:x}),n&&R.jsx(`div`,{className:`since`,children:Td(n.last_changed,r,a)})]}),!y&&n&&wh(n),!y&&!p&&n&&!wh(n)&&(ys(e)||bs(e))&&R.jsxs(W,{type:`button`,$tint:m,onClick:()=>void of(e),children:[R.jsx(B,{className:`icon`,icon:bs(e)?`mdi:play`:`mdi:power`}),bs(e)?``:r(h?`off`:`on`)]}),R.jsxs(mh,{children:[R.jsxs(W,{type:`button`,$tint:g?N.colors.warm:void 0,onClick:()=>s(t=>({...t,favorites:hf(t.favorites,e,!g)})),children:[R.jsx(B,{className:`icon`,icon:g?`mdi:star`:`mdi:star-outline`}),r(g?`unfavorite`:`favorite`)]}),(ys(e)||bs(e))&&R.jsxs(W,{type:`button`,$tint:_?N.colors.accent:void 0,onClick:()=>s(t=>({...t,quick_actions:hf(t.quick_actions,e,!_)})),children:[R.jsx(B,{className:`icon`,icon:`mdi:gesture-tap-button`}),r(_?`quick_action_remove`:`quick_action_add`)]}),c&&R.jsxs(W,{type:`button`,onClick:()=>{c(e,!v),v||t()},children:[R.jsx(B,{className:`icon`,icon:v?`mdi:eye`:`mdi:eye-off-outline`}),r(v?`unhide`:`hide_for_everyone`)]}),R.jsxs(W,{type:`button`,onClick:()=>{t(),window.setTimeout(()=>cf(e),250)},children:[R.jsx(B,{className:`icon`,icon:`mdi:dots-horizontal`}),r(`details`)]})]})]})},eg=j(xu)`
  padding: 0 ${M(.8)} 0 ${M(1.2)};
`,tg=j.span`
  display: flex;
  gap: ${M(.2)};

  button {
    width: ${M(2.8)};
    height: ${M(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    color: ${({theme:e})=>e.text.secondary};
  }

  button:disabled {
    opacity: 0.25;
  }
`,ng=j.p`
  font-size: ${M(.95)};
  line-height: 1.4;
  color: ${({theme:e})=>e.text.secondary};
  padding: 0 ${M(.2)};
`,rg=j.div`
  height: 0;
  margin: 0 ${M(-.8)} 0 ${M(-1.2)};
  border-top: 2px dashed rgba(var(--bmd-ink), 0.14);
`;function ig({items:e,off:t,label:n,icon:r,onMove:i,onShow:a,cut:o}){let s=H(),c=0;return R.jsx(eg,{children:e.map((l,u)=>{let d=!t.includes(l);d&&c++;let f=o!==void 0&&d&&c===o+1;return R.jsxs(`div`,{children:[f&&R.jsx(rg,{}),R.jsxs(Eu,{children:[r&&R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:r(l)})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,style:d?void 0:{color:N.text.muted},children:n(l)})}),R.jsxs(`span`,{className:`end`,children:[R.jsxs(tg,{children:[R.jsx(`button`,{type:`button`,"aria-label":s(`move_up`),disabled:u===0,onClick:()=>i(l,-1),children:R.jsx(B,{icon:`mdi:chevron-up`})}),R.jsx(`button`,{type:`button`,"aria-label":s(`move_down`),disabled:u===e.length-1,onClick:()=>i(l,1),children:R.jsx(B,{icon:`mdi:chevron-down`})})]}),R.jsx(td,{checked:d,onChange:e=>a(l,e),label:n(l)})]})]})]},l)})})}var ag=({selector:e,value:t,onChange:n,label:r,helper:i,required:a=!1})=>{let o=k.useRef(null),s=k.useRef(null),c=k.useRef(n),l=k.useRef([]);k.useEffect(()=>{c.current=n}),k.useEffect(()=>{let e=document.createElement(`ha-selector`);e.hass=P();let t=t=>{t.stopPropagation();let n=t.detail.value;e.value=n,l.current.push(JSON.stringify(n??null)),c.current(n)};e.addEventListener(`value-changed`,t),o.current?.append(e),s.current=e;let n=ro(t=>{e.hass=t});return()=>{n(),e.removeEventListener(`value-changed`,t),e.remove(),s.current=null}},[]);let u=JSON.stringify(e);return k.useEffect(()=>{let e=s.current;e&&(e.selector=JSON.parse(u),e.label=r,e.helper=i,e.required=a)},[u,r,i,a]),k.useEffect(()=>{let e=s.current;if(!e)return;let n=JSON.stringify(t??null),r=l.current.indexOf(n);r>=0?l.current.splice(0,r+1):(l.current=[],e.value!==t&&(e.value=t))},[t]),R.jsx(`div`,{ref:o,className:`ha-field`})},og=[`ha-selector`],sg={text:{text:{}},select:{select:{options:[`a`,`b`],mode:`dropdown`}},entity:{entity:{}},boolean:{boolean:{}},icon:{icon:{}},number:{number:{mode:`box`}}},cg=[{tag:`hui-button-card`,config:{type:`button`}},{tag:`hui-entities-card`,config:{type:`entities`,entities:[]}},{tag:`hui-tile-card`,config:{type:`tile`,entity:``}}],lg=null,ug=!1;function dg(){return ug&&og.every(e=>customElements.get(e))}var fg=6e4,pg=e=>new Promise(t=>window.setTimeout(()=>t(!1),e)),mg=(e,t)=>customElements.get(e)?Promise.resolve(!0):Promise.race([customElements.whenDefined(e).then(()=>!0),pg(t)]);async function hg(e){let t=Object.entries(sg).map(([,t])=>Object.assign(document.createElement(`ha-selector`),{selector:t,hass:e,hidden:!0}));t.forEach(e=>document.body.append(e));try{return(await Promise.all(Object.keys(sg).map(e=>mg(`ha-selector-${e}`,fg)))).every(Boolean)}finally{t.forEach(e=>e.remove())}}async function gg(e,t,n){e.hidden=!0,e.hass=n;try{e.setConfig?.(t)}catch{}document.body.append(e);try{await mg(`ha-selector`,15e3)}finally{e.remove()}}function _g(e=null){return dg()?Promise.resolve(!0):lg??=(async()=>{let t=window.loadCardHelpers,n=null,r=[];for(let e of cg){if(customElements.get(`ha-selector`))break;try{let i=customElements.get(e.tag);!i?.getConfigElement&&t&&(n??=await t(),i=(await n.createCardElement(e.config)).constructor);let a=await i?.getConfigElement?.();a instanceof HTMLElement&&r.push({element:a,config:e.config})}catch{}}for(let{element:t,config:n}of r){if(customElements.get(`ha-selector`))break;await gg(t,n,e)}return ug=!!customElements.get(`ha-selector`)&&await hg(e),dg()})()}function vg(){let[e,t]=k.useState(dg),n=k.useSyncExternalStore(e=>ro(()=>e()),()=>P()!==null);return k.useEffect(()=>{if(e||!n)return;let r=!0;return _g(P()).then(e=>r&&e&&t(!0)),()=>{r=!1}},[e,n]),e&&n}var yg=`media-source://`,bg=604800,xg=216e5,Sg=e=>{let t=P();return t?.hassUrl?t.hassUrl(e):e};function Cg(e,t){let n=io(),[r,i]=k.useState(null),a=e.startsWith(yg);return k.useEffect(()=>{let t=P();if(!a||!n||!t)return;let r=!0,o=()=>t.callWS({type:`media_source/resolve_media`,media_content_id:e,expires:bg}).then(t=>r&&i({id:e,url:t.url})).catch(()=>r&&i({id:e,url:``}));o();let s=window.setInterval(o,xg);return()=>{r=!1,window.clearInterval(s)}},[e,a,n]),e?a?r?.id===e?r.url?Sg(r.url):t:``:e.startsWith(`/`)?Sg(e):e:t}function wg(e){window.history.pushState(null,``,e),window.dispatchEvent(new CustomEvent(`location-changed`,{detail:{replace:!1}}))}var Tg=`/better-mobile-dashboard-editor`,Eg=`/better-mobile-dashboard`,e_=()=>wg(Tg),t_=()=>wg(Eg),n_=j(xu)`
  padding: 0 ${M(1.2)};
`,r_=j.div`
  position: relative;
  height: ${M(11)};
  border-radius: ${M(1.4)};
  overflow: hidden;
  background: var(--bmd-page) center / cover no-repeat;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: rgba(var(--bmd-dim), calc(var(--dim) * var(--bmd-dim-scale)));
  }
`,i_=j.div`
  /* Home Assistant's media picker, in the sheet's colours. */
  --mdc-theme-surface: transparent;
  --ha-card-background: rgba(var(--bmd-ink), 0.04);
  color: ${({theme:e})=>e.text.primary};

  input {
    width: 100%;
    box-sizing: border-box;
    padding: ${M(1)} ${M(1.1)};
    border-radius: ${M(1)};
    border: 1px solid rgba(var(--bmd-ink), 0.12);
    background: rgba(var(--bmd-ink), 0.04);
    color: inherit;
    font: inherit;
    font-size: ${M(1.05)};
  }
`,a_=[.4,.55,.7,.8,.9],o_=[0,4,10,20],s_=()=>{let e=H(),t=vg(),{personal:n,updatePersonal:r,view:i,resetPersonal:a,isAdmin:o}=Co(),[s,c]=k.useState(``),l=n.background,u=Cg(l.image,co()?To:Eo),d=e=>r(t=>({...t,background:{...t.background,...e}})),f=l.image.startsWith(`media-source://`);return R.jsxs(_d,{open:!0,onClose:Tl,title:e(`settings`),children:[R.jsx(id,{children:e(`background`)}),R.jsx(r_,{style:{backgroundImage:u?`url("${u}")`:void 0,filter:l.blur?`blur(${l.blur/4}px)`:void 0,"--dim":l.dim}}),R.jsx(i_,{children:t?R.jsx(ag,{selector:{media:{accept:[`image/*`]}},value:f?{media_content_id:l.image,media_content_type:`image/jpeg`}:void 0,label:e(`background_pick`),onChange:e=>d({image:e?.media_content_id??``})}):R.jsx(`input`,{type:`url`,value:f?``:l.image,placeholder:`/local/phone.jpg`,onChange:e=>d({image:e.target.value.trim()}),"aria-label":e(`background_pick`)})}),t&&R.jsx(i_,{children:R.jsx(`input`,{type:`url`,value:f?``:l.image,placeholder:e(`background_url`),onChange:e=>d({image:e.target.value.trim()}),"aria-label":e(`background_url`)})}),l.image&&R.jsxs(W,{type:`button`,onClick:()=>d({image:``}),style:{alignSelf:`flex-start`},children:[R.jsx(B,{className:`icon`,icon:`mdi:image-refresh-outline`}),e(`background_default`)]}),R.jsx(id,{children:e(`background_dim`)}),R.jsx(rd,{children:a_.map(e=>R.jsxs(`button`,{type:`button`,"aria-pressed":Math.abs(l.dim-e)<.01,onClick:()=>d({dim:e}),children:[Math.round(e*100),`%`]},e))}),R.jsx(id,{children:e(`background_blur`)}),R.jsx(rd,{children:o_.map(t=>R.jsx(`button`,{type:`button`,"aria-pressed":l.blur===t,onClick:()=>d({blur:t}),children:e(t?t>10?`blur_strong`:t>4?`blur_medium`:`blur_light`:`blur_none`)},t))}),R.jsxs(n_,{children:[i?.custom&&R.jsxs(Eu,{children:[R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e(`reset_layout`)}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:e(`reset_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(W,{type:`button`,$tint:N.colors.alert,onClick:()=>void a().then(()=>c(e(`saved`))),children:R.jsx(B,{className:`icon`,icon:`mdi:restore`})})})]}),o&&R.jsxs(ed,{onClick:e_,children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:cellphone-cog`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e(`open_editor`)}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:e(`open_editor_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(B,{icon:`mdi:chevron-right`})})]})]}),s&&R.jsx(ng,{style:{color:N.colors.success,textAlign:`center`},children:s})]})},c_=Object.assign({"../assets/weather_icons/clear-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.66%2036.2a16.66%2016.66%200%2001-16.78-16.55%2016.29%2016.29%200%2001.55-4.15A16.56%2016.56%200%201048.5%2036.1c-.61.06-1.22.1-1.84.1z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-5%2032%2032;15%2032%2032;-5%2032%2032'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/cloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3canimateTransform%20attributeName='transform'%20dur='7s'%20repeatCount='indefinite'%20type='translate'%20values='-3%200;%203%200;%20-3%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/exceptional.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/fog.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2058h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M17%2052h30'/%3e%3canimateTransform%20attributeName='transform'%20begin='-4s'%20dur='5s'%20repeatCount='indefinite'%20type='translate'%20values='-4%200;%204%200;%20-4%200'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/hail.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.5'%20fill='%2372b8d4'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2018;%20-4%2014'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.6s'%20repeatCount='indefinite'%20values='1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning-bolt.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='%23f59e0b'%20d='M29%2015.5l-6%2018h6l-3%2015%2015-21h-9l6-12h-9z'%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;%201;%201;%201;%201;%201;%200.1;%201;%200.1;%201;%201;%200.1;%201;%200.1;%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/lightning-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/lightning.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='%23f59e0b'%20d='M30%2036l-4%2012h4l-2%2010%2010-14h-6l4-8h-6z'/%3e%3canimate%20attributeName='opacity'%20dur='2s'%20repeatCount='indefinite'%20values='1;1;1;1;1;1;0.1;1;0.1;1;1;0.1;1;0.1;1'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/loader.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20100%20100'%3e%3cstyle%3e%20.loader%20{%20fill:%20%230e1315;%20}%20%3c/style%3e%3cg%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.160337552742616s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(30%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-1.0548523206751055s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(60%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.9493670886075949s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(90%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.8438818565400843s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(120%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.7383966244725738s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(150%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.6329113924050632s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(180%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.5274261603375527s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(210%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.42194092827004215s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(240%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.3164556962025316s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(270%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.21097046413502107s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(300%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='-0.10548523206751054s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3cg%20transform='rotate(330%2050%2050)'%20class='loader'%3e%3crect%20x='48'%20y='23.5'%20rx='.78'%20width='4'%20height='13'%3e%3canimate%20attributeName='opacity'%20values='1;0'%20keyTimes='0;1'%20dur='1.2658227848101264s'%20begin='0s'%20repeatCount='indefinite'%20/%3e%3c/rect%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/partly-cloudy-night.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%2372b9d5'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M29.33%2026.68a10.61%2010.61%200%2001-10.68-10.54A10.5%2010.5%200%200119%2013.5a10.54%2010.54%200%201011.5%2013.11%2011.48%2011.48%200%2001-1.17.07z'/%3e%3canimateTransform%20attributeName='transform'%20dur='10s'%20repeatCount='indefinite'%20type='rotate'%20values='-10%2019.22%2024.293;10%2019.22%2024.293;-10%2019.22%2024.293'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/partlycloudy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cdefs%3e%3cclipPath%20id='a'%3e%3cpath%20fill='none'%20d='M12%2035l-5.28-4.21-2-6%201-7%204-5%205-3h6l5%201%203%203L33%2020l-6%204h-6l-3%203v4l-4%202-2%202z'/%3e%3c/clipPath%3e%3c/defs%3e%3cg%20clip-path='url(%23a)'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M23.5%2024a4.5%204.5%200%2011-4.5-4.5%204.49%204.49%200%20014.5%204.5zM19%2015.67V12.5m0%2023v-3.17m5.89-14.22l2.24-2.24M10.87%2032.13l2.24-2.24m0-11.78l-2.24-2.24m16.26%2016.26l-2.24-2.24M7.5%2024h3.17m19.83%200h-3.17'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2019%2024'%20repeatCount='indefinite'%20to='360%2019%2024'%20type='rotate'/%3e%3c/g%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linejoin='round'%20stroke-width='3'%20d='M46.5%2031.5h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0h28a7%207%200%20000-14z'/%3e%3c/svg%3e`,"../assets/weather_icons/pouring.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/raindrop.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2017c-6.09%209-10%2014.62-10%2020.09a10%2010%200%200020%200C42%2031.62%2038.09%2026%2032%2017z'%3e%3canimateTransform%20attributeName='transform'%20calcMode='spline'%20dur='5s'%20keySplines='0.5%200%200.5%201;%200.5%200%200.5%201'%20repeatCount='indefinite'%20type='scale'%20values='1%201;%201%20.9;%201%201'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.4s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.39%2043.03l-.78%204.94'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.2s'%20dur='0.7s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy-rainy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M24.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M31.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-0.5s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M38.08%2045.01l-.16.98'/%3e%3canimateTransform%20attributeName='transform'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-5;%20-2%2010'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='1.5s'%20repeatCount='indefinite'%20values='0;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/snowy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M43.67%2045.5h2.83a7%207%200%20000-14h-.32a10.49%2010.49%200%2000-19.11-8%207%207%200%2000-10.57%206%207.21%207.21%200%2000.1%201.14A7.5%207.5%200%200018%2045.5a4.19%204.19%200%2000.5%200v0'/%3e%3cg%3e%3ccircle%20cx='31'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M33.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M31%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='-1%20-6;%201%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2031%2045;%20360%2031%2045'/%3e%3canimate%20attributeName='opacity'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='24'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M26.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M24%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2024%2045;%20360%2024%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-2s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3cg%3e%3ccircle%20cx='38'%20cy='45'%20r='1.25'%20fill='none'%20stroke='%2372b8d4'%20stroke-miterlimit='10'/%3e%3cpath%20fill='none'%20stroke='%2372b8d4'%20stroke-linecap='round'%20stroke-miterlimit='10'%20d='M40.17%2046.25l-1.09-.63m-2.16-1.24l-1.09-.63M38%2042.5v1.25m0%203.75v-1.25m-1.08-.63l-1.09.63m4.34-2.5l-1.09.63'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20type='translate'%20values='1%20-6;%20-1%2012'/%3e%3canimateTransform%20additive='sum'%20attributeName='transform'%20dur='9s'%20repeatCount='indefinite'%20type='rotate'%20values='0%2038%2045;%20360%2038%2045'/%3e%3canimate%20attributeName='opacity'%20begin='-1s'%20dur='4s'%20repeatCount='indefinite'%20values='0;1;1;1;0'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/sunny.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23f59e0b'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M42.5%2032A10.5%2010.5%200%201132%2021.5%2010.5%2010.5%200%200142.5%2032zM32%2015.71V9.5m0%2045v-6.21m11.52-27.81l4.39-4.39M16.09%2047.91l4.39-4.39m0-23l-4.39-4.39m31.82%2031.78l-4.39-4.39M15.71%2032H9.5m45%200h-6.21'/%3e%3canimateTransform%20attributeName='transform'%20dur='45s'%20from='0%2032%2032'%20repeatCount='indefinite'%20to='360%2032%2032'%20type='rotate'/%3e%3c/g%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-colder.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2033v8.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%232885c7'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2026v12l-3-3.45L44%2038l3-3.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%206;%200%206'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/thermometer-warmer.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3ccircle%20cx='32'%20cy='42'%20r='4'%20fill='%23ef4444'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='2'%20d='M32%2019v22.5'%3e%3canimateTransform%20attributeName='transform'%20dur='1s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%201;%200%200'/%3e%3c/path%3e%3cg%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M44%2038V26l-3%203.45L44%2026l3%203.45'/%3e%3canimateTransform%20attributeName='transform'%20begin='0s'%20dur='1.5s'%20keyTimes='0.0;%200.5;%200.9;%201.0'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200;%200%20-6;%200%20-6'/%3e%3canimate%20attributeName='opacity'%20dur='1.5s'%20keyTimes='0.0;%200.3;%200.8;%200.9;%201.0'%20repeatCount='indefinite'%20values='0;%201;%201;%200;%200'/%3e%3c/g%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M39%2041.9a7%207%200%2011-14%200%207.12%207.12%200%20013-5.83v-17a4%204%200%20118%200v17a7.12%207.12%200%20013%205.83zM32.5%2025h3m-3-4h3m-3%208h3'/%3e%3c/svg%3e`,"../assets/weather_icons/umbrella.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23d1d5db'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='3'%20d='M32%2032.69v12.5c0%202.12-1.9%202.12-3%202.12a3%203%200%2001-3-2.12m6-28.69v1'/%3e%3cpath%20fill='none'%20stroke='%23ef4444'%20stroke-linecap='round'%20stroke-linejoin='round'%20stroke-width='2'%20d='M45.5%2033.12c0-8.28-6-15-13.5-15s-13.5%206.72-13.5%2015l1.43-.91a6%206%200%20016.58.08l1.24.83.77-.54a6%206%200%20017%200l.77.54%201.24-.83a6%206%200%20016.58-.08z'%3e%3canimateTransform%20attributeName='transform'%20dur='2s'%20repeatCount='indefinite'%20type='translate'%20values='0%200;%200%200.5;%200%200'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/windy-variant.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`,"../assets/weather_icons/windy.svg":`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='35%2022'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M43.64%2020a5%205%200%20113.61%208.46h-35.5'%3e%3canimate%20attributeName='stroke-dashoffset'%20dur='2s'%20repeatCount='indefinite'%20values='-57;%2057'/%3e%3c/path%3e%3cpath%20fill='none'%20stroke='%23e5e7eb'%20stroke-dasharray='24%2015'%20stroke-linecap='round'%20stroke-miterlimit='10'%20stroke-width='3'%20d='M29.14%2044a5%205%200%20103.61-8.46h-21'%3e%3canimate%20attributeName='stroke-dashoffset'%20begin='-1.5s'%20dur='2s'%20repeatCount='indefinite'%20values='-39;%2039'/%3e%3c/path%3e%3c/svg%3e`}),l_=e=>c_[`../assets/weather_icons/${e}.svg`],u_=[`clear-night`,`cloudy`,`exceptional`,`fog`,`hail`,`lightning`,`lightning-rainy`,`partlycloudy`,`pouring`,`rainy`,`snowy`,`snowy-rainy`,`sunny`,`windy`,`windy-variant`];function d_(e,t){return l_(function(e,t){return e?t&&e===`sunny`?`clear-night`:t&&e===`partlycloudy`?`partly-cloudy-night`:u_.includes(e)?e:`exceptional`:`cloudy`}(e,t))??l_(`cloudy`)}var f_={en:{"clear-night":`Clear`,cloudy:`Cloudy`,exceptional:`Exceptional`,fog:`Fog`,hail:`Hail`,lightning:`Lightning`,"lightning-rainy":`Thunderstorm`,partlycloudy:`Partly cloudy`,pouring:`Pouring`,rainy:`Rainy`,snowy:`Snowy`,"snowy-rainy":`Sleet`,sunny:`Sunny`,windy:`Windy`,"windy-variant":`Windy and cloudy`},de:{"clear-night":`Klar`,cloudy:`Bewölkt`,exceptional:`Außergewöhnlich`,fog:`Nebel`,hail:`Hagel`,lightning:`Gewitter`,"lightning-rainy":`Gewitter mit Regen`,partlycloudy:`Teilweise bewölkt`,pouring:`Starkregen`,rainy:`Regnerisch`,snowy:`Schnee`,"snowy-rainy":`Schneeregen`,sunny:`Sonnig`,windy:`Windig`,"windy-variant":`Windig und bewölkt`}};function p_(e,t){return e?(f_[t.split(`-`)[0]]??f_.en)[e]??e:``}var m_={en:[`N`,`NE`,`E`,`SE`,`S`,`SW`,`W`,`NW`],de:[`N`,`NO`,`O`,`SO`,`S`,`SW`,`W`,`NW`]};function h_(e,t){return(m_[t.split(`-`)[0]]??m_.en)[Math.round((e%360+360)%360/45)%8]}var g_={hPa:1,mbar:1,Pa:.01,kPa:10,inHg:33.8639,mmHg:1.33322,psi:68.9476},__=864e5;function v_(e,t,n){let r=Date.parse(t??``),i=Date.parse(n??``);if(!Number.isFinite(e)||!Number.isFinite(r)||!Number.isFinite(i))return null;let a=e=>(e%__+__)%__;return a(e-i)<a(r-i)}var y_=j.img`
  width: ${({$size:e})=>e};
  height: ${({$size:e})=>e};
  flex-shrink: 0;
  display: block;
`;function b_(e,t){let n=`<!-- ${t} -->`;return e.startsWith(`data:image/svg+xml;base64,`)?`data:image/svg+xml;base64,${btoa(atob(e.slice(26))+n)}`:e.startsWith(`data:image/svg+xml,`)?`${e}${encodeURIComponent(n)}`:`${e}${e.includes(`?`)?`&`:`?`}timeline=${encodeURIComponent(t)}`}var x_=k.memo(({condition:e,night:t=!1,size:n,timeline:r})=>{let i=d_(e,t),a=i&&r?b_(i,r):i;return a?R.jsx(y_,{"data-weather":``,src:a,alt:``,$size:n,draggable:!1}):null});function S_(e){let t=e.split(`.`)[0];switch(t){case`button`:case`input_button`:return[t,`press`];case`script`:case`scene`:return[t,`turn_on`];case`automation`:return[t,`trigger`];case`switch`:case`input_boolean`:case`light`:case`fan`:return[t,`toggle`];default:return[`homeassistant`,`turn_on`]}}function C_(e,t,n=1,r=0){return new Intl.NumberFormat(t,{maximumFractionDigits:n,minimumFractionDigits:Math.min(r,n)}).format(e)}var w_=e=>gp(e),T_=()=>F(e=>e.config?.latitude,void 0),E_=new Set([`unavailable`,`unknown`,``]);function e1(e){if(e==null||E_.has(e))return null;let t=Number(e);return Number.isFinite(t)?t:null}function t1(e,t,n){return new Intl.DateTimeFormat(t,{hour:`2-digit`,minute:`2-digit`,hour12:n}).format(e)}function n1(e,t,n=`short`){return new Intl.DateTimeFormat(t,{weekday:n}).format(e).replace(/\.$/,``)}function r1(e,t,n=Date.now()){let r=Math.round((e.getTime()-n)/1e3),i=new Intl.RelativeTimeFormat(t,{numeric:`auto`}),a=Math.abs(r);return a<60?i.format(r,`second`):a<3600?i.format(Math.round(r/60),`minute`):a<86400?i.format(Math.round(r/3600),`hour`):i.format(Math.round(r/86400),`day`)}function i1(e,t,n){let r=io(),[i,a]=k.useState(null),o=`${e}|${t}|${n}`;return k.useEffect(()=>{if(!r)return;let i=!1;return so({type:`history/history_during_period`,entity_ids:[e],start_time:new Date(Date.now()-n*36e5).toISOString(),minimal_response:!1,no_attributes:!1,significant_changes_only:!1}).then(n=>{if(i)return;let r=(n[e]??[]).map(e=>Number(e.a?.[t])).filter(Number.isFinite);a({key:o,value:r.length?{min:Math.min(...r),max:Math.max(...r)}:null})}).catch(()=>!i&&a({key:o,value:null})),()=>{i=!0}},[r,e,t,n,o]),i?.key===o?i.value:null}function a1(e,t){let n=Math.max(0,Math.round(e)),r=Math.floor(n/60),i=n%60,a=(e,n)=>new Intl.NumberFormat(t,{style:`unit`,unit:n,unitDisplay:`short`}).format(e);return r?i?`${a(r,`hour`)} ${a(i,`minute`)}`:a(r,`hour`):a(i,`minute`)}function o1(e,t){let n=e1(e);if(n===null)return null;switch(t){case`s`:return n/60;case`h`:return n*60;case`d`:return n*1440;default:return n}}var s1=120,c1=68,l1=60,u1=62,d1=40,f1=5,p1=j.div`
  grid-column: 1 / -1;
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: ${M(11)};
  aspect-ratio: ${s1} / ${c1};
  margin-top: ${M(.7)};
  color: ${({theme:e})=>e.text.secondary};

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .glyph {
    position: absolute;
    width: 15%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
  }

  .glyph > * {
    width: 100%;
    height: 100%;
    --mdc-icon-size: 100%;
  }
`,m1=(e,t=d1)=>{let n=Math.PI*(1+e);return{x:+(l1+t*Math.cos(n)).toFixed(2),y:+(u1+t*Math.sin(n)).toFixed(2)}},h1=(e,t)=>{let n=m1(e),r=m1(t);return`M ${n.x} ${n.y} A ${d1} ${d1} 0 0 1 ${r.x} ${r.y}`},g1=e=>[m1(e,d1-f1/2),m1(e-.035,45.5),m1(e+.035,45.5)].map(({x:e,y:t})=>`${e},${t}`).join(` `),_1=[{fraction:.14,icon:`mdi:weather-pouring`},{fraction:.5,icon:`mdi:weather-partly-cloudy`},{fraction:.86,icon:`mdi:weather-sunny`}],v1=({entityId:e,value:t,unit:n})=>{let r=H(),i=ao(),a=ia(),o=i1(e,`pressure`,72),s=e=>function(e){return Math.min(1,Math.max(0,(e-960)/100))}(function(e,t){return e*(g_[t??`hPa`]??1)}(e,n)),c=n===`inHg`||n===`kPa`?2:0,l=m1(s(t)),u=o&&o.max>o.min?o:null;return R.jsxs(`div`,{className:`tall`,children:[R.jsx(B,{className:`icon`,icon:`mdi:gauge`}),R.jsx(`span`,{className:`label`,children:r(`pressure`)}),R.jsxs(`span`,{className:`value`,children:[C_(t,i,c),` `,n??`hPa`]}),R.jsxs(p1,{children:[R.jsxs(`svg`,{viewBox:`0 0 ${s1} ${c1}`,"aria-hidden":`true`,children:[R.jsx(`path`,{d:h1(0,1),fill:`none`,style:{stroke:Ta(.08)},strokeWidth:f1,strokeLinecap:`round`}),u&&R.jsxs(R.Fragment,{children:[R.jsx(`polygon`,{points:g1(s(u.min)),style:{fill:a.colors.temperature},"data-tip":`${r(`pressure_low`)}: ${C_(u.min,i,c)}`}),R.jsx(`polygon`,{points:g1(s(u.max)),style:{fill:a.colors.alert},"data-tip":`${r(`pressure_high`)}: ${C_(u.max,i,c)}`})]}),R.jsx(`circle`,{cx:l.x,cy:l.y,r:4.6,style:{fill:`var(--bmd-marker)`,stroke:`var(--bmd-marker-ring)`},strokeWidth:2})]}),_1.map(e=>{let t=m1(e.fraction,55);return R.jsx(`span`,{className:`glyph`,style:{left:`${t.x/s1*100}%`,top:`${t.y/c1*100}%`},children:R.jsx(B,{icon:e.icon})},e.icon)})]})]})},y1=29.530588853,b1=Date.UTC(2e3,0,6,18,14),x1=864e5;function S1(e){return((e-b1)/x1%y1+y1)%y1}function C1(e,t,n,r=!1){let i=Math.min(1,Math.max(0,e)),a=Math.abs(2*i-1)*n,o=t!==r,s=+!!o,c=i<.5===o?0:1;return`M0,${-n} A${n},${n} 0 0 ${s} 0,${n} A${a.toFixed(2)},${n} 0 0 ${c} 0,${-n} Z`}var w1={new_moon:`moon_new_moon`,waxing_crescent:`moon_waxing_crescent`,first_quarter:`moon_first_quarter`,waxing_gibbous:`moon_waxing_gibbous`,full_moon:`moon_full_moon`,waning_gibbous:`moon_waning_gibbous`,last_quarter:`moon_last_quarter`,waning_crescent:`moon_waning_crescent`},T1=j.div`
  .label,
  .value {
    grid-column: 1 / -1;
  }
`,E1=j.div`
  grid-column: 1 / -1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${M(.35)};
  margin-top: ${M(.5)};

  svg {
    width: ${M(4.6)};
    height: ${M(4.6)};
    overflow: visible;
  }

  .details {
    font-size: ${M(.82)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }
`,e0=k.memo(({entityId:e})=>{let t=H(),n=ao(),r=I(e),i=T_(),a=w_(36e5);if(!r)return null;let o=w1[r.state],s=function(e){return(1-Math.cos(2*Math.PI*S1(e)/y1))/2}(a),c=new Date(a+(y1/2-S1(a)+y1)%y1*x1).toLocaleDateString(n,{day:`numeric`,month:`short`});return R.jsxs(T1,{className:`tall`,children:[R.jsx(`span`,{className:`label`,children:t(`moon`)}),R.jsx(`span`,{className:`value`,children:o?t(o):r.state}),R.jsxs(E1,{children:[R.jsxs(`svg`,{viewBox:`-12 -12 24 24`,"aria-hidden":`true`,children:[R.jsx(`defs`,{children:R.jsxs(`radialGradient`,{id:`bwd-moon-lit`,cx:`40%`,cy:`35%`,r:`75%`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`#f6f3ea`}),R.jsx(`stop`,{offset:`1`,stopColor:`#c3bfb2`})]})}),R.jsx(`circle`,{r:11.5,fill:`rgba(255, 246, 220, 1)`,opacity:.04+s*.08}),R.jsx(`circle`,{r:10,style:{fill:Ta(.07),stroke:Ta(.12)},strokeWidth:.4}),R.jsx(`path`,{d:C1(s,function(e){return S1(e)<y1/2}(a),10,(i??0)<0),fill:`url(#bwd-moon-lit)`})]}),R.jsxs(`span`,{className:`details`,children:[t(`moon_lit`,{percent:Math.round(s*100)}),` · `,t(`moon_next_full`,{date:c})]})]})]})}),t0=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${M(10.5)}, 1fr));
  gap: ${M(.6)};

  grid-auto-flow: dense;

  > div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: ${M(.6)};
    align-items: center;
    padding: ${M(.6)} ${M(.8)};
    border-radius: ${M(1)};
    background: ${({theme:e})=>e.surface.raised};
  }

  /* Two rows high: the reading on top as in every fact, a dial under it. */
  > .tall {
    grid-row: span 2;
    grid-template-rows: auto auto minmax(0, 1fr);
    align-items: start;
  }

  .icon {
    grid-row: 1 / 3;
    font-size: ${M(1.6)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .label {
    font-size: ${M(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .value {
    font-size: ${M(1.15)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,n0=[`distance`,`azimuth`,`counter`];function r0(e){let t={};for(let n of e){if(n.pl!==`blitzortung`||!n.ei.startsWith(`sensor.`))continue;let e=n0.find(e=>e===n.tk);e&&!t[e]&&(t[e]=n.ei)}return t.distance?{distance:t.distance,azimuth:t.azimuth??``,counter:t.counter??``}:null}var i0=e=>e*Math.PI/180;function a0(e,t){let n=i0(e.lat),r=i0(t.lat),i=i0(t.lon-e.lon),a=Math.sin(i)*Math.cos(r),o=Math.cos(n)*Math.sin(r)-Math.sin(n)*Math.cos(r)*Math.cos(i);return(Math.atan2(a,o)*180/Math.PI+360)%360}var o0=j(t0)`
  grid-template-columns: ${M(7.8)} repeat(2, minmax(0, 1fr));

  > .radar {
    display: block;
    grid-row: span 2;
    padding: ${M(.4)};
  }

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`,s0=50,c0=({lightning:e,range:t})=>{let n=ia(),r=e.strikes[0]?.time??0,i=e.strikes[e.strikes.length-1]?.time??r,a=e=>r===i?0:(r-e)/(r-i);return R.jsx(`div`,{className:`radar`,children:R.jsxs(`svg`,{viewBox:`-56 -56 112 112`,"aria-hidden":`true`,children:[R.jsxs(`g`,{fill:`none`,style:{stroke:Ta(.08)},strokeWidth:1.5,children:[R.jsx(`circle`,{r:s0}),R.jsx(`circle`,{r:s0/2}),R.jsx(`path`,{d:`M 0 -50 V ${s0} M -50 0 H ${s0}`,strokeWidth:1})]}),R.jsx(`path`,{d:`M 0 -55 V -45`,style:{stroke:Ta(.35)},strokeWidth:2,strokeLinecap:`round`}),[...e.strikes].reverse().map((r,i)=>{let o=function(e,t){let n=Math.min(1,e.distance/t);return{x:n*Math.sin(i0(e.bearing)),y:-n*Math.cos(i0(e.bearing))}}(r,t),s=i===e.strikes.length-1;return R.jsx(`circle`,{cx:o.x*s0,cy:o.y*s0,r:s?3.6:2.4,style:{fill:n.colors.warm},opacity:1-.75*a(r.time)},`${r.time}-${i}`)}),R.jsx(`circle`,{r:3.6,style:{fill:`var(--bmd-marker)`,stroke:`var(--bmd-marker-ring)`},strokeWidth:1.8})]})})},l0=()=>{let e=H();return R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:flash-off-outline`}),R.jsx(`span`,{className:`label`,children:e(`lightning_nearby`)}),R.jsx(`span`,{className:`value`,children:e(`lightning_none`)})]})},u0=({lightning:e})=>{let t=H(),n=ao(),r=w_(3e4),i=e1(I(e.sensors.counter||void 0)?.state),a=e1(I(e.sensors.azimuth||void 0)?.state),o=e.strikes[0],s=Math.min(...e.strikes.map(e=>e.distance)),c=a??o?.bearing,l=i||e.strikes.length,u=function(e){return[10,25,50,100,200,500,1e3,2e3,5e3].find(t=>e<=t)??Math.ceil(e/1e3)*1e3}(Math.max(...e.strikes.map(e=>e.distance)));return R.jsxs(o0,{children:[R.jsx(c0,{lightning:e,range:u}),R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:flash`}),R.jsx(`span`,{className:`label`,children:t(`lightning_within`,{range:u,unit:e.unit})}),R.jsx(`span`,{className:`value`,children:t(`lightning_count`,{count:l})})]}),R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:map-marker-radius-outline`}),R.jsx(`span`,{className:`label`,children:t(`lightning_nearest`)}),R.jsx(`span`,{className:`value`,children:`${C_(s,n,0)} ${e.unit}`})]}),c!=null&&R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:compass-outline`}),R.jsx(`span`,{className:`label`,children:t(`lightning_direction`)}),R.jsx(`span`,{className:`value`,children:h_(c,n)})]}),o&&Number.isFinite(o.time)&&R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:clock-outline`}),R.jsx(`span`,{className:`label`,children:t(`lightning_last`)}),R.jsx(`span`,{className:`value`,children:r1(new Date(o.time),n,r)})]})]})};function d0(e,t=`daily`){let[n,r]=k.useState(null);return k.useEffect(()=>{let n=P();if(!e||!n)return;let i=n.states[e]?.attributes.supported_features??0,a=t===`hourly`?i&2?`hourly`:null:i&1?`daily`:i&4?`twice_daily`:i&2?`hourly`:null;if(!a)return;let o,s=!1;return n.connection.subscribeMessage(e=>r(e.forecast??[]),{type:`weather/subscribe_forecast`,entity_id:e,forecast_type:a}).then(e=>{s?e():o=e},()=>void 0),()=>{s=!0,o?.()}},[e,t]),n}function f0(){let e=io(),[t,n]=k.useState(null);return k.useEffect(()=>{if(!e)return;let t=!1;return so({type:`config/entity_registry/list_for_display`}).then(e=>!t&&n(r0(e.entities??[]))).catch(()=>!t&&n(null)),()=>{t=!0}},[e]),t}function p0(){let e=f0(),t=F(e=>{let t=e.states[`zone.home`]?.attributes,n=[`${t?.latitude},${t?.longitude}`];for(let[t,r]of Object.entries(e.states)){if(!t.startsWith(`geo_location.`)||r.attributes.source!==`blitzortung`)continue;let e=r.attributes;n.push([r.state,e.latitude,e.longitude,e.publication_date,e.unit_of_measurement].join(`,`))}return n.join(`|`)},``);return k.useMemo(()=>{if(!e)return null;let[n,...r]=t.split(`|`),[i,a]=n.split(`,`).map(Number),o=`km`,s=r.map(e=>{let[t,n,r,s,c]=e.split(`,`);return c&&(o=c),{distance:Number(t),bearing:a0({lat:i,lon:a},{lat:Number(n),lon:Number(r)}),time:Date.parse(s)}}).filter(e=>Number.isFinite(e.distance)&&Number.isFinite(e.bearing)).sort((e,t)=>t.time-e.time);return{sensors:e,strikes:s,unit:o}},[e,t])}var m0=new Set([`unavailable`,`unknown`,``]);function h0(e,t){for(let n of t){let t=e[n];if(!t||t.attributes.device_class!==`temperature`||m0.has(t.state))continue;let r=Number(t.state);if(Number.isFinite(r))return r}return null}function g0(e,t){for(let n of t){let t=e[n];if(!t||t.attributes.device_class!==`humidity`||m0.has(t.state))continue;let r=Number(t.state);if(Number.isFinite(r))return r}return null}function _0(e,t){if(t&&e[t])return t;let n=Object.keys(e).filter(e=>e.startsWith(`weather.`)).sort(),r=t=>{let n=e[t],r=Number(n.attributes.supported_features)||0;return(m0.has(n.state)?0:2)+(r&7?1:0)};return n.sort((e,t)=>r(t)-r(e))[0]}var v0=/(balkon|balcony|garten|garden|terrasse|terrace|patio|loggia|außen|aussen|outdoor|outside|yard|hof\b|veranda|einfahrt|driveway)/i,y0=new Set([`openweathermap`,`met`,`accuweather`,`pirateweather`,`tomorrowio`,`zamg`,`geosphere_austria`,`meteoblue`,`buienradar`,`dwd`,`brightsky`,`smhi`,`aemet`,`ipma`,`weatherkit`,`nws`,`environment_canada`,`metoffice`,`open_meteo`,`openmeteo`,`weatherflow`,`meteo_france`]),b0=/(device_temperature|feels_like|dew_point|average|apparent|wind_chill|heat_index)/,x0=null;function S0(e,t){if(x0&&x0.states===t&&x0.entities===e.entities)return x0.ids;let n=t=>{if(!t)return!1;let n=e.areas[t];return v0.test(t)||!!n&&v0.test(n.name)},r=r=>{let i=Object.keys(t).filter(i=>{if(!i.startsWith(`sensor.`)||b0.test(i))return!1;let a=t[i];if(a.attributes.device_class!==r||m0.has(a.state)||!Number.isFinite(Number(a.state)))return!1;let o=e.entities[i];return!o||o.hidden||o.entity_category?!1:n(ac(i,e))}).sort();return i.find(t=>!y0.has(e.entities[t]?.platform??``))??i[0]},i=[r(`temperature`),r(`humidity`)].filter(e=>!!e);return x0={states:t,entities:e.entities,ids:i},i}function C0(e){let t=F(t=>e(t).join(`|`),``);return k.useMemo(()=>t?t.split(`|`):[],[t])}function w0(){let e=wo();return C0(t=>e.home.outside.length?e.home.outside:S0(t,t.states))}var T0=j.div`
  display: flex;
  align-items: center;
  gap: ${M(1.2)};

  .temperature {
    font-size: ${M(4.2)};
    font-weight: 300;
    line-height: 1;
    white-space: nowrap;
  }

  .range {
    display: flex;
    gap: ${M(.8)};
    margin-top: ${M(.4)};
    font-size: ${M(1.1)};
  }

  .range span {
    display: inline-flex;
    align-items: center;
  }

  .range .icon {
    color: ${({theme:e})=>e.text.secondary};
  }

  .condition {
    font-size: ${M(1.25)};
    margin-top: ${M(.3)};
  }

  .feels {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${M(.2)};
  }
`,E0=j.h3`
  font-size: ${M(1.1)};
  font-weight: 600;
  color: ${({theme:e})=>e.text.secondary};
  margin-bottom: ${M(-.4)};
`,q=j.div`
  margin: 0 ${M(-1.6)};
  padding: 0 ${M(1.6)};
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
  touch-action: pan-x;

  &::-webkit-scrollbar {
    display: none;
  }

  .strip {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: ${M(4.6)};
    width: max-content;
    padding: ${M(.8)} ${M(.4)};
    border-radius: ${M(1.4)};
    background: ${({theme:e})=>e.surface.base};
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(.2)};
    font-size: ${M(.95)};
  }

  .time {
    color: ${({theme:e})=>e.text.secondary};
  }

  .temp {
    font-size: ${M(1.15)};
    font-weight: 600;
  }

  .rain {
    min-height: 1.2em;
    font-size: ${M(.8)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,ev=j.div`
  display: flex;
  flex-direction: column;
  padding: ${M(.3)} ${M(1.1)};
  border-radius: ${M(1.4)};
  background: ${({theme:e})=>e.surface.base};

  .day {
    display: grid;
    grid-template-columns: ${M(4)} ${M(2.8)} ${M(3.6)} ${M(2.8)} minmax(0, 1fr) ${M(2.8)};
    align-items: center;
    gap: ${M(.6)};
    min-height: ${M(3.6)};
    font-size: ${M(1.05)};
  }

  .day + .day {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .name {
    font-weight: 600;
  }

  .rain {
    font-size: ${M(.85)};
    color: ${({theme:e})=>e.colors.temperature};
    display: inline-flex;
    align-items: center;
  }

  .low {
    text-align: right;
    color: ${({theme:e})=>e.text.secondary};
  }

  .high {
    font-weight: 600;
  }

  .bar {
    position: relative;
    height: ${M(.45)};
    border-radius: ${M(.25)};
    background: rgba(var(--bmd-ink), 0.08);
  }

  .bar span {
    position: absolute;
    top: 0;
    bottom: 0;
    border-radius: inherit;
    background: linear-gradient(to right, ${({theme:e})=>e.colors.cool}, ${({theme:e})=>e.colors.warm});
  }
`,tv=j.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${M(1)};
`,nv=(e,t)=>e===void 0?`–`:`${C_(e,t,0)}°`,rv=({hours:e})=>{let t=ao(),n=I(`sun.sun`),r=e=>e.is_daytime===void 0?v_(Date.parse(e.datetime),n?.attributes.next_rising,n?.attributes.next_setting)===!0:e.is_daytime===!1;return R.jsx(q,{children:R.jsx(`div`,{className:`strip`,children:e.map(e=>R.jsxs(`div`,{className:`hour`,children:[R.jsx(`span`,{className:`time`,children:t1(new Date(e.datetime),t)}),R.jsx(x_,{timeline:`sheet`,condition:e.condition,night:r(e),size:M(2.6)}),R.jsx(`span`,{className:`temp`,children:nv(e.temperature,t)}),R.jsx(`span`,{className:`rain`,children:e.precipitation_probability?`${e.precipitation_probability} %`:``})]},e.datetime))})})},iv=({days:e})=>{let t=ao(),n=H(),r=e.map(e=>e.templow??e.temperature).filter(e=>e!==void 0),i=e.map(e=>e.temperature).filter(e=>e!==void 0),a=Math.min(...r),o=Math.max(...i),s=o-a||1;return R.jsx(ev,{children:e.map((e,r)=>{let i=e.templow??e.temperature,c=e.temperature;return R.jsxs(`div`,{className:`day`,children:[R.jsx(`span`,{className:`name`,children:r===0?n(`today`):n1(new Date(e.datetime),t)}),R.jsx(x_,{timeline:`sheet`,condition:e.condition,size:M(2.4)}),R.jsx(`span`,{className:`rain`,children:e.precipitation_probability?R.jsxs(R.Fragment,{children:[R.jsx(B,{icon:`mdi:water`}),e.precipitation_probability,` %`]}):null}),R.jsx(`span`,{className:`low`,children:nv(i,t)}),R.jsx(`span`,{className:`bar`,children:i!==void 0&&c!==void 0&&R.jsx(`span`,{style:{left:`${(i-a)/s*100}%`,right:`${(o-c)/s*100}%`}})}),R.jsx(`span`,{className:`high`,children:nv(c,t)})]},e.datetime)})})},av=({entityId:e})=>{let t=H(),n=ao(),r=w0(),i=I(e),a=I(`sun.sun`),o=F(e=>yc(e.states),!1),s=d0(e,`hourly`),c=d0(e,`daily`),l=gp(6e5),u=F(e=>h0(e.states,r),null),d=F(e=>g0(e.states,r),null),f=p0(),p=F(e=>Object.values(e.entities).find(e=>e.platform===`moon`&&e.entity_id.startsWith(`sensor.`))?.entity_id,void 0);if(!i)return null;let m=i.attributes,h=(s??[]).filter(e=>new Date(e.datetime).getTime()>l-36e5),g=function(e){let t=new Date(e);return t.setHours(0,0,0,0),t}(new Date(l)).getTime()+864e5,_=h.filter(e=>new Date(e.datetime).getTime()<g),v=_.length>=6?_:h.slice(0,12),y=(c??[]).slice(0,7),b=y[0],x=b?.precipitation_probability??v[0]?.precipitation_probability,S=b?.precipitation,C=e=>typeof e==`string`?t1(new Date(e),n):void 0,w=(e,t=0)=>e==null?void 0:C_(Number(e),n,t),ee=u??(typeof m.temperature==`number`?m.temperature:void 0),T=[{icon:`mdi:water-percent`,label:t(`humidity`),value:w(d??m.humidity)&&`${w(d??m.humidity)} %`},{icon:`mdi:weather-windy`,label:t(`wind`),value:w(m.wind_speed)&&`${w(m.wind_speed)} ${m.wind_speed_unit??``}${m.wind_bearing===void 0?``:` ${h_(Number(m.wind_bearing),n)}`}`},{icon:`mdi:weather-rainy`,label:t(`rain`),value:[x===void 0?null:`${x} %`,S?`${w(S,1)} ${m.precipitation_unit??`mm`}`:null].filter(Boolean).join(` · `)||void 0},{icon:`mdi:sun-wireless`,label:t(`uv_index`),value:w(m.uv_index)},{icon:`mdi:weather-sunset-up`,label:t(`sunrise`),value:C(a?.attributes.next_rising)},{icon:`mdi:weather-sunset-down`,label:t(`sunset`),value:C(a?.attributes.next_setting)}].filter(e=>e.value),te=f&&f.strikes.length>0?f:null,ne=typeof m.pressure==`number`?{value:m.pressure,unit:m.pressure_unit}:null;return R.jsxs(_d,{open:!0,onClose:Tl,title:t(`weather`),children:[R.jsxs(T0,{children:[R.jsx(x_,{timeline:`sheet`,condition:i.state,night:o,size:M(7)}),R.jsxs(`div`,{children:[R.jsx(`div`,{className:`temperature`,children:ee===void 0?`–`:`${C_(ee,n,1)}°`}),b&&R.jsxs(`div`,{className:`range`,children:[R.jsxs(`span`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:arrow-up-thin`}),nv(b.temperature,n)]}),R.jsxs(`span`,{children:[R.jsx(B,{className:`icon`,icon:`mdi:arrow-down-thin`}),nv(b.templow,n)]})]}),R.jsx(`div`,{className:`condition`,children:p_(i.state,n)}),typeof m.apparent_temperature==`number`&&R.jsxs(`div`,{className:`feels`,children:[t(`feels_like`),` `,nv(m.apparent_temperature,n)]})]})]}),v.length>1&&R.jsx(rv,{hours:v}),(T.length>0||ne||p)&&R.jsxs(t0,{children:[ne&&R.jsx(v1,{entityId:e,value:ne.value,unit:ne.unit}),p&&R.jsx(e0,{entityId:p}),f&&!te&&R.jsx(l0,{}),T.map(e=>R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:e.icon}),R.jsx(`span`,{className:`label`,children:e.label}),R.jsx(`span`,{className:`value`,children:e.value})]},e.label))]}),te&&R.jsxs(R.Fragment,{children:[R.jsx(E0,{children:t(`thunderstorm`)}),R.jsx(u0,{lightning:te})]}),y.length>0&&R.jsxs(R.Fragment,{children:[R.jsx(E0,{children:t(`forecast_daily`)}),R.jsx(iv,{days:y})]}),!s?.length&&!c?.length&&R.jsx(tv,{children:t(`no_forecast`)})]})},ov={operation:[`sensor:sensor_operation_state`],power:[`switch:switch_power_state`],powerState:[`sensor:sensor_power_state`],door:[`binary_sensor:binary_sensor_door_state`],doorState:[`sensor:sensor_door_state`],progress:[`sensor:sensor_program_progress`],remaining:[`sensor:sensor_remaining_program_time`],estimated:[`sensor:sensor_estimated_remaining_program_time`],startIn:[`sensor:sensor_start_in`],finishIn:[`sensor:sensor_finish_in`],activeProgram:[`sensor:sensor_active_program`],program:[`select:select_program`],phase:[`sensor:sensor_program_phase`,`sensor:sensor_laundry_process_phase`],salt:[`sensor:sensor_salt`],rinseAid:[`sensor:sensor_rinse_aid`],idos1:[`sensor:sensor_laundry_status_idos1_fill_level`],idos2:[`sensor:sensor_laundry_status_idos2_fill_level`],spin:[`select:select_laundry_spin_speed`,`sensor:sensor_laundry_spin_speed`],temperature:[`select:select_laundry_option_temperature`],dryingTarget:[`select:select_laundry_drying_target`],start:[`button:button_start_program`],pause:[`button:button_pause_program`],resume:[`button:button_resume_program`],abort:[`button:button_abort_program`],remoteStart:[`binary_sensor:binary_remote_start_allowed`],connection:[`binary_sensor:connection`],energy:[`sensor:sensor_energy_forecast`],water:[`sensor:sensor_water_forecast`],starts:[`sensor:sensor_count_started`],reload:[`sensor:sensor_laundry_reload`],load:[`sensor:sensor_laundry_load_recommendation`]},sv=new Set([`connection`,`binary_remote_start_allowed`,`binary_sensor_program_finished`,`binary_sensor_door_state`]);function cv(e,t){let n=t[e];if(!n?.device_id||n.platform!==`homeconnect_ws`)return null;let r={options:[],warnings:[]},i=Object.keys(ov);for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`homeconnect_ws`||e.hidden)continue;let a=e.entity_id.split(`.`)[0],o=`${a}:${e.translation_key}`,s=i.find(e=>ov[e].includes(o));if(s){let n=e=>e?ov[s].indexOf(`${e.split(`.`)[0]}:${t[e]?.translation_key}`):1/0;(!r[s]||n(e.entity_id)<n(r[s]))&&(r[s]=e.entity_id)}else a===`switch`&&!e.entity_category?r.options.push(e.entity_id):a===`binary_sensor`&&e.entity_category===`diagnostic`&&!sv.has(e.translation_key??``)&&r.warnings.push(e.entity_id)}return r.options.sort(),r.warnings.sort(),r}function lv(e,t){switch(e){case`run`:return`running`;case`pause`:return`paused`;case`delayedstart`:return`delayed`;case`finished`:return`finished`;case`actionrequired`:return`attention`;case`error`:return`error`;case`aborting`:return`aborting`;case`ready`:return t===!1?`off`:`ready`;case`inactive`:return`off`;default:return t===!1?`off`:`unknown`}}var uv=e=>e===`running`||e===`paused`||e===`aborting`;function dv(e,t){let n=Number(e);return!e||!Number.isFinite(n)||n<0?null:t===`s`?n/60:t===`min`?n:t===`d`?n*1440:n*60}function fv(e){let t=Math.max(0,Math.round(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}function pv(e){let t=Number(e);return e&&Number.isFinite(t)?Math.max(0,Math.min(100,t)):null}var mv=e=>e===`empty`||e===`nearly_empty`||e===`poor`,hv={eco50:{en:`Eco 50°`,de:`Eco 50°`},auto2:{en:`Auto 45–65°`,de:`Auto 45–65°`},auto1:{en:`Auto 35–45°`,de:`Auto 35–45°`},auto3:{en:`Auto 65–75°`,de:`Auto 65–75°`},intensiv70:{en:`Intensive 70°`,de:`Intensiv 70°`},quick45:{en:`Quick 45°`,de:`Schnell 45°`},quick65:{en:`Quick 65°`,de:`Schnell 65°`},glas40:{en:`Glass 40°`,de:`Glas 40°`},nightwash:{en:`Silent`,de:`Leise`},machinecare:{en:`Machine care`,de:`Maschinenpflege`},prerinse:{en:`Pre-rinse`,de:`Vorspülen`},favorite:{en:`Favourite`,de:`Favorit`},cotton:{en:`Cotton`,de:`Baumwolle`},mix:{en:`Mix`,de:`Mix`},easycare:{en:`Easy care`,de:`Pflegeleicht`},synthetic:{en:`Synthetics`,de:`Pflegeleicht`},delicatessilk:{en:`Delicates / silk`,de:`Fein / Seide`},delicatessilkmp:{en:`Delicates / silk`,de:`Fein / Seide`},delicates:{en:`Delicates`,de:`Fein`},wool:{en:`Wool`,de:`Wolle`},woolfinish:{en:`Wool finish`,de:`Wolle finish`},sensitive:{en:`Sensitive`,de:`Sensitive`},shirtsblouses:{en:`Shirts`,de:`Hemden`},shirtblouses:{en:`Shirts`,de:`Hemden`},sportfitness:{en:`Sportswear`,de:`Sport / Fitness`},sportswear:{en:`Sportswear`,de:`Sportbekleidung`},outdoor:{en:`Outdoor`,de:`Outdoor`},darkwash:{en:`Dark wash`,de:`Dunkle Wäsche`},down:{en:`Duvets`,de:`Daunen`},downfeathers:{en:`Down`,de:`Daunen`},drumclean:{en:`Drum clean`,de:`Trommelreinigung`},drumclean70:{en:`Drum clean`,de:`Trommelreinigung`},rinse:{en:`Rinse`,de:`Spülen`},spindrain:{en:`Spin / drain`,de:`Schleudern / Abpumpen`},steaming:{en:`Steam`,de:`Dampf`},eco4060:{en:`Eco 40–60`,de:`Eco 40–60`},auto30:{en:`Auto 30°`,de:`Auto 30°`},auto40:{en:`Auto 40°`,de:`Auto 40°`},super1530:{en:`Super 15/30`,de:`Super 15/30`},super40:{en:`Super 40`,de:`Super 40`},bedlinens:{en:`Bed linen`,de:`Bettwäsche`},towels:{en:`Towels`,de:`Handtücher`},cottoneco:{en:`Eco cotton`,de:`Eco Baumwolle`},ecocottoneu23:{en:`Eco cotton`,de:`Eco Baumwolle`},hygiene:{en:`Hygiene`,de:`Hygiene`},timecold:{en:`Time cold`,de:`Zeit kalt`},timewarm:{en:`Time warm`,de:`Zeit warm`},quickcare:{en:`Quick care`,de:`Schnellpflege`},depthcare:{en:`Deep care`,de:`Tiefenpflege`},connecteddry:{en:`Connected dry`,de:`Connected Trocknen`}},gv={prerinse:{en:`Pre-rinse`,de:`Vorspülen`},mainwash:{en:`Washing`,de:`Reinigen`},finalrinse:{en:`Final rinse`,de:`Klarspülen`},drying:{en:`Drying`,de:`Trocknen`},prewash:{en:`Pre-wash`,de:`Vorwäsche`},washing:{en:`Washing`,de:`Waschen`},heating:{en:`Heating`,de:`Aufheizen`},rinsing:{en:`Rinsing`,de:`Spülen`},rinsingaquasensor:{en:`Rinsing`,de:`Spülen`},rinsingsoftener:{en:`Softener rinse`,de:`Weichspülen`},rinsingfoam:{en:`Rinsing foam`,de:`Schaum ausspülen`},rinseonly:{en:`Rinsing`,de:`Spülen`},holdafterrinse:{en:`Rinse hold`,de:`Spülstopp`},pumping:{en:`Draining`,de:`Abpumpen`},spinning:{en:`Spinning`,de:`Schleudern`},spinningfinal:{en:`Final spin`,de:`Endschleudern`},intermediatespin:{en:`Spinning`,de:`Zwischenschleudern`},soaking:{en:`Soaking`,de:`Einweichen`},fillingdetergent:{en:`Dosing`,de:`Dosieren`},detectingload:{en:`Weighing`,de:`Beladung erkennen`},detectingtextile:{en:`Sensing fabric`,de:`Textil erkennen`},detectingsoil:{en:`Sensing soil`,de:`Verschmutzung erkennen`},cooldown:{en:`Cooling down`,de:`Abkühlen`},coolingdown:{en:`Cooling down`,de:`Abkühlen`},additionalcoolingdown:{en:`Cooling down`,de:`Abkühlen`},guardingwrinkle:{en:`Anti-crease`,de:`Knitterschutz`},lessironing:{en:`Less ironing`,de:`Weniger Bügeln`},fluffing:{en:`Fluffing`,de:`Auflockern`},steaming:{en:`Steaming`,de:`Dampf`},steamingactive:{en:`Steaming`,de:`Dampf`},hygiene:{en:`Hygiene`,de:`Hygiene`},irondryreached:{en:`Iron dry`,de:`Bügeltrocken`},cupboarddryreached:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplusreached:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradryreached:{en:`Extra dry`,de:`Extratrocken`},gentlydryreached:{en:`Gently dry`,de:`Sanft trocken`},slightlydampreached:{en:`Slightly damp`,de:`Leicht feucht`},reload:{en:`Add laundry`,de:`Nachlegen`}},_v={irondry:{en:`Iron dry`,de:`Bügeltrocken`},gentledry:{en:`Gently dry`,de:`Sanft trocken`},cupboarddry:{en:`Cupboard dry`,de:`Schranktrocken`},cupboarddryplus:{en:`Cupboard dry plus`,de:`Schranktrocken plus`},extradry:{en:`Extra dry`,de:`Extratrocken`},cold:{en:`Cold`,de:`Kalt`},off:{en:`Off`,de:`Aus`},auto:{en:`Auto`,de:`Auto`},max:{en:`Max`,de:`Max`},rinsehold:{en:`Rinse hold`,de:`Spülstopp`}},vv=e=>e.toLowerCase().startsWith(`de`)?`de`:`en`,yv=e=>{let t=e.replace(/_/g,` `).trim();return t.charAt(0).toUpperCase()+t.slice(1)};function bv(e,t){if(!e||[`unknown`,`unavailable`,`none`,``].includes(e))return;let n=vv(t);if(/^favorite/.test(e)){let t=Number(/(\d+)$/.exec(e)?.[1]??1);return t>1?`${hv.favorite[n]} ${t}`:hv.favorite[n]}let r=e.replace(/^.*?_program_/,``),i=r.split(`_`);for(let e of[...i].reverse())if(hv[e])return hv[e][n];return yv(i[i.length-1]??r)}function xv(e,t){if(!e||[`unknown`,`unavailable`].includes(e))return;let n=/^rpm(\d+)$/.exec(e);if(n)return`${n[1]} ${vv(t)===`de`?`U/min`:`rpm`}`;let r=/^gc(\d+)$/.exec(e);if(r)return`${r[1]} °C`;let i=/^min(\d+)$/.exec(e);if(i)return`${i[1]} min`;let a=/^ul(.+)$/.exec(e);return a?yv(a[1]):_v[e]?.[vv(t)]??yv(e)}var Sv={washer_state:`state`,washer_program:`program`,time_remaining:`remaining`,total_duration:`total`,cycle_progress:`progress`,current_phase:`phase`,current_power:`power`,cycle_count:`cycles`,last_cycle_start:`lastStart`,last_cycle_duration:`lastDuration`,last_cycle_energy:`lastEnergy`},Cv=e=>e?.platform===`ha_washdata`&&e.translation_key===`washer_state`;function wv(e,t,n){let r=t[e];if(!Cv(r))return null;let i={state:e,entry:null};if(!r.device_id)return i;let a=n[r.device_id];i.entry=a?.primary_config_entry??a?.config_entries?.[0]??null;for(let e of Object.values(t)){if(e.device_id!==r.device_id||e.platform!==`ha_washdata`||!e.translation_key)continue;let t=Sv[e.translation_key];t&&t!==`state`&&(i[t]=e.entity_id)}return i}var Tv={off:`off`,idle:`off`,force_stopped:`off`,starting:`running`,running:`running`,ending:`running`,paused:`paused`,user_paused:`paused`,delay_wait:`delayed`,interrupted:`attention`,finished:`finished`,clean:`finished`,anti_wrinkle:`finished`},Ev=new Set([``,`none`,`unknown`,`off`,`starting`,`detecting...`,`unavailable`]),ey=e=>{let t=typeof e==`number`?e:typeof e==`string`&&e.trim()?Number(e):NaN;return Number.isFinite(t)?t:null},ty=e=>{let t=typeof e==`string`?Date.parse(e):NaN;return Number.isFinite(t)?new Date(t):null},ny=e=>e&&![`unknown`,`unavailable`,``].includes(e.state)?e.state:null;function ry(e){return e===`mdi:dishwasher`?`dishwasher`:e===`mdi:tumble-dryer`?`dryer`:e===`mdi:water-pump`?null:`washer`}function iy(e){let t=e;if(!t||!Array.isArray(t.points))return null;let n=t.points.filter(e=>Array.isArray(e)&&ey(e[0])!==null&&ey(e[1])!==null),r=ey(t.duration_s)??n.at(-1)?.[0]??0;return n.length>1&&r>0?{points:n,seconds:r}:null}function ay(e){return Array.isArray(e)?e.map(e=>e).filter(e=>typeof e?.name==`string`&&ey(e.start)!==null&&ey(e.end)!==null).map(e=>({name:String(e.name),start:ey(e.start),end:ey(e.end)})).filter(e=>e.end>e.start).sort((e,t)=>e.start-t.start):[]}function oy(e,t,n){let r=t.state,i=r?Tv[r.state]??`unknown`:`unknown`,a=i===`running`||i===`paused`,o=ny(t.program),s=a&&o&&!Ev.has(o.toLowerCase())?o:null,c=s?t.program?.attributes??{}:{},l=a?ty(r?.attributes.started_at):null,u=a?ey(ny(t.remaining)):null,d=Date.parse(t.remaining?.last_updated??``),f=Number.isFinite(d)?Math.max(d,n-6e4):n,p=u!==null&&u>0?new Date(Math.round((f+u*6e4)/6e4)*6e4):null,m=a?ey(ny(t.progress)):i===`finished`?100:null,h=ty(ny(t.lastStart));return{kind:ry(r?.attributes.icon)??`washer`,status:i,program:s,phase:a?ny(t.phase):null,progress:m===null?null:Math.max(0,Math.min(100,m)),remaining:u,at:p,info:{entities:e,learning:a&&!s,startedAt:l,elapsed:l?Math.max(0,Math.floor((n-l.getTime())/6e4)):null,total:a?ey(ny(t.total)):null,projected:a?ey(t.progress?.attributes.projected_energy_kwh):null,cycles:ey(ny(t.cycles)),reference:iy(c.reference_profile),phases:ay(c.phase_ranges),lastRun:h?{start:h,minutes:ey(ny(t.lastDuration)),energy:ey(ny(t.lastEnergy))}:null}}}var sy=(e,t)=>t>0?Math.sqrt(Math.max(0,e)/t):0,cy=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(1.2)};

  .note {
    display: flex;
    gap: ${M(.7)};
    align-items: flex-start;
    font-size: ${M(.98)};
    line-height: 1.4;
    color: ${N.text.secondary};
  }

  .note .icon {
    flex: none;
    display: inline-flex;
    font-size: ${M(1.3)};
    margin-top: ${M(.1)};
  }

  .curve {
    display: flex;
    flex-direction: column;
    gap: ${M(.5)};
  }

  .curve svg {
    display: block;
    width: 100%;
    height: ${M(9)};
    overflow: visible;
  }

  .legend {
    display: flex;
    gap: ${M(1.2)};
    font-size: ${M(.88)};
    color: ${N.text.secondary};
  }

  .legend span {
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
  }

  .legend i {
    width: ${M(1.2)};
    height: ${M(.35)};
    border-radius: ${M(.2)};
    background: var(--appliance-color);
  }

  .legend i.expected {
    background: ${Ta(.22)};
  }

  .legend .percent {
    margin-left: auto;
    font-variant-numeric: tabular-nums;
  }

  .phases {
    position: relative;
    height: ${M(2.2)};
  }

  .phases span {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: ${M(.6)};
    font-size: ${M(.8)};
    white-space: nowrap;
    color: ${N.text.secondary};
    background: ${Ta(.06)};
  }

  .phases span[data-now='true'] {
    color: ${N.text.primary};
    background: color-mix(in srgb, var(--appliance-color) 26%, transparent);
  }
`,ly=j.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${M(.6)};

  > div {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    grid-template-rows: auto auto;
    column-gap: ${M(.7)};
    align-items: center;
    padding: ${M(.8)} ${M(1)};
    border-radius: ${M(1.1)};
    background: ${N.surface.icon};
  }

  .icon {
    grid-row: span 2;
    display: inline-flex;
    font-size: ${M(1.4)};
    color: ${N.text.secondary};
  }

  .label {
    font-size: ${M(.85)};
    color: ${N.text.secondary};
  }

  .value {
    font-size: ${M(1.05)};
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,uy=e=>Array.isArray(e)?e.filter(e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1])):[];function dy(e,t){let n=e.reference;if(!n)return{expected:[],phases:[]};let r=t&&t>0?t/n.seconds:1,i=e.phases.length>0&&e.phases.every(e=>e.end<=1.001),a=e=>(i?e*n.seconds:e)*r;return{expected:n.points.map(([e,t])=>[e*r,t]),phases:e.phases.map(e=>({...e,start:a(e.start),end:a(e.end)}))}}function fy(e,t,n){let[r,i]=k.useState(null),a=e.entities.entry,o=e.total;return k.useEffect(()=>{if(!a)return;let e=!0,n=async()=>{let e=await so({type:`ha_washdata/get_power_history`,entry_id:a});return e.cycle_active?{running:!0,own:uy(e.live),expected:[],elapsed:e.cycle_elapsed_s,length:o?o*60:0}:null},r=async()=>{let e=await so({type:`ha_washdata/get_device_cycles`,entry_id:a,limit:1}),t=[e.cycles?.[0],e.backfill_cycles?.[0]].filter(e=>!!e?.id).sort((e,t)=>Date.parse(t.start_time??``)-Date.parse(e.start_time??``))[0]?.id;if(!t)return null;let n=await so({type:`ha_washdata/get_cycle_power_data`,entry_id:a,cycle_id:t});return{running:!1,own:uy(n.samples),expected:uy(n.expected),elapsed:null,length:n.full_duration_s}},s=()=>(t?n():r()).then(t=>e&&i(t)).catch(()=>e&&i(null));s();let c=t?window.setInterval(s,3e4):void 0;return()=>{e=!1,window.clearInterval(c)}},[a,t,o,n]),r}var py=300,my=100,hy=(e,t,n,r)=>{if(!e.length)return``;let i=`M ${t(e[0][0]).toFixed(1)},${n(e[0][1]).toFixed(1)} ${e.slice(1).map(([e,r])=>`H ${t(e).toFixed(1)} V ${n(r).toFixed(1)}`).join(` `)}`;return r?`${i} V ${my} H ${t(e[0][0]).toFixed(1)} Z`:i},gy=k.memo(({run:e,info:t,progress:n})=>{let r=H(),i=e.running?dy(t,e.length||null):{expected:e.expected,phases:[]},a=i.expected,o=e.elapsed,s=e.running&&o!==null&&n!==null&&n>0&&!e.length?o/(n/100):e.length,c=Math.max(e.own.at(-1)?.[0]??0,a.at(-1)?.[0]??0,s,(o??0)+300,600),l=Math.max(...e.own.map(e=>e[1]),...a.map(e=>e[1]),100),u=e=>Math.max(0,e)/c*py,d=e=>my-sy(e,l)*96,f=i.phases;return R.jsxs(`div`,{className:`curve`,children:[R.jsxs(`svg`,{viewBox:`0 0 ${py} ${my}`,preserveAspectRatio:`none`,"aria-label":r(`plug_curve`),role:`img`,children:[e.running&&o!==null&&R.jsx(`rect`,{x:u(o),y:0,width:Math.max(0,u(s||c)-u(o)),height:my,style:{fill:Ta(.04)}}),a.length>0&&R.jsx(`path`,{d:hy(a,u,d,!0),style:{fill:Ta(.1)}}),a.length>0&&R.jsx(`path`,{d:hy(a,u,d,!1),fill:`none`,style:{stroke:Ta(.28)},strokeWidth:1,strokeDasharray:`3 3`,vectorEffect:`non-scaling-stroke`}),e.own.length>0&&R.jsx(`path`,{d:hy(e.own,u,d,!0),style:{fill:`color-mix(in srgb, var(--appliance-color) 22%, transparent)`}}),e.own.length>0&&R.jsx(`path`,{d:hy(e.own,u,d,!1),fill:`none`,style:{stroke:`var(--appliance-color)`},strokeWidth:2,vectorEffect:`non-scaling-stroke`}),e.running&&s>0&&R.jsx(`line`,{x1:u(s),x2:u(s),y1:0,y2:my,style:{stroke:Ta(.35)},strokeWidth:1,strokeDasharray:`2 3`,vectorEffect:`non-scaling-stroke`}),e.running&&o!==null&&R.jsx(`line`,{x1:u(o),x2:u(o),y1:0,y2:my,style:{stroke:N.text.secondary},strokeWidth:1,vectorEffect:`non-scaling-stroke`})]}),f.length>0&&R.jsx(`div`,{className:`phases`,children:f.map(t=>R.jsx(`span`,{"data-now":e.running&&o!==null&&o>=t.start&&o<t.end,style:{left:`calc(${u(t.start)/py*100}% + 1px)`,width:`calc(${(u(t.end)-u(t.start))/py*100}% - 2px)`},title:t.name,children:u(t.end)-u(t.start)>34?t.name:``},`${t.name}-${t.start}`))}),R.jsxs(`div`,{className:`legend`,children:[R.jsxs(`span`,{children:[R.jsx(`i`,{}),e.running?r(`plug_this_run`):r(`plug_last_run`)]}),a.length>0&&R.jsxs(`span`,{children:[R.jsx(`i`,{className:`expected`}),r(`plug_expected`)]}),e.running&&n!==null&&R.jsxs(`span`,{className:`percent`,children:[Math.round(n),` %`]})]})]})}),_y=(e,t)=>`${e.toLocaleString(t,{minimumFractionDigits:2,maximumFractionDigits:2})} kWh`,vy=({view:e,stamp:t})=>{let n=H(),r=ao(),i=e.plug,a=I(i.entities.power),o=e.busy,s=fy(i,o,t),c=i.lastRun,l=[];if(o&&i.elapsed!==null&&l.push({icon:`mdi:timer-outline`,label:n(`plug_elapsed`),value:fv(i.elapsed)}),a&&![`unknown`,`unavailable`].includes(a.state)&&l.push({icon:`mdi:flash-outline`,label:n(`plug_power_now`),value:`${Math.round(Number(a.state))} W`}),o&&i.projected!==null&&l.push({icon:`mdi:lightning-bolt`,label:n(`plug_energy_projected`),value:_y(i.projected,r)}),c&&!o){let e=[t1(c.start,r)];c.minutes!==null&&e.push(fv(c.minutes)),c.energy!==null&&e.push(_y(c.energy,r)),l.push({icon:`mdi:history`,label:n(`plug_last_run`),value:e.join(` · `)})}return i.cycles!==null&&i.cycles>0&&l.push({icon:`mdi:counter`,label:n(`plug_runs`),value:i.cycles.toLocaleString(r)}),R.jsxs(cy,{children:[o&&i.learning&&R.jsxs(`div`,{className:`note`,children:[R.jsx(B,{className:`icon`,icon:`mdi:school-outline`}),R.jsx(`span`,{children:n(`plug_learning_hint`)})]}),s&&s.own.length>0&&R.jsx(gy,{run:s,info:i,progress:e.progress}),l.length>0&&R.jsx(ly,{children:l.map(e=>R.jsxs(`div`,{children:[R.jsx(B,{className:`icon`,icon:e.icon}),R.jsx(`span`,{className:`label`,children:e.label}),R.jsx(`span`,{className:`value`,children:e.value})]},e.label))})]})};function yy(e){let t=F(t=>{if(!e)return`null`;let n={};for(let[r,i]of Object.entries(e)){let e=r!==`entry`&&i?t.states[i]:void 0;e&&(n[r]={state:e.state,attributes:e.attributes,last_updated:e.last_updated})}return JSON.stringify(n)},`null`);return k.useMemo(()=>JSON.parse(t),[t])}var by=e=>e&&![`unknown`,`unavailable`,`none`].includes(e)?e:void 0;function xy(e,t){let n=ao(),r=function(e){let t=F(t=>JSON.stringify(e?wv(e,t.entities,t.devices):null),`null`);return k.useMemo(()=>JSON.parse(t),[t])}(e),i=yy(r),a=function(e){let t=F(t=>JSON.stringify(e?cv(e,t.entities):null),`null`);return k.useMemo(()=>JSON.parse(t),[t])}(r?void 0:e),o=I(a?.operation),s=I(a?.power),c=I(a?.powerState),l=I(a?.door),u=I(a?.doorState),d=I(a?.progress),f=I(a?.remaining),p=I(a?.estimated),m=I(a?.startIn),h=I(a?.finishIn),g=I(a?.activeProgram),_=I(a?.program),v=I(a?.phase),y=I(a?.connection),b=I(a?.salt),x=I(a?.rinseAid),S=I(a?.idos1),C=I(a?.idos2),w=F(e=>(a?.warnings??[]).filter(t=>e.states[t]?.state===`on`).join(` `),``),ee=w_(3e4),T=s?s.state===`on`:c?c.state===`on`:void 0,te=lv(by(o?.state),T),ne=uv(te),re=function(e,t){let n=Array.isArray(e)?e.join(` `):``;return/dishwasher/.test(n)?`dishwasher`:/laundrycare_dryer|_dryer_/.test(n)?`dryer`:/laundrycare_washer|washerdryer|_washer_/.test(n)?`washer`:t}(_?.attributes.options??g?.attributes.options,t),ie=by(g?.state)??(te===`off`?void 0:by(_?.state)),ae=e=>dv(by(e?.state),e?.attributes.unit_of_measurement),oe=ne?ae(f)??ae(p):null,E=te===`delayed`?ae(m)??ae(h):null,se=oe??E,ce=Date.parse((ne?f?.last_updated??p?.last_updated:m?.last_updated)??``),le=Number.isFinite(ce)?Math.max(ce,ee-6e4):ee,ue=se!==null&&se>0?new Date(Math.round((le+se*6e4)/6e4)*6e4):null,de=l?.state===`on`||[`open`,`ajar`].includes(u?.state??``),fe=[[`salt`,b],[`rinse_aid`,x],[`idos1`,S],[`idos2`,C]].filter(([,e])=>mv(e?.state)).map(([e])=>e);if(r&&i){let e=oy(r,i,ee);return{entities:null,kind:e.kind,status:e.status,busy:uv(e.status),online:i.state!==void 0&&e.status!==`unknown`,program:e.program??void 0,phase:e.phase??void 0,progress:e.progress,remaining:e.remaining,at:e.at,doorOpen:!1,low:[],warnings:[],plug:e.info}}return{entities:a,kind:re,status:te,busy:ne,online:y?y.state===`on`:!!o&&o?.state!==`unavailable`,program:bv(ie,n),phase:ne?function(e,t){if(e&&![`unknown`,`unavailable`,`none`,`nophase`,`anyphase`,`vacant`].includes(e))return gv[e]?.[vv(t)]??yv(e)}(by(v?.state),n):void 0,progress:ne?pv(by(d?.state)):te===`finished`?100:null,remaining:se,at:ue,doorOpen:de,low:fe,warnings:w.split(` `).filter(Boolean)}}var J={connection:`binary_sensor:connection`,wifi:`sensor:wifi_signal`,lastCall:`sensor:last_call`,lastOpening:`sensor:last_opening`,doorbell:`event:doorbell`,preview:`button:camera_preview`,videoSource:`button:video_source`,f1:`button:f1`,callGuard:`button:call_guard`,dnd:`switch:dnd`,notifications:`switch:notifications`,photoCaller:`switch:photo_caller`,ringPreview:`switch:ring_preview`};function Sy(e,t){let n=t[e];if(!n?.device_id||n.platform!==`fermax_blue`)return null;let r={camera:e,doors:[]};for(let e of Object.values(t)){if(e.device_id!==n.device_id||e.platform!==`fermax_blue`)continue;let t=`${e.entity_id.split(`.`)[0]}:${e.translation_key}`;if(t===`button:open_door`){r.doors.push(e.entity_id);continue}let i=Object.keys(J).find(e=>J[e]===t);i&&(r[i]=e.entity_id)}return r.doors.sort(),r}function Y(e){if(!e)return null;let t=Date.parse(e);return Number.isNaN(t)?null:new Date(t)}function X(e,t,n){if(!function(e,t,n){let r=Y(e);return r!==null&&t-r.getTime()>=-5e3&&t-r.getTime()<n}(e,t,6e4))return!1;let r=Y(e).getTime(),i=n?Date.parse(n):NaN;return!(Number.isFinite(i)&&i>r+1e3)}function Cy(e){if(e?.includes(`/api/camera_proxy/`))return e.replace(`/api/camera_proxy/`,`/api/camera_proxy_stream/`)}function wy(e,t){let n=e.split(` `),r=t.split(` `),i=0;for(;i<n.length-1&&i<r.length-1&&n[i]===r[i];)i++;return n.slice(i).join(` `)}var Ty={off:`off`,ready:`appliance_ready`,delayed:`appliance_delayed`,running:`appliance_running`,paused:`appliance_paused`,attention:`appliance_attention`,finished:`appliance_finished`,error:`appliance_error`,aborting:`appliance_aborting`,unknown:`unknown`};function Ey(e,t){return e===`finished`?t.colors.success:e===`attention`||e===`paused`||e===`delayed`?t.colors.warm:e===`error`||e===`aborting`?t.colors.alert:t.colors.accent}var e2={dishwasher:`mdi:dishwasher`,washer:`mdi:washing-machine`,dryer:`mdi:tumble-dryer`};function t2(e){let t=H(),n=ao();if(e.plug){if(!e.online)return t(`unavailable`);if(e.status===`running`&&e.remaining!==null)return t(`appliance_left`,{time:fv(e.remaining)});if(e.status===`running`&&e.plug.elapsed!==null)return t(`plug_running_for`,{time:fv(e.plug.elapsed)});let r=e.plug.lastRun;return e.status===`finished`&&r?.minutes!=null?t(`plug_done_at`,{time:t1(new Date(r.start.getTime()+r.minutes*6e4),n)}):t(Ty[e.status])}return e.entities?e.online?e.status===`running`&&e.remaining!==null?t(`appliance_left`,{time:fv(e.remaining)}):e.status===`delayed`&&e.at?t(`appliance_starts_at`,{time:t1(e.at,n)}):e.doorOpen&&!e.busy?t(`appliance_door_open`):t(Ty[e.status]):t(`unavailable`):t(`not_found`)}var n2=j.svg`
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;

  .aa-body {
    fill: rgba(var(--bmd-ink), 0.1);
    stroke: rgba(var(--bmd-ink), 0.28);
    stroke-width: 1;
  }

  .aa-panel {
    fill: rgba(var(--bmd-ink), 0.07);
  }

  .aa-line {
    fill: none;
    stroke: rgba(var(--bmd-ink), 0.22);
    stroke-width: 0.8;
  }

  .aa-handle {
    fill: rgba(var(--bmd-ink), 0.32);
  }

  .aa-screen {
    fill: rgba(0, 0, 0, 0.55);
  }

  .aa-readout {
    font: 700 6px/1 var(--ha-font-family-body, Roboto, sans-serif);
    font-variant-numeric: tabular-nums;
    fill: var(--appliance-color);
  }

  .aa-dark {
    fill: rgba(0, 0, 0, 0.45);
  }

  .aa-glass {
    fill: rgba(10, 16, 24, 0.7);
    stroke: rgba(var(--bmd-ink), 0.18);
    stroke-width: 0.8;
  }

  .aa-track {
    fill: none;
    stroke: rgba(var(--bmd-ink), 0.12);
  }

  .aa-progress {
    fill: none;
    stroke: var(--appliance-color);
    stroke-linecap: round;
    transition: stroke-dashoffset 1s ease;
  }

  .aa-led {
    fill: var(--appliance-color);
  }

  .aa-light {
    fill: var(--appliance-color);
    opacity: 0.45;
    animation: appliance-pulse 3s ease-in-out infinite;
  }

  .aa-water {
    fill: rgba(74, 168, 224, 0.55);
  }

  .aa-warmth {
    fill: url(#appliance-warmth);
  }

  .aa-cloth {
    opacity: 0.85;
  }

  .aa-spin {
    transform-box: view-box;
    animation: appliance-spin 2.4s linear infinite;
  }

  .aa-slosh {
    animation: appliance-slosh 2.4s ease-in-out infinite alternate;
  }

  .aa-drop {
    fill: rgba(74, 168, 224, 0.8);
    animation: appliance-drop 1.6s linear infinite;
  }

  @keyframes appliance-spin {
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes appliance-slosh {
    from {
      transform: translateX(-4px);
    }
    to {
      transform: translateX(4px);
    }
  }

  @keyframes appliance-pulse {
    50% {
      opacity: 0.2;
    }
  }

  @keyframes appliance-drop {
    from {
      transform: translateY(0);
      opacity: 0;
    }
    20% {
      opacity: 1;
    }
    to {
      transform: translateY(10px);
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .aa-spin,
    .aa-slosh,
    .aa-light,
    .aa-drop {
      animation: none;
    }
  }
`,r2=()=>R.jsxs(`g`,{children:[R.jsx(`rect`,{className:`aa-dark`,x:`17`,y:`24`,width:`66`,height:`68`,rx:`2`}),R.jsx(`path`,{className:`aa-line`,d:`M20 46 H80 M20 80 H80`}),[24,34,44,54,64].map(e=>R.jsx(`path`,{className:`aa-handle`,d:`M${e} 46 v-7 h6 v7 z`,opacity:`0.55`},e)),[22,30,38,46,54,62,70].map(e=>R.jsx(`ellipse`,{className:`aa-handle`,cx:e+3,cy:`72`,rx:`2.6`,ry:`8`,opacity:`0.6`},e))]}),i2=({status:e,doorOpen:t,progress:n,readout:r})=>{let i=e===`running`;return R.jsxs(R.Fragment,{children:[i&&!t&&R.jsx(`ellipse`,{className:`aa-light`,cx:`50`,cy:`103`,rx:`9`,ry:`1.8`}),R.jsx(`rect`,{className:`aa-body`,x:`14`,y:`8`,width:`72`,height:`86`,rx:`4`}),t?R.jsxs(R.Fragment,{children:[R.jsx(r2,{}),R.jsx(`path`,{className:`aa-body`,d:`M10 94 H90 L96 106 H4 Z`}),R.jsx(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`14`,rx:`4`})]}):R.jsxs(R.Fragment,{children:[R.jsx(`rect`,{className:`aa-panel`,x:`14`,y:`8`,width:`72`,height:`15`,rx:`4`}),R.jsx(`rect`,{className:`aa-screen`,x:`38`,y:`11`,width:`24`,height:`9`,rx:`1.6`}),R.jsx(`text`,{className:`aa-readout`,x:`50`,y:`17.6`,textAnchor:`middle`,children:r}),R.jsx(`circle`,{className:`aa-led`,cx:`75`,cy:`15.5`,r:`1.7`,opacity:e===`off`?.25:1}),R.jsx(`rect`,{className:`aa-handle`,x:`28`,y:`27`,width:`44`,height:`3.2`,rx:`1.6`}),R.jsx(`path`,{className:`aa-line`,d:`M20 88 H80`}),n!==null&&R.jsxs(R.Fragment,{children:[R.jsx(`path`,{className:`aa-track`,d:`M18 23.5 H82`,strokeWidth:`1.4`}),R.jsx(`path`,{className:`aa-progress`,d:`M18 23.5 H82`,strokeWidth:`1.4`,pathLength:100,strokeDasharray:`100 100`,strokeDashoffset:100-n})]}),i&&R.jsx(`g`,{children:[38,50,62].map((e,t)=>R.jsx(`circle`,{className:`aa-drop`,cx:e,cy:`52`,r:`1.3`,style:{animationDelay:`${t*.5}s`}},e))})]}),R.jsx(`rect`,{className:`aa-handle`,x:`18`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`}),R.jsx(`rect`,{className:`aa-handle`,x:`76`,y:`94`,width:`6`,height:`3`,rx:`1`,opacity:`0.4`})]})},a2=({spinning:e,color:t})=>R.jsxs(`g`,{className:e?`aa-spin`:void 0,style:{transformOrigin:`50px 60px`},children:[R.jsx(`path`,{className:`aa-cloth`,style:{fill:t},d:`M38 66 q6 -8 14 -2 q4 4 -2 8 q-8 4 -12 -6 z`,opacity:`0.55`}),R.jsx(`path`,{className:`aa-cloth`,fill:`rgba(255,255,255,0.55)`,d:`M54 50 q8 -2 9 6 q0 5 -6 4 q-6 -2 -3 -10 z`}),R.jsx(`path`,{className:`aa-cloth`,fill:`rgba(255,180,120,0.55)`,d:`M42 52 q3 -6 9 -3 q2 4 -4 6 z`})]}),o2=({kind:e,status:t,doorOpen:n,progress:r,readout:i,color:a})=>{let o=t===`running`,s=2*Math.PI*23;return R.jsxs(R.Fragment,{children:[R.jsx(`rect`,{className:`aa-body`,x:`12`,y:`6`,width:`76`,height:`90`,rx:`6`}),R.jsx(`rect`,{className:`aa-panel`,x:`12`,y:`6`,width:`76`,height:`16`,rx:`6`}),R.jsx(`circle`,{className:`aa-line`,cx:`25`,cy:`14`,r:`4.6`}),R.jsx(`path`,{className:`aa-line`,d:`M25 10.4 V13`}),R.jsx(`rect`,{className:`aa-screen`,x:`50`,y:`9.5`,width:`26`,height:`9`,rx:`1.6`}),R.jsx(`text`,{className:`aa-readout`,x:`63`,y:`16.1`,textAnchor:`middle`,children:i}),R.jsx(`circle`,{className:`aa-led`,cx:`82`,cy:`14`,r:`1.5`,opacity:t===`off`?.25:1}),n?R.jsxs(R.Fragment,{children:[R.jsx(`circle`,{className:`aa-dark`,cx:`50`,cy:`60`,r:`19`}),R.jsx(`circle`,{className:`aa-line`,cx:`50`,cy:`60`,r:`12`}),R.jsx(`ellipse`,{className:`aa-body`,cx:`18`,cy:`60`,rx:`7`,ry:`24`}),R.jsx(`ellipse`,{className:`aa-glass`,cx:`19`,cy:`60`,rx:`4`,ry:`17`})]}):R.jsxs(R.Fragment,{children:[R.jsx(`circle`,{className:`aa-track`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`}),r!==null&&R.jsx(`circle`,{className:`aa-progress`,cx:`50`,cy:`60`,r:`23`,strokeWidth:`2.2`,strokeDasharray:`${s} ${s}`,strokeDashoffset:s*(1-r/100),transform:`rotate(-90 50 60)`}),R.jsx(`circle`,{className:`aa-glass`,cx:`50`,cy:`60`,r:`18`}),R.jsxs(`g`,{clipPath:`url(#appliance-drum)`,children:[o&&e===`washer`&&R.jsx(`g`,{className:`aa-slosh`,children:R.jsx(`path`,{className:`aa-water`,d:`M26 64 q6 -3 12 0 t12 0 t12 0 t12 0 V84 H26 Z`})}),o&&e===`dryer`&&R.jsx(`circle`,{className:`aa-warmth`,cx:`50`,cy:`60`,r:`18`}),(o||t===`paused`||t===`finished`)&&R.jsx(a2,{spinning:o,color:a}),!o&&t!==`paused`&&t!==`finished`&&R.jsx(`g`,{opacity:`0.35`,children:[0,60,120,180,240,300].map(e=>R.jsx(`circle`,{className:`aa-handle`,cx:50+9*Math.cos(e*Math.PI/180),cy:60+9*Math.sin(e*Math.PI/180),r:`1`},e))})]}),R.jsx(`path`,{d:`M38 50 q4 -6 11 -7`,stroke:`rgba(255,255,255,0.35)`,strokeWidth:`1.2`,fill:`none`,strokeLinecap:`round`})]}),R.jsx(`rect`,{className:`aa-handle`,x:`18`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`}),R.jsx(`rect`,{className:`aa-handle`,x:`75`,y:`96`,width:`7`,height:`3`,rx:`1`,opacity:`0.4`})]})},s2=k.memo(e=>R.jsxs(n2,{viewBox:`0 0 100 108`,role:`img`,"aria-label":e.label,style:{"--appliance-color":e.color},preserveAspectRatio:`xMidYMid meet`,children:[R.jsxs(`defs`,{children:[R.jsx(`clipPath`,{id:`appliance-drum`,children:R.jsx(`circle`,{cx:`50`,cy:`60`,r:`18`})}),R.jsxs(`radialGradient`,{id:`appliance-warmth`,children:[R.jsx(`stop`,{offset:`0%`,stopColor:`rgba(255,170,80,0.65)`}),R.jsx(`stop`,{offset:`100%`,stopColor:`rgba(255,120,40,0.1)`})]})]}),e.kind===`dishwasher`?R.jsx(i2,{...e}):R.jsx(o2,{...e})]})),c2=j.button`
  ${ts}
  ${rs}
  position: relative;
  display: grid;
  grid-template-columns: ${M(9.5)} minmax(0, 1fr);
  align-items: center;
  gap: ${M(1.1)};
  min-height: ${M(11)};
  padding: ${M(.9)} ${M(1.1)} ${M(.9)} ${M(.9)};
  min-width: 0;
  text-align: left;

  /* The appliance drawn as itself, as on the wall dashboard. */
  .art {
    position: relative;
    height: ${M(9.2)};
  }

  .art > svg {
    position: absolute;
    inset: 0;
  }

  .side {
    display: flex;
    flex-direction: column;
    gap: ${M(.5)};
    min-width: 0;
  }

  .name {
    font-size: ${M(1.1)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .state[data-tone='on'] {
    color: var(--on-color);
  }

  .row {
    display: flex;
    align-items: center;
    gap: ${M(.5)};
    font-size: ${M(.92)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .row.warn {
    color: ${({theme:e})=>e.colors.warm};
  }

  .bar {
    height: ${M(.45)};
    border-radius: ${M(.3)};
    background: ${({theme:e})=>e.surface.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--on-color);
    transition: width 1s ease;
  }

  .badge {
    position: absolute;
    top: ${M(.7)};
    right: ${M(.7)};
    width: ${M(2)};
    height: ${M(2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.15)};
    color: #1b1b1b;
    background: ${({theme:e})=>e.colors.warm};
  }
`,l2=e=>e.status===`finished`?`End`:e.status===`off`||!e.online?``:e.remaining===null?e.status===`ready`?`--:--`:``:fv(e.remaining);function u2(e){return/dish|spul|geschirr/.test(e)?`dishwasher`:/dryer|trockner/.test(e)?`dryer`:`washer`}var d2=k.memo(({entityId:e})=>{let t=H(),n=ia(),r=ao(),i=xy(e,u2(e)),a=t2(i),o=F(t=>{let n=t.entities[e]?.device_id,r=n?t.devices[n]:void 0;return r?.name_by_user||r?.name||t.states[e]?.attributes.friendly_name||e},e),s=Ey(i.status,n),c=i.busy||i.status===`finished`||i.status===`attention`,l=i.low.length>0||i.warnings.length>0;return R.jsxs(c2,{type:`button`,"data-on":c,style:{"--on-color":s},"aria-label":o,onClick:()=>wl({kind:`appliance`,entityId:e}),children:[R.jsx(`span`,{className:`art`,children:R.jsx(s2,{kind:i.kind,status:i.online?i.status:`off`,doorOpen:i.doorOpen,progress:i.busy?i.progress:null,readout:l2(i),color:s,label:`${o}: ${a}`})}),R.jsxs(`span`,{className:`side`,children:[R.jsx(`span`,{className:`name`,children:o}),R.jsx(`span`,{className:`state`,"data-tone":c?`on`:void 0,children:a}),i.program&&R.jsxs(`span`,{className:`row`,children:[R.jsx(B,{icon:`mdi:format-list-bulleted`}),[i.program,i.phase].filter(Boolean).join(` · `)]}),i.at&&i.busy&&R.jsxs(`span`,{className:`row`,children:[R.jsx(B,{icon:`mdi:flag-checkered`}),t(`appliance_done_at`,{time:t1(i.at,r)})]}),i.busy&&i.progress!==null&&R.jsx(`span`,{className:`bar`,role:`progressbar`,"aria-valuenow":i.progress,"aria-valuemin":0,"aria-valuemax":100,children:R.jsx(`span`,{style:{width:`${i.progress}%`}})}),i.low.map(e=>R.jsxs(`span`,{className:`row warn`,children:[R.jsx(B,{icon:`mdi:alert-circle-outline`}),t(`appliance_low_${e}`)]},e))]}),l&&R.jsx(`span`,{className:`badge`,title:t(`appliance_needs_care`),children:R.jsx(B,{icon:`mdi:exclamation-thick`})})]})}),f2=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(1.1)};

  .top {
    display: grid;
    grid-template-columns: ${M(9.5)} minmax(0, 1fr);
    gap: ${M(1.2)};
    align-items: center;
  }

  .picture {
    position: relative;
    height: ${M(10.5)};
  }

  .picture > svg {
    position: absolute;
    inset: 0;
  }

  .run {
    display: flex;
    flex-direction: column;
    gap: ${M(.45)};
    min-width: 0;
  }

  .program {
    font-size: ${M(1.45)};
    font-weight: 700;
  }

  .phase {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .bar {
    height: ${M(.6)};
    border-radius: ${M(.3)};
    background: ${({theme:e})=>e.surface.icon};
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    background: var(--appliance-color);
    transition: width 1s ease;
  }

  section {
    display: flex;
    flex-direction: column;
    gap: ${M(.6)};
  }

  h3 {
    font-size: ${M(1.05)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${M(.6)};
  }

  /* The options for the next run: chips that light while on. */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: ${M(.5)};
  }

  .warning {
    display: flex;
    align-items: center;
    gap: ${M(.6)};
    padding: ${M(.6)} ${M(.8)};
    border-radius: ${M(1)};
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.colors.warm};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 12%, transparent);
  }
`,p2=j.button`
  ${ts}
  ${rs}
  display: flex;
  align-items: center;
  gap: ${M(.7)};
  min-width: 0;
  min-height: ${M(4.6)};
  padding: ${M(.6)} ${M(.8)};
  text-align: left;

  .glyph {
    flex: none;
    width: ${M(2.8)};
    height: ${M(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.35)};
    color: var(--glyph, ${({theme:e})=>e.text.secondary});
    background: ${({theme:e})=>e.surface.icon};
  }

  &[data-lit='true'] .glyph {
    background: color-mix(in srgb, var(--glyph) 20%, transparent);
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .name {
    font-size: ${M(.98)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state {
    font-size: ${M(.88)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,m2=({name:e,state:t,icon:n,color:r,lit:i,trailing:a,onClick:o})=>R.jsxs(p2,{type:`button`,"data-lit":i,disabled:!o,style:r?{"--glyph":r}:void 0,onClick:o,children:[R.jsx(`span`,{className:`glyph`,children:R.jsx(B,{icon:n})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e}),t&&R.jsx(`span`,{className:`state`,children:t})]}),a]}),h2=j.div`
  display: flex;
  flex-direction: column;

  button {
    display: flex;
    align-items: center;
    gap: ${M(.8)};
    min-height: ${M(4.4)};
    font-size: ${M(1.05)};
    text-align: left;
  }

  button + button {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  .name {
    flex: 1;
  }

  button[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
    font-weight: 600;
  }
`;function g2(e,t){return e?t?(e.toLowerCase().startsWith(`${t.toLowerCase()} `)?e.slice(t.length+1).trim():``)||wy(e,`${t} x`):e:``}var _2=({entityId:e,label:t,icon:n,confirm:r=!1,color:i})=>{let a=H(),o=ia(),s=I(e),[c,l]=k.useState(!1);return k.useEffect(()=>{if(!c)return;let e=window.setTimeout(()=>l(!1),3e3);return()=>window.clearTimeout(e)},[c]),!s||s.state===`unavailable`?null:R.jsx(m2,{name:a(t),state:c?a(`tap_again`):void 0,icon:n,color:c?o.colors.warm:i,lit:c,onClick:()=>{if(r&&!c)return l(!0);l(!1),L(`button`,`press`,void 0,{entity_id:e})}})},v2=({entityId:e,device:t,label:n,icon:r})=>{let i=H(),a=ia(),o=I(e);if(!o||o.state===`unavailable`)return null;let s=o.state===`on`;return R.jsx(m2,{name:n??g2(o.attributes.friendly_name,t),state:i(s?`on`:`off`),icon:r??(o.attributes.icon||`mdi:tune-variant`),color:s?a.colors.accent:void 0,lit:s,onClick:()=>void L(`switch`,`toggle`,void 0,{entity_id:e})})},y2=j.button`
  ${rs}
  display: inline-flex;
  align-items: center;
  gap: ${M(.4)};
  min-height: ${M(3.2)};
  max-width: 100%;
  padding: 0 ${M(1)} 0 ${M(.75)};
  border-radius: ${M(1.6)};
  font-size: ${M(.98)};
  font-weight: 600;
  color: ${({theme:e})=>e.text.secondary};
  background: rgba(var(--bmd-ink), 0.05);
  border: 1px solid rgba(var(--bmd-ink), 0.08);
  transition:
    background 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  > span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .mark {
    flex: none;
    font-size: ${M(1.15)};
  }

  &[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.accent};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 16%, transparent);
    border-color: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 35%, transparent);
  }

  &:disabled {
    opacity: 0.45;
  }
`,b2=({entityId:e,device:t,locked:n})=>{let r=I(e);if(!r||r.state===`unavailable`)return null;let i=r.state===`on`;return R.jsxs(y2,{type:`button`,"aria-pressed":i,disabled:n,onClick:()=>void L(`switch`,`toggle`,void 0,{entity_id:e}),children:[R.jsx(B,{className:`mark`,icon:i?`mdi:check-circle`:`mdi:plus-circle-outline`}),R.jsx(`span`,{children:g2(r.attributes.friendly_name,t)})]})},x2=({entityId:e,disabled:t})=>{let n=H(),r=ao(),i=I(e),[a,o]=k.useState(!1);if(!i||i.state===`unavailable`)return null;let s=Array.isArray(i.attributes.options)?i.attributes.options:[],c=e=>bv(e,r)??e;return R.jsxs(R.Fragment,{children:[R.jsx(m2,{name:n(`appliance_program`),state:c(i.state),icon:`mdi:format-list-bulleted`,trailing:t?void 0:R.jsx(B,{icon:`mdi:chevron-down`}),onClick:t?void 0:()=>o(!0)}),a&&R.jsx(_d,{open:!0,onClose:()=>o(!1),title:n(`appliance_program`),leading:R.jsx(B,{icon:`mdi:format-list-bulleted`}),children:R.jsx(h2,{children:s.map(t=>R.jsxs(`button`,{type:`button`,"aria-pressed":i.state===t,onClick:()=>{L(`select`,`select_option`,{option:t},{entity_id:e}),o(!1)},children:[R.jsx(`span`,{className:`name`,children:c(t)}),i.state===t&&R.jsx(B,{icon:`mdi:check`})]},t))})})]})};function S2(e,t){let n=I(e)?.state;if(n&&![`unknown`,`unavailable`].includes(n))return t?t(n):n}var C2={full:`appliance_level_full`,filled:`appliance_level_full`,nearly_empty:`appliance_level_low`,poor:`appliance_level_low`,empty:`appliance_level_empty`},w2=({view:e})=>{let t=H(),n=ia(),r=ao(),i=e.entities,a=e=>C2[e]?t(C2[e]):e,o=e=>pv(e)===null?void 0:`${Math.round(pv(e))} %`,s=e=>xv(e,r),c=S2(i.salt,a),l=S2(i.rinseAid,a),u=S2(i.idos1,a),d=S2(i.idos2,a),f=S2(i.spin,s),p=S2(i.temperature,s),m=S2(i.dryingTarget,s),h=S2(i.energy,o),g=S2(i.water,o),_=S2(i.starts),v=S2(i.load),y=[{icon:`mdi:shaker-outline`,label:t(`appliance_salt`),value:c,warn:e.low.includes(`salt`)},{icon:`mdi:water-outline`,label:t(`appliance_rinse_aid`),value:l,warn:e.low.includes(`rinse_aid`)},{icon:`mdi:cup-water`,label:`i-DOS 1`,value:u,warn:e.low.includes(`idos1`)},{icon:`mdi:cup-water`,label:`i-DOS 2`,value:d,warn:e.low.includes(`idos2`)},{icon:`mdi:thermometer`,label:t(`appliance_temperature`),value:p},{icon:`mdi:rotate-right`,label:t(`appliance_spin`),value:f},{icon:`mdi:tshirt-crew-outline`,label:t(`appliance_drying_target`),value:m},{icon:`mdi:weight-kilogram`,label:t(`appliance_load`),value:v&&`${v} kg`},{icon:`mdi:lightning-bolt`,label:t(`appliance_energy`),value:h},{icon:`mdi:water`,label:t(`appliance_water`),value:g},{icon:`mdi:counter`,label:t(`appliance_starts`),value:_}].filter(e=>e.value);return y.length?R.jsx(t0,{children:y.map(e=>R.jsxs(`div`,{style:e.warn?{color:n.colors.warm}:void 0,children:[R.jsx(B,{className:`icon`,icon:e.warn?`mdi:alert-circle-outline`:e.icon}),R.jsx(`span`,{className:`label`,children:e.label}),R.jsx(`span`,{className:`value`,children:e.value})]},e.label))}):null},T2=({entityId:e,device:t})=>{let n=I(e);return R.jsxs(`div`,{className:`warning`,children:[R.jsx(B,{icon:`mdi:alert-outline`}),R.jsx(`span`,{children:g2(n?.attributes.friendly_name,t)||e})]})},E2=({entityId:e})=>{let t=H(),n=ia(),r=ao(),i=xy(e,u2(e)),a=t2(i),o=i.entities,s=I(o?.remoteStart),c=F(e=>(o?.options??[]).filter(t=>e.states[t]&&e.states[t].state!==`unavailable`).join(` `),``).split(` `).filter(Boolean),l=F(t=>{let n=t.entities[e]?.device_id,r=n?t.devices[n]:void 0;return r?.name_by_user||r?.name||e},e),u=l===e?``:l,d=Ey(i.status,n),f=(i.status===`ready`||i.status===`off`)&&s?.state!==`off`,p=[o?.power,o?.program,f?o?.start:void 0,i.status===`running`?o?.pause:void 0,i.status===`paused`?o?.resume:void 0,i.busy||i.status===`delayed`?o?.abort:void 0].filter(e=>!!e),m=F(e=>p.some(t=>e.states[t]&&e.states[t].state!==`unavailable`),!1);return R.jsx(_d,{open:!0,onClose:Tl,title:l,leading:R.jsx(B,{icon:e2[i.kind]}),onColor:i.busy?d:void 0,children:R.jsxs(f2,{style:{"--appliance-color":d},children:[R.jsxs(`div`,{className:`top`,children:[R.jsx(`div`,{className:`picture`,children:R.jsx(s2,{kind:i.kind,status:i.online?i.status:`off`,doorOpen:i.doorOpen,progress:i.busy?i.progress:null,readout:i.remaining===null?i.status===`finished`?`End`:``:fv(i.remaining),color:d,label:`${l}: ${a}`})}),R.jsxs(`div`,{className:`run`,children:[R.jsx(`span`,{className:`program`,children:i.program&&(i.busy||i.status===`finished`)?i.program:a}),i.program&&(i.busy||i.status===`finished`)&&R.jsx(`span`,{className:`phase`,children:a}),i.phase&&R.jsx(`span`,{className:`phase`,children:i.phase}),i.busy&&i.at&&R.jsx(`span`,{className:`phase`,children:t(`appliance_done_at`,{time:t1(i.at,r)})}),i.status===`delayed`&&i.at&&R.jsx(`span`,{className:`phase`,children:t(`appliance_starts_at`,{time:t1(i.at,r)})}),i.progress!==null&&i.busy&&R.jsx(`div`,{className:`bar`,role:`progressbar`,"aria-valuenow":i.progress,"aria-valuemin":0,"aria-valuemax":100,children:R.jsx(`span`,{style:{width:`${i.progress}%`}})})]})]}),i.warnings.map(e=>R.jsx(T2,{entityId:e,device:u},e)),o&&m&&R.jsxs(`section`,{children:[R.jsx(`h3`,{children:t(`appliance_controls`)}),R.jsxs(`div`,{className:`buttons`,children:[o.power&&R.jsx(v2,{entityId:o.power,device:u,label:t(`appliance_power`),icon:`mdi:power`}),o.program&&R.jsx(x2,{entityId:o.program,disabled:i.busy}),o.start&&f&&R.jsx(_2,{entityId:o.start,label:`appliance_start`,icon:`mdi:play`,color:n.colors.success}),o.pause&&i.status===`running`&&R.jsx(_2,{entityId:o.pause,label:`appliance_pause`,icon:`mdi:pause`}),o.resume&&i.status===`paused`&&R.jsx(_2,{entityId:o.resume,label:`appliance_resume`,icon:`mdi:play`}),o.abort&&(i.busy||i.status===`delayed`)&&R.jsx(_2,{entityId:o.abort,label:`appliance_abort`,icon:`mdi:stop`,confirm:!0})]})]}),c.length>0&&R.jsxs(`section`,{children:[R.jsx(`h3`,{children:t(`appliance_options`)}),R.jsx(`div`,{className:`chips`,children:c.map(e=>R.jsx(b2,{entityId:e,device:u,locked:!1},e))})]}),i.plug&&R.jsx(vy,{view:i,stamp:i.status}),o&&R.jsx(w2,{view:i})]})})},e4=null;function t4(e){let t=io(),[n,r]=k.useState(null),i=F(t=>e?bp(e,t.states):void 0,void 0);return k.useEffect(()=>{if(!t||!i)return;let e=!0;return((e4??=so({type:`config/entity_registry/list`}).then(e=>e.filter(e=>e.platform===_p))).catch(()=>{e4=null}),e4).then(t=>e&&r(t)).catch(()=>void 0),()=>{e=!1}},[t,i]),k.useMemo(()=>{if(!i||!n)return null;let e=n.find(e=>e.entity_id===i)?.config_entry_id;return e?yp(n,e):null},[i,n])}var n4={open:`cover_open`,closed:`cover_closed`,opening:`cover_opening`,closing:`cover_closing`},r4=1,i4=2,a4=4,o4=8,s4=128;function c4(e,t){let n=e===`opening`||e===`closing`,r=typeof t==`number`?Math.min(100,Math.max(0,Math.round(t))):void 0;return{position:r,moving:n,canOpen:n||!(r===void 0?e===`open`:r>=100),canClose:n||!(r===void 0?e===`closed`:r<=0),open:r===void 0?e===`open`||n:r>0}}function l4(e){let t=I(e.enabled),n=I(e.automatic),r=I(e.manual),i=I(e.decision),a=I(e.manualEnd),o=I(e.sunInFront),s=e=>e===`on`||e!==`off`&&void 0,c=Array.isArray(i?.attributes.trace)?i.attributes.trace:[],l={enabled:s(t?.state),automatic:s(n?.state),manual:r?.state===`on`,winner:i?.state,trace:c,inTimeWindow:i?.attributes.in_time_window},u=Cp(l),d=a?Date.parse(a.state):NaN;return{badge:u,auto:function(e,t){return e.enabled!==!1&&e.automatic===!0&&!e.manual&&t!==`auto`&&t!==`off_schedule`}(l,u),manual:l.manual,manualUntil:l.manual&&Number.isFinite(d)?new Date(d):null,trace:c,winner:i?.state,sunAway:l.enabled!==!1&&l.automatic===!0&&!l.manual&&o?.state===`off`}}var u4={auto:`acp_badge_auto`,manual:`acp_badge_manual`,weather:`acp_badge_weather`,glare_zone:`acp_badge_glare_zone`,climate:`acp_badge_climate`,cloud:`acp_badge_cloud`,custom_position:`acp_badge_custom_position`,solar:`acp_badge_solar`,motion:`acp_badge_motion`,off:`acp_badge_off`,off_schedule:`acp_badge_off_schedule`},d4={active:`acp_status_active`,calibrating:`acp_status_calibrating`,outside_time_window:`acp_status_outside_time_window`,position_delta_too_small:`acp_status_position_delta_too_small`,time_delta_too_small:`acp_status_time_delta_too_small`,manual_override:`acp_status_manual_override`,automatic_control_off:`acp_status_automatic_control_off`,sun_not_visible:`acp_status_sun_not_visible`,weather_override_active:`acp_status_weather_override_active`,motion_timeout:`acp_status_motion_timeout`},f4={weather:`acp_handler_weather`,manual_override:`acp_handler_manual_override`,custom_position:`acp_handler_custom_position`,motion_timeout:`acp_handler_motion_timeout`,cloud_suppression:`acp_handler_cloud_suppression`,climate:`acp_handler_climate`,glare_zone:`acp_handler_glare_zone`,solar:`acp_handler_solar`,default:`acp_handler_default`},p4=e=>f4[e.startsWith(`custom_position`)?`custom_position`:e],m4=(e,t)=>ya`
  0% { transform: translateY(${e}px); }
  85%, 100% { transform: translateY(${t}px); }
`,h4=m4(0,-12),g4=m4(-12,0),_4=j.svg`
  width: 1em;
  height: 1em;

  .slats {
    animation: ${({$direction:e})=>e===`up`?h4:g4} 1.4s ease-in-out infinite;
  }
`,v4=({direction:e})=>R.jsxs(_4,{$direction:e,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:[R.jsx(`rect`,{x:3,y:3,width:18,height:3,rx:.6}),R.jsx(`clipPath`,{id:`shade-${e}`,children:R.jsx(`rect`,{x:4,y:6,width:16,height:15})}),R.jsx(`g`,{clipPath:`url(#shade-${e})`,children:R.jsx(`g`,{className:`slats`,children:[0,1,2,3,4].map(e=>R.jsx(`rect`,{x:5,y:7+e*3,width:14,height:2,rx:.4},e))})})]}),y4=j.div`
  ${ts}
  ${rs}
  display: flex;
  flex-direction: column;
  gap: ${M(.7)};
  padding: ${M(.9)};
  min-width: 0;
  cursor: pointer;
  touch-action: manipulation;

  .head {
    display: flex;
    align-items: center;
    gap: ${M(.7)};
    min-width: 0;
  }

  .icon {
    flex: none;
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.5)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.3s ease,
      color 0.3s ease;
  }

  &[data-on='true'] .icon {
    background: color-mix(in srgb, ${({theme:e})=>e.colors.cover} 22%, transparent);
    color: ${({theme:e})=>e.colors.cover};
  }

  /* At the head's end, as the Better Lighting card's "back to adaptive". */
  .round {
    flex: none;
    margin-left: auto;
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    background-color: color-mix(in srgb, ${({theme:e})=>e.colors.warm} 16%, transparent);
    color: ${({theme:e})=>e.colors.warm};
  }

  .star {
    flex: none;
    margin-left: auto;
    align-self: flex-start;
    width: ${M(2.6)};
    height: ${M(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.3)};
    background: rgba(0, 0, 0, 0.35);
    color: ${({theme:e})=>e.text.secondary};
  }

  .star[aria-pressed='true'] {
    color: ${({theme:e})=>e.colors.warm};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${M(.25)};
    min-width: 0;
  }

  .name {
    font-size: ${M(1.05)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Where it stands, then small grey signs of what is steering it. */
  .state {
    display: flex;
    align-items: center;
    gap: ${M(.35)};
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    min-width: 0;
  }

  .state .where {
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .state .sign {
    display: inline-flex;
    flex: none;
    font-size: ${M(1.05)};
  }

  .buttons {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${M(.5)};
  }

  .buttons button {
    height: ${M(3)};
    border-radius: ${M(1.5)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    color: ${({theme:e})=>e.text.primary};
    background-color: ${({theme:e})=>e.surface.icon};
  }

  .buttons button:disabled {
    opacity: 0.35;
  }
`,b4=({entities:e})=>{let t=H(),n=l4(e),r=[...n.auto?[`auto`]:[],...n.badge?[n.badge]:[]];return R.jsxs(R.Fragment,{children:[r.map(e=>R.jsx(`span`,{className:`sign`,title:t(u4[e]),"aria-label":t(u4[e]),children:R.jsx(B,{icon:xp[e].icon})},e)),n.sunAway&&R.jsx(`span`,{className:`sign`,title:t(`acp_sun_away`),"aria-label":t(`acp_sun_away`),children:R.jsx(B,{icon:`mdi:weather-sunny-off`})})]})},x4=({entities:e})=>{let t=H(),{manual:n}=l4(e);return!n||!e.resetManual?null:R.jsx(`button`,{type:`button`,className:`round`,"aria-label":t(`acp_reset_manual`),onPointerDown:S4,onPointerUp:S4,onClick:t=>{S4(t),L(`button`,`press`,void 0,{entity_id:e.resetManual})},children:R.jsx(B,{icon:`mdi:window-shutter-auto`})})},S4=e=>e.stopPropagation(),C4=({entityId:e})=>{let t=H(),{personal:n,updatePersonal:r}=Co(),i=n.favorites.includes(e);return R.jsx(`button`,{type:`button`,className:`star`,"aria-pressed":i,"aria-label":t(i?`unfavorite`:`favorite`),onPointerDown:S4,onPointerUp:S4,onClick:t=>{S4(t),r(t=>({...t,favorites:hf(t.favorites,e,!i)}))},children:R.jsx(B,{icon:i?`mdi:star`:`mdi:star-outline`})})},w4=k.memo(({entityId:e})=>{let t=H(),{editing:n}=yl(),r=I(e),i=t4(e),a=F(t=>sc(e,t).join(`\0`),``),o=t=>void L(`cover`,t,void 0,{entity_id:e}),s=pf(()=>r&&o(`toggle`),()=>wl({kind:`cover`,entityId:e}));if(!r)return null;let c=r.attributes,l=function(e){let t=e??0;return{open:(t&r4)!==0,close:(t&i4)!==0,position:(t&a4)!==0,stop:(t&o4)!==0,tilt:(t&s4)!==0}}(c.supported_features),u=c4(r.state,c.current_position),d=n4[r.state],f=[d?t(d):G(P(),r),u.position===void 0?``:`${u.position} %`].filter(Boolean).join(` · `),p=function(e,t,n){return t===`never`?!1:t===`closed`?!e.open&&!e.moving:e.open}(u,i?`closed`:`open`,!0),m=r.state===`opening`?`up`:r.state===`closing`?`down`:null,h=oc(r,e,a.split(`\0`));return R.jsxs(y4,{"data-on":p,role:`button`,tabIndex:0,"aria-label":h,...s,children:[R.jsxs(`div`,{className:`head`,children:[R.jsx(`span`,{className:`icon`,children:m?R.jsx(v4,{direction:m}):R.jsx(B,{entity:r,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:h}),R.jsxs(`span`,{className:`state`,children:[R.jsx(`span`,{className:`where`,children:f}),i&&R.jsx(b4,{entities:i})]})]}),n?R.jsx(C4,{entityId:e}):i&&R.jsx(x4,{entities:i})]}),R.jsxs(`div`,{className:`buttons`,onPointerDown:S4,onPointerUp:S4,onClick:S4,children:[R.jsx(`button`,{type:`button`,"aria-label":t(`cover_up`),disabled:!l.open||!u.canOpen,onClick:()=>o(`open_cover`),children:R.jsx(B,{icon:`mdi:arrow-up`})}),R.jsx(`button`,{type:`button`,"aria-label":t(`cover_stop`),disabled:!l.stop,onClick:()=>o(`stop_cover`),children:R.jsx(B,{icon:`mdi:stop`})}),R.jsx(`button`,{type:`button`,"aria-label":t(`cover_down`),disabled:!l.close||!u.canClose,onClick:()=>o(`close_cover`),children:R.jsx(B,{icon:`mdi:arrow-down`})})]})]})}),T4=e=>{let t=Number(e?.attributes.current_position);return Number.isFinite(t)?t:null},E4=j.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${M(.6)};

  button {
    justify-content: center;
    height: ${M(4.2)};
    font-size: ${M(1.5)};
  }
`,e3=j.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${M(1)};

  .now {
    font-size: ${M(2.6)};
    font-weight: 600;
  }

  .target {
    color: ${({theme:e})=>e.text.secondary};
  }
`,t3=j(xu)`
  padding: 0 ${M(1.2)};
`,n3=({entities:e})=>{let t=H(),n=ao(),r=l4(e),i=I(e.control),a=I(e.automatic),o=I(e.target),s=i?d4[i.state]:void 0,c=r.winner?p4(r.winner):void 0;return R.jsxs(R.Fragment,{children:[R.jsxs(t3,{children:[R.jsxs(Eu,{children:[R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:t(`acp_control`)}),R.jsx(`span`,{className:`sub`,children:[s?t(s):i?.state,c?t(c):void 0,r.sunAway?t(`acp_sun_away`):void 0].filter(Boolean).join(` · `)})]}),r.badge&&R.jsx(`span`,{className:`end`,style:{color:xp[r.badge].color},children:R.jsx(B,{icon:xp[r.badge].icon})})]}),o&&R.jsxs(Eu,{children:[R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`sub`,children:t(`acp_target`)})}),R.jsx(`span`,{className:`end`,children:G(P(),o)})]}),r.manualUntil&&R.jsxs(Eu,{children:[R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`sub`,children:t(`acp_manual_until`)})}),R.jsx(`span`,{className:`end`,children:t1(r.manualUntil,n)})]}),a&&R.jsxs(Eu,{children:[R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,children:t(`acp_automatic`)})}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:a.state===`on`,onChange:t=>void L(`switch`,t?`turn_on`:`turn_off`,void 0,{entity_id:e.automatic}),label:t(`acp_automatic`)})})]})]}),r.manual&&e.resetManual&&R.jsxs(W,{type:`button`,$tint:N.colors.success,onClick:()=>void L(`button`,`press`,void 0,{entity_id:e.resetManual}),children:[R.jsx(B,{className:`icon`,icon:`mdi:window-shutter-auto`}),t(`acp_reset_manual`)]})]})},r3=({entityId:e})=>{let t=H(),n=I(e),r=t4(e),i=T4(n);if(!n)return null;let a=(t,n)=>void L(`cover`,t,n,{entity_id:e});return R.jsxs(_d,{open:!0,onClose:Tl,title:oc(n,e),leading:R.jsx(B,{entity:n,entityId:e}),children:[R.jsx(e3,{children:R.jsx(`span`,{className:`now`,children:i===null?G(P(),n):`${i} %`})}),i!==null&&R.jsx(bd,{value:i,color:N.colors.cover,exclusive:!0,ariaLabel:t(`position`),onChange:e=>a(`set_cover_position`,{position:e})}),R.jsxs(E4,{children:[R.jsx(W,{type:`button`,"aria-label":t(`open`),onClick:()=>a(`open_cover`),children:R.jsx(B,{icon:`mdi:arrow-up`})}),R.jsx(W,{type:`button`,"aria-label":t(`stop`),onClick:()=>a(`stop_cover`),children:R.jsx(B,{icon:`mdi:stop`})}),R.jsx(W,{type:`button`,"aria-label":t(`close`),onClick:()=>a(`close_cover`),children:R.jsx(B,{icon:`mdi:arrow-down`})})]}),r&&R.jsx(n3,{entities:r})]})},i3=`music_assistant`,a3=[`playlist`,`album`,`artist`,`track`,`radio`],o3=e=>typeof e==`string`?e:``;function s3(e,t=``){if(!e||typeof e!=`object`)return null;let n=e,r=o3(n.uri),i=o3(n.name);if(!r||!i)return null;let a=(Array.isArray(n.artists)?n.artists:[]).map(e=>o3(e&&typeof e==`object`?e.name:e)).filter(Boolean).join(`, `),o=n.image,s=typeof o==`string`?o:o&&typeof o==`object`?o3(o.path??o.url):``;return{uri:r,name:o3(n.version)?`${i} (${o3(n.version)})`:i,kind:o3(n.media_type)||t,by:a||o3(n.owner),image:s||void 0,favorite:n.favorite===!0}}var c3={playlist:`playlists`,album:`albums`,artist:`artists`,track:`tracks`,radio:`radio`};function l3(e,t){if(!e||typeof e!=`object`)return[];let n=e;return(t?[t]:a3).flatMap(e=>{let t=n[c3[e]];return(Array.isArray(t)?t:[]).map(t=>s3(t,e)).filter(e=>e!==null)})}var Z={available:!1,enabled:!1,url:null,karaoke:null},u3=(e,t)=>e[t]?.attributes.device_class===`tv`;function d3(e){return e?.state===`playing`?e.attributes.media_content_id===`party`||/party/i.test(String(e.attributes.media_title??``)):!1}function f3(e,t){return Object.keys(e).filter(n=>n.startsWith(`media_player.`)&&t(n)===`music_assistant`&&e[n]?.state!==`unavailable`).sort((t,n)=>String(e[t]?.attributes.friendly_name??t).localeCompare(String(e[n]?.attributes.friendly_name??n)))}var p3={queueId:null,currentIndex:null,total:0,lockedIndex:null,items:[]},m3=e=>typeof e==`number`&&Number.isInteger(e)?e:null;function h3(e){if(!e||typeof e!=`object`)return p3;let t=e,n=(Array.isArray(t.items)?t.items:[]).map(e=>{if(!e||typeof e!=`object`)return null;let t=e,n=o3(t.queue_item_id),r=m3(t.index);if(!n||r===null)return null;let i=typeof t.duration==`number`&&t.duration>0?t.duration:null;return{id:n,index:r,name:o3(t.name)||n,artist:o3(t.artist)||null,album:o3(t.album)||null,duration:i,image:o3(t.image)||null,available:t.available!==!1}}).filter(e=>e!==null);return{queueId:o3(t.queue_id)||null,currentIndex:m3(t.current_index),total:m3(t.total)??n.length,lockedIndex:m3(t.locked_index),items:n}}var g3=[2,3,5,7,9],_3=[0,2,4,6],v3=(e,t)=>[...t].reverse().find(t=>t<=e)??t[0],y3={2:[`FL`,`FR`],3:[`FL`,`FR`,`C`],5:[`FL`,`FR`,`C`,`SL`,`SR`],7:[`FL`,`FR`,`C`,`SL`,`SR`,`SBL`,`SBR`],9:[`FL`,`FR`,`C`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`]},b3={0:[],2:[`FHL`,`FHR`],4:[`FHL`,`FHR`,`RHL`,`RHR`],6:[`FHL`,`FHR`,`TML`,`TMR`,`RHL`,`RHR`]},x3=[`SW1`,`SW2`,`SW3`,`SW4`];function S3(e){return[...y3[e.bed]??y3[2],...b3[e.heights]??[],...x3.slice(0,e.subs)]}var C3=e=>e.startsWith(`SW`),w3=[/atmos/,/dts\s*[:-]?\s*x/,/neural/,/auro/,/imax/,/dolby\s*surround/,/\bdsur\b/,/\+\s*ds\b/,/(multi|m)\s*-?\s*ch(annel)?\s*stereo/,/all\s*(zone|ch)\s*stereo/,/virtual/,/rock arena|jazz club|matrix|mono movie|video game/],T3=[/dolby/,/dts/,/pcm/,/multi\s*ch/,/\bm\s*ch\s*in\b/,/true\s*hd/,/direct/,/\d\.\d/];function E3(...e){for(let t of e){if(!t)continue;let e=/(\d)\s*\/\s*(\d)\s*\/\s*\.?(\d)(?:\s*\/\s*(\d))?/.exec(t);if(e)return{front:+e[1],surround:+e[2],lfe:+e[3],heights:+(e[4]??0)};let n=/(\d{1,2})\.(\d)(?:\.(\d))?/.exec(t);if(n){let e=+n[1],t=e===4?2:Math.min(3,e);return{front:t,surround:Math.max(0,e-t),lfe:+n[2],heights:+(n[3]??0)}}}return null}var e6=e=>!!E3(e)&&!/[a-z]/i.test(e??``);function t6(e){let t=e.front===1?[`C`]:e.front===2?[`FL`,`FR`]:e.front>=3?[`FL`,`FR`,`C`]:[],n=e.surround>=3?[`SL`,`SR`,`SBL`,`SBR`]:e.surround>=1?[`SL`,`SR`]:[];return[...t,...n,...e.heights>0?b3[6]:[],...e.lfe>0?x3:[]]}function n6(e,t,n=[]){let r=S3(e),i=t.on?function(e){let t=(e??``).trim().toLowerCase();return t?w3.some(e=>e.test(t))?`all`:/stereo/.test(t)?`stereo`:T3.some(e=>e.test(t))?`source`:null:null}(t.mode):null,a=t.on&&!i&&(E3(t.format)||e6(t.mode))?`source`:i,o=a===`source`?E3(t.format,t.mode):null,s=t.on?a===`all`?r:a===`stereo`?[`FL`,`FR`]:o?t6(o):null:[],c={};if(!t.on)return Object.fromEntries(r.map(e=>[e,`unpowered`]));for(let e of r)c[e]=C3(e)&&n.includes(e)?`unpowered`:s===null?`unknown`:s.includes(e)?`active`:`silent`;if(s?.includes(`C`)&&!r.includes(`C`))for(let e of[`FL`,`FR`])c[e]===`silent`&&(c[e]=`active`);return c}var r6={width:4.2,depth:5.4,height:2.6},i6=(e,t,n,r,i,a)=>({x:e,y:t,z:n,w:r,d:i,h:a}),a6=[`wall`,`ceiling`],o6={front:`wall`,rear:`wall`};function s6(e,t){return e===`TML`||e===`TMR`?!0:e===`FHL`||e===`FHR`?t.front===`ceiling`:e===`RHL`||e===`RHR`?t.rear===`ceiling`:!1}var c6=.26,Q=.06,l6=(e,t)=>i6(e,t,r6.height-Q,c6,c6,Q);function u6(e,t=o6){let n=r6.depth,r={FL:i6(-1.35,.4,0,.3,.32,1.1),FR:i6(1.35,.4,0,.3,.32,1.1),C:i6(0,.32,.6,.62,.26,.2),FWL:i6(-1.85,2.2,.95,.22,.26,.36),FWR:i6(1.85,2.2,.95,.22,.26,.36),SL:i6(-1.8,4.05,.95,.22,.26,.36),SR:i6(1.8,4.05,.95,.22,.26,.36),SBL:i6(-1.2,n-.3,.9,.28,.28,.52),SBR:i6(1.2,n-.3,.9,.28,.28,.52),FHL:t.front===`ceiling`?l6(-1.1,1.6):i6(-1.3,.13,2.05,.24,.22,.32),FHR:t.front===`ceiling`?l6(1.1,1.6):i6(1.3,.13,2.05,.24,.22,.32),TML:l6(-.8,2.9),TMR:l6(.8,2.9),RHL:t.rear===`ceiling`?l6(-1.1,n-.55):i6(-1.3,n-.13,2.05,.24,.22,.32),RHR:t.rear===`ceiling`?l6(1.1,n-.55):i6(1.3,n-.13,2.05,.24,.22,.32),SW1:i6(e.subs===1?0:-.4,.34,0,.4,.4,.42),SW2:i6(.4,.34,0,.4,.4,.42),SW3:{...i6(e.subs===3?0:-r6.width/2+.3,n-.3,0,.4,.4,.42),yaw:Math.PI},SW4:{...i6(r6.width/2-.3,n-.3,0,.4,.4,.42),yaw:Math.PI}};return Object.fromEntries(S3(e).map(e=>[e,f6.includes(e)&&!s6(e,t)?m6(r[e],d6,p6.includes(e)):r[e]]))}var d6=[0,4.05,1],f6=[`FL`,`FR`,`FWL`,`FWR`,`SL`,`SR`,`SBL`,`SBR`,`FHL`,`FHR`,`RHL`,`RHR`],p6=[`FHL`,`FHR`,`RHL`,`RHR`];function m6(e,t,n=!0){let[r,i,a]=[t[0]-e.x,t[1]-e.y,t[2]-(e.z+e.h/2)];return{...e,yaw:Math.atan2(-r,i),pitch:n?Math.atan2(a,Math.hypot(r,i)):0}}function h6(e,[t,n,r]){let i=e.pitch??0,a=e.yaw??0,[o,s]=[n*Math.cos(i)-r*Math.sin(i),n*Math.sin(i)+r*Math.cos(i)],[c,l]=[t*Math.cos(a)-o*Math.sin(a),t*Math.sin(a)+o*Math.cos(a)];return[e.x+c,e.y+l,e.z+e.h/2+s]}var g6=[`none`,`straight`,`l_left`,`l_right`];function _6(e){if(e===`none`)return[];let[t,n,r,i,a]=[-1.4,1.4,3.72,4.37,4.57],o=.28,s=.14,c=(e,t,n,r,i,a)=>i6((e+t)/2,(n+r)/2,i,t-e,r-n,a-i),l=e=>({...e,x:-e.x}),u=(e,t,n)=>Array.from({length:n},(a,s)=>{let l=(t-e)/n;return c(e+s*l+.01,e+(s+1)*l-.01,r+.02,i,o,.44000000000000006)}),d=[c(t,n,i,a,0,.83),c(n-s,n,r,i,0,.62)];if(e===`straight`)return[...d,c(t,t+s,r,i,0,.62),c(t+s,n-s,r,i,0,o),...u(t+s,n-s,3)];let f=t+.86,p=t+.2,m=3.1,h=[...d,c(f,n-s,r,i,0,o),...u(f,n-s,2),c(t,p,m,i,0,.83),c(p,f,m,i,0,o),c(t,f,2.45,m,0,o),c(p+.02,f-.02,m,i,o,.44000000000000006),c(t+.02,f-.02,2.47,3.0900000000000003,o,.44000000000000006)];return e===`l_right`?h.map(l):h}var v6=i6(0,.05,.95,1.5,.06,.86);function y6(e,t=o6){return s6(e,t)?`ceiling`:e===`FL`||e===`FR`?`tower`:e===`C`?`center`:e.startsWith(`SW`)?`sub`:e===`SBL`||e===`SBR`?`threeWay`:`bookshelf`}var b6=[`SL`,`SR`,`FWL`,`FWR`];function x6(e,t=28){let n=e.w/2,r=r=>Array.from({length:t},(i,a)=>{let o=a/t*Math.PI*2;return[e.x+n*Math.cos(o),e.y+n*Math.sin(o),r]}),[i,a]=[r(e.z),r(e.z+e.h)],o=i.map((e,n)=>{let r=(n+1)%t,o=(n+.5)/t*Math.PI*2;return{name:`side`,points:[e,i[r],a[r],a[n]],normal:[Math.cos(o),Math.sin(o),0]}});return[{name:`bottom`,points:i,normal:[0,0,-1]},...o,{name:`top`,points:a,normal:[0,0,1]}]}function S6(e,t,n){return e[0]*(n[0]-t[0])+e[1]*(n[1]-t[1])+e[2]*(n[2]-t[2])>0}var C6={tower:[[.5,.9,.13],[.5,.76,.22],[.5,.54,.32],[.5,.3,.32]],bookshelf:[[.5,.8,.14],[.5,.4,.32]],threeWay:[[.5,.87,.12],[.5,.67,.2],[.5,.33,.32]],center:[[.22,.5,.13],[.78,.5,.13],[.5,.5,.06]],sub:[[.5,.5,.36]],ceiling:[[.5,.5,.36]]};function w6(e,t,n,r,i,a=24){let o=i*e.w,s=-e.w/2+n*e.w;return Array.from({length:a},(n,i)=>{let c=i/a*Math.PI*2;return h6(e,t===`back`?[s+o*Math.cos(c),e.d/2,-e.h/2+r*e.h+o*Math.sin(c)]:[s+o*Math.cos(c),-e.d/2+r*e.d+o*Math.sin(c),e.h/2])})}function T6(e){let[t,n,r]=[e.w/2,e.d/2,e.h/2];return[[-t,-n,-r],[t,-n,-r],[t,n,-r],[-t,n,-r],[-t,-n,r],[t,-n,r],[t,n,r],[-t,n,r]].map(t=>h6(e,t))}var E6=[{name:`back`,corners:[3,2,6,7]},{name:`front`,corners:[1,0,4,5]},{name:`left`,corners:[0,3,7,4]},{name:`right`,corners:[2,1,5,6]},{name:`top`,corners:[4,7,6,5]},{name:`bottom`,corners:[0,1,2,3]}],eb=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],tb=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],nb=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],rb=e=>{let t=Math.hypot(...e);return[e[0]/t,e[1]/t,e[2]/t]},ib={turn:0,tilt:0,zoom:1,panX:0,panY:0},ab=[0,r6.depth+2.2,r6.height+3.6],ob=[0,r6.depth*.46,0],sb=(e,t,n)=>Math.min(n,Math.max(t,e));function cb(e=ib){let t=eb(ab,ob),n=Math.hypot(...t)*e.zoom,r=Math.asin(t[2]/Math.hypot(...t))+e.tilt,i=Math.atan2(t[0],t[1])+e.turn,a=[ob[0]+e.panX*Math.cos(i)-e.panY*Math.sin(i),ob[1]-e.panX*Math.sin(i)-e.panY*Math.cos(i),ob[2]],o=[a[0]+n*Math.cos(r)*Math.sin(i),a[1]+n*Math.cos(r)*Math.cos(i),a[2]+n*Math.sin(r)],s=rb(eb(a,o)),c=rb(nb([0,0,1],s));return{eye:o,forward:s,right:c,up:nb(s,c)}}function lb(){let[e,t]=[d6[0],d6[1]-.04],n=(e,t,n)=>({from:e,to:t,radius:n}),r=e=>[e(-1),e(1)];return{limbs:[...r(r=>n([e+r*.1,t+.1,.53],[e+r*.12,t-.34,.54],.08)),...r(r=>n([e+r*.12,t-.4,.5],[e+r*.13,t-.44,.1],.06)),...r(r=>n([e+r*.13,t-.44,.045],[e+r*.14,t-.6,.045],.045)),n([e,t+.12,.6],[e,t+.18,.88],.16),n([e-.19,t+.18,.93],[e+.19,t+.18,.93],.075),n([e,t+.17,.96],[e,t+.15,1.06],.05),...r(r=>n([e+r*.22,t+.18,.9],[e+r*.25,t+.08,.66],.055)),...r(r=>n([e+r*.25,t+.06,.64],[e+r*.16,t-.2,.63],.048))],head:[e,t+.13,1.17],headRadius:.1}}function ub(e){let t=e===`l_right`?-1:1,n=e=>.445+e,r=n=>(e===`straight`?n:.02-n)*t,i=(e,t,n)=>[r(e),4.04+t,n],a=(e,t,n)=>({from:e,to:t,radius:n}),o=e=>[e(-1),e(1)];return{limbs:[...o(e=>a(i(.32,e*.1,n(.08)),i(-.06,e*.1,n(.08)),.08)),...o(e=>a(i(-.1,e*.1,n(.06)),i(-.44,e*.1,n(.06)),.06)),...o(e=>a(i(-.48,e*.1,n(.045)),i(-.5,e*.1,n(.045)+.1),.045)),a(i(.38,0,n(.14)),i(.78,0,n(.14)),.14),a(i(.84,-.19,n(.075)),i(.84,.19,n(.075)),.075),...o(e=>a(i(.82,e*.24,n(.055)),i(.56,e*.25,n(.055)),.055)),...o(e=>a(i(.54,e*.25,n(.048)),i(.3,e*.22,n(.048)),.048))],head:i(1.04,0,n(.1)),headRadius:.1}}function db(e,t){let n=eb(e,t.eye),r=tb(n,t.forward);return{x:tb(n,t.right)/r,y:-tb(n,t.up)/r,depth:r}}function fb(e){let t=0;for(let n=0;n<e.length;n++){let[r,i]=e[n],[a,o]=e[(n+1)%e.length];t+=r*o-a*i}return-t}function pb(e,t=0){return{min:[0,1,2].map(n=>Math.min(...e.map(e=>e[n]))-t),max:[0,1,2].map(n=>Math.max(...e.map(e=>e[n]))+t)}}var mb=e=>pb(T6(e)),hb=e=>pb([e.from,e.to],e.radius),gb=(e,t)=>pb([e],t);function _b(e,t,n){for(let r of[0,1,2]){if(e.max[r]<=t.min[r]+1e-6)return n[r]>=e.max[r];if(t.max[r]<=e.min[r]+1e-6)return n[r]<=t.max[r]}return null}function vb(e,t){let n=e.length,r=e.map(()=>[]),i=Array(n).fill(0),a=(e,t)=>e[0]<t[2]&&t[0]<e[2]&&e[1]<t[3]&&t[1]<e[3];for(let o=0;o<n;o++)for(let s=o+1;s<n;s++){if(!a(e[o].rect,e[s].rect))continue;let n=_b(e[o].bounds,e[s].bounds,t);if(n===null)continue;let[c,l]=n?[o,s]:[s,o];r[c].push(l),i[l]+=1}let o=[],s=Array(n).fill(!1);for(;o.length<n;){let t=-1;for(let r=0;r<n;r++)s[r]||i[r]>0||(t<0||e[r].depth>e[t].depth)&&(t=r);if(t<0)for(let r=0;r<n;r++)!s[r]&&(t<0||e[r].depth>e[t].depth)&&(t=r);s[t]=!0,o.push(t);for(let e of r[t])--i[e]}return o}var yb={pause:1,seek:2,volumeSet:4,volumeMute:8,previous:16,next:32,turnOn:128,turnOff:256,volumeStep:1024,selectSource:2048,stop:4096,play:16384,shuffle:32768,repeat:262144};function bb(e){let t=typeof e==`number`?e:0;return Object.fromEntries(Object.entries(yb).map(([e,n])=>[e,(t&n)!==0]))}var xb=[`off`,`standby`,`unavailable`,`unknown`];function Sb(e){return!!e&&!xb.includes(e.state)}function Cb(e){let t=e?.entity_picture_local,n=e?.entity_picture;return typeof t==`string`&&t?t:typeof n==`string`&&n?n:void 0}function wb(e){return Sb(e)?e.state===`playing`?4:e.state===`paused`||e.state===`buffering`?3:e.attributes.media_title?2:1:0}function Tb(e,t){let n,r=-1;for(let i of e){let e=wb(t[i]);e>r&&(n=i,r=e)}return n}function Eb(e,t){let n=Number(e?.attributes.media_duration);if(!e||!Number.isFinite(n)||n<=0)return null;let r=Number(e.attributes.media_position);Number.isFinite(r)||(r=0);let i=Date.parse(String(e.attributes.media_position_updated_at??``));return e.state===`playing`&&Number.isFinite(i)&&(r+=Math.max(0,t-i)/1e3),{position:Math.min(n,Math.max(0,r)),duration:n}}function e8(e){let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${String(r).padStart(2,`0`)}:${i}`}var t8=[`auto`,`db`,`percent`],n8=[`source`,`app`,`run`],r8=e=>typeof e==`string`?e:``;function i8(e,t,n){return Array.isArray(e)?e.filter(e=>!!e&&typeof e==`object`).slice(0,t).map(n):[]}var a8=(e,t)=>({id:r8(e.id)||`item-${t}`,entity:r8(e.entity),name:r8(e.name),icon:r8(e.icon)}),o8=e=>i8(e,8,(e,t)=>({...a8(e,t),kind:n8.includes(e.kind)?e.kind:`source`,value:r8(e.value)})),s8=e=>i8(e,4,(e,t)=>({...a8(e,t),subs:Array.isArray(e.subs)?e.subs.filter(e=>typeof e==`string`):[]})),c8=e=>i8(e,4,(e,t)=>({...a8(e,t),info:r8(e.info),sources:e.sources===!0}));function l8(e,t){if(!Sb(t)||!e.value)return!1;let n=e.value.toLowerCase();return e.kind===`source`?String(t.attributes.source??``).toLowerCase()===n:e.kind===`app`&&String(t.attributes.app_id??``).toLowerCase()===n}function u8(e,t){if(e.kind===`run`){let[t,n]=S_(e.entity);return[{domain:t,service:n}]}let n=Sb(t)?[]:[{domain:`media_player`,service:`turn_on`}];return e.kind===`app`?[...n,{domain:`media_player`,service:`play_media`,data:{media_content_type:`app`,media_content_id:e.value}}]:[...n,{domain:`media_player`,service:`select_source`,data:{source:e.value}}]}var d8={volume:`volume`,format:`audio_format`,decoder:`decoder`,signal:`input_signal`,sampleRate:`sample_rate`,modeInfo:`mode_info`,soundMode:`sound_mode`,inputChannels:`input_channels`,videoIn:`video_input`,videoOut:`video_output`,hdrIn:`hdr_input`,hdrOut:`hdr_output`,colorIn:`color_space_input`,colorOut:`color_space_output`,depthIn:`pixel_depth_input`,depthOut:`pixel_depth_output`,subOutput:`subwoofer_switch`};function f8(e,t,n={}){let r=t[e]?.device_id;if(!r)return{};let i=e=>!!e&&(e===r||n[e]?.via_device_id===r),a={};for(let e of Object.values(t)){if(!i(e.device_id)||e.platform!==`denon_avr`)continue;let t=Object.keys(d8).find(t=>d8[t]===e.translation_key);t&&!e.entity_id.startsWith(t===`subOutput`?`switch.`:`sensor.`)||!t||a[t]&&e.device_id!==r||(a[t]=e.entity_id)}return a}var p8=[`contain`,`cover`,`stretch`],m8=[`off`,`art`,`image`];function h8(e,t){let n=Array.isArray(t.players)?t.players.filter(e=>typeof e==`string`&&e!==``):[];return{main:e,players:[...new Set([e,...n].filter(Boolean))],noArt:Array.isArray(t.no_art)?t.no_art.filter(e=>typeof e==`string`&&e!==``):[],power:r8(t.power)||e,volume:r8(t.volume)||e,volumeUnit:t8.includes(t.volume_unit)?t.volume_unit:`auto`,presets:o8(t.presets),switches:s8(t.switches),switchesTitle:r8(t.switches_title),devices:c8(t.devices),night:r8(t.night),nightText:r8(t.night_text),modeEntity:r8(t.mode_entity),formatEntity:r8(t.format_entity),layout:function(e){let t=typeof e==`string`?/^\s*(\d+)\.(\d+)(?:\.(\d+))?\s*$/.exec(e):null;return t?{bed:v3(Number(t[1]),g3),subs:Math.min(4,Number(t[2])),heights:v3(Number(t[3]??0),_3)}:null}(t.speakers),sofa:g6.includes(t.sofa)?t.sofa:`none`,listener:t.listener===!0,roomMovable:t.room_movable===!0,walls:t.hide_walls!==!0,screen:m8.includes(t.screen)?t.screen:`off`,screenImage:r8(t.screen_image),screenScale:typeof t.screen_scale==`number`?Math.min(100,Math.max(30,Math.round(t.screen_scale))):90,screenFit:p8.includes(t.screen_fit)?t.screen_fit:`contain`,tvEntity:r8(t.tv_entity),sleeps:t.listener_sleeps===!0,mounts:{front:a6.includes(t.heights_front)?t.heights_front:`wall`,rear:a6.includes(t.heights_rear)?t.heights_rear:`wall`},subOutput:r8(t.sub_output),extra:{entity:r8(t.extra_entity),icon:r8(t.extra_icon),name:r8(t.extra_name),title:r8(t.extra_title)},hideControlsOff:t.hide_controls_off===!0,more:i8(t.more,8,(e,t)=>({...a8(e,t),shownWhile:r8(e.shownWhile)}))}}var g8={"com.google.android.backdrop":{name:`Screensaver`,icon:`mdi:image-multiple`},"com.google.android.tvlauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.leanbacklauncher":{name:`Home`,icon:`mdi:home`},"com.google.android.apps.tv.launcherx":{name:`Home`,icon:`mdi:home`},"com.google.android.youtube.tv":{name:`YouTube`,icon:`mdi:youtube`},"com.google.android.youtube.tvmusic":{name:`YouTube Music`,icon:`mdi:youtube`},"com.google.android.youtube.tvkids":{name:`YouTube Kids`,icon:`mdi:youtube`},"com.google.android.videos":{name:`Google TV`,icon:`mdi:google`},"com.google.android.apps.mediashell":{name:`Chromecast`,icon:`mdi:cast`},"com.netflix.ninja":{name:`Netflix`,icon:`mdi:netflix`},"com.plexapp.android":{name:`Plex`,icon:`mdi:plex`},"com.disney.disneyplus":{name:`Disney+`,icon:`mdi:movie-open`},"com.nousguide.android.orftvthek":{name:`ORF ON`,icon:`mdi:television-classic`},"com.amazon.amazonvideo.livingroom":{name:`Prime Video`,icon:`mdi:movie-open`},"com.apple.atve.androidtv.appletv":{name:`Apple TV`,icon:`mdi:apple`},"com.wbd.stream":{name:`Max`,icon:`mdi:movie-open`},"com.spotify.tv.android":{name:`Spotify`,icon:`mdi:spotify`},"com.aspiro.tidal":{name:`Tidal`,icon:`mdi:music-circle`},"com.aspiro.tidal.tv":{name:`Tidal`,icon:`mdi:music-circle`},"deezer.android.tv":{name:`Deezer`,icon:`mdi:music-circle`},"org.xbmc.kodi":{name:`Kodi`,icon:`mdi:kodi`},"com.nvidia.tegrazone3":{name:`NVIDIA Games`,icon:`mdi:controller`},"com.nvidia.geforcenow":{name:`GeForce NOW`,icon:`mdi:controller`},"com.valvesoftware.steamlink":{name:`Steam Link`,icon:`mdi:steam`},"com.android.tv.settings":{name:`Settings`,icon:`mdi:cog`},"com.android.vending":{name:`Play Store`,icon:`mdi:google-play`},"com.google.android.tv":{name:`Live TV`,icon:`mdi:television-guide`},"com.zattoo.player":{name:`Zattoo`,icon:`mdi:television-guide`},"tv.twitch.android.app":{name:`Twitch`,icon:`mdi:twitch`},"com.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"org.jellyfin.androidtv":{name:`Jellyfin`,icon:`mdi:movie-open`},"com.emby.embyatv":{name:`Emby`,icon:`mdi:emby`},"com.amazon.music.tv":{name:`Amazon Music`,icon:`mdi:music-circle`},"com.dazn":{name:`DAZN`,icon:`mdi:soccer`},"de.zdf.android.zdfmediathek":{name:`ZDF`,icon:`mdi:television-classic`},"de.swr.avp.ard.tv":{name:`ARD Mediathek`,icon:`mdi:television-classic`},"com.sky.skyticket":{name:`WOW`,icon:`mdi:movie-open`},"de.sky.online":{name:`WOW`,icon:`mdi:movie-open`},"com.waipu.app.waipu":{name:`waipu.tv`,icon:`mdi:television-guide`},"com.rtl.rtlnow":{name:`RTL+`,icon:`mdi:television-classic`},"de.prosiebensat1digital.seventv":{name:`Joyn`,icon:`mdi:television-classic`},"com.joyn.app":{name:`Joyn`,icon:`mdi:television-classic`},"de.magentatv.android.tv":{name:`MagentaTV`,icon:`mdi:television-guide`},"com.google.android.apps.youtube.unplugged":{name:`YouTube TV`,icon:`mdi:youtube-tv`}},_8=new Set([`com`,`org`,`net`,`de`,`tv`,`android`,`app`,`apps`,`google`,`mobile`,`androidtv`,`atv`,`player`,`leanback`]);function v8(e){let t=g8[e.toLowerCase()];if(t)return t.name;if(!/^[a-z][\w]*(\.[\w]+)+$/i.test(e))return e;let n=e.split(`.`).reverse().find(e=>!_8.has(e.toLowerCase())&&e.length>1);return n?n.charAt(0).toUpperCase()+n.slice(1):e}var y8={orf:`mdi:television-classic`,"orf on":`mdi:television-classic`,"orf tvthek":`mdi:television-classic`,ard:`mdi:television-classic`,"ard mediathek":`mdi:television-classic`,"zdf mediathek":`mdi:television-classic`,"disney+":`mdi:movie-open`,"amazon prime video":`mdi:movie-open`},b8=new Map([...Object.values(g8).map(e=>[e.name.toLowerCase(),e.icon]),...Object.entries(y8)]),x8={tidal:{phu:`phu:tidal-logo`,si:`si:tidal`},"prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"amazon prime video":{phu:`phu:prime-video`,si:`si:primevideo`},"disney+":{phu:`phu:disney-plus`},netflix:{phu:`phu:netflix`,si:`si:netflix`},youtube:{phu:`phu:youtube`,si:`si:youtube`},"youtube music":{phu:`phu:youtube-music`,si:`si:youtubemusic`},"youtube kids":{phu:`phu:youtube-kids`},"youtube tv":{phu:`phu:youtube-tv`},plex:{phu:`phu:plex`,si:`si:plex`},spotify:{phu:`phu:spotify`,si:`si:spotify`},twitch:{phu:`phu:twitch`,si:`si:twitch`},kodi:{phu:`phu:kodi`,si:`si:kodi`},jellyfin:{phu:`phu:jellyfin`,si:`si:jellyfin`},emby:{phu:`phu:emby`},deezer:{phu:`phu:deezer-logo`,si:`si:deezer`},"apple tv":{phu:`phu:apple-tv`,si:`si:appletv`},"amazon music":{phu:`phu:amazon-music`},"steam link":{phu:`phu:steam`},"geforce now":{phu:`phu:nvidia-geforce`},chromecast:{phu:`phu:chromecast`},ard:{phu:`phu:ARD`},"ard mediathek":{phu:`phu:ARD`},zdf:{phu:`phu:zdf`},"zdf mediathek":{phu:`phu:zdf`},dazn:{phu:`phu:dazn`},"waipu.tv":{phu:`phu:waiputv`},magentatv:{phu:`phu:magentatv`},"rtl+":{phu:`phu:rtl`},wow:{phu:`phu:wow`},zattoo:{phu:`phu:zattoo`},max:{phu:`phu:max`}};function S8(e,t=[]){if(!e)return;let n=v8(e),r=x8[n.toLowerCase()];return(r&&[`phu`,`si`].filter(e=>t.includes(e)).map(e=>r[e]).find(Boolean))??g8[e.toLowerCase()]?.icon??b8.get(n.toLowerCase())}function C8(e){let t=e?.attributes??{},n=t.app_name??t.source;return typeof n==`string`&&n?v8(n):void 0}var w8=`better_mobile_dashboard/music_assistant`;function T8(e,t){let n=io(),[r,i]=k.useState([]);return k.useEffect(()=>{if(!n||!e)return;let r=!0,a=()=>so({type:`${w8}/players`,entity_id:e}).then(e=>r&&i(Array.isArray(e)?e:[])).catch(()=>void 0);a();let o=window.setInterval(()=>void a(),t?4e3:2e4);return()=>{r=!1,window.clearInterval(o)}},[n,e,t]),r}function E8(e){let t=io(),[n,r]=k.useState(null);return k.useEffect(()=>{if(!t||!e)return;let n=!0;return so({type:`${w8}/entry`,entity_id:e}).then(e=>n&&r(e.entry_id)).catch(()=>void 0),()=>{n=!1}},[t,e]),n}var ex=`better-mobile-dashboard:music-target`;function tx(e,t){let n=T8(e||void 0,t),r=E8(e||void 0),[i,a]=k.useState(()=>{try{return window.localStorage.getItem(ex)}catch{return null}}),o=k.useCallback(e=>{a(e);try{window.localStorage.setItem(ex,e)}catch{}},[]);return{entity:e,players:n,entryId:r,target:function(e,t,n){return e.find(e=>e.player_id===t)??e.find(e=>e.entity_id===n)??e.find(e=>e.state===`playing`)??e[0]}(n,i,e),setTarget:o,command:k.useCallback((t,n)=>so({type:`${w8}/command`,entity_id:e,command:t,args:n}),[e])}}var nx=15e3;function rx(e,t){let n=io(),[r,i]=k.useState(Z),[a,o]=k.useState(!1),[s,c]=k.useState(null),l=function(){let e=F(e=>function(e,t){return f3(e,t).filter(t=>u3(e,t))}(e.states,t=>e.entities[t]?.platform).join(` `),``);return k.useMemo(()=>e.split(` `).filter(Boolean),[e])}();k.useEffect(()=>{if(!n||!e||!t)return;let r=!0,a=()=>so({type:`${w8}/party`,entity_id:e}).then(e=>r&&i(e)).catch(()=>r&&i(Z));a();let o=window.setInterval(()=>void a(),nx);return()=>{r=!1,window.clearInterval(o)}},[n,e,t]);let u=k.useCallback(e=>Promise.allSettled(l.filter(t=>e||d3(P()?.states[t])).map(t=>e?L(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:t}):L(`media_player`,`turn_off`,void 0,{entity_id:t}))),[l]),d=k.useCallback(t=>{e&&(o(!0),c(null),so({type:`${w8}/set_party`,entity_id:e,...t}).then(e=>{i(e),t.enabled!==void 0&&u(t.enabled&&e.enabled)}).catch(e=>c({code:e?.code===`needs_token`||e?.code===`no_party`?e.code:`failed`,message:e?.message??String(e)})).finally(()=>o(!1)))},[e,u]);return{party:r,busy:a,error:s,setEnabled:k.useCallback(e=>d({enabled:e}),[d]),setKaraoke:k.useCallback(e=>d({karaoke:e}),[d]),displays:l}}function ix(e,t,n){let r=io(),[i,a]=k.useState({key:``,queue:p3}),[o,s]=k.useState(0),c=k.useCallback(()=>s(e=>e+1),[]),l=`${e}|${t}`;return k.useEffect(()=>{if(!r||!e||!t||!n)return;let i=!0,o=()=>so({type:`${w8}/queue`,entity_id:e,player_id:t}).then(e=>i&&a({key:l,queue:h3(e)})).catch(()=>i&&a({key:l,queue:p3}));o();let s=window.setInterval(()=>void o(),4e3);return()=>{i=!1,window.clearInterval(s)}},[r,e,t,n,o,l]),{queue:i.key===l?i.queue:p3,refresh:c}}var ax=new Map;function ox(e){let t=io(),[,n]=k.useState(0),r=e.filter(e=>e.startsWith(`http://`)&&!ax.has(e)).join(`
`);return k.useEffect(()=>{if(!t||!r)return;let e=!0;return so({type:`${w8}/images`,urls:r.split(`
`)}).then(t=>{for(let[e,n]of Object.entries(t))ax.set(e,n);e&&n(e=>e+1)}).catch(()=>void 0),()=>{e=!1}},[t,r]),Object.fromEntries(e.map(e=>[e,e.startsWith(`http://`)?ax.get(e)??``:e]))}var sx=(e,t)=>so({type:`call_service`,domain:`music_assistant`,service:e,service_data:t,return_response:!0}).then(e=>e?.response);function cx(e,t,n){let[r,i]=k.useState({key:``,items:[],failed:!1}),a=n.trim(),o=`${e}|${t}|${a}`;return k.useEffect(()=>{if(!e)return;let n=!0,r=window.setTimeout(()=>{(a?sx(`search`,{config_entry_id:e,name:a,media_type:[t],limit:40}).then(e=>l3(e,t)):sx(`get_library`,{config_entry_id:e,media_type:t,limit:120,order_by:t===`track`?`last_played_desc`:`name`}).then(e=>function(e,t){let n=e&&typeof e==`object`?e.items:void 0;return(Array.isArray(n)?n:[]).map(e=>s3(e,t)).filter(e=>e!==null)}(e,t))).then(e=>n&&i({key:o,items:e,failed:!1})).catch(()=>n&&i({key:o,items:[],failed:!0}))},a?400:0);return()=>{n=!1,window.clearTimeout(r)}},[e,t,a,o]),{items:r.key===o?r.items:[],loading:!!e&&r.key!==o,failed:r.key===o&&r.failed}}function lx(e){let t=I(e?.entity_id??void 0),n=ox(e?.image?[e.image]:[]);if(e){if(t){let n=t.attributes,r=Cb(n),i=Number(n.volume_level),a=P();return{entityId:e.entity_id,name:n.friendly_name??e.name,playing:t.state===`playing`,on:Sb(t),title:n.media_title,artist:n.media_artist,image:r&&r.startsWith(`/`)&&a?.hassUrl?a.hassUrl(r):r,volume:Number.isFinite(i)&&n.volume_level!==void 0?i:null,muted:n.is_volume_muted===!0}}return{name:e.name,playing:e.state===`playing`,on:e.powered!==!1&&(e.state!==`idle`||!!e.title),title:e.title??void 0,artist:e.artist??void 0,image:e.image&&n[e.image]||void 0,volume:e.volume,muted:e.muted}}}var ux=(e=>(e[e.Border=-1]=`Border`,e[e.Data=0]=`Data`,e[e.Function=1]=`Function`,e[e.Position=2]=`Position`,e[e.Timing=3]=`Timing`,e[e.Alignment=4]=`Alignment`,e))(ux||{}),dx=[0,1],fx=[1,0],px=[2,3],mx=[3,2],hx={L:dx,M:fx,Q:px,H:mx},gx=/^\d*$/,_x=/^[A-Z0-9 $%*+./:-]*$/,vx=`0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:`,yx=1,bx=40,xx=3,Sx=3,Cx=40,wx=10,Tx=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],Ex=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],e5=class{constructor(e,t,n,r){if(this.version=e,this.ecc=t,e<yx||e>bx)throw RangeError(`Version value out of range`);if(r<-1||r>7)throw RangeError(`Mask value out of range`);this.size=e*4+17;let i=Array.from({length:this.size}).fill(!1);for(let e=0;e<this.size;e++)this.modules.push(i.slice()),this.types.push(i.map(()=>0));this.drawFunctionPatterns();let a=this.addEccAndInterleave(n);if(this.drawCodewords(a),r===-1){let e=1e9;for(let t=0;t<8;t++){this.applyMask(t),this.drawFormatBits(t);let n=this.getPenaltyScore();n<e&&(r=t,e=n),this.applyMask(t)}}this.mask=r,this.applyMask(r),this.drawFormatBits(r)}size;mask;modules=[];types=[];getModule(e,t){return e>=0&&e<this.size&&t>=0&&t<this.size&&this.modules[t][e]}drawFunctionPatterns(){for(let e=0;e<this.size;e++)this.setFunctionModule(6,e,e%2==0,ux.Timing),this.setFunctionModule(e,6,e%2==0,ux.Timing);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);let e=this.getAlignmentPatternPositions(),t=e.length;for(let n=0;n<t;n++)for(let r=0;r<t;r++)n===0&&r===0||n===0&&r===t-1||n===t-1&&r===0||this.drawAlignmentPattern(e[n],e[r]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(e){let t=this.ecc[1]<<3|e,n=t;for(let e=0;e<10;e++)n=n<<1^(n>>>9)*1335;let r=(t<<10|n)^21522;for(let e=0;e<=5;e++)this.setFunctionModule(8,e,n5(r,e));this.setFunctionModule(8,7,n5(r,6)),this.setFunctionModule(8,8,n5(r,7)),this.setFunctionModule(7,8,n5(r,8));for(let e=9;e<15;e++)this.setFunctionModule(14-e,8,n5(r,e));for(let e=0;e<8;e++)this.setFunctionModule(this.size-1-e,8,n5(r,e));for(let e=8;e<15;e++)this.setFunctionModule(8,this.size-15+e,n5(r,e));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let e=this.version;for(let t=0;t<12;t++)e=e<<1^(e>>>11)*7973;let t=this.version<<12|e;for(let e=0;e<18;e++){let n=n5(t,e),r=this.size-11+e%3,i=Math.floor(e/3);this.setFunctionModule(r,i,n),this.setFunctionModule(i,r,n)}}drawFinderPattern(e,t){for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++){let i=Math.max(Math.abs(r),Math.abs(n)),a=e+r,o=t+n;a>=0&&a<this.size&&o>=0&&o<this.size&&this.setFunctionModule(a,o,i!==2&&i!==4,ux.Position)}}drawAlignmentPattern(e,t){for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)this.setFunctionModule(e+r,t+n,Math.max(Math.abs(r),Math.abs(n))!==1,ux.Alignment)}setFunctionModule(e,t,n,r=ux.Function){this.modules[t][e]=n,this.types[t][e]=r}addEccAndInterleave(e){let t=this.version,n=this.ecc;if(e.length!==g5(t,n))throw RangeError(`Invalid argument`);let r=Ex[n[0]][t],i=Tx[n[0]][t],a=Math.floor(h5(t)/8),o=r-a%r,s=Math.floor(a/r),c=[],l=_5(i);for(let t=0,n=0;t<r;t++){let r=e.slice(n,n+s-i+(t<o?0:1));n+=r.length;let a=v5(r,l);t<o&&r.push(0),c.push(r.concat(a))}let u=[];for(let e=0;e<c[0].length;e++)c.forEach((t,n)=>{(e!==s-i||n>=o)&&u.push(t[e])});return u}drawCodewords(e){if(e.length!==Math.floor(h5(this.version)/8))throw RangeError(`Invalid argument`);let t=0;for(let n=this.size-1;n>=1;n-=2){n===6&&(n=5);for(let r=0;r<this.size;r++)for(let i=0;i<2;i++){let a=n-i,o=n+1&2?r:this.size-1-r;!this.types[o][a]&&t<e.length*8&&(this.modules[o][a]=n5(e[t>>>3],7-(t&7)),t++)}}}applyMask(e){if(e<0||e>7)throw RangeError(`Mask value out of range`);for(let t=0;t<this.size;t++)for(let n=0;n<this.size;n++){let r;switch(e){case 0:r=(n+t)%2==0;break;case 1:r=t%2==0;break;case 2:r=n%3==0;break;case 3:r=(n+t)%3==0;break;case 4:r=(Math.floor(n/3)+Math.floor(t/2))%2==0;break;case 5:r=n*t%2+n*t%3==0;break;case 6:r=(n*t%2+n*t%3)%2==0;break;case 7:r=((n+t)%2+n*t%3)%2==0;break;default:throw Error(`Unreachable`)}!this.types[t][n]&&r&&(this.modules[t][n]=!this.modules[t][n])}}getPenaltyScore(){let e=0;for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[t][a]===n?++r===5?e+=xx:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Cx),n=this.modules[t][a],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Cx}for(let t=0;t<this.size;t++){let n=!1,r=0,i=[0,0,0,0,0,0,0];for(let a=0;a<this.size;a++)this.modules[a][t]===n?++r===5?e+=xx:r>5&&e++:(this.finderPenaltyAddHistory(r,i),n||(e+=this.finderPenaltyCountPatterns(i)*Cx),n=this.modules[a][t],r=1);e+=this.finderPenaltyTerminateAndCount(n,r,i)*Cx}for(let t=0;t<this.size-1;t++)for(let n=0;n<this.size-1;n++){let r=this.modules[t][n];r===this.modules[t][n+1]&&r===this.modules[t+1][n]&&r===this.modules[t+1][n+1]&&(e+=Sx)}let t=0;for(let e of this.modules)t=e.reduce((e,t)=>e+ +!!t,t);let n=this.size*this.size,r=Math.ceil(Math.abs(t*20-n*10)/n)-1;return e+=r*wx}getAlignmentPatternPositions(){if(this.version===1)return[];{let e=Math.floor(this.version/7)+2,t=this.version===32?26:Math.ceil((this.version*4+4)/(e*2-2))*2,n=[6];for(let r=this.size-7;n.length<e;r-=t)n.splice(1,0,r);return n}}finderPenaltyCountPatterns(e){let t=e[1],n=t>0&&e[2]===t&&e[3]===t*3&&e[4]===t&&e[5]===t;return(n&&e[0]>=t*4&&e[6]>=t?1:0)+(n&&e[6]>=t*4&&e[0]>=t?1:0)}finderPenaltyTerminateAndCount(e,t,n){return e&&(this.finderPenaltyAddHistory(t,n),t=0),t+=this.size,this.finderPenaltyAddHistory(t,n),this.finderPenaltyCountPatterns(n)}finderPenaltyAddHistory(e,t){t[0]===0&&(e+=this.size),t.pop(),t.unshift(e)}};function t5(e,t,n){if(t<0||t>31||e>>>t)throw RangeError(`Value out of range`);for(let r=t-1;r>=0;r--)n.push(e>>>r&1)}function n5(e,t){return!!(e>>>t&1)}var r5=class{constructor(e,t,n){if(this.mode=e,this.numChars=t,this.bitData=n,t<0)throw RangeError(`Invalid argument`);this.bitData=n.slice()}getData(){return this.bitData.slice()}},i5=[1,10,12,14],a5=[2,9,11,13],o5=[4,8,16,16];function s5(e,t){return e[Math.floor((t+7)/17)+1]}function c5(e){let t=[];for(let n of e)t5(n,8,t);return new r5(o5,e.length,t)}function l5(e){if(!d5(e))throw RangeError(`String contains non-numeric characters`);let t=[];for(let n=0;n<e.length;){let r=Math.min(e.length-n,3);t5(Number.parseInt(e.substring(n,n+r),10),r*3+1,t),n+=r}return new r5(i5,e.length,t)}function u5(e){if(!f5(e))throw RangeError(`String contains unencodable characters in alphanumeric mode`);let t=[],n=0;for(;n+2<=e.length;n+=2){let r=vx.indexOf(e.charAt(n))*45;r+=vx.indexOf(e.charAt(n+1)),t5(r,11,t)}return n<e.length&&t5(vx.indexOf(e.charAt(n)),6,t),new r5(a5,e.length,t)}function d5(e){return gx.test(e)}function f5(e){return _x.test(e)}function p5(e,t){let n=0;for(let r of e){let e=s5(r.mode,t);if(r.numChars>=1<<e)return 1/0;n+=4+e+r.bitData.length}return n}function m5(e){e=encodeURI(e);let t=[];for(let n=0;n<e.length;n++)e.charAt(n)===`%`?(t.push(Number.parseInt(e.substring(n+1,n+3),16)),n+=2):t.push(e.charCodeAt(n));return t}function h5(e){if(e<yx||e>bx)throw RangeError(`Version number out of range`);let t=(16*e+128)*e+64;if(e>=2){let n=Math.floor(e/7)+2;t-=(25*n-10)*n-55,e>=7&&(t-=36)}return t}function g5(e,t){return Math.floor(h5(e)/8)-Tx[t[0]][e]*Ex[t[0]][e]}function _5(e){if(e<1||e>255)throw RangeError(`Degree out of range`);let t=[];for(let n=0;n<e-1;n++)t.push(0);t.push(1);let n=1;for(let r=0;r<e;r++){for(let e=0;e<t.length;e++)t[e]=y5(t[e],n),e+1<t.length&&(t[e]^=t[e+1]);n=y5(n,2)}return t}function v5(e,t){let n=t.map(e=>0);for(let r of e){let e=r^n.shift();n.push(0),t.forEach((t,r)=>n[r]^=y5(t,e))}return n}function y5(e,t){if(e>>>8||t>>>8)throw RangeError(`Byte out of range`);let n=0;for(let r=7;r>=0;r--)n=n<<1^(n>>>7)*285,n^=(t>>>r&1)*e;return n}function b5(e,t,n=1,r=40,i=-1,a=!0){if(!(yx<=n&&n<=r&&r<=bx)||i<-1||i>7)throw RangeError(`Invalid value`);let o,s;for(o=n;;o++){let n=g5(o,t)*8,i=p5(e,o);if(i<=n){s=i;break}if(o>=r)throw RangeError(`Data too long`)}for(let e of[fx,px,mx])a&&s<=g5(o,e)*8&&(t=e);let c=[];for(let t of e){t5(t.mode[0],4,c),t5(t.numChars,s5(t.mode,o),c);for(let e of t.getData())c.push(e)}let l=g5(o,t)*8;t5(0,Math.min(4,l-c.length),c),t5(0,(8-c.length%8)%8,c);for(let e=236;c.length<l;e^=253)t5(e,8,c);let u=Array.from({length:Math.ceil(c.length/8)},()=>0);return c.forEach((e,t)=>u[t>>>3]|=e<<7-(t&7)),new e5(o,t,u,i)}function x5(e,t){let{ecc:n=`L`,boostEcc:r=!1,minVersion:i=1,maxVersion:a=40,maskPattern:o=-1,border:s=1}=t||{},c=typeof e==`string`?e===``?[]:d5(e)?[l5(e)]:f5(e)?[u5(e)]:[c5(m5(e))]:Array.isArray(e)?[c5(e)]:void 0;if(!c)throw Error(`uqr only supports encoding string and binary data, but got: ${typeof e}`);let l=b5(c,hx[n],i,a,o,r),u=S5({version:l.version,maskPattern:l.mask,size:l.size,data:l.modules,types:l.types},s);return t?.invert&&(u.data=u.data.map(e=>e.map(e=>!e))),t?.onEncoded?.(u),u}function S5(e,t=1){if(!t)return e;let{size:n}=e,r=n+t*2;e.size=r,e.data.forEach(e=>{for(let n=0;n<t;n++)e.unshift(!1),e.push(!1)});for(let n=0;n<t;n++)e.data.unshift(Array.from({length:r},e=>!1)),e.data.push(Array.from({length:r},e=>!1));let i=ux.Border;e.types.forEach(e=>{for(let n=0;n<t;n++)e.unshift(i),e.push(i)});for(let n=0;n<t;n++)e.types.unshift(Array.from({length:r},e=>i)),e.types.push(Array.from({length:r},e=>i));return e}var C5=j.div`
  position: relative;
  width: 100%;
  height: 100%;

  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* Over the middle, where the code leaves room for it. */
  .badge {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 22%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #fff;
    font-size: ${M(3)};
  }
`,w5=`currentColor`,T5=(e,t,n)=>e<7&&t<7||e>=n-7&&t<7||e<7&&t>=n-7,E5=({payload:e,icon:t=`mdi:party-popper`})=>{let{data:n,size:r}=k.useMemo(()=>x5(e,{ecc:`H`,border:0}),[e]),i=Math.ceil(r*.26),a=(r-i)/2,o=(e,t)=>e+1>a&&e<a+i&&t+1>a&&t<a+i,s=[];n.forEach((e,t)=>e.forEach((e,n)=>{e&&!T5(n,t,r)&&!o(n,t)&&s.push(R.jsx(`circle`,{cx:n+.5,cy:t+.5,r:.47},`${n}-${t}`))}));let c=[[0,0],[r-7,0],[0,r-7]];return R.jsxs(C5,{children:[R.jsxs(`svg`,{viewBox:`0 0 ${r} ${r}`,role:`img`,"aria-hidden":`true`,style:{color:`var(--bmd-strong)`},children:[R.jsx(`g`,{fill:w5,children:s}),c.map(([e,t])=>R.jsxs(`g`,{children:[R.jsx(`rect`,{x:e+.5,y:t+.5,width:6,height:6,rx:1.9,fill:`none`,stroke:w5,strokeWidth:1}),R.jsx(`rect`,{x:e+2,y:t+2,width:3,height:3,rx:.9,fill:w5})]},`${e}-${t}`))]}),R.jsx(`span`,{className:`badge`,children:R.jsx(B,{icon:t})})]})},e7=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(.8)};

  .code {
    ${ts}
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(.7)};
    padding: ${M(1.2)};
    box-shadow: inset 0 0 0 1px color-mix(in srgb, ${N.colors.warm} 40%, transparent);
  }

  .code .qr {
    width: 100%;
    max-width: ${M(16)};
    aspect-ratio: 1;
  }

  .code .scan {
    font-size: ${M(1.1)};
    font-weight: 600;
    text-align: center;
  }

  .code .hint {
    font-size: ${M(.9)};
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
  }

  .error {
    font-size: ${M(.95)};
    color: ${N.colors.alert};
  }
`,t7={needs_token:`music_party_needs_token`,no_party:`music_party_no_plugin`,failed:`music_party_failed`},n7=({id:e})=>{let t=H(),n=I(e);if(!n)return null;let r=d3(n),i=n.attributes.friendly_name??e;return R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:r?{color:N.colors.warm}:void 0,children:R.jsx(B,{icon:`mdi:television-play`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:t(`music_party_on_display`,{name:i})}),R.jsx(`span`,{className:`sub`,children:t(r?`music_party_shown`:`music_party_show`)})]}),R.jsx(td,{checked:r,label:i,onChange:t=>void(t?L(`media_player`,`play_media`,{media_content_type:`dashboard`,media_content_id:`party`},{entity_id:e}):L(`media_player`,`turn_off`,void 0,{entity_id:e}))})]})},r7=({party:{party:e,busy:t,error:n,setEnabled:r,setKaraoke:i,displays:a}})=>{let o=H(),s=e.url&&typeof navigator.share==`function`;return R.jsxs(e7,{children:[e.enabled&&e.url&&R.jsxs(`div`,{className:`code`,children:[R.jsx(`span`,{className:`qr`,children:R.jsx(E5,{payload:e.url})}),R.jsx(`span`,{className:`scan`,children:o(`music_party_scan`)}),R.jsx(`span`,{className:`hint`,children:o(`music_party_scan_hint`)}),s&&R.jsxs(W,{type:`button`,$tint:N.colors.warm,onClick:()=>void navigator.share({title:o(`music_party_mode`),url:e.url}).catch(()=>void 0),children:[R.jsx(B,{className:`icon`,icon:`mdi:share-variant`}),o(`share`)]})]}),R.jsxs(xu,{children:[R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:e.enabled?{color:N.colors.warm}:void 0,children:R.jsx(B,{icon:`mdi:party-popper`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:o(`music_party_mode`)}),R.jsx(`span`,{className:`sub`,children:t?o(`music_party_switching`):e.enabled?o(`music_party_on`):o(`off`)})]}),R.jsx(td,{checked:e.enabled,label:o(`music_party_mode`),onChange:e=>!t&&r(e)})]}),e.enabled&&e.karaoke!==null&&R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:e.karaoke?{color:N.colors.warm}:void 0,children:R.jsx(B,{icon:`mdi:microphone-variant`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:o(`music_party_karaoke`)}),R.jsx(`span`,{className:`sub`,children:e.karaoke?o(`on`):o(`off`)})]}),R.jsx(td,{checked:e.karaoke,label:o(`music_party_karaoke`),onChange:e=>!t&&i(e)})]}),e.enabled&&a.map(e=>R.jsx(n7,{id:e},e))]}),n&&R.jsx(`span`,{className:`error`,children:o(t7[n.code])})]})},i7=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(1)};

  .art {
    width: min(100%, ${M(22)});
    aspect-ratio: 1;
    align-self: center;
    border-radius: ${M(1.6)};
    background: ${({theme:e})=>e.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(5)};
    color: ${({theme:e})=>e.text.muted};
    box-shadow: 0 ${M(1)} ${M(3)} rgba(0, 0, 0, 0.45);
  }

  .title {
    font-size: ${M(1.4)};
    font-weight: 600;
    text-align: center;
  }

  .artist {
    text-align: center;
    color: ${({theme:e})=>e.text.secondary};
    margin-top: ${M(-.6)};
  }

  .transport {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: ${M(1.6)};
  }
`,a7=j.div`
  display: flex;
  gap: ${M(.5)};
  overflow-x: auto;
  margin: 0 ${M(-1.6)};
  padding: 0 ${M(1.6)};
  scrollbar-width: none;
  touch-action: pan-x;

  &::-webkit-scrollbar {
    display: none;
  }

  button {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
    padding: ${M(.6)} ${M(1)};
    border-radius: ${M(1.5)};
    font-size: ${M(.95)};
    font-weight: 600;
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  button[aria-pressed='true'] {
    color: var(--bmd-strong);
    background: color-mix(in srgb, ${({theme:e})=>e.colors.media} 40%, transparent);
  }

  .playing {
    color: ${({theme:e})=>e.colors.media};
  }
`,o7=j.input`
  width: 100%;
  box-sizing: border-box;
  padding: ${M(.9)} ${M(1.1)};
  border-radius: ${M(1.2)};
  border: 1px solid rgba(var(--bmd-ink), 0.12);
  background: rgba(var(--bmd-ink), 0.04);
  color: inherit;
  font: inherit;
  font-size: ${M(1.05)};
`,s7=j.div`
  display: flex;
  flex-direction: column;
`,c7=j.button`
  display: grid;
  grid-template-columns: ${M(4)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${M(.9)};
  padding: ${M(.5)} 0;
  text-align: left;

  .thumb {
    width: ${M(4)};
    height: ${M(4)};
    border-radius: ${M(.7)};
    background: ${({theme:e})=>e.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({theme:e})=>e.text.muted};
  }

  .name {
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .by {
    font-size: ${M(.9)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &[data-current='true'] .name {
    color: ${({theme:e})=>e.colors.media};
  }
`,l7=j.p`
  padding: ${M(1.5)} 0;
  text-align: center;
  color: ${({theme:e})=>e.text.secondary};
`,u7={playlist:`music_playlists`,album:`music_albums`,artist:`music_artists`,track:`music_tracks`,radio:`music_radio`},d7=({music:e})=>{let t=H(),n=lx(e.target);if(!e.target||!n)return null;let r=e.target.player_id,i=(t,n={})=>void e.command(t,{player_id:r,...n});return R.jsxs(i7,{children:[R.jsx(`div`,{className:`art`,style:n.image?{backgroundImage:`url("${n.image}")`}:void 0,children:!n.image&&R.jsx(B,{icon:`mdi:music`})}),R.jsx(`div`,{className:`title`,children:n.title||n.name}),n.artist&&R.jsx(`div`,{className:`artist`,children:n.artist}),R.jsxs(`div`,{className:`transport`,children:[R.jsx(Tu,{type:`button`,$size:4,"aria-label":t(`previous`),onClick:()=>i(`players/cmd/previous`),children:R.jsx(B,{icon:`mdi:skip-previous`})}),R.jsx(Tu,{type:`button`,$size:5.6,$tint:N.colors.media,"aria-label":t(`play_pause`),onClick:()=>i(`players/cmd/play_pause`),children:R.jsx(B,{icon:n.playing?`mdi:pause`:`mdi:play`})}),R.jsx(Tu,{type:`button`,$size:4,"aria-label":t(`next`),onClick:()=>i(`players/cmd/next`),children:R.jsx(B,{icon:`mdi:skip-next`})})]}),n.volume!==null&&R.jsx(bd,{value:Math.round(n.volume*100),color:N.colors.media,exclusive:!0,ariaLabel:t(`volume`),label:R.jsx(B,{icon:n.muted?`mdi:volume-off`:`mdi:volume-high`}),onChange:e=>i(`players/cmd/volume_set`,{volume_level:e})})]})},f7=({image:e,icon:t})=>{let n=ox(e?[e]:[]),r=e?n[e]:``;return R.jsx(`span`,{className:`thumb`,style:r?{backgroundImage:`url("${r}")`}:void 0,children:!r&&R.jsx(B,{icon:t})})},p7=({music:e})=>{let t=H(),{queue:n,refresh:r}=ix(e.entity,e.target?.player_id,!0);return n.items.length?R.jsx(s7,{children:n.items.map(i=>R.jsxs(c7,{type:`button`,"data-current":i.index===n.currentIndex,onClick:()=>n.queueId&&void e.command(`player_queues/play_index`,{queue_id:n.queueId,index:i.index})?.finally(r),children:[R.jsx(f7,{image:i.image,icon:`mdi:music-note`}),R.jsxs(`span`,{children:[R.jsx(`div`,{className:`name`,children:i.name}),R.jsx(`div`,{className:`by`,children:i.artist??i.album??``})]}),function(e,t){return t.index>Math.max(e.currentIndex??-1,e.lockedIndex??-1)}(n,i)&&R.jsx(`span`,{role:`button`,"aria-label":t(`music_remove_from_queue`),onClick:t=>{t.stopPropagation(),n.queueId&&e.command(`player_queues/delete_item`,{queue_id:n.queueId,item_id_or_index:i.id})?.finally(r)},children:R.jsx(B,{icon:`mdi:close`})})]},i.id))}):R.jsx(l7,{children:t(`music_queue_empty`)})},m7=({music:e})=>{let t=H(),[n,r]=k.useState(`playlist`),[i,a]=k.useState(``),{items:o,loading:s,failed:c}=cx(e.entryId,n,i),l=(t,n)=>e.target&&void e.command(`player_queues/play_media`,{queue_id:e.target.player_id,media:[t.uri],option:n});return R.jsxs(R.Fragment,{children:[R.jsx(o7,{value:i,placeholder:t(`music_search`),onChange:e=>a(e.target.value)}),R.jsx(rd,{children:a3.map(e=>R.jsx(`button`,{type:`button`,"aria-pressed":n===e,onClick:()=>r(e),children:t(u7[e])},e))}),s&&!o.length&&R.jsx(l7,{children:t(`music_loading`)}),!s&&c&&R.jsx(l7,{children:t(`music_failed`)}),!s&&!c&&!o.length&&R.jsx(l7,{children:t(`music_nothing_found`)}),R.jsx(s7,{children:o.map(e=>R.jsxs(c7,{type:`button`,onClick:()=>l(e,`play`),children:[R.jsx(f7,{image:e.image,icon:n===`artist`?`mdi:account-music`:n===`radio`?`mdi:radio`:`mdi:music`}),R.jsxs(`span`,{children:[R.jsx(`div`,{className:`name`,children:e.name}),R.jsx(`div`,{className:`by`,children:e.by})]}),n===`track`&&R.jsx(`span`,{role:`button`,"aria-label":t(`music_add_to_queue`),onClick:t=>{t.stopPropagation(),l(e,`add`)},children:R.jsx(B,{icon:`mdi:playlist-plus`})})]},e.uri))})]})},h7=({entityId:e})=>{let t=H(),n=tx(e,!0),r=rx(e,!0),[i,a]=k.useState(`queue`),o=R.jsxs(R.Fragment,{children:[n.players.length>1&&R.jsx(a7,{"aria-label":t(`music_play_on`),children:n.players.map(e=>R.jsxs(`button`,{type:`button`,"aria-pressed":e.player_id===n.target?.player_id,onClick:()=>n.setTarget(e.player_id),children:[e.state===`playing`&&R.jsx(B,{className:`playing`,icon:`mdi:volume-high`}),e.name]},e.player_id))}),R.jsx(d7,{music:n}),R.jsxs(rd,{children:[R.jsx(`button`,{type:`button`,"aria-pressed":i===`queue`,onClick:()=>a(`queue`),children:t(`music_queue`)}),R.jsx(`button`,{type:`button`,"aria-pressed":i===`library`,onClick:()=>a(`library`),children:t(`music_library`)}),r.party.available&&R.jsxs(`button`,{type:`button`,"aria-pressed":i===`party`,onClick:()=>a(`party`),children:[r.party.enabled&&R.jsx(`span`,{style:{color:N.colors.warm},children:R.jsx(B,{icon:`mdi:party-popper`})}),` `,t(`music_party`)]})]})]});return R.jsx(_d,{open:!0,onClose:Tl,title:`Music Assistant`,leading:R.jsx(B,{icon:`mdi:music-circle`}),pinned:o,children:i===`party`&&r.party.available?R.jsx(r7,{party:r}):i===`library`?R.jsx(m7,{music:n}):R.jsx(p7,{music:n})})},g7=j.button`
  ${ts}
  ${rs}
  width: 100%;
  display: grid;
  grid-template-columns: ${M(5.2)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${M(1)};
  padding: ${M(.9)};
  text-align: left;

  .art {
    width: ${M(5.2)};
    height: ${M(5.2)};
    border-radius: ${M(1)};
    background: ${({theme:e})=>e.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2.2)};
    color: ${({theme:e})=>e.colors.media};
  }

  .name {
    font-size: ${M(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .title {
    font-weight: 600;
    font-size: ${M(1.1)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,_7=({entityId:e})=>{let t=H(),n=tx(e,!1),r=lx(n.target),i=e=>n.target&&void n.command(e,{player_id:n.target.player_id});return R.jsxs(g7,{type:`button`,onClick:()=>wl({kind:`music`,entityId:e}),children:[R.jsx(`span`,{className:`art`,style:r?.image?{backgroundImage:`url("${r.image}")`}:void 0,children:!r?.image&&R.jsx(B,{icon:`mdi:music-circle`})}),R.jsxs(`span`,{style:{minWidth:0},children:[R.jsxs(`div`,{className:`name`,children:[`Music Assistant`,r?` · ${r.name}`:``]}),R.jsx(`div`,{className:`title`,children:r?.title||t(`music_library`)}),r?.artist&&R.jsx(`div`,{className:`name`,children:r.artist})]}),r&&R.jsx(Tu,{as:`span`,role:`button`,$size:4,$tint:N.colors.media,"aria-label":t(`play_pause`),onClick:e=>{e.stopPropagation(),i(`players/cmd/play_pause`)},children:R.jsx(B,{icon:r.playing?`mdi:pause`:`mdi:play`})})]})},v7=.008,y7=.008;function b7(e){let t=k.useRef(null),[n,r]=k.useState(ib);return k.useEffect(()=>{let n=t.current;if(!n||!e)return;let i=new Map,a=!1,o=e=>r(t=>{var n=e(t),r=eb(ab,ob),i=Math.asin(r[2]/Math.hypot(...r));return{turn:n.turn,tilt:sb(n.tilt,.12-i,1.5-i),zoom:sb(n.zoom,.75,1.8),panX:sb(n.panX,-1.5,1.5),panY:sb(n.panY,-1.5,1.5)}}),s=e=>{let t=e;t.stopPropagation(),n.setPointerCapture(t.pointerId),i.set(t.pointerId,{x:t.clientX,y:t.clientY}),a=t.button===2||t.shiftKey},c=e=>{i.delete(e.pointerId)},l=e=>{let t=e,n=i.get(t.pointerId);if(!n)return;if(t.pointerType===`mouse`&&t.buttons===0)return c(e);let[r,s]=[t.clientX-n.x,t.clientY-n.y],l=[...i.entries()].find(([e])=>e!==t.pointerId)?.[1];if(l){let e=Math.hypot(n.x-l.x,n.y-l.y),i=Math.hypot(t.clientX-l.x,t.clientY-l.y);o(t=>({...t,zoom:i>0?t.zoom*(e/i):t.zoom,panX:t.panX-r/2*y7*t.zoom,panY:t.panY+s/2*y7*t.zoom}))}else o(a?e=>({...e,panX:e.panX-r*y7*e.zoom,panY:e.panY+s*y7*e.zoom}):e=>({...e,turn:e.turn-r*v7,tilt:e.tilt+s*v7}));i.set(t.pointerId,{x:t.clientX,y:t.clientY})},u=e=>{let t=e;t.preventDefault(),o(e=>({...e,zoom:e.zoom*Math.exp(t.deltaY*.0015)}))},d=e=>e.preventDefault();return n.addEventListener(`pointerdown`,s),n.addEventListener(`pointermove`,l),n.addEventListener(`pointerup`,c),n.addEventListener(`pointercancel`,c),n.addEventListener(`wheel`,u,{passive:!1}),n.addEventListener(`contextmenu`,d),()=>{n.removeEventListener(`pointerdown`,s),n.removeEventListener(`pointermove`,l),n.removeEventListener(`pointerup`,c),n.removeEventListener(`pointercancel`,c),n.removeEventListener(`wheel`,u),n.removeEventListener(`contextmenu`,d)}},[e]),{ref:t,view:n,moved:Object.keys(ib).some(e=>n[e]!==ib[e]),reset:()=>r(ib)}}var x7=j.figure`
  --lit: ${({theme:e})=>e.colors.accent};
  position: relative;
  margin: 0;
  display: flex;
  min-height: 0;
  padding: ${M(.6)};
  border-radius: ${M(1)};
  background: radial-gradient(ellipse at 50% 40%, #0e1a28, #05090e 75%);
  border: 1px solid rgba(120, 190, 255, 0.08);

  /* As big as the space it is given allows, whichever way that runs out first. */
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  /* Lines as thick on a small room as on a big one. */
  svg * {
    vector-effect: non-scaling-stroke;
  }

  /* Sideways turns the room; up and down still scroll the sheet it is in. Two fingers pan and pinch it. */
  &[data-movable='true'] svg {
    cursor: grab;
    touch-action: pan-y;
  }

  /* Back to where it started, once moved: the popup's round buttons. */
  .reset {
    position: absolute;
    top: ${M(.7)};
    right: ${M(.7)};
    width: ${M(2.6)};
    height: ${M(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.3)};
    background-color: ${({theme:e})=>e.surface.icon};
    ${rs}
  }

  .wall {
    stroke: rgba(120, 190, 255, 0.2);
    stroke-width: 1.2;
    stroke-linejoin: round;
  }

  .grid {
    stroke: rgba(120, 190, 255, 0.06);
    stroke-width: 1;
  }

  .edge {
    fill: none;
    stroke: rgba(120, 190, 255, 0.2);
    stroke-width: 1.2;
  }

  .solid polygon {
    stroke-linejoin: round;
    stroke-width: 1;
  }

  .sofa polygon {
    fill: #343c49;
    stroke: rgba(255, 255, 255, 0.06);
  }

  .sofa polygon[data-face='top'] {
    fill: #465063;
  }

  .sofa polygon[data-face='left'],
  .sofa polygon[data-face='right'] {
    fill: #2c333e;
  }

  /* Not the lines' own width here: a limb's stroke is its thickness, and scales with the room. */
  .person .limb {
    vector-effect: none;
    stroke-linecap: round;
    /* Well lighter than the sofa, so one sitting on it stands out. */
    stroke: #8596ad;
  }

  .screen polygon {
    fill: #020406;
    stroke: #26303c;
  }

  .screen[data-on='true'] polygon[data-face='back'] {
    fill: var(--screen);
  }

  .stand {
    stroke: #3a4656;
    stroke-width: 2.5;
    stroke-linecap: round;
  }

  /* A speaker's body is dark; what it plays through lights its edges and drivers. */
  .speaker polygon {
    fill: #0b1520;
    stroke: rgba(150, 185, 220, 0.3);
    stroke-width: 1.2;
    stroke-linejoin: round;
    transition:
      fill 0.4s ease,
      stroke 0.4s ease;
  }

  .speaker polygon[data-face='top'] {
    fill: #122130;
  }

  .speaker .can {
    fill: rgba(0, 0, 0, 0.35);
    stroke: rgba(150, 185, 220, 0.25);
  }

  .zz {
    fill: ${({theme:e})=>e.text.secondary};
    font-family: ${({theme:e})=>e.font};
    font-weight: 600;
  }

  .speaker .driver {
    fill: #060c12;
    stroke: rgba(150, 185, 220, 0.3);
    stroke-width: 1.1;
  }

  .speaker[data-state='active'] polygon {
    fill: color-mix(in srgb, var(--lit) 18%, #07111b);
    stroke: var(--lit);
    stroke-width: 1.6;
  }

  .speaker[data-state='active'] polygon[data-face='top'] {
    fill: color-mix(in srgb, var(--lit) 30%, #07111b);
  }

  .speaker[data-state='active'] .driver {
    stroke: color-mix(in srgb, var(--lit) 70%, #fff);
    stroke-width: 1.4;
  }

  .speaker[data-state='unknown'] polygon {
    stroke: rgba(150, 185, 220, 0.5);
  }

  .speaker[data-state='unpowered'] {
    opacity: 0.35;
  }

  .speaker[data-state='unpowered'] polygon {
    stroke-dasharray: 3 3;
  }
`,S7=1e3,C7=(e,t)=>{let n=db(e,t);return[n.x*S7,n.y*S7]},w7=e=>e.map(e=>`${e[0].toFixed(1)},${e[1].toFixed(1)}`).join(` `);function T7(e,t){let n=T6(e).map(e=>C7(e,t)),r=new Set;return{faces:E6.map(e=>{let t=e.corners.map(e=>n[e]);return fb(t)<=0?null:(r.add(e.name),R.jsx(`polygon`,{"data-face":e.name,points:w7(t)},e.name))}),shown:r}}var E7=(e,t)=>db([e.x,e.y,e.z+e.h/2],t).depth;function e9(e,t){let n=[0,1,2,3,4,5,6,7].map(n=>C7([(n&1?e.max:e.min)[0],(n&2?e.max:e.min)[1],(n&4?e.max:e.min)[2]],t)),r=n.map(e=>e[0]),i=n.map(e=>e[1]);return[Math.min(...r),Math.min(...i),Math.max(...r),Math.max(...i)]}var t9=[6,4],n9={contain:`xMidYMid meet`,cover:`xMidYMid slice`,stretch:`none`};function r9(e,t,n,r,i){let{x:a,y:o,z:s,w:c,d:l,h:u}=v6,[d,f]=[c*r/100,u*r/100],p=(e,n)=>C7([a-c/2+e,o+l/2,s+u-n],t),[m,h]=t9,g=[];for(let t=0;t<m;t++)for(let r=0;r<h;r++){let[a,o,s,l]=[t*c/m,(t+1)*c/m,r*u/h,(r+1)*u/h],[_,v,y]=[p(a,s),p(o,s),p(a,l)],b=[(v[0]-_[0])/(o-a),(v[1]-_[1])/(o-a)],x=[(y[0]-_[0])/(l-s),(y[1]-_[1])/(l-s)],S=[b[0],b[1],x[0],x[1],_[0]-b[0]*a-x[0]*s,_[1]-b[1]*a-x[1]*s],C=.004;g.push(R.jsxs(`g`,{transform:`matrix(${S.join(` `)})`,children:[R.jsx(`clipPath`,{id:`${n}-cell-${t}-${r}`,children:R.jsx(`rect`,{x:a-C,y:s-C,width:o-a+C*2,height:l-s+C*2})}),R.jsx(`image`,{href:e,x:(c-d)/2,y:(u-f)/2,width:d,height:f,preserveAspectRatio:n9[i],clipPath:`url(#${n}-cell-${t}-${r})`})]},`${t}-${r}`))}return g}function i9(e,t){let n=new Set,r=[];return x6(e).forEach((i,a)=>{if(!S6(i.normal,i.points[0],t.eye))return;n.add(i.name);let o=i.points.map(e=>C7(e,t));if(r.push(R.jsx(`polygon`,{"data-face":i.name===`bottom`?`back`:i.name,points:w7(o)},a)),i.name===`bottom`||i.name===`top`){let n=[e.x,e.y,i.points[0][2]],o=i.points.map(e=>C7([n[0]+(e[0]-n[0])*.72,n[1]+(e[1]-n[1])*.72,n[2]],t));r.push(R.jsx(`polygon`,{className:i.name===`bottom`?`driver`:`can`,points:w7(o)},`${a}-inner`))}}),{faces:r,shown:n}}function a9(e,t,n){let[r,i]=C7(e,n),[a,o]=C7([e[0]+n.right[0]*t,e[1]+n.right[1]*t,e[2]+n.right[2]*t],n);return Math.hypot(a-r,o-i)}function o9(e,t,n,r){let{limbs:i,head:a,headRadius:o}=n,s=i.map((t,n)=>{let r=[0,1,2].map(e=>(t.from[e]+t.to[e])/2),i=a9(r,t.radius*2,e),[a,o]=[C7(t.from,e),C7(t.to,e)];return{key:`limb-${n}`,depth:db(r,e).depth,bounds:hb(t),element:R.jsx(`g`,{className:`person`,children:R.jsx(`line`,{className:`limb`,x1:a[0],y1:a[1],x2:o[0],y2:o[1],strokeWidth:i})})}}),[c,l]=C7(a,e),u=a9(a,o,e),d=a9(a,o*1.6,e),f=c>=i.reduce((t,n)=>t+C7(n.from,e)[0]+C7(n.to,e)[0],0)/(i.length*2)?1:-1;return s.push({key:`head`,depth:db(a,e).depth,bounds:gb(a,o),element:R.jsxs(`g`,{className:`person`,children:[R.jsx(`circle`,{cx:c,cy:l,r:u,fill:`url(#${t}-head)`}),r&&R.jsxs(`g`,{className:`zz`,fontSize:d,children:[R.jsx(`text`,{x:c+f*u*1.3,y:l-u*1.1,textAnchor:`middle`,children:`z`}),R.jsx(`text`,{x:c+f*u*2.2,y:l-u*2,textAnchor:`middle`,fontSize:`1.3em`,children:`Z`})]})]})}),s}var[s9,c9,l9]=[r6.width/2,r6.depth,r6.height],u9=[{key:`floor`,corners:[[-s9,0,0],[s9,0,0],[s9,c9,0],[-s9,c9,0]],inside:e=>e[2]>0},{key:`front`,corners:[[-s9,0,0],[-s9,0,l9],[s9,0,l9],[s9,0,0]],inside:e=>e[1]>0},{key:`back`,corners:[[s9,c9,0],[s9,c9,l9],[-s9,c9,l9],[-s9,c9,0]],inside:e=>e[1]<c9},{key:`left`,corners:[[-s9,0,0],[-s9,c9,0],[-s9,c9,l9],[-s9,0,l9]],inside:e=>e[0]>-s9},{key:`right`,corners:[[s9,0,0],[s9,0,l9],[s9,c9,l9],[s9,c9,0]],inside:e=>e[0]<s9}],d9=k.memo(({layout:e,mounts:t,sofa:n,states:r,on:i,listener:a,movable:o,walls:s,screen:c,screenScale:l,screenFit:u})=>{let d=H(),f=k.useId().replace(/:/g,``),{ref:p,view:m,moved:h,reset:g}=b7(o),_=k.useMemo(()=>cb(m),[m]),v=k.useMemo(()=>u6(e,t),[e,t]),y=k.useMemo(()=>{let e=cb(),t=u9.flatMap(t=>t.corners.map(t=>C7(t,e))),n=t.map(e=>e[0]),r=t.map(e=>e[1]);return[Math.min(...n)-10,Math.min(...r)-10,Math.max(...n)-Math.min(...n)+20,Math.max(...r)-Math.min(...r)+20].map(e=>Math.round(e)).join(` `)},[]),b=e=>C7(e,_),x=u9.filter(e=>s||e.key===`floor`).map(e=>e.inside(_.eye)?R.jsx(`polygon`,{className:`wall`,points:w7(e.corners.map(b)),fill:`url(#${f}-${e.key===`floor`?`floor`:`wall`})`},e.key):e.key===`floor`?null:R.jsx(`polyline`,{className:`edge`,points:w7([e.corners[1],e.corners[2]].map(b))},e.key)),S=[];for(let e=-s9+.6;e<s9-.01;e+=.6)S.push([b([e,0,0]),b([e,c9,0])]);for(let e=.6;e<c9-.01;e+=.6)S.push([b([-s9,e,0]),b([s9,e,0])]);let C=[],w=(e,t,n,r,i)=>{let{faces:a,shown:o}=T7(n,_);C.push({key:e,depth:E7(n,_),bounds:mb(n),element:R.jsxs(`g`,{className:`solid ${t}`,...r,children:[a,o.has(`back`)&&i]})})};w(`screen`,`screen`,v6,{"data-on":i},c?r9(c,_,f,l,u):null),_6(n).forEach((e,t)=>w(`sofa-${t}`,`sofa`,e));let ee=a===`asleep`&&n!==`none`;a&&C.push(...o9(_,f,ee?ub(n):lb(),ee));let T=[];for(let[e,n]of Object.entries(v)){let i=r[e]??`unknown`,a=y6(e,t),o=a===`ceiling`,{faces:s,shown:c}=o?i9(n,_):T7(n,_),l=!o&&c.has(`back`)?C6[a].map(([e,t,r],i)=>R.jsx(`polygon`,{className:`driver`,points:w7(w6(n,`back`,e,t,r).map(b))},`driver-${i}`)):null,u=b6.includes(e);if(i===`active`&&(n.z<1.2||o)){let t=w6({...n,z:0,h:0,d:0,yaw:0,pitch:0},`top`,.5,0,.6/n.w,28).map(b);T.push(R.jsx(`polygon`,{points:w7(t),fill:`url(#${f}-pool)`},e))}let[p,m]=[b([n.x,n.y,0]),b([n.x,n.y,n.z])];C.push({key:e,depth:E7(n,_),bounds:u?{...mb(n),min:[mb(n).min[0],mb(n).min[1],0]}:mb(n),element:R.jsxs(`g`,{className:`speaker`,"data-state":i,"data-tip":`${d(`speaker_${e}`)} · ${d(`speaker_${i}`)}`,filter:i===`active`?`url(#${f}-glow)`:void 0,children:[u&&R.jsx(`line`,{className:`stand`,x1:p[0],y1:p[1],x2:m[0],y2:m[1]}),s,l]})})}let te=vb(C.map(e=>({bounds:e.bounds,depth:e.depth,rect:e9(e.bounds,_)})),_.eye).map(e=>C[e]);return R.jsxs(x7,{"data-movable":o,children:[R.jsxs(`svg`,{ref:p,viewBox:y,role:`img`,"aria-label":d(`media_speakers`),style:{"--screen":`url(#${f}-screen)`},children:[R.jsxs(`defs`,{children:[R.jsxs(`linearGradient`,{id:`${f}-wall`,x1:`0`,y1:`0`,x2:`0`,y2:`1`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`#16283a`,stopOpacity:`0.9`}),R.jsx(`stop`,{offset:`1`,stopColor:`#0b1520`,stopOpacity:`0.9`})]}),R.jsxs(`radialGradient`,{id:`${f}-floor`,cx:`0.5`,cy:`0.45`,r:`0.7`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`#14222f`}),R.jsx(`stop`,{offset:`1`,stopColor:`#070c12`})]}),R.jsxs(`radialGradient`,{id:`${f}-pool`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`var(--lit)`,stopOpacity:`0.35`}),R.jsx(`stop`,{offset:`1`,stopColor:`var(--lit)`,stopOpacity:`0`})]}),R.jsxs(`radialGradient`,{id:`${f}-head`,cx:`0.38`,cy:`0.32`,r:`0.75`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`#b4c2d4`}),R.jsx(`stop`,{offset:`1`,stopColor:`#7788a0`})]}),R.jsxs(`linearGradient`,{id:`${f}-screen`,x1:`0`,y1:`0`,x2:`1`,y2:`1`,children:[R.jsx(`stop`,{offset:`0`,stopColor:`#12314a`}),R.jsx(`stop`,{offset:`1`,stopColor:`#05101a`})]}),R.jsxs(`filter`,{id:`${f}-glow`,x:`-60%`,y:`-60%`,width:`220%`,height:`220%`,children:[R.jsx(`feGaussianBlur`,{in:`SourceGraphic`,stdDeviation:`7`,result:`blur`}),R.jsxs(`feMerge`,{children:[R.jsx(`feMergeNode`,{in:`blur`}),R.jsx(`feMergeNode`,{in:`blur`}),R.jsx(`feMergeNode`,{in:`blur`}),R.jsx(`feMergeNode`,{in:`SourceGraphic`})]})]})]}),x,_.eye[2]>0&&S.map(([e,t],n)=>R.jsx(`line`,{className:`grid`,x1:e[0],y1:e[1],x2:t[0],y2:t[1]},n)),T,te.map(e=>R.jsx(`g`,{children:e.element},e.key))]}),h&&R.jsx(`button`,{type:`button`,className:`reset`,"aria-label":d(`media_view_reset`),"data-tip":d(`media_view_reset`),onClick:g,children:R.jsx(B,{icon:`mdi:camera-retake-outline`})})]})});function f9(){return ol(),k.useEffect(()=>{customElements.get(`ha-icon`)&&!wc(`phu`)&&!wc(`si`)&&il()},[]),[`phu`,`si`].filter(e=>!!customElements.get(`ha-icon`)&&wc(e))}function p9(e){return F(t=>Tb(e.players,t.states),void 0)}function m9(e){let t=ao(),n=I(e.volume),r=F(t=>t.entities[e.volume]?.platform,void 0),i=Number(n?.attributes.volume_level),a=n?.attributes.volume_level===void 0||!Number.isFinite(i)?null:i,o=function(e,t){return e===`db`||e!==`percent`&&t===`denonavr`}(e.volumeUnit,r);return{level:a,text:a===null?``:o?`${C_(function(e){return Math.round((e*100-80)*2)/2}(a),t,1)} dB`:`${Math.round(a*100)} %`,muted:n?.attributes.is_volume_muted===!0}}var h9=j.button`
  ${ts}
  ${rs}
  width: 100%;
  display: grid;
  grid-template-columns: ${M(5.2)} minmax(0, 1fr) auto;
  align-items: center;
  gap: ${M(1)};
  padding: ${M(.9)};
  text-align: left;

  .art {
    width: ${M(5.2)};
    height: ${M(5.2)};
    border-radius: ${M(1)};
    background: ${({theme:e})=>e.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2.2)};
    color: ${({theme:e})=>e.colors.media};
  }

  .name {
    font-size: ${M(.9)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .title {
    font-weight: 600;
    font-size: ${M(1.1)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .volume {
    font-size: ${M(.95)};
    font-weight: 600;
    color: ${({theme:e})=>e.colors.media};
    white-space: nowrap;
  }
`,g9=({cinema:e,index:t})=>{let n=f9(),r=H(),i=h8(e.entity,e.options),a=p9(i),o=I(a),s=I(i.main),c=m9(i),l=Sb(s)||Sb(o),u=o&&!i.noArt.includes(a)?Cb(o.attributes):void 0,d=P(),f=u&&u.startsWith(`/`)&&d?.hassUrl?d.hassUrl(u):u,p=C8(o);return R.jsxs(h9,{type:`button`,onClick:()=>wl({kind:`cinema`,index:t}),children:[R.jsx(`span`,{className:`art`,style:f?{backgroundImage:`url("${f}")`}:void 0,children:!f&&R.jsx(B,{icon:S8(p,n)??`mdi:theater`})}),R.jsxs(`span`,{style:{minWidth:0},children:[R.jsx(`div`,{className:`name`,children:e.name||oc(s,i.main)}),R.jsx(`div`,{className:`title`,children:l?o?.attributes.media_title||p||G(d,s):r(`off`)})]}),l&&c.text&&R.jsx(`span`,{className:`volume`,children:c.text})]})},_9=j.div`
  display: grid;
  grid-template-columns: ${M(7)} minmax(0, 1fr);
  gap: ${M(1)};
  align-items: center;

  .art {
    width: ${M(7)};
    height: ${M(7)};
    border-radius: ${M(1.2)};
    background: ${({theme:e})=>e.surface.raised} center / cover no-repeat;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(3)};
    color: ${({theme:e})=>e.colors.media};
  }

  .title {
    font-size: ${M(1.25)};
    font-weight: 600;
  }

  .sub {
    color: ${({theme:e})=>e.text.secondary};
  }

  .transport {
    grid-column: 1 / -1;
    display: flex;
    justify-content: center;
    gap: ${M(1.4)};
  }

  .progress {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: ${M(.6)};
    font-size: ${M(.85)};
    color: ${({theme:e})=>e.text.secondary};
    font-variant-numeric: tabular-nums;
  }

  .bar {
    height: ${M(.35)};
    border-radius: ${M(.2)};
    background: rgba(var(--bmd-ink), 0.1);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: ${({theme:e})=>e.colors.media};
  }
`,v9=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${M(7.4)}, 1fr));
  gap: ${M(.6)};
`,y9=j.button`
  ${ts}
  ${rs}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${M(.4)};
  min-height: ${M(6.4)};
  padding: ${M(.6)};
  font-size: ${M(.92)};
  font-weight: 600;
  text-align: center;

  .glyph {
    font-size: ${M(2)};
    color: ${({theme:e})=>e.text.secondary};
  }

  &[aria-pressed='true'] {
    border-color: ${({theme:e})=>e.colors.media};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.media} 22%, transparent);
  }

  &[aria-pressed='true'] .glyph {
    color: var(--bmd-strong);
  }
`,b9=j(xu)`
  padding: 0 ${M(1.2)};
`,x9=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${M(.5)};
  padding: 0 0 ${M(.8)};

  button {
    padding: ${M(.5)} ${M(.9)};
    border-radius: ${M(1.4)};
    font-size: ${M(.92)};
    font-weight: 600;
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  button[aria-pressed='true'] {
    color: var(--bmd-strong);
    background: color-mix(in srgb, ${({theme:e})=>e.colors.media} 40%, transparent);
  }
`,S9=(e,t,n)=>void L(`media_player`,t,n,{entity_id:e}),C9=({config:e})=>{let t=f9(),n=H(),r=p9(e),i=I(r),a=gp(1e3);if(!r||!i||!Sb(i))return null;let o=bb(i.attributes.supported_features),s=e.noArt.includes(r)?void 0:Cb(i.attributes),c=P(),l=s&&s.startsWith(`/`)&&c?.hassUrl?c.hassUrl(s):s,u=C8(i),d=Eb(i,a);return R.jsxs(_9,{children:[R.jsx(`span`,{className:`art`,style:l?{backgroundImage:`url("${l}")`}:void 0,children:!l&&R.jsx(B,{icon:S8(u,t)??`mdi:play-circle`})}),R.jsxs(`span`,{style:{minWidth:0},children:[R.jsx(`div`,{className:`title`,children:i.attributes.media_title||u||G(c,i)}),R.jsx(`div`,{className:`sub`,children:[i.attributes.media_artist,u].filter(Boolean).join(` · `)})]}),d&&R.jsxs(`div`,{className:`progress`,children:[R.jsx(`span`,{children:e8(d.position)}),R.jsx(`span`,{className:`bar`,children:R.jsx(`span`,{style:{width:`${d.position/d.duration*100}%`}})}),R.jsx(`span`,{children:e8(d.duration)})]}),(o.pause||o.play||o.next||o.previous)&&R.jsxs(`div`,{className:`transport`,children:[o.previous&&R.jsx(Tu,{type:`button`,$size:4,"aria-label":n(`previous`),onClick:()=>S9(r,`media_previous_track`),children:R.jsx(B,{icon:`mdi:skip-previous`})}),R.jsx(Tu,{type:`button`,$size:5,$tint:N.colors.media,"aria-label":n(`play_pause`),onClick:()=>S9(r,`media_play_pause`),children:R.jsx(B,{icon:i.state===`playing`?`mdi:pause`:`mdi:play`})}),o.next&&R.jsx(Tu,{type:`button`,$size:4,"aria-label":n(`next`),onClick:()=>S9(r,`media_next_track`),children:R.jsx(B,{icon:`mdi:skip-next`})})]})]})},w9=({preset:e})=>{let t=f9(),n=I(e.entity),r=l8(e,n),i=e.icon||S8(e.name||e.value,t)||`mdi:play-box-outline`,a=async()=>{for(let t of u8(e,n)){let n=t.domain===`media_player`?{entity_id:e.entity}:void 0;await L(t.domain,t.service,t.data??(t.domain===`media_player`?void 0:{entity_id:e.entity}),n)}};return R.jsxs(y9,{type:`button`,"aria-pressed":r,onClick:()=>void a(),children:[R.jsx(B,{className:`glyph`,icon:i}),e.name||e.value]})},T9=({device:e})=>{let t=I(e.entity),[n,r]=k.useState(!1);if(!t)return null;let i=Sb(t),a=t.attributes.source_list??[],o=e.name||oc(t,e.entity);return R.jsxs(R.Fragment,{children:[R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:i?{color:N.colors.media}:void 0,children:e.icon?R.jsx(B,{icon:e.icon}):R.jsx(B,{entity:t,entityId:e.entity})}),R.jsxs(`span`,{className:`text`,role:e.sources&&i?`button`:void 0,onClick:()=>e.sources&&i&&r(e=>!e),children:[R.jsx(`span`,{className:`name`,children:o}),R.jsx(`span`,{className:`sub`,children:i&&e.sources&&t.attributes.source?`${t.attributes.source} ▾`:G(P(),t)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:i,onChange:t=>S9(e.entity,t?`turn_on`:`turn_off`),label:o})})]}),n&&a.length>0&&R.jsx(x9,{children:a.map(n=>R.jsx(`button`,{type:`button`,"aria-pressed":t.attributes.source===n,onClick:()=>{S9(e.entity,`select_source`,{source:n}),r(!1)},children:n},n))})]})},E9=({entityId:e,name:t,icon:n})=>{let r=I(e);if(!r)return null;let i=r.state===`on`,a=t||oc(r,e);return R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:i?{color:N.colors.media}:void 0,children:n?R.jsx(B,{icon:n}):R.jsx(B,{entity:r,entityId:e})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,children:a})}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:i,onChange:t=>void L(`homeassistant`,t?`turn_on`:`turn_off`,void 0,{entity_id:e}),label:a})})]})},eS=({entityId:e,name:t,icon:n,shownWhile:r})=>{let i=I(e),a=I(r||void 0),[o,s]=k.useState(!1);if(!i||r&&!Sb(a))return null;let c=i.attributes.options??[],l=t||oc(i,e);return R.jsxs(R.Fragment,{children:[R.jsxs(Eu,{role:`button`,onClick:()=>s(e=>!e),style:{cursor:`pointer`},children:[R.jsx(`span`,{className:`icon`,children:n?R.jsx(B,{icon:n}):R.jsx(B,{entity:i,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:l}),R.jsx(`span`,{className:`sub`,children:G(P(),i)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(B,{icon:o?`mdi:chevron-up`:`mdi:chevron-down`})})]}),o&&R.jsx(x9,{children:c.map(t=>R.jsx(`button`,{type:`button`,"aria-pressed":i.state===t,onClick:()=>void L(`select`,`select_option`,{option:t},{entity_id:e}),children:P()?.formatEntityState?.(i,t)??t},t))})]})},tS=({entityId:e,label:t})=>{let n=I(e||void 0);return!n||[`unknown`,`unavailable`,``].includes(n.state)?null:R.jsxs(Eu,{children:[R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`sub`,children:t})}),R.jsx(`span`,{className:`end`,children:G(P(),n)})]})},nS=e=>{let t=e?.trim();return t&&![`unknown`,`unavailable`,`none`].includes(t.toLowerCase())?t:void 0},rS=({config:e})=>{let t=F(t=>JSON.stringify(f8(e.volume,t.entities,t.devices)),`{}`),n=k.useMemo(()=>JSON.parse(t),[t]),r=I(e.volume||void 0),i=I(e.modeEntity||void 0),a=I(n.modeInfo),o=I(n.soundMode),s=I(e.formatEntity||n.format),c=I(e.subOutput||n.subOutput),l=I(e.tvEntity||void 0),u=p9(e),d=I(u),f=F(t=>e.switches.filter(e=>t.states[e.entity]?.state===`off`).flatMap(e=>e.subs).join(` `),``),p=Cg(e.screen===`image`?e.screenImage:``,``);if(!e.layout)return null;let m=r?.attributes??{},h={on:Sb(r),mode:nS(i?.state)??nS(a?.state)??m.sound_mode_raw??m.sound_mode??nS(o?.state),format:nS(s?.state)},g=[...f.split(` `).filter(Boolean),...c?.state===`off`?x3:[]],_=e.tvEntity?Sb(l):h.on,v=e.screen===`art`&&_&&u&&!e.noArt.includes(u)?Cb(d?.attributes??{}):void 0,y=P(),b=v&&v.startsWith(`/`)&&y?.hassUrl?y.hassUrl(v):v,x=_?e.screen===`art`?b:e.screen===`image`?p:void 0:void 0;return R.jsx(iS,{children:R.jsx(d9,{layout:e.layout,mounts:e.mounts,sofa:e.sofa,states:n6(e.layout,h,g),on:_,listener:e.listener?e.sleeps&&!h.on&&!_?`asleep`:`awake`:null,screenScale:e.screenScale,screenFit:e.screenFit,movable:e.roomMovable,walls:e.walls,screen:x||void 0})})},iS=j.div`
  > figure svg {
    height: auto;
  }
`,aS=({index:e})=>{let t=H(),n=wo().media.cinemas[e],r=n?h8(n.entity,n.options):null,i=I(r?.main),a=I(r?.power),o=m9(r??h8(``,{})),s=F(e=>(r?.more??[]).filter(t=>e.states[t.entity]&&(!t.shownWhile||Sb(e.states[t.shownWhile]))).map(e=>e.id).join(` `),``);if(!n||!r)return null;let c=r.more.filter(e=>s.split(` `).includes(e.id)),l=Sb(a)||Sb(i),u=bb((P()?.states[r.volume])?.attributes.supported_features);return R.jsxs(_d,{open:!0,onClose:Tl,title:n.name||oc(i,r.main),leading:R.jsx(B,{icon:`mdi:theater`}),onColor:l?N.colors.media:void 0,trailing:R.jsx(Tu,{type:`button`,$size:3.6,$tint:l?N.colors.media:void 0,"aria-label":t(`power`),onClick:()=>S9(r.power,l?`turn_off`:`turn_on`),children:R.jsx(B,{icon:`mdi:power`})}),children:[R.jsx(C9,{config:r}),l&&o.level!==null&&u.volumeSet&&R.jsxs(R.Fragment,{children:[R.jsxs(id,{children:[t(`volume`),` · `,o.text]}),R.jsx(bd,{value:Math.round(o.level*100),color:N.colors.media,exclusive:!0,ariaLabel:t(`volume`),label:R.jsx(`span`,{role:`button`,onClick:e=>{e.stopPropagation(),S9(r.volume,`volume_mute`,{is_volume_muted:!o.muted})},children:R.jsx(B,{icon:function(e,t){return t?`mdi:volume-off`:e===null||e<.34?`mdi:volume-low`:e<.67?`mdi:volume-medium`:`mdi:volume-high`}(o.level,o.muted)})}),onChange:e=>S9(r.volume,`volume_set`,{volume_level:e/100})})]}),r.presets.length>0&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`cinema_presets`)}),R.jsx(v9,{children:r.presets.map(e=>R.jsx(w9,{preset:e},e.id))})]}),r.layout&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`media_speakers`)}),R.jsx(rS,{config:r})]}),(r.formatEntity||r.modeEntity)&&l&&R.jsxs(b9,{children:[R.jsx(tS,{entityId:r.formatEntity,label:t(`cinema_format`)}),R.jsx(tS,{entityId:r.modeEntity,label:t(`cinema_mode`)})]}),r.devices.length>0&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`cinema_devices`)}),R.jsx(b9,{children:r.devices.map(e=>R.jsx(T9,{device:e},e.id))})]}),(r.switches.length>0||r.night||r.extra.entity)&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:r.switchesTitle||t(`switches`)}),R.jsxs(b9,{children:[r.switches.map(e=>R.jsx(E9,{entityId:e.entity,name:e.name,icon:e.icon},e.id)),r.night&&R.jsx(E9,{entityId:r.night,name:r.nightText,icon:`mdi:weather-night`}),r.extra.entity&&R.jsx(E9,{entityId:r.extra.entity,name:r.extra.name,icon:r.extra.icon})]})]}),c.length>0&&R.jsxs(R.Fragment,{children:[R.jsx(id,{children:t(`cinema_sound`)}),R.jsx(b9,{children:c.map(e=>R.jsx(eS,{entityId:e.entity,name:e.name,icon:e.icon,shownWhile:e.shownWhile},e.id))})]})]})},oS=null,sS=!1,cS=new Set,lS=`__betterWallDashboardMapsReady`;function uS(e,t){return typeof google<`u`&&google.maps?.Map?Promise.resolve(google.maps):oS||=new Promise((n,r)=>{let i=new URLSearchParams({key:e,v:`weekly`,libraries:`geometry`,language:t,callback:lS,loading:`async`});window[lS]=()=>n(google.maps),window.gm_authFailure=()=>{sS=!0,cS.forEach(e=>e()),r(Error(`auth`))};let a=document.createElement(`script`);a.src=`https://maps.googleapis.com/maps/api/js?${i}`,a.async=!0,a.onerror=()=>r(Error(`load`)),document.head.append(a)}).catch(e=>{throw oS=null,e})}var dS=/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/;function fS(e){let t=e.match(dS);return t?{location:{latLng:{latitude:Number(t[1]),longitude:Number(t[2])}}}:{address:e}}var pS=`https://routes.googleapis.com/directions/v2:computeRoutes`,mS=`routes.description,routes.duration,routes.staticDuration,routes.distanceMeters,routes.polyline.encodedPolyline`;function hS(e,t=3){let n=new Set;return e.flat().sort((e,t)=>e.duration-t.duration).filter(e=>{let t=e.description||e.polyline;return!n.has(t)&&(n.add(t),!0)}).slice(0,t)}function gS(e){let t=typeof e==`string`?parseFloat(e):Number(e);return Number.isFinite(t)?t:0}function _S(e){let t=e?.routes;return Array.isArray(t)?t.map(e=>{let t=e;return{description:typeof t.description==`string`?t.description:``,duration:gS(t.duration),staticDuration:gS(t.staticDuration),distanceMeters:Number(t.distanceMeters)||0,polyline:(t.polyline?.encodedPolyline??``).trim()}}).filter(e=>e.polyline&&e.duration>0).sort((e,t)=>e.duration-t.duration):[]}var vS=[{elementType:`geometry`,stylers:[{color:`#1d2126`}]},{elementType:`labels.text.fill`,stylers:[{color:`#8a939c`}]},{elementType:`labels.text.stroke`,stylers:[{color:`#1d2126`}]},{featureType:`administrative`,elementType:`geometry`,stylers:[{visibility:`off`}]},{featureType:`poi`,stylers:[{visibility:`off`}]},{featureType:`transit`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`labels.icon`,stylers:[{visibility:`off`}]},{featureType:`road`,elementType:`geometry`,stylers:[{color:`#2c333b`}]},{featureType:`road.highway`,elementType:`geometry`,stylers:[{color:`#3a434d`}]},{featureType:`water`,elementType:`geometry`,stylers:[{color:`#121820`}]},{featureType:`landscape.natural`,elementType:`geometry`,stylers:[{color:`#1a1f23`}]}],yS=j.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: ${M(1.2)};
  overflow: hidden;
  /* The map's own ground while it loads. */
  background: var(--bmd-map);

  /* Nothing of Google's on top of the map: not the logo, not the
     attribution and terms bar. The owner's decision for a private wall
     tablet -- Google's terms ask for both. */
  .gm-style-cc,
  .gm-style a[href*='maps.google.com'],
  .gm-style a[href*='google.com/maps'] {
    display: none !important;
  }

  /* The one part that gives way on a short screen, so the routes and the
     graph below always fit without the popup scrolling. */
  && {
    flex: 0 1 auto;
    min-height: ${M(10)};
  }
`,bS=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${M(13)}, 1fr));
  gap: ${M(.6)};

  button {
    /* A grid cell may not grow with a long route name. */
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: ${M(.15)};
    padding: ${M(.7)} ${M(1)};
    border-radius: ${M(1)};
    background: ${({theme:e})=>e.surface.raised};
    border: 2px solid transparent;
    text-align: left;
  }

  button[aria-pressed='true'] {
    border-color: ${({theme:e})=>e.colors.temperature};
  }

  .time {
    font-size: ${M(1.5)};
    font-weight: 600;
  }

  /* The whole way where it fits in two lines, cut after that. */
  .via {
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .delay {
    font-size: ${M(.9)};
    color: ${({theme:e})=>e.colors.warm};
  }
`,xS=j.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${M(1)};
  padding: ${M(1)} 0;
`,SS=`#03a9f4`,CS=`#7d8892`,wS=({apiKey:e,origin:t,destination:n})=>{let r=H(),i=ao(),a=k.useRef(null),o=k.useRef(null),s=k.useRef([]),[c,l]=k.useState([]),[u,d]=k.useState(0),[f,p]=k.useState(!1),[m,h]=k.useState(!1),[g,_]=k.useState(!1),v=co();return k.useEffect(()=>{o.current?.setOptions({backgroundColor:v?`#1d2126`:`#e8eaed`,styles:v?vS:[]})},[v]),k.useEffect(()=>function(e){return sS&&e(),cS.add(e),()=>cS.delete(e)}(()=>_(!0)),[]),k.useEffect(()=>{let t=!1;return uS(e,i).then(e=>{t||!a.current||o.current||(o.current=new e.Map(a.current,{disableDefaultUI:!0,clickableIcons:!1,keyboardShortcuts:!1,gestureHandling:`greedy`,backgroundColor:v?`#1d2126`:`#e8eaed`,styles:v?vS:[],center:{lat:0,lng:0},zoom:2}),h(!0))}).catch(()=>!t&&p(!0)),()=>{t=!0}},[e,i]),k.useEffect(()=>{let r=!1,a=t=>fetch(pS,{method:`POST`,headers:{"Content-Type":`application/json`,"X-Goog-Api-Key":e,"X-Goog-FieldMask":mS},body:JSON.stringify(t)}).then(e=>e.json()).then(_S),o=()=>Promise.allSettled(function(e,t,n){let r={origin:fS(e),destination:fS(t),travelMode:`DRIVE`,routingPreference:`TRAFFIC_AWARE`,computeAlternativeRoutes:!0,languageCode:n,units:`METRIC`};return[r,{...r,routeModifiers:{avoidHighways:!0}}]}(t,n,i).map(a)).then(e=>{if(r)return;let t=hS(e.map(e=>e.status===`fulfilled`?e.value:[]));p(t.length===0),l(t)});o();let s=window.setInterval(o,3e5);return()=>{r=!0,window.clearInterval(s)}},[e,t,n,i]),k.useEffect(()=>{let e=o.current;if(!e||!c.length||typeof google>`u`)return;s.current.forEach(e=>e.setMap(null));let t=new google.maps.LatLngBounds,n=e=>({offset:e,icon:{path:google.maps.SymbolPath.CIRCLE,scale:6,fillColor:SS,fillOpacity:1,strokeColor:`#ffffff`,strokeWeight:2}});s.current=c.map((r,i)=>{let a=google.maps.geometry.encoding.decodePath(r.polyline);a.forEach(e=>t.extend(e));let o=i===u;return new google.maps.Polyline({map:e,path:a,strokeColor:o?SS:CS,strokeOpacity:o?1:.7,strokeWeight:o?6:5,zIndex:o?2:1,clickable:!1,icons:o?[n(`0%`),n(`100%`)]:[]})}),e.fitBounds(t,32)},[c,u,m]),f&&!c.length?R.jsx(xS,{children:r(`map_key_error`)}):R.jsxs(R.Fragment,{children:[R.jsx(yS,{ref:a,style:g?{display:`none`}:void 0}),g&&R.jsx(xS,{children:r(`map_blocked`)}),c.length>0&&R.jsx(bS,{children:c.map((e,t)=>{let n=function(e){let t=Math.round((e.duration-e.staticDuration)/60);return t>=3?t:0}(e);return R.jsxs(`button`,{type:`button`,"aria-pressed":t===u,onClick:()=>d(t),children:[R.jsx(`span`,{className:`time`,children:a1(e.duration/60,i)}),e.description&&R.jsxs(`span`,{className:`via`,children:[r(`via`),` `,e.description]}),n>0&&R.jsx(`span`,{className:`delay`,children:r(`traffic_delay`,{minutes:n})})]},e.polyline)})})]})};function TS(e){let t=e.map_url.trim();if(!t)return null;let n=t.match(/src="([^"]+)"/)?.[1]??t;try{let e=new URL(n);if(e.protocol===`https:`&&e.hostname===`www.google.com`&&e.pathname.startsWith(`/maps/embed`))return e.toString()}catch{}return null}var ES=j.button`
  ${ts}
  ${rs}
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${M(1)};
  padding: ${M(1)} ${M(1.2)};
  text-align: left;

  .icon {
    flex: none;
    width: ${M(3.6)};
    height: ${M(3.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.8)};
    color: ${({theme:e})=>e.colors.accent};
    background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 16%, transparent);
  }

  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .name {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .minutes {
    font-size: ${M(1.7)};
    font-weight: 600;
  }

  .graph {
    width: ${M(9)};
    flex: none;
  }
`,eC=j.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: ${M(1.4)};
  overflow: hidden;
  background: ${({theme:e})=>e.surface.base};

  iframe {
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
  }
`,tC=j.p`
  color: ${({theme:e})=>e.text.secondary};
  font-size: ${M(1.05)};
  padding: ${M(2)};
  text-align: center;
`,nC=e=>o1(e?.state,e?.attributes.unit_of_measurement),rC=({travel:e})=>{let t=H(),n=ao(),r=I(e.entity||void 0),i=hp(e.entity||void 0,12);if(!e.entity||!r)return null;let a=nC(r);return R.jsxs(ES,{type:`button`,onClick:()=>wl({kind:`travel`}),children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:car-clock`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e.name||t(`travel_time`)}),R.jsx(`span`,{className:`minutes`,children:a===null?t(`unavailable`):a1(a,n)})]}),R.jsx(`span`,{className:`graph`,children:R.jsx(xd,{points:i,color:N.colors.accent,height:36,current:a})})]})},iC=()=>{let e=H(),t=ao(),n=wo().home.travel,r=I(n.entity||void 0),i=I(n.work_zone||void 0),a=hp(n.entity||void 0,24),o=r?.attributes??{},s=o.origin,c=function(e,t,n){let r=Number(e?.attributes.latitude),i=Number(e?.attributes.longitude);return e&&Number.isFinite(r)&&Number.isFinite(i)?`${r},${i}`:t?.trim()?t.trim():n}(i,n.work_address,o.destination),l=!!(n.maps_api_key&&s&&c),u=l?null:TS(n),d=nC(r);return R.jsxs(_d,{open:!0,onClose:Tl,title:`${n.name||e(`travel_time`)}${d===null?``:` · ${a1(d,t)}`}`,children:[l?R.jsx(wS,{apiKey:n.maps_api_key,origin:s,destination:c}):R.jsx(eC,{children:u?R.jsx(`iframe`,{src:u,title:e(`route`),loading:`lazy`,referrerPolicy:`no-referrer-when-downgrade`,allowFullScreen:!0}):R.jsx(tC,{children:e(`no_map`)})}),R.jsx(xd,{points:a,color:N.colors.accent,height:64,current:d})]})},aC=[],oC=new Set,sC=0,cC=null;function lC(){let e=P();if(!e||cC)return;let t=new Map,n=!1,r=e.connection.subscribeMessage(e=>{e.type===`current`&&t.clear();for(let[n,r]of Object.entries(e.notifications??{}))e.type===`removed`?t.delete(n):t.set(n,r);aC=[...t.values()].sort((e,t)=>t.created_at.localeCompare(e.created_at)),oC.forEach(e=>e())},{type:`persistent_notification/subscribe`});cC=()=>{n=!0,r.then(e=>e()).catch(()=>void 0)},r.catch(()=>{n||(cC=null)})}function uC(){let e=io();return k.useEffect(()=>{if(e)return sC+=1,lC(),()=>{--sC===0&&cC&&(cC(),cC=null)}},[e]),k.useSyncExternalStore(e=>(oC.add(e),()=>oC.delete(e)),()=>aC)}function dC(e){P()?.callService(`persistent_notification`,`dismiss`,{notification_id:e})}var fC=j.div`
  display: flex;
  flex-direction: column;
`,pC=j.input`
  ${({theme:e})=>es(e.surface.base)}
  box-shadow: none;
  width: 100%;
  height: ${M(3.6)};
  border-radius: ${M(1.8)};
  padding: 0 ${M(1.3)};
  font-size: ${M(1.1)};
  outline: none;

  &::placeholder {
    color: ${({theme:e})=>e.text.muted};
  }
`,mC={favorites:(e,t)=>{let n=z(t);return![`automation`,`update`,`person`,`zone`,`sun`,`event`,`device_tracker`,`weather`,`tts`,`stt`,`conversation`,`todo`,`notify`].includes(n)},quick_actions:(e,t)=>ys(t)||bs(t)||z(t)===`lock`},hC=({target:e})=>{let t=H(),[n,r]=k.useState(``),{personal:i,updatePersonal:a,hidden:o,config:s}=Co(),c=i[e],l=s.home[e],u=e===`quick_actions`,d=c.join(`,`)!==l.join(`,`)||u&&!function(e,t){let n=Object.keys(e);return n.length===Object.keys(t).length&&n.every(n=>e[n]===t[n])}(i.quick_action_names,s.home.quick_action_names),f=F(e=>e.entities,{}),p=k.useMemo(()=>{let t=P();if(!t)return[];let r=n.toLowerCase().split(/\s+/).filter(Boolean),i=Object.keys(t.states).filter(n=>{if(!mC[e](t,n)||!rc(n,t,t.states,o))return!1;if(!r.length)return!0;let i=ac(n,t),a=`${t.states[n].attributes.friendly_name??``} ${n} ${i?t.areas[i]?.name:``}`.toLowerCase();return r.every(e=>a.includes(e))}),a=e=>t.states[e].attributes.friendly_name??e;return i.sort((e,t)=>Number(c.includes(t))-Number(c.includes(e))||a(e).localeCompare(a(t))).slice(0,150)},[n,e,o,f]),m=F(e=>c.filter(t=>e.states[t]).join(` `),``).split(` `).filter(Boolean),h=t=>a(n=>{let r=t(n[e]),i=Object.fromEntries(Object.entries(n.quick_action_names).filter(([t])=>e!==`quick_actions`||r.includes(t)));return{...n,[e]:r,quick_action_names:i}}),g=(e,t)=>a(n=>{let r={...n.quick_action_names};return t.trim()?r[e]=t.trim().slice(0,40):delete r[e],{...n,quick_action_names:r}});return R.jsxs(_d,{open:!0,onClose:Tl,title:t(`section_${e}`),trailing:d?R.jsxs(W,{type:`button`,onClick:()=>a(t=>({...t,[e]:[...l],...u?{quick_action_names:{...s.home.quick_action_names}}:{}})),children:[R.jsx(B,{className:`icon`,icon:`mdi:restore`}),t(`reset_to_default`)]}):void 0,children:[m.length>0&&!n&&R.jsxs(R.Fragment,{children:[R.jsx(gC,{children:t(`picker_yours`)}),R.jsx(fC,{children:m.map((e,t)=>R.jsx(vC,{entityId:e,first:t===0,last:t===m.length-1,onMove:t=>h(n=>mf(n,e,t)),onRemove:()=>h(t=>hf(t,e,!1)),name:u?i.quick_action_names[e]??``:void 0,onRename:u?t=>g(e,t):void 0},e))}),R.jsx(gC,{children:t(`picker_add`)})]}),R.jsx(pC,{value:n,placeholder:t(`search`),onChange:e=>r(e.target.value),autoFocus:!1}),R.jsx(fC,{children:p.map(e=>R.jsx(bC,{entityId:e,chosen:c.includes(e),onToggle:t=>h(n=>hf(n,e,t))},e))})]})},gC=j.h3`
  font-size: ${M(1.05)};
  font-weight: 600;
  color: ${({theme:e})=>e.text.secondary};
  margin-bottom: ${M(-.6)};
`,_C=j(Eu)`
  .icon {
    color: ${N.colors.warm};
  }

  .moves {
    flex: none;
    display: flex;
    gap: ${M(.3)};
  }

  .moves button {
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.35)};
    color: ${({theme:e})=>e.text.secondary};
    background: rgba(var(--bmd-ink), 0.06);
  }

  .moves button:disabled {
    opacity: 0.3;
  }
`,vC=({entityId:e,first:t,last:n,onMove:r,onRemove:i,name:a,onRename:o})=>{let s=H(),c=I(e),[l,u]=k.useState(!1),d=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name??``:``},``),f=oc(c,e,[d]),p=e=>{u(!1),e!==null&&e.trim()!==(a??``)&&o?.(e)};return R.jsxs(_C,{children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{entity:c,entityId:e})}),l?R.jsx(yC,{autoFocus:!0,defaultValue:a||f,placeholder:f,maxLength:40,"aria-label":s(`rename`),onFocus:e=>e.currentTarget.select(),onBlur:e=>p(e.currentTarget.value),onKeyDown:e=>{e.key===`Enter`&&e.currentTarget.blur(),e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),p(null))}}):R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:a||f}),(a?[f,d]:[d]).filter(Boolean).length>0&&R.jsx(`span`,{className:`sub`,children:(a?[f,d]:[d]).filter(Boolean).join(` · `)})]}),R.jsxs(`span`,{className:`moves`,children:[o&&!l&&R.jsx(`button`,{type:`button`,"aria-label":s(`rename`),onClick:()=>u(!0),children:R.jsx(B,{icon:`mdi:pencil-outline`})}),R.jsx(`button`,{type:`button`,"aria-label":s(`move_up`),disabled:t,onClick:()=>r(-1),children:R.jsx(B,{icon:`mdi:chevron-up`})}),R.jsx(`button`,{type:`button`,"aria-label":s(`move_down`),disabled:n,onClick:()=>r(1),children:R.jsx(B,{icon:`mdi:chevron-down`})}),R.jsx(`button`,{type:`button`,"aria-label":s(`remove`),onClick:i,children:R.jsx(B,{icon:`mdi:close`})})]})]})},yC=j.input`
  flex: 1;
  min-width: 0;
  height: ${M(3.2)};
  border-radius: ${M(1)};
  padding: 0 ${M(1)};
  font: inherit;
  font-size: ${M(1.1)};
  color: inherit;
  background: rgba(var(--bmd-ink), 0.08);
  border: 1px solid rgba(var(--bmd-ink), 0.16);
  outline: none;
`,bC=({entityId:e,chosen:t,onToggle:n})=>{let r=I(e),i=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name??``:``},``);return R.jsxs(ed,{onClick:()=>n(!t),children:[R.jsx(`span`,{className:`icon`,style:t?{color:N.colors.warm}:void 0,children:R.jsx(B,{entity:r,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:oc(r,e,[i])}),R.jsx(`span`,{className:`sub`,children:[i,G(P(),r)].filter(Boolean).join(` · `)})]}),R.jsx(`span`,{className:`end`,style:{color:t?N.colors.warm:void 0},children:R.jsx(B,{icon:t?`mdi:check-circle`:`mdi:plus-circle-outline`})})]})},xC=j.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${M(1.2)} ${M(.6)};
  padding: ${M(.4)} 0 ${M(1)};

  button {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(.6)};
    font-size: ${M(1)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
  }

  .circle {
    position: relative;
    width: ${M(5.6)};
    height: ${M(5.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2.3)};
    color: ${({theme:e})=>e.text.primary};
    background: ${({theme:e})=>e.surface.icon};
  }

  button[aria-current='page'] {
    color: ${({theme:e})=>e.text.primary};
  }

  button[aria-current='page'] .circle {
    background: color-mix(in srgb, ${({theme:e})=>e.colors.accent} 35%, transparent);
  }

  .dot {
    position: absolute;
    top: ${M(.5)};
    right: ${M(.5)};
    width: ${M(.8)};
    height: ${M(.8)};
    border-radius: 50%;
    background: var(--dot);
  }
`,SC=({pages:e})=>{let t=H(),{page:n}=yl(),r=du(Co().config),{more:i}=vu(e,n);return R.jsx(_d,{open:!0,onClose:Tl,title:t(`more`),children:R.jsx(xC,{children:i.map(e=>R.jsxs(`button`,{type:`button`,"aria-current":e===n?`page`:void 0,onClick:()=>xl(e),children:[R.jsxs(`span`,{className:`circle`,children:[R.jsx(B,{icon:fu[e]}),r[e]&&R.jsx(`span`,{className:`dot`,style:{"--dot":r[e]}})]}),t(`page_${e}`)]},e))})})},CC=()=>{let e=H(),{config:t,hidden:n}=Co(),r=F(e=>{let r=lu(e,t,n),i=t=>au(t,e.states[t]?.state)===!0;return r.sort((e,t)=>Number(i(t))-Number(i(e))).join(`,`)},``),i=r?r.split(`,`):[];return R.jsxs(_d,{open:!0,onClose:Tl,title:e(`chip_openings`),children:[!i.length&&R.jsx(Su,{children:e(`all_closed`)}),R.jsx(fC,{children:i.map(e=>R.jsx(wC,{entityId:e},e))})]})},wC=({entityId:e})=>{let t=I(e),n=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name??``:``},``),r=au(e,t?.state)===!0;return R.jsxs(ed,{onClick:()=>El(e),children:[R.jsx(`span`,{className:`icon`,style:{color:r?N.colors.alert:N.colors.success},children:R.jsx(B,{entity:t,entityId:e})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:oc(t,e,[n])}),R.jsx(`span`,{className:`sub`,children:n})]}),R.jsx(`span`,{className:`end`,style:{color:r?N.colors.alert:void 0},children:G(P(),t)})]})},TC=()=>{let e=H(),t=uC(),n=gp();return R.jsxs(_d,{open:!0,onClose:Tl,title:e(`notifications`),children:[!t.length&&R.jsx(Su,{children:e(`notifications_empty`)}),R.jsx(fC,{children:t.map(t=>R.jsxs(Eu,{style:{alignItems:`flex-start`,padding:`calc(var(--u) * 0.8) 0`},children:[R.jsxs(`span`,{className:`text`,children:[t.title&&R.jsx(`span`,{className:`name`,children:t.title}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:t.message}),R.jsx(`span`,{className:`sub`,style:{color:N.text.muted},children:Td(t.created_at,e,n)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(`button`,{type:`button`,"aria-label":e(`dismiss`),onClick:()=>dC(t.notification_id),children:R.jsx(B,{icon:`mdi:close`})})})]},t.notification_id))})]})},EC=()=>{let e=H(),t=F(e=>Object.keys(e.states).filter(e=>e.startsWith(`person.`)).sort().join(`,`),``),n=P();return R.jsx(_d,{open:!0,onClose:Tl,title:e(`people`),children:R.jsx(fC,{children:(t?t.split(`,`):[]).map(t=>{let r=n?.states[t],i=tf(n,r);return R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:i?{background:`center / cover url("${i}")`}:void 0,children:!i&&R.jsx(B,{icon:`mdi:account`})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,children:r?.attributes.friendly_name})}),R.jsx(`span`,{className:`end`,style:{color:r?.state===`home`?N.colors.success:void 0},children:G(n,r,e)})]},t)})})})},ew=({pages:e})=>{let{sheet:t}=yl();if(!t)return null;switch(t.kind){case`entity`:return R.jsx(Eh,{entityId:t.entityId,onClose:Tl},t.entityId);case`customize`:return R.jsx(s_,{});case`more`:return R.jsx(SC,{pages:e});case`pick`:return R.jsx(hC,{target:t.target});case`weather`:return R.jsx(av,{entityId:t.entityId});case`openings`:return R.jsx(CC,{});case`travel`:return R.jsx(iC,{});case`cover`:return R.jsx(r3,{entityId:t.entityId},t.entityId);case`music`:return R.jsx(h7,{entityId:t.entityId},t.entityId);case`cinema`:return R.jsx(aS,{index:t.index},t.index);case`appliance`:return R.jsx(E2,{entityId:t.entityId},t.entityId);case`notifications`:return R.jsx(TC,{});case`people`:return R.jsx(EC,{})}},tw=j.div`
  position: absolute;
  top: max(${M(.8)}, ${ba(`top`)});
  left: 50%;
  transform: translateX(-50%);
  z-index: 20;
  padding: ${M(.7)} ${M(1.4)};
  border-radius: ${M(2)};
  ${es(`rgba(120, 30, 30, 0.75)`,16)}
  font-size: ${M(1)};
  font-weight: 600;
  white-space: nowrap;
`,nw=()=>{let e=H(),t=io(),[n,r]=k.useState(!1);return k.useEffect(()=>{let e=P()?.connection;if(!t||!e)return;let n,i=()=>{window.clearTimeout(n),n=window.setTimeout(()=>r(!0),2e3)},a=()=>{window.clearTimeout(n),r(!1)};return e.addEventListener(`disconnected`,i),e.addEventListener(`ready`,a),()=>{window.clearTimeout(n),e.removeEventListener(`disconnected`,i),e.removeEventListener(`ready`,a)}},[t]),n?R.jsx(tw,{role:`status`,children:e(`connection_lost`)}):null},rw=!1,iw=new Set;function aw(e){e!==rw&&(rw=e,iw.forEach(e=>e()))}function ow(){return k.useSyncExternalStore(e=>(iw.add(e),()=>iw.delete(e)),()=>rw)}var sw=`dashboard`,cw=new Set;function lw(e){e!==sw&&(sw=e,cw.forEach(e=>e()))}function uw(){return k.useSyncExternalStore(e=>(cw.add(e),()=>cw.delete(e)),()=>sw)}var dw=j.header`
  /* Fixed at the top while the page scrolls under it: drawn from the very
     top of the screen, under Android's status bar, out to the page's edges,
     and fading into the page at its foot. */
  --top: max(${M(1)}, ${ba(`top`)});
  position: sticky;
  top: calc(var(--top) * -1);
  z-index: 5;
  display: grid;
  grid-template-columns: ${M(3.6)} minmax(0, 1fr) ${M(3.6)};
  align-items: center;
  gap: ${M(.6)};
  margin: calc(var(--top) * -1) calc(var(--page-pad, 0px) * -1) calc(${M(-1.2)});
  padding: calc(var(--top) + ${M(.6)}) var(--page-pad, 0px) ${M(1.4)};

  /* The backing: across the whole screen, not only the page's column -- on
     a wide screen a box the column's width showed its edges. The scroller
     clips it sideways. */
  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    top: 0;
    bottom: 0;
    left: -100vmax;
    right: -100vmax;
    pointer-events: none;
    background: linear-gradient(rgba(var(--bmd-fade), 0.94), rgba(var(--bmd-fade), 0.88) 72%, rgba(var(--bmd-fade), 0));
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    mask-image: linear-gradient(#000 calc(100% - ${M(1.4)}), transparent);
    -webkit-mask-image: linear-gradient(#000 calc(100% - ${M(1.4)}), transparent);
  }

  .title {
    text-align: center;
    min-width: 0;
  }

  .eyebrow {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
    margin-bottom: ${M(.2)};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  h1 {
    font-size: ${M(2.1)};
    font-weight: 600;
    letter-spacing: -0.01em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,fw=j.button`
  ${({theme:e})=>es(e.surface.base)}
  ${rs}
  box-shadow: none;
  width: ${M(3.6)};
  height: ${M(3.6)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${M(1.6)};
  color: ${({theme:e})=>e.text.secondary};

  &[aria-pressed='true'] {
    color: #111;
    background: ${({theme:e})=>e.colors.warm};
    border-color: transparent;
  }
`,pw=({title:e,eyebrow:t,onBack:n,editable:r=!1})=>{let i=H(),{editing:a}=yl(),o=ow();return R.jsxs(dw,{children:[n?R.jsx(fw,{type:`button`,"aria-label":i(`back`),onClick:n,children:R.jsx(B,{icon:`mdi:chevron-left`})}):o?R.jsx(fw,{type:`button`,"aria-label":i(`ha_menu`),onClick:()=>lf(),children:R.jsx(B,{icon:`mdi:menu`})}):R.jsx(`span`,{}),R.jsxs(`div`,{className:`title`,children:[t&&R.jsx(`div`,{className:`eyebrow`,children:t}),R.jsx(`h1`,{children:e})]}),r?R.jsx(fw,{type:`button`,"aria-label":i(a?`done`:`edit`),"aria-pressed":a,onClick:()=>Cl(!a),children:R.jsx(B,{icon:a?`mdi:check`:`mdi:pencil-outline`})}):R.jsx(`span`,{})]})},mw=j.div`
  display: flex;
  flex-direction: column;
  gap: ${M(1.8)};
  width: 100%;
  max-width: ${M(52)};
  margin: 0 auto;
`,hw=new Set([`on`,`open`,`opening`,`home`,`unlocked`,`active`,`true`,`detected`,`playing`]),gw={heute:0,today:0,morgen:1,tomorrow:1,übermorgen:2};function _w(e,t=Date.now()){if(!e)return null;let n=e.trim().toLowerCase();if(/^\d{4}-\d{2}-\d{2}/.test(n)){let e=new Date(n.length===10?`${n}T00:00:00`:n);if(Number.isNaN(e.getTime()))return null;let r=new Date(t);r.setHours(0,0,0,0);let i=new Date(e);return i.setHours(0,0,0,0),Math.round((i.getTime()-r.getTime())/864e5)}for(let e of Object.keys(gw).sort((e,t)=>t.length-e.length))if(n.includes(e))return gw[e];let r=/-?\d+/.exec(n);return r?Number(r[0]):null}function vw(e,t,n=Date.now()){if(t===void 0||t===`unavailable`||t===`unknown`)return!1;if(e.when===`always`)return!0;if(e.when===`soon`){let r=_w(t,n);return r!==null&&r>=0&&r<=e.days}return hw.has(t)?!0:t.trim()!==``&&Number.isFinite(Number(t))&&Number(t)>0}var yw={primary:`#03a9f4`,accent:`#ff9800`,red:`#f44336`,pink:`#e91e63`,purple:`#926bc7`,"deep-purple":`#6e41ab`,indigo:`#3f51b5`,blue:`#2196f3`,"light-blue":`#03a9f4`,cyan:`#00bcd4`,teal:`#009688`,green:`#4caf50`,"light-green":`#8bc34a`,lime:`#cddc39`,yellow:`#ffeb3b`,amber:`#ffc107`,orange:`#ff9800`,"deep-orange":`#ff6f22`,brown:`#795548`,grey:`#9e9e9e`,"blue-grey":`#607d8b`,black:`#000000`,white:`#ffffff`},bw=j.div`
  display: flex;
  gap: ${M(.6)};
  overflow-x: auto;
  margin: 0 calc(-1 * var(--page-pad));
  padding: ${M(.1)} var(--page-pad) ${M(.3)};
  scrollbar-width: none;
  overscroll-behavior-x: contain;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    flex: none;
  }

  > :first-child {
    margin-left: auto;
  }

  > :last-child {
    margin-right: auto;
  }
`,xw=j.button`
  ${({theme:e})=>es(e.surface.base)}
  ${rs}
  box-shadow: none;
  display: inline-flex;
  align-items: center;
  gap: ${M(.45)};
  height: ${M(3)};
  padding: 0 ${M(1)} 0 ${M(.5)};
  border-radius: ${M(1.5)};
  font-size: ${M(.98)};
  font-weight: 600;
  white-space: nowrap;

  .chip-icon {
    width: ${M(2.1)};
    height: ${M(2.1)};
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.15)};
    color: var(--chip, ${({theme:e})=>e.text.secondary});
    background: color-mix(in srgb, var(--chip, rgb(var(--bmd-ink))) 18%, transparent);
  }

  .avatars {
    display: inline-flex;
  }

  .avatars img,
  .avatars .initial {
    width: ${M(2.1)};
    height: ${M(2.1)};
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid var(--bmd-ring-chip);
    background: ${({theme:e})=>e.surface.icon};
    font-size: ${M(.85)};
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .avatars > * + * {
    margin-left: ${M(-.7)};
  }

  &[data-off='true'] {
    opacity: 0.4;
  }
`;function Sw(e,t,n,r=rc){let i=0;for(let a in e.states)n(a)&&r(a,e,e.states,t)&&i++;return i}function Cw(e,t,n){let r=e.states,i=``,a=ou(lu(e,t,n).map(e=>({entityId:e,state:r[e]?.state})));for(let t in r)z(t)===`alarm_control_panel`&&!i&&rc(t,e,r,n)&&(i=t);let o=Sw(e,n,e=>z(e)===`light`&&r[e].state===`on`&&!r[e].attributes.entity_id),s=Sw(e,n,e=>z(e)===`media_player`&&r[e].state===`playing`),c=e.user?.is_admin?Sw(e,new Set,e=>z(e)===`update`&&r[e].state===`on`,ic):0,l=Sw(e,n,e=>{let n=_c(r[e]);return n!==null&&n<=t.battery_threshold},ic);return[i,a,o,s,c,l].join(`|`)}var ww=({editing:e,off:t,controls:n})=>{let r=H(),i=F(e=>Object.keys(e.states).filter(e=>e.startsWith(`person.`)).map(t=>`${t}:${e.states[t].state}`).join(`,`),``),a=i?i.split(`,`).map(e=>e.split(`:`)):[],o=a.filter(([,e])=>e===`home`);if(!a.length&&!e)return null;let s=P();return R.jsxs(xw,{type:`button`,"data-off":t,onClick:()=>!e&&wl({kind:`people`}),children:[!o.length&&a.length>0&&R.jsx(`span`,{className:`chip-icon`,children:R.jsx(B,{icon:`mdi:home-export-outline`})}),o.length>0&&R.jsx(`span`,{className:`avatars`,children:o.slice(0,3).map(([e])=>{let t=s?.states[e],n=tf(s,t);return n?R.jsx(`img`,{src:n,alt:``},e):R.jsx(`span`,{className:`initial`,children:(t?.attributes.friendly_name??`?`).charAt(0)},e)})}),o.length?r(`n_home`,{n:o.length}):a.length?r(`nobody_home`):r(`chip_people`),n]})},Tw=({badge:e,editing:t})=>{let n=F(t=>t.states[e.entity],void 0),r=gp();if(!n)return null;let i=vw(e,n.state,r);if(!i&&!t)return null;let a=e.name||(n.attributes.friendly_name??e.entity),o=e.when===`on`?a:`${a} · ${G(P(),n)}`,s=function(e){if(e)return`var(--${e}-color, ${yw[e]??`#9e9e9e`})`}(e.color)??N.colors.accent;return R.jsxs(xw,{type:`button`,"data-off":t&&!i,style:{"--chip":s},onClick:()=>El(e.entity),children:[R.jsx(`span`,{className:`chip-icon`,children:e.icon?R.jsx(B,{icon:e.icon}):R.jsx(B,{entity:n,entityId:e.entity})}),o]})},Ew=()=>{let e=H(),{editing:t}=yl(),{config:n,hidden:r,updateConfig:i}=Co(),a=t&&i!==null,o=i??(()=>void 0),s=oo(),c=uC(),[l,u,d,f,p,m]=F(e=>Cw(e,n,r),``).split(`|`),h=F(e=>l?e.states[l]:void 0,void 0),g={people:{hidden:!1,icon:``,text:``,onClick:()=>void 0},alarm:{hidden:!h,icon:h?.state===`disarmed`?`mdi:shield-off-outline`:`mdi:shield-lock`,color:h?.state===`triggered`?N.colors.alert:h?.state===`disarmed`?void 0:N.colors.success,text:h?G(P(),h):e(`alarm`),onClick:()=>xl(`security`)},openings:{hidden:!Number(u),icon:`mdi:window-open-variant`,color:N.colors.alert,text:e(`n_open`,{n:u}),onClick:()=>wl({kind:`openings`})},lights:{hidden:!Number(d),icon:`mdi:lightbulb-on`,color:N.colors.warm,text:e(`n_lights`,{n:d}),onClick:()=>xl(`rooms`)},media:{hidden:!Number(f),icon:`mdi:music`,color:N.colors.media,text:e(`n_playing`,{n:f}),onClick:()=>xl(`media`)},updates:{hidden:!Number(p)||!s,icon:`mdi:package-up`,color:N.colors.accent,text:e(`n_updates`,{n:p}),onClick:()=>xl(`system`)},batteries:{hidden:!Number(m),icon:`mdi:battery-alert-variant-outline`,color:N.colors.alert,text:e(`n_low`,{n:m}),onClick:()=>xl(`system`)},notifications:{hidden:!c.length,icon:`mdi:bell-badge`,color:N.colors.accent,text:e(`n_notifications`,{n:c.length}),onClick:()=>wl({kind:`notifications`})}},_=n.home.chips,v=(t,n)=>a&&R.jsxs(R.Fragment,{children:[R.jsx(B,{icon:`mdi:chevron-left`,className:`move`}),R.jsx(`span`,{role:`button`,"aria-label":e(n?`unhide`:`hide`),onClick:e=>{e.stopPropagation(),o(e=>({...e,home:{...e.home,hidden_chips:hf(e.home.hidden_chips,t,!n)}}))},children:R.jsx(B,{icon:n?`mdi:eye-off`:`mdi:eye`})})]});return R.jsxs(bw,{"data-editing":a,children:[n.home.status.map(e=>R.jsx(Tw,{badge:e,editing:a},e.entity)),_.map(t=>{let r=n.home.hidden_chips.includes(t);if(r&&!a)return null;let i=()=>o(e=>({...e,home:{...e.home,chips:mf(e.home.chips,t,-1)}}));if(t===`people`)return R.jsx(ww,{editing:a,off:r,controls:v(t,r)},t);let s=g[t];return s.hidden&&!a?null:R.jsxs(xw,{type:`button`,"data-off":a&&(r||s.hidden),style:s.color?{"--chip":s.color}:void 0,onClick:a?i:s.onClick,"aria-label":a?`${e(`chip_${t}`)} – ${e(`move_up`)}`:void 0,children:[R.jsx(`span`,{className:`chip-icon`,children:R.jsx(B,{icon:s.icon})}),a&&s.hidden?e(`chip_${t}`):s.text,v(t,r)]},t)})]})},eT=j.div`
  ${ts}
  position: relative;
  overflow: hidden;
  padding: 0;

  .frame {
    position: relative;
    width: 100%;
  }

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    background: transparent;
  }

  .full {
    position: absolute;
    top: ${M(.6)};
    right: ${M(.6)};
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    color: #fff;
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(6px);
  }
`,tT=`allow-forms allow-popups allow-pointer-lock allow-same-origin allow-scripts allow-modals allow-downloads`,nT=({page:e})=>{let t=H(),n=k.useRef(null);return R.jsxs(eT,{children:[R.jsx(`div`,{className:`frame`,style:{paddingTop:`${e.ratio}%`},children:R.jsx(`iframe`,{ref:n,src:e.url,title:e.name||e.url,loading:`lazy`,sandbox:tT,allow:`fullscreen; autoplay`,allowFullScreen:!0,referrerPolicy:`no-referrer-when-downgrade`})}),document.fullscreenEnabled&&R.jsx(`button`,{type:`button`,className:`full`,"aria-label":t(`fullscreen`),title:t(`fullscreen`),onClick:()=>void n.current?.requestFullscreen?.().catch(()=>void 0),children:R.jsx(B,{icon:`mdi:fullscreen`})})]})};function rT(){let e=wo();return C0(t=>{let n=e.appliances.length?e.appliances.filter(e=>t.states[e]):Object.values(t.entities).filter(e=>e.platform===`homeconnect_ws`&&e.translation_key===`sensor_operation_state`&&!e.hidden).map(e=>e.entity_id).filter(e=>t.states[e]).sort(),r=Object.values(t.entities).filter(e=>Cv(e)&&!e.hidden&&t.states[e.entity_id]).filter(e=>ry(t.states[e.entity_id].attributes.icon)!==null).map(e=>e.entity_id).filter(e=>!n.includes(e)).sort();return[...n,...r]})}var iT=36e5;function aT(e,t,n,r){let i=[];for(let a of e){let e=(r-a.t)/iT*n-t*n;if(e<0){let t=Math.floor(Math.abs(e));(i[t]??=[]).push(a)}else i[0]=[a]}return i.length=Math.ceil(t*n),i}var oT=e=>e.reduce((e,t)=>e+t.v,0)/e.length;function sT(e,t){let n=t.width??500,r=t.height??100,i=t.fill?0:t.lineWidth,a=t.lineWidth,o=n-i*2,s=r-a*4,c=t.smoothing??!0,l=t.now??Date.now(),u=e.filter(e=>Number.isFinite(e.v));if(!u.length)return null;let d=aT(u,t.hours,t.pointsPerHour,l),f=o/(t.hours*t.pointsPerHour-1);f=Number.isFinite(f)?f:o;let p=d.find(Boolean),m=l-t.hours*iT,h=iT/t.pointsPerHour,g=[];for(let e=0;e<d.length;e+=1){let t=f*e+i,n=m+(e+.5)*h,r=d[e];r?(p=r,g.push([t,oT(r),n])):g.push([t,p[p.length-1].v,n])}g.length===1&&g.push([o+i,g[0][1],l]);let _=g.map(([,e])=>e),v=Math.min(..._),y=Math.max(..._),b=(y-v)/s||1,x=g.map(([e,t,n])=>({x:e,y:s-(t-v)/b+a*2,v:t,t:n})),S=(e,t)=>({x:(e.x-t.x)/2+t.x,y:(e.y-t.y)/2+t.y}),C=e=>Math.round(e*100)/100,w=`M${C(x[0].x)},${C(x[0].y)}`,ee=x[0];for(let e of x){let t=c?S(ee,e):e;w+=` ${C(t.x)},${C(t.y)} Q ${C(e.x)},${C(e.y)}`,ee=e}w+=` ${C(ee.x)},${C(ee.y)}`;let T=`${w} L ${C(o-i*2)}, ${r} L ${C(x[0].x)}, ${r} z`,te=c?x.slice(1).map((e,t)=>({...S(x[t],e),v:(x[t].v+e.v)/2,t:(x[t].t+e.t)/2})):x;return{width:n,height:r,line:w,fill:T,points:te,min:v,max:y}}var cT=ya`
  0% { opacity: 0; stroke-dashoffset: 1; }
  25% { opacity: 1; }
  100% { opacity: 1; stroke-dashoffset: 0; }
`,lT=ya`
  0% { opacity: 0; }
  100% { opacity: 0.15; }
`,uT=j.div`
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
    overflow: hidden;
  }

  path {
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .line {
    stroke-dasharray: 1;
    animation: ${cT} 1s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  .fill {
    opacity: 0;
    animation: ${lT} 0.5s cubic-bezier(0.215, 0.61, 0.355, 1) forwards;
  }

  @media (prefers-reduced-motion: reduce) {
    .line {
      animation: none;
      stroke-dasharray: none;
    }

    .fill {
      animation: none;
      opacity: 0.15;
    }
  }
`,dT=k.memo(({samples:e,hours:t,pointsPerHour:n=.5,color:r,lineWidth:i=5})=>{let a=k.useRef(null),[o,s]=k.useState(.25);k.useLayoutEffect(()=>{let e=a.current;if(!e)return;let t=()=>{let{width:t,height:n}=e.getBoundingClientRect();t&&n&&s(Math.round(n/t*1e3)/1e3)};t();let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let c=Math.max(20,500*o),l=k.useMemo(()=>sT(e,{hours:t,pointsPerHour:n,lineWidth:i,fill:!0,height:c}),[e,t,n,i,c]);return R.jsx(uT,{ref:a,children:l&&R.jsxs(`svg`,{viewBox:`0 0 500 ${l.height}`,preserveAspectRatio:`none`,"aria-hidden":`true`,children:[R.jsx(`path`,{className:`fill`,d:l.fill,style:{fill:r}}),R.jsx(`path`,{className:`line`,d:l.line,fill:`none`,style:{stroke:r},strokeWidth:i,pathLength:1})]})})}),fT=j.button`
  ${ts}
  ${rs}
  position: relative;
  width: 100%;
  height: ${M(10.5)};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;

  /* Better Wall Dashboard's sensor tile: its icon in a circle, the name over
     the value, and the day's graph filling the foot, edge to edge. */
  .head {
    display: flex;
    align-items: center;
    gap: ${M(.8)};
    min-width: 0;
    padding: ${M(.9)} ${M(.9)} 0;
  }

  .icon {
    flex: none;
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.45)};
    /* A reading is neither on nor off: its icon plain, unlit. */
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: ${M(.25)};
    min-width: 0;
  }

  .name {
    font-size: ${M(1.1)};
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .value {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .graph {
    flex: 1;
    min-height: ${M(1.5)};
    margin-top: ${M(.4)};
    pointer-events: none;
  }
`,pT=k.memo(({entityId:e,label:t})=>{let n=I(e),r=ao(),i=hp(e),a=F(t=>{let n=ac(e,t);return n?t.areas[n]?.name:void 0},void 0);if(!n)return null;let o=Cd(n.state),s=n.attributes.device_class,c=s===`humidity`,l=c?N.colors.humidity:N.colors.temperature,u=n.attributes.icon||(s===`temperature`?`mdi:thermometer`:c?`mdi:water-percent`:`mdi:chart-line`),d=n.attributes.unit_of_measurement;return R.jsxs(fT,{type:`button`,onClick:()=>El(e),children:[R.jsxs(`span`,{className:`head`,children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:u})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:t??(a||n.attributes.friendly_name)}),R.jsx(`span`,{className:`value`,children:o===null?G(P(),n):`${wd(o,r,1)}${d?` ${d}`:``}`})]})]}),R.jsx(`span`,{className:`graph`,children:R.jsx(dT,{samples:i??[],hours:24,color:l})})]})}),mT=j.button`
  ${ts}
  ${rs}
  position: relative;
  width: 100%;
  container-type: inline-size;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: auto auto;
  column-gap: ${M(1)};
  padding: ${M(1.2)} ${M(1.3)};
  text-align: left;
  overflow: hidden;

  .now-icon {
    grid-row: 1;
    width: ${M(6.4)};
    height: ${M(6.4)};
    margin: ${M(-.6)} 0 ${M(-.4)} ${M(-.5)};
  }

  .now {
    grid-row: 1;
    min-width: 0;
    align-self: center;
  }

  .reading {
    display: flex;
    align-items: baseline;
    gap: ${M(.8)};
  }

  .number {
    font-size: ${M(3)};
    font-weight: 400;
    letter-spacing: -0.02em;
    line-height: 1;
  }

  .range {
    font-size: ${M(1.05)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
  }

  /* The air outside, on the right of now: as large as a reading, not a footnote. */
  .humidity {
    grid-row: 1;
    grid-column: 3;
    align-self: center;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: ${M(.15)};
    padding-left: ${M(.6)};
  }

  .humidity .value {
    display: flex;
    align-items: center;
    gap: ${M(.2)};
    font-size: ${M(1.7)};
    font-weight: 500;
    color: ${({theme:e})=>e.colors.humidity};
    white-space: nowrap;
  }

  .humidity .label {
    font-size: ${M(.85)};
    color: ${({theme:e})=>e.text.secondary};
  }

  /* With room for the facts, humidity is one of them. */
  @container (min-width: 520px) {
    .humidity {
      display: none;
    }
  }

  .condition {
    margin-top: ${M(.35)};
    font-size: ${M(1.05)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Beside now, where the card is wide enough: what the sheet would tell
     first -- feels like, wind, rain today, pressure. */
  .facts {
    grid-row: 1;
    grid-column: 3;
    align-self: center;
    display: none;
    grid-template-columns: repeat(2, auto);
    gap: ${M(.7)} ${M(1.6)};
  }

  @container (min-width: 520px) {
    .facts {
      display: grid;
    }
  }

  .fact {
    display: grid;
    grid-template-columns: auto auto;
    align-items: center;
    column-gap: ${M(.5)};
    white-space: nowrap;
  }

  .fact .icon {
    grid-row: span 2;
    font-size: ${M(1.4)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .fact .label {
    font-size: ${M(.8)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .fact .value {
    font-size: ${M(1)};
    font-weight: 600;
  }

  /* The coming days, under now: the week at a glance -- as many as fit,
     one row; those that would wrap are cut. */
  .hours {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(${M(5)}, 1fr));
    grid-template-rows: auto;
    grid-auto-rows: 0;
    overflow: hidden;
    margin-top: ${M(1)};
    padding-top: ${M(.8)};
    border-top: 1px solid rgba(var(--bmd-ink), 0.07);
  }

  .hour {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: ${M(.1)};
    font-size: ${M(.9)};
  }

  .hour .time {
    color: ${({theme:e})=>e.text.secondary};
  }

  .hour img {
    width: ${M(2.4)};
    height: ${M(2.4)};
  }

  .hour .temp {
    font-weight: 600;
    white-space: nowrap;
  }

  .hour .low {
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
  }

  .hour .rain {
    min-height: 1.2em;
    font-size: ${M(.78)};
    color: ${({theme:e})=>e.colors.temperature};
  }
`,hT=k.memo(({entityId:e,outside:t})=>{let n=H(),r=I(e),i=ao(),a=F(e=>e.states[`sun.sun`]?.state===`below_horizon`,!1),o=F(e=>h0(e.states,t),null),s=F(e=>g0(e.states,t),null),c=d0(e,`daily`);if(!r)return null;let l=o??Cd(r.attributes.temperature),u=s??Cd(r.attributes.humidity),d=c?.[0],f=(c??[]).slice(0,8),p=r.attributes,m=d?.precipitation_probability,h=[u!==null&&{icon:`mdi:water-percent`,label:n(`humidity`),value:`${wd(u,i,0)} %`},typeof p.apparent_temperature==`number`&&{icon:`mdi:thermometer`,label:n(`feels_like`),value:`${wd(p.apparent_temperature,i,0)}°`},typeof p.wind_speed==`number`&&{icon:`mdi:weather-windy`,label:n(`wind`),value:`${wd(p.wind_speed,i,0)} ${p.wind_speed_unit??``}${typeof p.wind_bearing==`number`?` ${h_(p.wind_bearing,i)}`:``}`},typeof m==`number`&&{icon:`mdi:weather-rainy`,label:n(`rain`),value:`${Math.round(m)} %`},typeof p.pressure==`number`&&{icon:`mdi:gauge`,label:n(`pressure`),value:`${wd(p.pressure,i,0)} ${p.pressure_unit??``}`}].filter(e=>!!e);return R.jsxs(mT,{type:`button`,onClick:()=>wl({kind:`weather`,entityId:e}),children:[R.jsx(`img`,{className:`now-icon`,"data-weather":``,src:d_(r.state,a),alt:``}),R.jsxs(`span`,{className:`now`,children:[R.jsxs(`span`,{className:`reading`,children:[R.jsx(`span`,{className:`number`,children:l===null?`–`:`${wd(l,i,1)}°`}),d&&d.temperature!==void 0&&R.jsxs(`span`,{className:`range`,children:[`↑ `,wd(d.temperature,i,0),`°`,d.templow===void 0?``:`  ↓ ${wd(d.templow,i,0)}°`]})]}),R.jsx(`span`,{className:`condition`,style:{display:`block`},children:p_(r.state,i)})]}),u!==null&&R.jsxs(`span`,{className:`humidity`,children:[R.jsxs(`span`,{className:`value`,children:[R.jsx(B,{icon:`mdi:water-percent`}),wd(u,i,0),` %`]}),R.jsx(`span`,{className:`label`,children:n(`humidity`)})]}),h.length>0&&R.jsx(`span`,{className:`facts`,children:h.map(e=>R.jsxs(`span`,{className:`fact`,children:[R.jsx(B,{className:`icon`,icon:e.icon}),R.jsx(`span`,{className:`label`,children:e.label}),R.jsx(`span`,{className:`value`,children:e.value})]},e.icon))}),f.length>=3&&R.jsx(`span`,{className:`hours`,children:f.map((e,t)=>R.jsxs(`span`,{className:`hour`,children:[R.jsx(`span`,{className:`time`,children:t===0?n(`today`):n1(new Date(e.datetime),i)}),R.jsx(`img`,{"data-weather":``,src:d_(e.condition,!1),alt:``}),R.jsxs(`span`,{className:`temp`,children:[e.temperature===void 0?`–`:`${wd(e.temperature,i,0)}°`,e.templow!==void 0&&R.jsxs(`span`,{className:`low`,children:[` `,wd(e.templow,i,0),`°`]})]}),R.jsx(`span`,{className:`rain`,children:e.precipitation_probability?`${e.precipitation_probability}%`:``})]},e.datetime))})]})});function gT(e,t){return e(t<5?`good_night`:t<12?`good_morning`:t<18?`good_afternoon`:`good_evening`)}var _T=j(U)`
  .controls {
    display: flex;
    gap: ${M(.4)};
  }

  .controls button {
    width: ${M(2.8)};
    height: ${M(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.4)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
  }
`,vT=j(bu)`
  &[data-off='true'] > :not(header) {
    opacity: 0.3;
    pointer-events: none;
  }
`,yT=({id:e,title:t,action:n,children:r})=>{let i=H(),{editing:a}=yl(),{config:o,updateConfig:s}=Co(),c=a&&s!==null,l=s??(()=>void 0),u=o.home.hidden_sections.includes(e);if(u&&!c)return null;let d=t??i(`section_${e}`);return R.jsxs(vT,{id:`bmd-${e}`,"data-off":c&&u,"aria-label":d,children:[(d||c||n)&&R.jsxs(_T,{children:[R.jsx(`h2`,{children:d}),c?R.jsxs(`span`,{className:`controls`,children:[R.jsx(`button`,{type:`button`,"aria-label":i(`move_up`),onClick:()=>l(t=>({...t,home:{...t.home,sections:mf(t.home.sections,e,-1)}})),children:R.jsx(B,{icon:`mdi:chevron-up`})}),R.jsx(`button`,{type:`button`,"aria-label":i(`move_down`),onClick:()=>l(t=>({...t,home:{...t.home,sections:mf(t.home.sections,e,1)}})),children:R.jsx(B,{icon:`mdi:chevron-down`})}),R.jsx(`button`,{type:`button`,"aria-label":i(u?`unhide`:`hide`),onClick:()=>l(t=>({...t,home:{...t.home,hidden_sections:hf(t.home.hidden_sections,e,!u)}})),children:R.jsx(B,{icon:u?`mdi:eye-off`:`mdi:eye`})})]}):n]}),r]})},bT=j.div`
  ${Cu}
`,xT=()=>{let{config:e}=Co(),t=F(t=>_0(t.states,e.home.weather),void 0),n=w0(),r=C0(e=>{let r=t?function(e,t){let n=n=>t.find(t=>e[t]?.attributes.device_class===n&&!m0.has(e[t].state));return[n(`temperature`),n(`humidity`)].filter(e=>!!e)}(e.states,n):[];return n.filter(t=>e.states[t]&&!r.includes(t))});return!t&&!r.length?null:R.jsxs(R.Fragment,{children:[t&&R.jsx(hT,{entityId:t,outside:n}),r.length>0&&R.jsx(bT,{children:r.map(e=>R.jsx(pT,{entityId:e},e))})]})},ST=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${M(6.2)}, 1fr));
  gap: ${M(.9)} ${M(.6)};
`,CT=j.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${M(.5)};
  min-width: 0;
  touch-action: manipulation;

  .square {
    ${ts}
    ${rs}
    width: 100%;
    max-width: ${M(6.4)};
    aspect-ratio: 1;
    border-radius: ${M(1.6)};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2)};
    /* Quiet until something is on: a row of colours reads as noise. */
    color: ${({theme:e})=>e.text.primary};
  }

  &[data-on='true'] .square {
    color: var(--tint);
    background-color: color-mix(in srgb, var(--tint) 18%, rgba(var(--bmd-ink), 0.04));
    border-color: color-mix(in srgb, var(--tint) 35%, transparent);
  }

  .label {
    max-width: 100%;
    font-size: ${M(.92)};
    font-weight: 500;
    color: ${({theme:e})=>e.text.secondary};
    text-align: center;
    line-height: 1.2;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`,wT={scene:N.colors.warm,script:N.colors.accent,automation:N.colors.accent,button:N.colors.accent,input_button:N.colors.accent,input_boolean:N.colors.success,switch:N.colors.success,light:N.colors.warm,lock:N.colors.alert,alarm_control_panel:N.colors.alert},TT=({entityId:e,name:t})=>{let n=I(e),{editing:r}=yl(),i=z(e)===`light`?vf(e,n?.attributes):wT[z(e)]??N.colors.accent,a=pf(()=>{if(r)return El(e);ys(e)||bs(e)?of(e):El(e)},()=>El(e)),o=ys(e)&&nc(n);return R.jsxs(CT,{type:`button`,"data-on":o,style:{"--tint":i},...a,children:[R.jsx(`span`,{className:`square`,children:R.jsx(B,{entity:n,entityId:e})}),R.jsx(`span`,{className:`label`,children:t||oc(n,e)})]})},ET=()=>{let e=H(),{personal:t}=Co(),n=C0(e=>t.quick_actions.filter(t=>e.states[t]));return n.length?R.jsx(ST,{children:n.map(e=>R.jsx(TT,{entityId:e,name:t.quick_action_names[e]},e))}):R.jsx(Su,{children:e(`quick_actions_empty`)})},eE=()=>{let e=H(),{personal:t}=Co(),n=C0(e=>t.favorites.filter(t=>e.states[t])),r=F(e=>n.filter(t=>wp(t,e.states[t]?.attributes)).join(` `),``);if(!n.length)return R.jsx(Su,{children:e(`favorites_empty`)});let i=new Set(r.split(` `));return R.jsx(wu,{children:n.map(e=>i.has(e)?R.jsx(th,{entityId:e},e):z(e)===`cover`?R.jsx(w4,{entityId:e},e):R.jsx(bf,{entityId:e,showArea:!0},e))})},tE=({target:e})=>{let t=H();return R.jsx(W,{type:`button`,"aria-label":t(`edit`),title:t(`edit`),onClick:()=>wl({kind:`pick`,target:e}),children:R.jsx(B,{className:`icon`,icon:`mdi:pencil-outline`})})},nE=()=>{let e=H(),t=gp(),{config:n,updateConfig:r}=Co(),{editing:i}=yl(),a=F(e=>e.user?.name?.split(` `)[0]??``,``),o=new Date(t).getHours(),s={glance:R.jsx(yT,{id:`glance`,title:i?void 0:``,action:null,children:R.jsx(xT,{})}),travel:n.home.travel.entity?R.jsx(yT,{id:`travel`,title:i?void 0:``,action:null,children:R.jsx(rC,{travel:n.home.travel})}):null,quick_actions:R.jsx(yT,{id:`quick_actions`,action:R.jsx(tE,{target:`quick_actions`}),children:R.jsx(ET,{})}),favorites:R.jsx(yT,{id:`favorites`,action:null,children:R.jsx(eE,{})}),appliances:R.jsx(rE,{}),web:n.home.web.length?R.jsx(yT,{id:`web`,title:n.home.web.length===1&&n.home.web[0].name?n.home.web[0].name:void 0,children:R.jsx(ad,{children:n.home.web.map((e,t)=>R.jsx(nT,{page:e},`${t}-${e.url}`))})}):null};return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_home`),eyebrow:a?`${gT(e,o)}, ${a}`:gT(e,o),editable:r!==null}),R.jsx(Ew,{}),n.home.sections.map(e=>R.jsx(`div`,{style:{display:`contents`},children:s[e]},e))]})},rE=()=>{let e=rT();return e.length?R.jsx(yT,{id:`appliances`,children:R.jsx(ad,{children:e.map(e=>R.jsx(d2,{entityId:e},e))})}):null},iE=null;function aE(e){let t=Object.keys(e.states).length;if(iE&&iE.entities===e.entities&&iE.devices===e.devices&&iE.ids===t)return iE.index;let n=new Map;for(let t of Object.keys(e.states)){let r=ac(t,e)??``,i=n.get(r);i?i.push(t):n.set(r,[t])}return iE={entities:e.entities,devices:e.devices,ids:t,index:n},n}function oE(e,t,n){let r=sm(e.states,e),i=(aE(e).get(t)??[]).filter(t=>z(t)===`light`&&!r.has(t)&&rc(t,e,e.states,n));return[...am(t,e.states,e).filter(e=>!n.has(e)),...i]}function sE(e,t,n){let r=e.areas[t];if(!r)return``;let i=aE(e).get(t)??[],a=mc(r,`temperature`,e,e.states,i),o=mc(r,`humidity`,e,e.states,i),s=oE(e,t,n),c=s.filter(t=>e.states[t]?.state===`on`).length,l=0,u=0,d=0,f=0;for(let t of i){let r=e.states[t];if(!r||!rc(t,e,e.states,n))continue;let i=z(t);if(i!==`light`){if(i===`media_player`&&r.state===`playing`)u++;else if(Ts(r)&&Es(r))l++;else if(ec(r)&&r.state===`on`)d=1;else if(i===`climate`){let e=r.attributes.hvac_action;(e===`heating`||e===`cooling`)&&f++}}}return[a??``,o??``,c,l,u,d,f,+!!s.length].join(`|`)}function cE(e){let[t,n,r,i,a,o,s,c]=e.split(`|`);return{temperature:t||null,humidity:n||null,lights:Number(r)||0,open:Number(i)||0,playing:Number(a)||0,motion:o===`1`,climate:Number(s)||0,hasLights:c===`1`}}var lE=j.div`
  ${ts}
  ${rs}
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${M(.25)};
  /* All the same height, whatever a room has to say. */
  height: ${M(9.8)};
  padding: ${M(1)};
  min-width: 0;
  cursor: pointer;

  &[data-hidden='true'] {
    opacity: 0.4;
  }

  &[data-lit='true'] {
    --own-sheen: radial-gradient(circle at 0 0, color-mix(in srgb, ${N.colors.warm} 14%, transparent), transparent 130px);
  }

  .icon {
    flex: none;
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.45)};
    background: ${({theme:e})=>e.surface.icon};
    color: ${({theme:e})=>e.text.secondary};
    transition:
      background 0.2s ease,
      color 0.2s ease;
  }

  &[data-lit='true'] .icon {
    color: ${N.colors.warm};
    background: color-mix(in srgb, ${N.colors.warm} 18%, transparent);
  }

  .name {
    margin-top: auto;
    font-size: ${M(1.1)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .line {
    display: flex;
    align-items: center;
    gap: ${M(.4)};
    min-width: 0;
    height: ${M(1.5)};
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
  }

  .line .lit {
    display: inline-flex;
    align-items: center;
    gap: ${M(.15)};
    color: ${N.colors.warm};
  }

  .line .sign {
    display: inline-flex;
    align-items: center;
    gap: ${M(.1)};
    font-size: ${M(1.05)};
  }

  /* The room's lights, a tap away, in the corner. */
  .light {
    position: absolute;
    top: ${M(1)};
    right: ${M(1)};
    width: ${M(3)};
    height: ${M(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.35)};
    color: ${({theme:e})=>e.text.secondary};
    background: rgba(var(--bmd-ink), 0.05);
  }

  .light[aria-pressed='true'] {
    color: ${N.colors.warm};
    background: color-mix(in srgb, ${N.colors.warm} 20%, transparent);
  }

  .edit {
    position: absolute;
    top: ${M(.8)};
    right: ${M(.8)};
    display: flex;
    gap: ${M(.3)};
  }

  .edit button {
    width: ${M(2.6)};
    height: ${M(2.6)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.3)};
    background: rgba(0, 0, 0, 0.35);
    color: ${({theme:e})=>e.text.secondary};
  }
`,uE=j.div`
  ${Cu}
`,dE=({entityId:e})=>{let t=I(e);return!t||t.state===`unavailable`||t.state===`unknown`?null:R.jsx(`span`,{children:G(P(),t)})},fE=k.memo(({areaId:e,order:t})=>{let n=H(),{editing:r}=yl(),{hidden:i,config:a,updateConfig:o}=Co(),s=r&&o!==null,c=o??(()=>void 0),l=F(t=>t.areas[e],void 0),u=F(t=>sE(t,e,i),``);if(!l)return null;let d=cE(u),f=a.rooms.hidden.includes(e),p=()=>{s||(xl(`rooms`),Sl(e))},m=()=>{let t=P();t&&sf(oE(t,e,i),d.lights===0)},h=n=>c(r=>({...r,rooms:{...r.rooms,order:mf(t??r.rooms.order,e,n)}})),g=d.temperature||d.humidity;return R.jsxs(lE,{role:`button`,tabIndex:0,"data-hidden":s&&f,"data-lit":d.lights>0,onClick:p,onKeyDown:e=>e.key===`Enter`&&p(),children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:l.icon||`mdi:texture-box`})}),R.jsx(`span`,{className:`name`,children:l.name}),R.jsxs(`span`,{className:`line`,children:[d.temperature&&R.jsx(dE,{entityId:d.temperature}),d.temperature&&d.humidity&&R.jsx(`span`,{children:`·`}),d.humidity&&R.jsx(dE,{entityId:d.humidity}),d.lights>0&&R.jsxs(R.Fragment,{children:[g&&R.jsx(`span`,{children:`·`}),R.jsxs(`span`,{className:`lit`,children:[R.jsx(B,{icon:`mdi:lightbulb-on`}),` `,d.lights]})]}),d.open>0&&R.jsxs(`span`,{className:`sign`,style:{color:N.colors.alert},children:[R.jsx(B,{icon:`mdi:window-open-variant`}),d.open>1&&d.open]}),d.playing>0&&R.jsx(`span`,{className:`sign`,style:{color:N.colors.media},children:R.jsx(B,{icon:`mdi:music`})}),d.climate>0&&R.jsx(`span`,{className:`sign`,style:{color:N.colors.heat},children:R.jsx(B,{icon:`mdi:fire`})}),d.motion&&R.jsx(`span`,{className:`sign`,style:{color:N.colors.accent},children:R.jsx(B,{icon:`mdi:motion-sensor`})})]}),s?R.jsxs(`span`,{className:`edit`,onClick:e=>e.stopPropagation(),children:[R.jsx(`button`,{type:`button`,"aria-label":n(`move_up`),onClick:()=>h(-1),children:R.jsx(B,{icon:`mdi:chevron-left`})}),R.jsx(`button`,{type:`button`,"aria-label":n(`move_down`),onClick:()=>h(1),children:R.jsx(B,{icon:`mdi:chevron-right`})}),R.jsx(`button`,{type:`button`,"aria-label":n(f?`unhide`:`hide`),onClick:()=>c(t=>({...t,rooms:{...t.rooms,hidden:hf(t.rooms.hidden,e,!f)}})),children:R.jsx(B,{icon:f?`mdi:eye-off`:`mdi:eye`})})]}):d.hasLights&&R.jsx(`button`,{type:`button`,className:`light`,"aria-pressed":d.lights>0,"aria-label":d.lights?n(`all_off`):n(`all_on`),onClick:e=>{e.stopPropagation(),m()},children:R.jsx(B,{icon:d.lights?`mdi:lightbulb-on`:`mdi:lightbulb-outline`})})]})}),pE=j.div`
  ${Cu}
`;function mE(e,t,n,r){if(am(t,e.states,e).some(e=>!n.has(e))||yE(e,t).some(e=>!n.has(e)))return!0;let i=aE(e).get(t)??[];if(i.some(t=>e.entities[t]?.platform===`homeconnect_ws`&&!n.has(t)))return!0;let a=uc(t,e,e.states,n,i),o=sm(e.states,e);return gE.some(t=>(a.get(t)??[]).some(t=>bE(e,t,o,r)))}var hE=new Set([`temperature`,`humidity`]),gE=gs.filter(e=>e!==`media`&&e!==`scenes`&&e!==`sensors`),_E=j.div`
  ${Cu}
`,vE=({entityId:e})=>{let t=H(),n=F(t=>t.states[e]?.attributes.device_class===`humidity`,!1);return R.jsx(pT,{entityId:e,label:t(n?`humidity`:`temperature`)})};function yE(e,t){let n=t?e.areas[t]:void 0;if(!n)return[];let r=aE(e).get(n.area_id);return[mc(n,`temperature`,e,e.states,r),mc(n,`humidity`,e,e.states,r)].filter(e=>!!e)}function bE(e,t,n,r){return e.entities[t]?.platform!==`homeconnect_ws`&&!n.has(t)&&(r||!ms(t,e,e.states))}var xE=()=>{let e=H(),{editing:t}=yl(),{config:n,hidden:r}=Co(),i=k.useMemo(()=>new Set(n.rooms.hidden),[n.rooms.hidden]),a=C0(e=>cc(e,n.rooms.order,i,t).map(e=>e.area_id).filter(i=>t||mE(e,i,r,n.rooms.show_settings))),o=F(e=>e.areas,{}),s=F(e=>e.floors,{}),c=k.useMemo(()=>lc(a.map(e=>o[e]).filter(Boolean),{areas:o,floors:s,entities:{},devices:{}}),[a,o,s]);return a.length?n.rooms.order.length||!c.some(e=>e.floor)?R.jsx(uE,{children:a.map(e=>R.jsx(fE,{areaId:e,order:a},e))}):R.jsx(R.Fragment,{children:c.map(t=>R.jsxs(bu,{children:[R.jsxs(U,{children:[t.floor?.icon&&R.jsx(B,{icon:t.floor.icon}),R.jsx(`h2`,{children:t.floor?.name??e(`no_area`)})]}),R.jsx(uE,{children:t.areas.map(e=>R.jsx(fE,{areaId:e.area_id,order:a},e.area_id))})]},t.floor?.floor_id??`none`))}):R.jsx(Su,{children:e(`rooms_empty`)})},SE={lights:`mdi:lightbulb-group`,switches:`mdi:toggle-switch-variant`,climate:`mdi:thermostat`,covers:`mdi:window-shutter`,media:`mdi:play-circle`,security:`mdi:shield-home`,cameras:`mdi:cctv`,scenes:`mdi:palette`,appliances:`mdi:robot-vacuum`,other:`mdi:dots-grid`,sensors:`mdi:gauge`},CE=({areaId:e,title:t,onBack:n})=>{let r=H(),{editing:i}=yl(),{hidden:a,config:o}=Co(),s=i||o.rooms.show_settings,c=F(t=>e?t.areas[e]:void 0,void 0),l=k.useMemo(()=>i?new Set:a,[i,a]),u=C0(t=>{let n=uc(e,t,t.states,l,e?aE(t).get(e):void 0),r=sm(t.states,t),i=yE(t,e),a=e=>i.includes(e)||hE.has(t.states[e]?.attributes.device_class)&&hs(e,t,t.states)>=2,o=e=>bE(t,e,r,s)&&!a(e);return gE.flatMap(e=>(n.get(e)??[]).filter(o).map(t=>`${e}:${t}`))}),d=rT(),f=C0(t=>d.filter(n=>ac(n,t)===e)),p=C0(t=>am(e,t.states,t).filter(e=>!l.has(e))),m=k.useMemo(()=>{let e=new Map;for(let t of u){let[n,r]=t.split(`:`);e.set(n,[...e.get(n)??[],r])}return e},[u]),h=C0(t=>yE(t,e).filter(e=>!l.has(e))),g=m.get(`lights`)??[],_=F(e=>g.filter(t=>nc(e.states[t])).length,0);return R.jsxs(mw,{children:[R.jsx(pw,{title:t??c?.name??r(`unassigned`),onBack:n}),!u.length&&!f.length&&!p.length&&!h.length&&R.jsx(Su,{children:r(`room_empty`)}),h.length>0&&R.jsx(_E,{children:h.map(e=>R.jsx(vE,{entityId:e},e))}),p.length>0&&R.jsx(pE,{children:p.map(e=>R.jsx(th,{entityId:e,name:p.length===1?c?.name:void 0},e))}),gE.filter(e=>m.has(e)).map(e=>R.jsxs(bu,{children:[R.jsxs(U,{children:[R.jsx(B,{icon:SE[e]}),R.jsx(`h2`,{children:r(e===`appliances`?`appliances`:e)}),e===`lights`&&g.length>1&&R.jsx(W,{type:`button`,$tint:N.colors.warm,onClick:()=>void sf(g,_===0),children:r(_?`all_off`:`all_on`)})]}),R.jsx(pE,{children:(m.get(e)??[]).map(t=>e===`covers`?R.jsx(w4,{entityId:t},t):R.jsx(bf,{entityId:t},t))})]},e)),f.length>0&&R.jsxs(bu,{children:[R.jsxs(U,{children:[R.jsx(B,{icon:`mdi:washing-machine`}),R.jsx(`h2`,{children:r(`appliances`)})]}),R.jsx(ad,{children:f.map(e=>R.jsx(d2,{entityId:e},e))})]})]})},wE=()=>{let e=H(),{room:t}=yl();return k.useEffect(()=>{if(t)return hl(()=>Sl(null))},[t]),t?R.jsx(CE,{areaId:t===`__none__`?null:t,title:t===`__none__`?e(`unassigned`):void 0,onBack:()=>Sl(null)}):R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_rooms`)}),R.jsx(xE,{})]})},TE=()=>{let e=H(),{config:t,hidden:n}=Co(),r=C0(e=>t.climate.entities.length?t.climate.entities.filter(t=>e.states[t]&&z(t)===`climate`):hc(e,e.states,n,e=>z(e.entity_id)===`climate`)),i=C0(e=>t.climate.entities.length?t.climate.entities.filter(t=>e.states[t]&&z(t)!==`climate`):hc(e,e.states,n,e=>[`humidifier`,`water_heater`].includes(z(e.entity_id)))),a=!r.length&&!i.length;return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_climate`)}),a&&R.jsx(Su,{children:e(`climate_empty`)}),r.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`thermostats`)})}),r.map(e=>R.jsx(Cf,{entityId:e},e))]}),i.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`other`)})}),R.jsx(wu,{children:i.map(e=>R.jsx(bf,{entityId:e,showArea:!0},e))})]})]})},EE=({title:e,count:t,children:n})=>R.jsxs(bu,{children:[R.jsxs(U,{children:[R.jsx(`h2`,{children:e}),t&&R.jsx(`span`,{className:`count`,children:t})]}),n]}),eD=()=>{let e=H(),{config:t,hidden:n}=Co(),r=C0(e=>hc(e,e.states,n,e=>z(e.entity_id)===`alarm_control_panel`)),i=C0(e=>{if(t.security.locks.length)return t.security.locks.filter(t=>e.states[t]);let r=new Set(gc(e,e.states,t.intercom.cameras,t.intercom.doors).flatMap(e=>e.doors));return hc(e,e.states,n,e=>z(e.entity_id)===`lock`&&!r.has(e.entity_id))}),a=C0(e=>{let r=lu(e,t,n),i=t=>au(t,e.states[t]?.state)===!0;return[...r.filter(i),...r.filter(e=>!i(e))]}),o=C0(e=>a.filter(t=>au(t,e.states[t]?.state)===!0)).length,s=C0(e=>gc(e,e.states,t.intercom.cameras,t.intercom.doors).flatMap(e=>e.cameras)),c=C0(e=>t.security.cameras.length?t.security.cameras.filter(t=>e.states[t]):hc(e,e.states,n,e=>z(e.entity_id)===`camera`).filter(e=>!s.includes(e)&&!t.intercom.cameras.includes(e))),l=!r.length&&!i.length&&!a.length&&!c.length;return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_security`)}),l&&R.jsx(Su,{children:e(`security_empty`)}),r.map(e=>R.jsx(lp,{entityId:e},e)),i.length>0&&R.jsx(EE,{title:e(`locks`),children:R.jsx(wu,{children:i.map(e=>R.jsx(bf,{entityId:e,showArea:!0},e))})}),a.length>0&&R.jsx(EE,{title:e(`openings`),count:o?e(`n_open`,{n:o}):e(`all_closed`),children:R.jsx(wu,{children:a.map(e=>R.jsx(bf,{entityId:e,showArea:!0},e))})}),c.length>0&&R.jsx(EE,{title:e(`cameras`),children:c.map(e=>R.jsx(dp,{entityId:e},e))})]})},tD=new Set([`off`,`standby`,`unavailable`,`unknown`]),nD=()=>{let e=H(),{config:t,hidden:n}=Co(),r=t.media.cinemas,i=F(e=>t.media.music_assistant&&e.states[t.media.music_assistant]?t.media.music_assistant:function(e,t){return f3(e,t).filter(t=>!u3(e,t))}(e.states,t=>e.entities[t]?.platform)[0],void 0),a=k.useMemo(()=>{let e=new Set;for(let t of r)for(let n of h8(t.entity,t.options).players)e.add(n);return e},[r]),o=C0(e=>(t.media.players.length?t.media.players.filter(t=>e.states[t]&&!n.has(t)):hc(e,e.states,n,e=>z(e.entity_id)===`media_player`).filter(t=>e.entities[t]?.platform!==i3)).filter(e=>!a.has(e))),s=C0(e=>{let t=o.filter(t=>e.states[t]&&!tD.has(e.states[t].state)&&!tc(e.states[t]));return[...t.filter(t=>e.states[t].state===`playing`),...t.filter(t=>e.states[t].state!==`playing`)]}),c=o.filter(e=>!s.includes(e));return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_media`)}),!o.length&&!r.length&&!i&&R.jsx(Su,{children:e(`media_empty`)}),r.map((e,t)=>R.jsx(g9,{cinema:e,index:t},`${e.entity}-${t}`)),i&&R.jsx(_7,{entityId:i}),s.map(e=>R.jsx(op,{entityId:e},e)),c.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`off`)})}),R.jsx(wu,{children:c.map(e=>R.jsx(bf,{entityId:e,showArea:!0},e))})]})]})},rD=ya`
  to { transform: rotate(360deg); }
`,iD=j.div`
  ${ts}
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  padding: 0;
  background-color: rgba(0, 0, 0, 0.45);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .placeholder {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${M(.6)};
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .placeholder .big {
    font-size: ${M(3)};
  }

  .label,
  .live {
    position: absolute;
    bottom: ${M(.8)};
    display: inline-flex;
    align-items: center;
    gap: ${M(.4)};
    padding: ${M(.35)} ${M(.8)};
    border-radius: ${M(1)};
    background: rgba(0, 0, 0, 0.55);
    font-size: ${M(.95)};
    font-weight: 600;
  }

  .label {
    left: ${M(.8)};
  }

  .live {
    top: ${M(.8)};
    bottom: auto;
    left: ${M(.8)};
    color: #fff;
    background: ${({theme:e})=>e.colors.alert};
  }

  /* Inside the picture, where the thumb already is. */
  .corner {
    position: absolute;
    right: ${M(.8)};
    bottom: ${M(.8)};
    width: ${M(4.2)};
    height: ${M(4.2)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(2)};
    color: #fff;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }

  .waking {
    position: absolute;
    right: ${M(1.2)};
    bottom: ${M(1.2)};
    font-size: ${M(2.2)};
    color: #fff;
  }

  .waking > * {
    animation: ${rD} 1s linear infinite;
  }
`,aD=e=>e&&void L(`button`,`press`,void 0,{entity_id:e}),oD=({entities:e})=>{let t=H(),n=I(e.camera),r=I(e.preview),i=gp(2e3),a=n?.state===`streaming`,o=!a&&X(r?.state,i,n?.last_changed),s=!!e.preview&&r?.state!==`unavailable`,c=Cy(n?.attributes.entity_picture),l=P(),u=tf(l,n),d=a&&c?l?.hassUrl?l.hassUrl(c):c:u;return R.jsxs(iD,{role:`button`,tabIndex:0,"aria-label":t(`intercom_live_view`),onClick:()=>!a&&!o&&s&&aD(e.preview),children:[d?R.jsx(`img`,{src:d,alt:``}):R.jsxs(`span`,{className:`placeholder`,children:[R.jsx(B,{className:`big`,icon:`mdi:cctv`}),t(`intercom_no_picture`)]}),a&&R.jsx(`span`,{className:`live`,children:t(`intercom_live`)}),R.jsxs(`span`,{className:`label`,children:[R.jsx(B,{icon:`mdi:doorbell-video`}),oc(n,e.camera)]}),a&&e.videoSource&&R.jsx(`button`,{type:`button`,className:`corner`,"aria-label":t(`intercom_next_camera`),onClick:t=>{t.stopPropagation(),aD(e.videoSource)},children:R.jsx(B,{icon:`mdi:camera-switch`})}),o&&R.jsx(`span`,{className:`waking`,role:`status`,"aria-label":t(`intercom_waking`),children:R.jsx(B,{icon:`mdi:loading`})}),!a&&!o&&s&&R.jsx(`span`,{className:`corner`,"aria-hidden":`true`,children:R.jsx(B,{icon:`mdi:play`})})]})},sD=({entityId:e})=>{let t=H(),n=I(e),[r,i]=k.useState(!1),[a,o]=k.useState(0);k.useEffect(()=>{if(r)return;let e=window.setInterval(()=>document.visibilityState===`visible`&&o(e=>e+1),5e3);return()=>window.clearInterval(e)},[r]);let s=P(),c=tf(s,n),l=r?Cy(n?.attributes.entity_picture):void 0,u=tc(n)?void 0:l?s?.hassUrl?s.hassUrl(l):l:c&&`${c}${c.includes(`?`)?`&`:`?`}t=${a}`;return R.jsxs(iD,{role:`button`,tabIndex:0,"aria-label":t(`intercom_live_view`),onClick:()=>i(e=>!e),children:[u?R.jsx(`img`,{src:u,alt:``}):R.jsx(`span`,{className:`placeholder`,children:R.jsx(B,{className:`big`,icon:`mdi:cctv-off`})}),r&&R.jsx(`span`,{className:`live`,children:t(`intercom_live`)}),R.jsxs(`span`,{className:`label`,children:[R.jsx(B,{icon:`mdi:cctv`}),oc(n,e)]}),!r&&R.jsx(`span`,{className:`corner`,"aria-hidden":`true`,children:R.jsx(B,{icon:`mdi:play`})})]})};function cD(e){let t=F(t=>JSON.stringify(Sy(e,t.entities)),`null`);return JSON.parse(t)}var lD=k.memo(({entityId:e})=>{let t=cD(e);return t?R.jsx(oD,{entities:t}):R.jsx(sD,{entityId:e})}),uD=j(xu)`
  padding: 0 ${M(1.2)};
`,dD=({entities:e})=>{let t=H(),n=I(e.dnd);if(!n)return null;let r=n.state===`on`;return R.jsx(uD,{children:R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:r?{color:`#ff4d4d`}:void 0,children:R.jsx(B,{icon:r?`mdi:bell-off`:`mdi:bell-outline`})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,children:t(`intercom_dnd`)})}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:r,onChange:t=>void L(`switch`,t?`turn_on`:`turn_off`,void 0,{entity_id:e.dnd}),label:t(`intercom_dnd`)})})]})})},fD=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${M(12)}, 1fr));
  gap: ${M(.7)};

  > button {
    min-height: ${M(4.4)};
    font-size: ${M(1.15)};
  }
`,pD=j.span`
  display: inline-flex;
  align-items: center;
  gap: ${M(.4)};
  font-size: ${M(.98)};
  color: ${({theme:e})=>e.text.secondary};

  &[data-recent='true'] {
    color: ${({theme:e})=>e.colors.alert};
    font-weight: 600;
  }
`,mD=({eventId:e})=>{let t=I(e),n=H(),r=gp(15e3),i=t&&Number.isFinite(Date.parse(t.state))?t.state:null,a=i!==null&&r-Date.parse(i)<3e5;return R.jsxs(pD,{"data-recent":a,children:[R.jsx(B,{icon:a?`mdi:bell-ring`:`mdi:bell-outline`}),n(`last_ring`),`: `,Td(i,n,r)]})},hD=({doorbell:e})=>R.jsxs(bu,{children:[(e.name||e.event)&&R.jsxs(U,{children:[R.jsx(`h2`,{children:e.name}),e.event&&R.jsx(mD,{eventId:e.event})]}),e.cameras.map(e=>R.jsx(lD,{entityId:e},e)),e.doors.length>0&&R.jsx(fD,{children:e.doors.map(e=>R.jsx(fp,{entityId:e},e))}),e.cameras[0]&&R.jsx(gD,{cameraId:e.cameras[0]})]}),gD=({cameraId:e})=>{let t=cD(e);return t?R.jsx(dD,{entities:t}):null},_D=()=>{let e=H(),{config:t}=Co(),n=F(e=>JSON.stringify(gc(e,e.states,t.intercom.cameras,t.intercom.doors)),`[]`),r=JSON.parse(n);return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_intercom`)}),!r.length&&R.jsx(Su,{children:e(`intercom_empty`)}),r.map(e=>R.jsx(hD,{doorbell:e},e.key))]})},vD=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${M(9.5)}, 1fr));
  gap: ${M(.8)};
`,yD=j.button`
  ${ts}
  ${rs}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${M(.5)};
  min-width: 0;
  min-height: ${M(10.5)};
  padding: ${M(1)} ${M(.6)};

  .ring {
    position: relative;
    width: ${M(6.2)};
    height: ${M(6.2)};
  }

  .ring svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }

  .ring .track {
    stroke: rgba(var(--bmd-ink), 0.08);
  }

  .ring .fill {
    stroke: var(--level);
    transition:
      stroke-dashoffset 0.6s ease,
      stroke 0.3s ease;
  }

  .value {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${M(1.25)};
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .value small {
    font-size: ${M(.75)};
    font-weight: 600;
    color: ${({theme:e})=>e.text.secondary};
    margin-left: 1px;
  }

  /* A figure without a ring: as tall as one, so the row stays even. */
  .figure {
    width: ${M(6.2)};
    height: ${M(6.2)};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: ${M(.3)};
  }

  .figure .icon {
    font-size: ${M(1.6)};
    color: var(--level);
  }

  .figure .number {
    font-size: ${M(1.35)};
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }

  .label {
    max-width: 100%;
    font-size: ${M(.92)};
    color: ${({theme:e})=>e.text.secondary};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`,bD={processor_use:{label:`stat_cpu`,icon:`mdi:cpu-64-bit`,max:100,warn:[70,90]},memory_use_percent:{label:`stat_memory`,icon:`mdi:memory`,max:100,warn:[75,90]},disk_use_percent:{label:`stat_disk`,icon:`mdi:harddisk`,max:100,warn:[80,92]},swap_use_percent:{label:`stat_swap`,icon:`mdi:harddisk`,max:100,warn:[50,80]},processor_temperature:{label:`stat_cpu_temperature`,icon:`mdi:thermometer`,warn:[70,82]},load_15m:{label:`stat_load`,icon:`mdi:gauge`,warn:[3,6]},load_5m:{label:`stat_load`,icon:`mdi:gauge`,warn:[3,6]},load_1m:{label:`stat_load`,icon:`mdi:gauge`,warn:[3,6]}},xD=(e,[t,n])=>e>=n?N.colors.alert:e>=t?N.colors.warm:N.colors.success,SD=26,CD=2*Math.PI*SD,wD=k.memo(({entityId:e})=>{let t=H(),n=ao(),r=I(e),i=F(t=>t.entities[e]?.translation_key??``,``);if(!r)return null;let a=r.attributes.unit_of_measurement??``,o=Number(r.state),s=Number.isFinite(o),c=bD[i]??{label:`stat_cpu`,icon:r.attributes.icon||`mdi:chart-donut`,max:a===`%`?100:void 0,warn:[80,92]},l=bD[i]?t(c.label):r.attributes.friendly_name??e,u=s?xD(o,c.warn):N.text.muted,d=s?C_(o,n,s&&Math.abs(o)<10&&!Number.isInteger(o)?1:0):`–`;return R.jsxs(yD,{type:`button`,style:{"--level":u},onClick:()=>El(e),children:[c.max?R.jsxs(`span`,{className:`ring`,children:[R.jsxs(`svg`,{viewBox:`0 0 64 64`,"aria-hidden":`true`,children:[R.jsx(`circle`,{className:`track`,cx:`32`,cy:`32`,r:SD,fill:`none`,strokeWidth:`6`}),R.jsx(`circle`,{className:`fill`,cx:`32`,cy:`32`,r:SD,fill:`none`,strokeWidth:`6`,strokeLinecap:`round`,strokeDasharray:CD,strokeDashoffset:CD*(1-Math.min(1,Math.max(0,s?o/c.max:0)))})]}),R.jsxs(`span`,{className:`value`,children:[d,R.jsx(`small`,{children:a})]})]}):R.jsxs(`span`,{className:`figure`,children:[R.jsx(B,{className:`icon`,icon:c.icon}),R.jsxs(`span`,{className:`number`,children:[d,a&&` ${a}`]})]}),R.jsx(`span`,{className:`label`,children:l})]})}),TD=({ids:e})=>R.jsx(vD,{children:e.map(e=>R.jsx(wD,{entityId:e},e))}),ED=null,eO=e=>{ED=e},tO=()=>ED;function nO(){if(!ED)return null;try{return new URL(ED).searchParams.get(`v`)}catch{return null}}function rO(){let e=io(),[t,n]=k.useState({version:null,stale:!1});return k.useEffect(()=>{let t=P();if(!e||!t)return;let r=!1;return t.callWS({type:`better_mobile_dashboard/version`}).then(e=>{let t=nO();r||n({version:e.version,stale:!!(t&&e.app!==`missing`&&e.app!==t)})}).catch(()=>void 0),()=>{r=!0}},[e]),t}async function iO(){let e=tO(),t=e?new URL(`.`,e).pathname:`/better_mobile_dashboard/`;try{if(`caches`in window)for(let e of await caches.keys()){let n=await caches.open(e);for(let e of await n.keys()){let r=new URL(e.url).pathname,i=!/\.[a-z0-9]+$/i.test(r);(r.startsWith(t)||i)&&await n.delete(e)}}await(await navigator.serviceWorker?.getRegistration())?.update()}catch{}window.location.reload()}var aO=`better-mobile-dashboard:start-here`;function oO(){try{return window.localStorage.getItem(aO)===`1`}catch{return!1}}var sO=j(xu)`
  padding: ${M(.2)} ${M(1.2)};
`,cO=j.span`
  font-weight: 600;
  color: var(--level);
`,lO=({entityId:e})=>{let t=I(e),n=H();if(!t)return null;let r=!!t.attributes.in_progress,i=t.attributes.title||t.attributes.friendly_name;return R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,children:t.attributes.entity_picture?R.jsx(`img`,{src:tf(P(),t),alt:``,style:{width:`70%`,height:`70%`}}):R.jsx(B,{icon:`mdi:package-up`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:i}),R.jsxs(`span`,{className:`sub`,children:[String(t.attributes.installed_version??``),` → `,String(t.attributes.latest_version??``)]})]}),R.jsx(`span`,{className:`end`,children:R.jsx(W,{type:`button`,$tint:N.colors.accent,disabled:r,onClick:()=>void L(`update`,`install`,void 0,{entity_id:e}),children:n(r?`installing`:`install`)})})]})},uO=({entityId:e,threshold:t})=>{let n=I(e);if(!n)return null;let r=_c(n),i=r===null?N.text.secondary:r<=t?N.colors.alert:r<=t*2?N.colors.warm:N.colors.success;return R.jsxs(ed,{onClick:()=>El(e),children:[R.jsx(`span`,{className:`icon`,style:{color:i},children:R.jsx(B,{entity:n,entityId:e})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,children:n.attributes.friendly_name})}),R.jsx(`span`,{className:`end`,children:R.jsx(cO,{style:{"--level":i},children:G(P(),n)})})]})},dO=({entityId:e})=>{let t=I(e),n=H();if(!t)return null;let r=t.state===`on`;return R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,style:r?{color:N.colors.warm}:void 0,children:R.jsx(B,{icon:`mdi:zigbee`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:n(`zigbee_join`)}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:n(r?`zigbee_join_open`:`zigbee_join_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:r,onChange:t=>void L(`switch`,t?`turn_on`:`turn_off`,void 0,{entity_id:e}),label:n(`zigbee_join`)})})]})};function fO(){let[e,t]=k.useState(null);return k.useEffect(()=>{let e=!1;return so({type:`better_mobile_dashboard/start_page`}).then(n=>!e&&t(n.enabled)).catch(()=>void 0),()=>{e=!0}},[]),[e,e=>{t(e),so({type:`better_mobile_dashboard/start_page`,enable:e}).then(e=>t(e.enabled)).catch(()=>void 0)}]}var pO=()=>{let e=H(),t=oo(),{config:n,hidden:r}=Co(),i=rO(),a=uC(),o=gp(),[s,c]=fO(),[l,u]=k.useState(oO),[d,f]=k.useState(!1),p=F(e=>e.user?.name??``,``),m=C0(e=>e.user?.is_admin?hc(e,e.states,new Set,e=>z(e.entity_id)===`update`&&e.state===`on`,ic):[]),h=C0(e=>{let t=hc(e,e.states,r,e=>_c(e)!==null,ic),i=t=>_c(e.states[t])??100;return t.filter(e=>i(e)<=n.battery_threshold).sort((e,t)=>i(e)-i(t))}),g=C0(e=>e.user?.is_admin?n.system.stats.length?n.system.stats.filter(t=>e.states[t]):vc(e,e.states):[]),_=C0(e=>e.user?.is_admin?n.system.zigbee.length?n.system.zigbee.filter(t=>e.states[t]):function(e){return Object.keys(e.states).filter(e=>e.startsWith(`switch.`)&&e.endsWith(`permit_join`)).sort()}(e):[]);return k.useEffect(()=>{if(!d)return;let e=window.setTimeout(()=>f(!1),3e3);return()=>window.clearTimeout(e)},[d]),R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_system`),eyebrow:p}),a.length>0&&R.jsxs(bu,{children:[R.jsxs(U,{children:[R.jsx(`h2`,{children:e(`notifications`)}),R.jsx(W,{type:`button`,onClick:()=>a.forEach(e=>dC(e.notification_id)),children:e(`dismiss_all`)})]}),R.jsx(sO,{children:a.map(t=>R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:bell-outline`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:t.title||t.message}),R.jsx(`span`,{className:`sub`,children:t.title?t.message:Td(t.created_at,e,o)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(`button`,{type:`button`,"aria-label":e(`dismiss`),onClick:()=>dC(t.notification_id),children:R.jsx(B,{icon:`mdi:close`})})})]},t.notification_id))})]}),t&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`updates`)})}),m.length?R.jsx(sO,{children:m.map(e=>R.jsx(lO,{entityId:e},e))}):R.jsx(Su,{children:e(`up_to_date`)})]}),R.jsxs(bu,{children:[R.jsxs(U,{children:[R.jsx(`h2`,{children:e(`batteries`)}),R.jsxs(`span`,{className:`count`,children:[`≤ `,n.battery_threshold,`%`]})]}),h.length?R.jsx(sO,{children:h.map(e=>R.jsx(uO,{entityId:e,threshold:n.battery_threshold},e))}):R.jsx(Su,{children:e(`batteries_ok`)})]}),g.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`system_stats`)})}),R.jsx(TD,{ids:g})]}),_.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`zigbee`)})}),R.jsx(sO,{children:_.map(e=>R.jsx(dO,{entityId:e},e))})]}),R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`app`)})}),R.jsxs(sO,{children:[R.jsxs(ed,{onClick:()=>wl({kind:`customize`}),children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:tune-variant`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e(`customize`)}),R.jsx(`span`,{className:`sub`,children:e(`customize_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(B,{icon:`mdi:chevron-right`})})]}),R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:cellphone-arrow-down`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e(`start_here`)}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:e(s?`start_here_overridden`:`start_here_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:l,onChange:e=>u(function(e){try{return e?window.localStorage.setItem(aO,`1`):window.localStorage.removeItem(aO),e}catch{return!1}}(e)),label:e(`start_here`)})})]}),s!==null&&R.jsxs(Eu,{children:[R.jsx(`span`,{className:`icon`,children:R.jsx(B,{icon:`mdi:home-import-outline`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:e(`start_page`)}),R.jsx(`span`,{className:`sub`,style:{whiteSpace:`normal`},children:e(`start_page_hint`)})]}),R.jsx(`span`,{className:`end`,children:R.jsx(td,{checked:s,onChange:c,label:e(`start_page`)})})]}),R.jsxs(ed,{onClick:()=>void iO(),children:[R.jsx(`span`,{className:`icon`,style:i.stale?{color:N.colors.accent}:void 0,children:R.jsx(B,{icon:`mdi:refresh`})}),R.jsxs(`span`,{className:`text`,children:[R.jsx(`span`,{className:`name`,children:i.stale?e(`update_ready`):e(`reload`)}),R.jsxs(`span`,{className:`sub`,children:[e(`reload_hint`),i.version?` · ${e(`version`)} ${i.version}`:``]})]})]}),t&&R.jsxs(ed,{onClick:()=>{if(!d)return f(!0);f(!1),L(`homeassistant`,`restart`)},children:[R.jsx(`span`,{className:`icon`,style:{color:N.colors.alert},children:R.jsx(B,{icon:`mdi:restart`})}),R.jsx(`span`,{className:`text`,children:R.jsx(`span`,{className:`name`,style:d?{color:N.colors.alert}:void 0,children:e(d?`restart_confirm`:`restart_ha`)})})]})]})]})]})},mO=e=>!!e&&/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e);function hO(e){let t={};return e.stat_cost&&(t.statCost=e.stat_cost),mO(e.entity_energy_price)&&(t.entity=e.entity_energy_price),typeof e.number_energy_price==`number`&&Number.isFinite(e.number_energy_price)&&(t.number=e.number_energy_price),Object.keys(t).length?t:null}function gO(e){let t={power:[],energy:[],water:[],devices:[],prices:{}},n=(e,n,r)=>{if(!mO(n)||e.includes(n))return;e.push(n);let i=r&&hO(r);i&&(t.prices[n]=i)};for(let r of e?.energy_sources??[])if(r.type===`grid`){n(t.energy,r.stat_energy_from,r),mO(r.stat_rate)&&!t.power.includes(r.stat_rate)&&t.power.push(r.stat_rate);for(let e of r.flow_from??[])n(t.energy,e.stat_energy_from,e),mO(e.stat_rate)&&!t.power.includes(e.stat_rate)&&t.power.push(e.stat_rate)}else r.type===`solar`?(n(t.energy,r.stat_energy_from),mO(r.stat_rate)&&t.power.push(r.stat_rate)):r.type===`water`&&n(t.water,r.stat_energy_from,r);for(let n of e?.device_consumption??[])mO(n.stat_consumption)&&t.devices.push(n.stat_consumption);return t}function _O(e,t){let n={};for(let[r,i]of Object.entries(e)){let e=i.statCost??t[r];e&&(n[r]=e)}return n}function vO(){let e=io(),[t,n]=k.useState({});return k.useEffect(()=>{if(!e)return;let t=!0;return so({type:`energy/info`}).then(e=>t&&n(e.cost_sensors??{})).catch(()=>void 0),()=>{t=!1}},[e]),t}function yO(){let e=io(),[t,n]=k.useState(null);return k.useEffect(()=>{if(!e)return;let t=!0;return so({type:`energy/get_prefs`}).then(e=>t&&n(e)).catch(()=>t&&n({})),()=>{t=!1}},[e]),t}async function bO(e,t){let n=((await so({type:`history/history_during_period`,start_time:t.toISOString(),entity_ids:[e],minimal_response:!0,no_attributes:!0,include_start_time_state:!0,significant_changes_only:!1}))[e]??[]).map(e=>Number(e.s)).filter(Number.isFinite);if(n.length<1)return null;let r=n[n.length-1]-n[0];return r>=0?r:null}function xO(e){let t=io(),n=gp(3e5),r=e.join(`,`),[i,a]=k.useState({key:``,values:{}});return k.useEffect(()=>{if(!t||!r)return;let e=!0,i=new Date(n);i.setHours(0,0,0,0);let o=e=>bO(e,i).catch(()=>null);return Promise.all(r.split(`,`).map(e=>so({type:`recorder/statistic_during_period`,statistic_id:e,types:[`change`],calendar:{period:`day`}}).then(async t=>[e,typeof t.change==`number`?t.change:await o(e)]).catch(async()=>[e,await o(e)]))).then(t=>{if(!e)return;let n={};for(let[e,r]of t)typeof r==`number`&&(n[e]=r);a({key:r,values:n})}),()=>{e=!1}},[t,r,n]),i.key===r?i.values:{}}var SO=j.button`
  ${ts}
  ${rs}
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: ${M(.4)};
  padding: ${M(1.2)} 0 0;
  text-align: left;
  overflow: hidden;

  .head {
    display: flex;
    align-items: center;
    gap: ${M(.6)};
    padding: 0 ${M(1.3)};
    color: ${({theme:e})=>e.text.secondary};
  }

  .value {
    padding: 0 ${M(1.3)};
    display: flex;
    align-items: baseline;
    gap: ${M(.4)};
  }

  .number {
    font-size: ${M(3)};
    font-weight: 500;
  }

  .unit {
    font-size: ${M(1.2)};
    color: ${({theme:e})=>e.text.secondary};
  }
`,CO=({entityId:e})=>{let t=I(e),n=ao(),r=hp(e,6);if(!t)return null;let i=e1(t.state),a=String(t.attributes.unit_of_measurement??`W`),o=i!==null&&a===`W`&&Math.abs(i)>=1e3,s=i!==null&&i<0?N.colors.success:N.colors.warm;return R.jsxs(SO,{type:`button`,onClick:()=>El(e),children:[R.jsxs(`span`,{className:`head`,children:[R.jsx(B,{icon:i!==null&&i<0?`mdi:transmission-tower-export`:`mdi:flash`}),oc(t,e)]}),R.jsxs(`span`,{className:`value`,children:[R.jsx(`span`,{className:`number`,children:i===null?`–`:C_(o?i/1e3:i,n,o?2:0)}),R.jsx(`span`,{className:`unit`,children:o?`kW`:a})]}),R.jsx(xd,{points:r,color:s,height:52,current:i})]})},wO=j.div`
  ${Cu}
`,TO=j.button`
  ${ts}
  ${rs}
  display: flex;
  flex-direction: column;
  gap: ${M(.3)};
  padding: ${M(1.1)} ${M(1.2)};
  text-align: left;

  .icon {
    font-size: ${M(1.6)};
    color: var(--tint);
  }

  .name {
    font-size: ${M(.95)};
    color: ${({theme:e})=>e.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .amount {
    font-size: ${M(1.7)};
    font-weight: 600;
  }

  .unit {
    font-size: ${M(1)};
    font-weight: 400;
    color: ${({theme:e})=>e.text.secondary};
    margin-left: ${M(.3)};
  }

  .cost {
    font-size: ${M(1)};
    color: ${({theme:e})=>e.text.secondary};
    font-variant-numeric: tabular-nums;
  }
`,EO=j.div`
  ${ts}
  display: flex;
  flex-direction: column;
  gap: ${M(.7)};
  padding: ${M(1.1)} ${M(1.2)};

  .row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: ${M(.2)} ${M(.8)};
    font-size: ${M(.95)};
  }

  .row .name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .row .amount {
    font-weight: 600;
  }

  .bar {
    grid-column: 1 / -1;
    height: ${M(.45)};
    border-radius: ${M(.25)};
    background: rgba(var(--bmd-ink), 0.07);
    overflow: hidden;
  }

  .bar span {
    display: block;
    height: 100%;
    background: ${({theme:e})=>e.colors.warm};
  }
`,ek=({costId:e,amount:t,counted:n,price:r})=>{let i=ao(),a=I(e),o=I(r.entity),s=F(e=>e.config.currency??`EUR`,`EUR`),c=new Date;c.setHours(0,0,0,0);let l=Date.parse(String(a?.attributes.last_reset??``)),u=r.number??e1(o?.state)??null,d=function(e,t,n,r){return n&&e!==void 0&&r!==null?e*r:t}(t,n,Number.isFinite(l)&&l>c.getTime(),u);if(d===void 0)return null;let f=String(a?.attributes.unit_of_measurement??``),p=/^[A-Z]{3}$/.test(f)?f:s,m;try{m=new Intl.NumberFormat(i,{style:`currency`,currency:p}).format(d)}catch{m=`${C_(d,i,2)} ${p}`}return R.jsx(`span`,{className:`cost`,children:m})},tk=({entityId:e,amount:t,icon:n,tint:r,price:i,costId:a,cost:o})=>{let s=I(e),c=ao();if(!s)return null;let l=String(s.attributes.unit_of_measurement??``);return R.jsxs(TO,{type:`button`,style:{"--tint":r},onClick:()=>El(e),children:[R.jsx(B,{className:`icon`,icon:n}),R.jsx(`span`,{className:`name`,children:oc(s,e)}),R.jsxs(`span`,{className:`amount`,children:[t===void 0?`–`:C_(t,c,t<10?2:1),R.jsx(`span`,{className:`unit`,children:l})]}),i&&a&&R.jsx(ek,{costId:a,amount:t,counted:o,price:i})]})},nk=()=>{let e=H(),t=ao(),n=wo(),r=yO(),i=k.useMemo(()=>gO(r),[r]),a=F(e=>Object.keys(e.states).length,0)>0,o=n.energy.power.length?n.energy.power:i.power,s=n.energy.energy.length?n.energy.energy:i.energy,c=n.energy.water.length?n.energy.water:i.water,l=i.devices,u=vO(),d=k.useMemo(()=>_O(i.prices,u),[i.prices,u]),f=xO([...s,...c,...l,...Object.values(d).filter(e=>!l.includes(e))]),p=F(e=>l.map(t=>String(e.states[t]?.attributes.unit_of_measurement??``)).join(`
`),``),m=F(e=>l.map(t=>oc(e.states[t],t)).join(`
`),``),h=l.map((e,t)=>({id:e,name:m.split(`
`)[t]??e,unit:p.split(`
`)[t]??``,amount:f[e]??0})).filter(e=>e.amount>0).sort((e,t)=>t.amount-e.amount).slice(0,8),g=h[0]?.amount??1,_=a&&r!==null&&!o.length&&!s.length&&!c.length;return R.jsxs(mw,{children:[R.jsx(pw,{title:e(`page_energy`)}),_&&R.jsx(Su,{children:e(`energy_empty`)}),o.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`energy_now`)})}),o.map(e=>R.jsx(CO,{entityId:e},e))]}),(s.length>0||c.length>0)&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`today`)})}),R.jsxs(wO,{children:[s.map(e=>R.jsx(tk,{entityId:e,amount:f[e],icon:`mdi:lightning-bolt`,tint:N.colors.warm,price:i.prices[e],costId:d[e],cost:d[e]?f[d[e]]:void 0},e)),c.map(e=>R.jsx(tk,{entityId:e,amount:f[e],icon:`mdi:water`,tint:N.colors.temperature,price:i.prices[e],costId:d[e],cost:d[e]?f[d[e]]:void 0},e))]})]}),h.length>0&&R.jsxs(bu,{children:[R.jsx(U,{children:R.jsx(`h2`,{children:e(`energy_devices`)})}),R.jsx(EO,{children:h.map(e=>R.jsxs(`div`,{className:`row`,role:`button`,onClick:()=>El(e.id),children:[R.jsx(`span`,{className:`name`,children:e.name}),R.jsxs(`span`,{className:`amount`,children:[C_(e.amount,t,2),` `,e.unit]}),R.jsx(`span`,{className:`bar`,children:R.jsx(`span`,{style:{width:`${e.amount/g*100}%`}})})]},e.id))})]})]})},rk=j.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: var(--bmd-page);

  /* The user's picture -- Better Wall Dashboard's mountains by default --
     darkened and blurred as they set it. Blurred a little larger than the
     screen, so the blur has no pale edge. */
  .bg {
    position: absolute;
    inset: calc(var(--blur, 0px) * -2);
    z-index: -1;
    background: var(--bmd-page) center / cover no-repeat;
    filter: blur(var(--blur, 0px));
  }

  .bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      rgba(var(--bmd-dim), calc(var(--dim) * var(--bmd-dim-scale))),
      rgba(var(--bmd-dim), calc(min(0.97, calc(var(--dim) + 0.08)) * var(--bmd-dim-scale)))
    );
  }
`,ik=()=>{let{personal:e}=Co(),{image:t,dim:n,blur:r}=e.background,i=Cg(t,co()?To:Eo);return R.jsx(`div`,{className:`bg`,"aria-hidden":`true`,style:{backgroundImage:i?`url("${i}")`:void 0,"--dim":n,"--blur":`${r}px`}})},ak=j.main`
  --page-pad: max(${M(1.4)}, ${ba(`left`)});
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  padding: max(${M(1)}, ${ba(`top`)}) var(--page-pad) calc(${M(10.5)} + ${ba(`bottom`)});
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`,ok=j.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: ${M(3)};
  text-align: center;
  font-size: ${M(1.15)};
  line-height: 1.5;
  color: ${({theme:e})=>e.text.secondary};
`,sk={home:nE,rooms:wE,climate:TE,security:eD,media:nD,intercom:_D,energy:nk,system:pO},ck=()=>{let e=H(),{view:t,error:n,config:r}=Co(),{page:i,room:a,editing:o}=yl(),s=k.useRef(null),c=k.useRef(new Map),l=k.useMemo(()=>r.pages.filter(e=>!r.hidden_pages.includes(e)),[r.pages,r.hidden_pages]),u=l.includes(i)?i:l[0]??`home`,d=`${u}:${a??``}`;if(k.useLayoutEffect(()=>{let e=s.current;if(!e)return;e.scrollTop=c.current.get(d)??0;let t=()=>c.current.set(d,e.scrollTop);return e.addEventListener(`scroll`,t,{passive:!0}),()=>e.removeEventListener(`scroll`,t)},[d]),n)return R.jsxs(rk,{children:[R.jsx(ik,{}),R.jsx(ok,{children:n===`not_loaded`?e(`not_loaded`):n})]});if(!t)return R.jsxs(rk,{children:[R.jsx(ik,{}),R.jsx(ok,{children:e(`loading`)})]});let f=sk[u];return R.jsxs(rk,{children:[R.jsx(ik,{}),R.jsx(ak,{ref:s,children:R.jsx(f,{},u)}),R.jsx(nw,{}),R.jsx(pu,{children:o?R.jsx(sd,{}):R.jsx(yu,{pages:l})}),R.jsx(ew,{pages:l,onPage:xl})]})},lk=e=>e&&typeof e==`object`&&!Array.isArray(e)?e:{},uk=e=>Array.isArray(e)?e.map(lk):[],$=e=>typeof e==`string`?e:``,dk=e=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(e),fk=(e,t)=>[...new Set([...e,...t.filter(dk)])],pk=new Set([`dishwasher`,`washer`,`dryer`]);function mk(e){return Object.entries(lk(lk(e).dashboards)).map(([e,t])=>({id:e,name:$(lk(t).name)||e}))}function hk(e,t,n){let r=lk(lk(t).dashboards),i=lk(r[n??``]??r.default??Object.values(r)[0]),a=lk(i.sidebar),o=new Set,s=structuredClone(e),c=uk(lk(a.status).icons).map(e=>({entity:$(e.entity),name:$(e.name),icon:$(e.icon),when:`on`,days:2,color:``})).filter(e=>dk(e.entity));for(let e of c)s.home.status.some(t=>t.entity===e.entity)||(s.home.status.push(e),o.add(`home`));let l=(Array.isArray(a.openings)?a.openings:[]).map($);l.length&&(s.openings=fk(s.openings,l),o.add(`openings`));let u=lk(a.weather),d=lk(a.climate);dk($(u.entity))&&!s.home.weather&&(s.home.weather=$(u.entity),o.add(`home`));let f=[$(u.temperature),$(d.temperature),$(d.humidity)].filter(dk);f.length&&(s.home.outside=fk(s.home.outside,f).slice(0,6),o.add(`home`));let p=lk(a.travel);dk($(p.entity))&&!s.home.travel.entity&&(s.home.travel={entity:$(p.entity),name:$(p.name),map_url:$(p.map_url),maps_api_key:$(p.maps_api_key),work_zone:$(p.work_zone),work_address:$(p.work_address)},o.add(`home`));let m=uk(a.quick_actions),h=m.map(e=>$(e.entity));if(h.some(dk)){s.home.quick_actions=fk(s.home.quick_actions,h).slice(0,12);let e={...s.home.quick_action_names};for(let t of m){let n=$(t.entity);s.home.quick_actions.includes(n)&&$(t.name)&&!e[n]&&(e[n]=$(t.name).slice(0,40))}s.home.quick_action_names=e,o.add(`home`)}let g=uk(a.system).map(e=>$(e.entity));g.some(dk)&&(s.system.stats=fk(s.system.stats,g),o.add(`system`));let _=uk(a.system_buttons).map(e=>$(e.entity)).filter(e=>e.endsWith(`permit_join`));_.length&&(s.system.zigbee=fk(s.system.zigbee,_),o.add(`system`));let v=lk(a.batteries);typeof v.threshold==`number`&&(s.battery_threshold=Math.max(5,Math.min(90,Math.round(v.threshold)))),Array.isArray(v.hidden)&&(s.hidden_entities=fk(s.hidden_entities,v.hidden.map($)));for(let e of uk(i.pages))for(let t of uk(e.sections))for(let e of uk(t.tiles)){let n=$(e.type),r=$(e.entity);if(!dk(r))continue;let i=lk(e.options);if(n===`media`&&!s.media.cinemas.some(e=>e.entity===r)){let e={entity:r,name:$(t.name),options:i};s.media.cinemas.push(e),o.add(`media`)}else n===`better_lighting`&&r.startsWith(`light.`)?(s.rooms.lighting[r]={hidden_scenes:(Array.isArray(i.hidden_scenes)?i.hidden_scenes:[]).map($).filter(Boolean),button:dk($(i.button_entity))?$(i.button_entity):``},o.add(`rooms`)):pk.has(n)&&(s.appliances=fk(s.appliances,[r]),o.add(`appliances`))}for(let e of uk(i.buttons)){let t=$(e.entity);dk(t)&&e.opens===`music_assistant`&&!s.media.music_assistant&&(s.media.music_assistant=t,o.add(`media`))}return{config:s,found:[...o]}}var gk=j.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  > span.label {
    font-weight: 500;
  }

  small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 13px;
  }

  input:not([type='checkbox']):not([type='range']),
  select,
  textarea {
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
    padding: 9px 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #3d3d3d);
    background: var(--card-background-color, #1c1c1c);
    color: inherit;
    font: inherit;
  }

  input:focus,
  select:focus,
  textarea:focus {
    outline: 2px solid var(--primary-color, #03a9f4);
    outline-offset: -1px;
  }

  input[type='range'] {
    accent-color: var(--primary-color, #03a9f4);
  }

  .with-icon {
    display: flex;
    gap: 8px;
    align-items: center;
  }
`,_k=j.label`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin-top: 2px;
    accent-color: var(--primary-color, #03a9f4);
  }

  small {
    display: block;
    color: var(--secondary-text-color);
    font-size: 13px;
  }
`,vk=j.div`
  display: grid;
  grid-template-columns: ${({$columns:e})=>e??`repeat(auto-fit, minmax(220px, 1fr))`};
  gap: 16px;
  align-items: start;
`,yk=j.button`
  width: 36px;
  height: 36px;
  flex: 0 0 auto;
  border: none;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--secondary-text-color);
  cursor: pointer;
  --mdc-icon-size: 20px;
  font-size: 20px;

  &:hover:enabled {
    background: ${({$danger:e})=>e?`var(--error-color, #db4437)`:`var(--secondary-background-color)`};
    color: ${({$danger:e})=>e?`#fff`:`var(--primary-text-color)`};
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }

  &.add {
    color: var(--primary-color, #03a9f4);
  }
`,bk=({label:e,hint:t,value:n,onChange:r,placeholder:i,type:a=`text`})=>vg()?R.jsx(ag,{selector:{text:a===`text`?{}:{type:a}},value:n,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)}):R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsx(`input`,{type:a,value:n,placeholder:i,onChange:e=>r(e.target.value)}),t&&R.jsx(`small`,{children:t})]}),xk=({label:e,hint:t,value:n,onChange:r,suggestions:i=[]})=>{let a=vg(),o=e=>[...new Set(e.filter(e=>typeof e==`string`).map(e=>e.trim()).filter(Boolean))];if(a){let a=[...new Set([...n,...i])];return R.jsxs(gk,{as:`div`,children:[R.jsx(`span`,{className:`label`,children:e}),t&&R.jsx(`small`,{children:t}),R.jsx(ag,{selector:{select:{multiple:!0,custom_value:!0,mode:`dropdown`,sort:!1,options:a}},value:n,label:e,onChange:e=>r(Array.isArray(e)?o(e):[])})]})}return R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsx(`input`,{type:`text`,value:n.join(`, `),onChange:e=>r(o(e.target.value.split(`,`)))}),t&&R.jsx(`small`,{children:t})]})},Sk=({label:e,hint:t,value:n,onChange:r,min:i,max:a,step:o=1,unit:s})=>{let c=vg(),l=e=>{let t=Number(e);e!==``&&e!==null&&Number.isFinite(t)&&r(t)};return c?R.jsx(ag,{selector:{number:{min:i,max:a,step:o,mode:`box`,unit_of_measurement:s}},value:n,label:e,helper:t,onChange:l}):R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsx(`input`,{type:`number`,value:n,min:i,max:a,step:o,onChange:e=>l(e.target.value)}),t&&R.jsx(`small`,{children:t})]})},Ck=({label:e,hint:t,value:n,onChange:r})=>vg()?R.jsx(ag,{selector:{boolean:{}},value:n,label:e,helper:t,onChange:e=>r(!!e)}):R.jsxs(_k,{children:[R.jsx(`input`,{type:`checkbox`,checked:n,onChange:e=>r(e.target.checked)}),R.jsxs(`span`,{children:[e,t&&R.jsx(`small`,{children:t})]})]}),wk=({label:e,hint:t,value:n,onChange:r,options:i})=>vg()?R.jsx(ag,{selector:{select:{options:i,mode:`dropdown`}},value:n,label:e,helper:t,required:!0,onChange:e=>typeof e==`string`&&r(e)}):R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsx(`select`,{value:n,onChange:e=>r(e.target.value),children:i.map(e=>R.jsx(`option`,{value:e.value,children:e.label},e.value))}),t&&R.jsx(`small`,{children:t})]}),Tk=({label:e,hint:t,value:n,onChange:r})=>vg()?R.jsx(ag,{selector:{icon:{}},value:n,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)}):R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsxs(`span`,{className:`with-icon`,children:[R.jsx(`input`,{type:`text`,value:n,placeholder:`mdi:…`,onChange:e=>r(e.target.value)}),n&&R.jsx(B,{icon:n})]}),t&&R.jsx(`small`,{children:t})]}),Ek=k.createContext([]),eA=({children:e})=>{let t=F(e=>Object.entries(e.states).map(([e,t])=>`${e}	${t.attributes.friendly_name||e}`).sort().join(`
`),``),n=k.useMemo(()=>t?t.split(`
`).map(e=>{let[t,n]=e.split(`	`);return{id:t,name:n}}):[],[t]);return R.jsx(Ek.Provider,{value:n,children:e})},tA=(e,t={},n,r)=>({entity:{...r?{include_entities:r}:{},...e?.length||n?{filter:{...e?.length?{domain:e}:{},...n?{integration:n}:{}}}:{},...t}}),nA=({value:e,domains:t,onChange:n})=>{let r=k.useContext(Ek),i=k.useId(),a=k.useMemo(()=>t?.length?r.filter(e=>t.includes(e.id.split(`.`)[0])):r,[r,t]);return R.jsxs(R.Fragment,{children:[R.jsx(`input`,{type:`text`,list:i,value:e,placeholder:t?.length?`${t[0]}.…`:`domain.object_id`,onChange:e=>n(e.target.value.trim())}),R.jsx(`datalist`,{id:i,children:a.map(e=>R.jsx(`option`,{value:e.id,children:e.name},e.id))})]})},rA=({label:e,hint:t,value:n,onChange:r,domains:i,integration:a,include:o})=>{let s=vg(),c=k.useContext(Ek),l=H();if(s)return R.jsx(ag,{selector:tA(i,{},a,o),value:n||void 0,label:e,helper:t,onChange:e=>r(typeof e==`string`?e:``)});let u=c.find(e=>e.id===n);return R.jsxs(gk,{children:[R.jsx(`span`,{className:`label`,children:e}),R.jsx(nA,{value:n,domains:i,onChange:r}),n&&R.jsx(`small`,{children:u?u.name:l(`not_found`)}),t&&R.jsx(`small`,{children:t})]})},iA=({label:e,hint:t,value:n,onChange:r,domains:i,max:a,include:o})=>{let s=vg(),c=H(),l=e=>r(a===void 0?e:e.slice(0,a));return s?R.jsx(ag,{selector:tA(i,{multiple:!0,reorder:!0},void 0,o),value:n,label:e,helper:t,onChange:e=>l(Array.isArray(e)?e.filter(e=>typeof e==`string`):[])}):R.jsxs(gk,{as:`div`,children:[R.jsx(`span`,{className:`label`,children:e}),n.map((e,t)=>R.jsxs(vk,{$columns:`minmax(0, 1fr) auto`,children:[R.jsx(nA,{value:e,domains:i,onChange:e=>l(n.map((n,r)=>r===t?e:n))}),R.jsx(aA,{index:t,length:n.length,onMove:e=>l(function(e,t,n){let r=[...e],[i]=r.splice(t,1);return r.splice(n,0,i),r}(n,t,e)),onRemove:()=>l(n.filter((e,n)=>n!==t))})]},t)),(a===void 0||n.length<a)&&R.jsx(yk,{type:`button`,className:`add`,onClick:()=>l([...n,``]),"data-tip":c(`add`),"aria-label":c(`add`),children:R.jsx(B,{icon:`mdi:plus`})}),t&&R.jsx(`small`,{children:t})]})},aA=({index:e,length:t,onMove:n,onRemove:r,onDuplicate:i})=>{let a=H();return R.jsxs(`span`,{className:`list-controls`,children:[R.jsx(yk,{type:`button`,disabled:e===0,onClick:()=>n(e-1),"data-tip":a(`move_up`),"aria-label":a(`move_up`),children:R.jsx(B,{icon:`mdi:arrow-up`})}),R.jsx(yk,{type:`button`,disabled:e===t-1,onClick:()=>n(e+1),"data-tip":a(`move_down`),"aria-label":a(`move_down`),children:R.jsx(B,{icon:`mdi:arrow-down`})}),i&&R.jsx(yk,{type:`button`,onClick:i,"data-tip":a(`duplicate`),"aria-label":a(`duplicate`),children:R.jsx(B,{icon:`mdi:content-copy`})}),R.jsx(yk,{type:`button`,$danger:!0,onClick:r,"data-tip":a(`remove`),"aria-label":a(`remove`),children:R.jsx(B,{icon:`mdi:delete-outline`})})]})},oA=[`pages`,`home`,`rooms`,`openings`,`climate`,`security`,`media`,`intercom`,`energy`,`appliances`,`system`,`json`],sA={pages:`mdi:dock-bottom`,home:`mdi:home-variant`,rooms:`mdi:sofa`,openings:`mdi:window-open-variant`,climate:`mdi:thermostat`,security:`mdi:shield-home`,media:`mdi:play-circle`,intercom:`mdi:doorbell-video`,energy:`mdi:lightning-bolt`,appliances:`mdi:washing-machine`,system:`mdi:cog`,json:`mdi:code-json`},cA=j.div`
  position: absolute;
  inset: 0;
  padding: 0 ${ba(`right`)} ${ba(`bottom`)} ${ba(`left`)};
  display: flex;
  flex-direction: column;
  background: var(--primary-background-color, #111);
  color: var(--primary-text-color, #e1e1e1);
  font-family: var(--ha-font-family-body, Roboto, sans-serif);
  font-size: 14px;
`,lA=j.header`
  flex: none;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: content-box;
  height: 56px;
  padding: ${ba(`top`)} 12px 0;
  background: var(--app-header-background-color, #1c1c1c);
  border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));

  h1 {
    flex: 1;
    min-width: 60px;
    font-size: 20px;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .status {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
`,uA=j.div`
  flex: none;
  padding: 8px 16px;
  font-size: 13px;
  color: var(--secondary-text-color);
  background: var(--secondary-background-color, #1a1a1a);
  border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
`,dA=j.button`
  height: 36px;
  padding: 0 16px;
  border-radius: 18px;
  font: inherit;
  font-weight: 500;
  color: ${({$primary:e})=>e?`var(--text-primary-color, #fff)`:`var(--primary-color, #03a9f4)`};
  background: ${({$primary:e})=>e?`var(--primary-color, #03a9f4)`:`transparent`};
  border: ${({$primary:e})=>e?`none`:`1px solid var(--divider-color, rgba(255,255,255,0.2))`};
  cursor: pointer;
  white-space: nowrap;

  &:disabled {
    opacity: 0.4;
    cursor: default;
  }
`,fA=j.div`
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) auto;

  &[data-narrow='true'] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
  }
`,pA=j.nav`
  min-height: 0;
  overflow-y: auto;
  padding: 8px;
  border-right: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));

  button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 16px;
    height: 44px;
    padding: 0 12px;
    border-radius: 10px;
    font: inherit;
    text-align: left;
    color: var(--primary-text-color);
    background: transparent;
    border: none;
    cursor: pointer;
    --mdc-icon-size: 22px;
    font-size: 14px;
  }

  button[aria-current='page'] {
    color: var(--primary-color, #03a9f4);
    background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent);
  }

  [data-narrow='true'] > & {
    display: flex;
    gap: 4px;
    overflow-x: auto;
    border-right: none;
    border-bottom: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
    scrollbar-width: none;

    button {
      width: auto;
      flex: none;
      gap: 8px;
    }
  }
`,mA=j.main`
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 16px 24px 64px;

  > section {
    max-width: 760px;
    margin: 0 auto 24px;
    padding: 16px;
    border-radius: 12px;
    background: var(--card-background-color, #1c1c1c);
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.08));
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  h2 {
    font-size: 18px;
    font-weight: 500;
  }

  h3 {
    font-size: 15px;
    font-weight: 500;
    margin-top: 4px;
  }

  p.hint {
    color: var(--secondary-text-color);
    font-size: 13px;
    line-height: 1.45;
    margin-top: -8px;
  }

  .item {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 12px;
    border-radius: 10px;
    border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
  }

  .programs {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }

  .programs h4 {
    margin: 0;
    font-size: 14px;
    font-weight: 500;
  }

  .program {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
  }

  .item-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    font-weight: 500;
  }

  .list-controls {
    display: inline-flex;
  }

  textarea {
    width: 100%;
    min-height: 160px;
    box-sizing: border-box;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid var(--divider-color, #3d3d3d);
    background: var(--secondary-background-color, #111);
    color: inherit;
    font:
      13px/1.4 ui-monospace,
      Menlo,
      Consolas,
      monospace;
  }
`,hA=j.aside`
  min-height: 0;
  padding: 16px 20px;
  border-left: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
  display: flex;
  align-items: flex-start;
  justify-content: center;
  overflow: hidden;

  [data-narrow='true'] > & {
    position: fixed;
    inset: calc(56px + ${ba(`top`)}) 0 0 0;
    z-index: 5;
    border: none;
    background: rgba(0, 0, 0, 0.85);
  }
`,gA=390,_A=820,vA=j.div`
  position: relative;
  width: ${gA}px;
  height: ${_A}px;
  flex: none;
  border-radius: 44px;
  overflow: hidden;
  box-shadow:
    0 0 0 10px #1b1b1d,
    0 0 0 11px #3a3a3e,
    0 20px 60px rgba(0, 0, 0, 0.6);
  transform-origin: top center;
  /* A phone: its own unit, as App sets it from the screen's width -- and
     the dashboard's own text colour, not the editor's around it. */
  --u: ${(gA/34.5).toFixed(2)}px;
  color: ${({theme:e})=>e.text.primary};
`,yA=({children:e})=>{let t=k.useRef(null),[n,r]=k.useState(1);return k.useLayoutEffect(()=>{let e=t.current?.parentElement;if(!e)return;let n=()=>r(Math.min(1,(e.clientHeight-40)/_A,(e.clientWidth-40)/gA));n();let i=new ResizeObserver(n);return i.observe(e),()=>i.disconnect()},[]),R.jsx(`div`,{ref:t,style:{width:gA*n,height:_A*n},children:R.jsx(vA,{style:{transform:`scale(${n})`,marginLeft:(gA*n-gA)/2},children:e})})},bA=({draft:e,set:t})=>{let n=H();return R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_pages`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_pages_hint`)}),R.jsx(ig,{items:e.pages,off:e.hidden_pages,label:e=>n(`page_${e}`),icon:e=>fu[e],onMove:(e,n)=>t(t=>({...t,pages:mf(t.pages,e,n)})),onShow:(e,n)=>t(t=>{let r=hf(t.hidden_pages,e,!n);return r.length>=uo.length?t:{...t,hidden_pages:r}})})]})},xA=[`on`,`always`,`soon`],SA=[``,`red`,`pink`,`purple`,`indigo`,`blue`,`light-blue`,`cyan`,`teal`,`green`,`light-green`,`lime`,`yellow`,`amber`,`orange`,`deep-orange`,`brown`,`grey`,`blue-grey`],CA=({draft:e,set:t})=>{let n=H(),r=e.home.status,i=(e,n)=>t(t=>({...t,home:{...t.home,status:t.home.status.map((t,r)=>r===e?{...t,...n}:t)}})),a=e=>t(t=>({...t,home:{...t.home,status:e}}));return R.jsxs(R.Fragment,{children:[R.jsx(`h3`,{children:n(`editor_status`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_status_hint`)}),r.map((e,t)=>R.jsxs(`div`,{className:`item`,children:[R.jsxs(`div`,{className:`item-head`,children:[R.jsx(`span`,{children:e.name||e.entity||n(`editor_new_badge`)}),R.jsx(aA,{index:t,length:r.length,onMove:e=>a(TA(r,t,e)),onRemove:()=>a(r.filter((e,n)=>n!==t))})]}),R.jsx(rA,{label:n(`editor_entity`),value:e.entity,onChange:e=>i(t,{entity:e})}),R.jsxs(vk,{children:[R.jsx(bk,{label:n(`editor_name`),hint:n(`editor_name_hint`),value:e.name,onChange:e=>i(t,{name:e})}),R.jsx(Tk,{label:n(`editor_icon`),value:e.icon,onChange:e=>i(t,{icon:e})})]}),R.jsxs(vk,{children:[R.jsx(wk,{label:n(`editor_when`),value:e.when,options:xA.map(e=>({value:e,label:n(`editor_when_${e}`)})),onChange:e=>i(t,{when:e})}),e.when===`soon`&&R.jsx(Sk,{label:n(`editor_days`),value:e.days,min:0,max:365,onChange:e=>i(t,{days:e})}),R.jsx(wk,{label:n(`editor_color`),value:e.color,options:SA.map(e=>({value:e,label:e||n(`editor_color_default`)})),onChange:e=>i(t,{color:e})})]})]},t)),R.jsx(dA,{type:`button`,onClick:()=>a([...r,{entity:``,name:``,icon:``,when:`on`,days:2,color:``}]),children:n(`editor_add_badge`)})]})},wA=({draft:e,set:t})=>{let n=H(),r=e.home.quick_actions,i=e.home.quick_action_names,a=(e,n)=>t(t=>({...t,home:{...t.home,quick_actions:e,quick_action_names:Object.fromEntries(Object.entries(n).filter(([t,n])=>n&&e.includes(t)))}}));return R.jsxs(R.Fragment,{children:[R.jsx(`h3`,{children:n(`section_quick_actions`)}),r.map((e,t)=>R.jsxs(`div`,{className:`item`,children:[R.jsxs(`div`,{className:`item-head`,children:[R.jsx(`span`,{children:i[e]||e||n(`editor_new_quick_action`)}),R.jsx(aA,{index:t,length:r.length,onMove:e=>a(TA(r,t,e),i),onRemove:()=>a(r.filter((e,n)=>n!==t),i)})]}),R.jsxs(vk,{children:[R.jsx(rA,{label:n(`editor_entity`),value:e,onChange:n=>{let o={...i};i[e]&&n&&(o[n]=i[e]),delete o[e],a(r.map((e,r)=>r===t?n:e),o)}}),R.jsx(bk,{label:n(`editor_name`),hint:n(`editor_name_hint`),value:i[e]??``,onChange:t=>a(r,{...i,[e]:t.slice(0,40)})})]})]},t)),r.length<12&&R.jsx(dA,{type:`button`,onClick:()=>a([...r,``],i),children:n(`editor_add_quick_action`)})]})};function TA(e,t,n){let r=[...e],[i]=r.splice(t,1);return r.splice(n,0,i),r}var EA=({draft:e,set:t})=>{let n=H(),r=e.home,i=e=>t(t=>({...t,home:{...t.home,...e}})),a=r.travel,o=e=>i({travel:{...a,...e}});return R.jsxs(R.Fragment,{children:[R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_home`)}),R.jsx(`h3`,{children:n(`editor_sections`)}),R.jsx(ig,{items:r.sections,off:r.hidden_sections,label:e=>n(`section_${e}`),onMove:(e,t)=>i({sections:mf(r.sections,e,t)}),onShow:(e,t)=>i({hidden_sections:hf(r.hidden_sections,e,!t)})}),R.jsx(CA,{draft:e,set:t}),R.jsx(`h3`,{children:n(`editor_chips`)}),R.jsx(ig,{items:r.chips,off:r.hidden_chips,label:e=>n(`chip_${e}`),onMove:(e,t)=>i({chips:mf(r.chips,e,t)}),onShow:(e,t)=>i({hidden_chips:hf(r.hidden_chips,e,!t)})})]}),R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_weather`)}),R.jsx(rA,{label:n(`editor_weather_entity`),hint:n(`editor_weather_entity_hint`),value:r.weather,domains:[`weather`],onChange:e=>i({weather:e})}),R.jsx(iA,{label:n(`editor_outside`),hint:n(`editor_outside_hint`),value:r.outside,domains:[`sensor`],max:6,onChange:e=>i({outside:e})})]}),R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`section_travel`)}),R.jsx(rA,{label:n(`editor_travel_entity`),value:a.entity,domains:[`sensor`],onChange:e=>o({entity:e})}),R.jsx(bk,{label:n(`editor_name`),value:a.name,onChange:e=>o({name:e})}),R.jsx(bk,{label:n(`editor_maps_key`),hint:n(`editor_maps_key_hint`),type:`password`,value:a.maps_api_key,onChange:e=>o({maps_api_key:e})}),R.jsx(bk,{label:n(`editor_map_url`),hint:n(`editor_map_url_hint`),type:`url`,value:a.map_url,onChange:e=>o({map_url:e})}),R.jsxs(vk,{children:[R.jsx(rA,{label:n(`editor_work_zone`),value:a.work_zone,domains:[`zone`],onChange:e=>o({work_zone:e})}),R.jsx(bk,{label:n(`editor_work_address`),value:a.work_address,onChange:e=>o({work_address:e})})]})]}),R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`section_web`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_web_hint`)}),r.web.map((e,t)=>{let a=e=>i({web:r.web.map((n,r)=>r===t?{...n,...e}:n)});return R.jsxs(`div`,{className:`item`,children:[R.jsxs(`div`,{className:`item-head`,children:[R.jsx(`span`,{children:e.name||e.url||n(`section_web`)}),R.jsx(aA,{index:t,length:r.web.length,onMove:e=>i({web:TA(r.web,t,e)}),onRemove:()=>i({web:r.web.filter((e,n)=>n!==t)})})]}),R.jsx(bk,{label:n(`editor_web_url`),type:`url`,value:e.url,placeholder:`/local/webcam.html`,onChange:e=>a({url:e})}),R.jsxs(vk,{children:[R.jsx(bk,{label:n(`editor_name`),value:e.name,onChange:e=>a({name:e})}),R.jsx(Sk,{label:n(`editor_web_ratio`),hint:n(`editor_web_ratio_hint`),value:e.ratio,min:10,max:200,unit:`%`,onChange:e=>a({ratio:e})})]})]},t)}),r.web.length<6&&R.jsx(dA,{type:`button`,onClick:()=>i({web:[...r.web,{name:``,url:``,ratio:56}]}),children:n(`editor_add_web`)})]}),R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_defaults`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_defaults_hint`)}),R.jsx(wA,{draft:e,set:t}),R.jsx(iA,{label:n(`section_favorites`),value:r.favorites,max:48,onChange:e=>i({favorites:e})})]})]})},ej=({draft:e,set:t})=>{let n=H(),r=F(e=>e.areas,{}),i=F(e=>e.floors,{}),a=k.useMemo(()=>cc({areas:r,floors:i,entities:{},devices:{}},e.rooms.order,new Set,!0).map(e=>e.area_id),[r,i,e.rooms.order]),o=F(e=>Object.keys(e.states).filter(t=>wp(t,e.states[t].attributes)).sort().join(`,`),``),s=o?o.split(`,`):[];return R.jsxs(R.Fragment,{children:[R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_rooms`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_rooms_hint`)}),R.jsx(ig,{items:a,off:e.rooms.hidden,label:e=>r[e]?.name??e,icon:e=>r[e]?.icon||`mdi:texture-box`,onMove:(e,n)=>t(t=>({...t,rooms:{...t.rooms,order:mf(a,e,n)}})),onShow:(e,n)=>t(t=>({...t,rooms:{...t.rooms,hidden:hf(t.rooms.hidden,e,!n)}}))}),R.jsx(Ck,{label:n(`rooms_show_settings`),hint:n(`rooms_show_settings_hint`),value:e.rooms.show_settings,onChange:e=>t(t=>({...t,rooms:{...t.rooms,show_settings:e}}))})]}),s.length>0&&R.jsxs(`section`,{children:[R.jsx(`h2`,{children:`Better Lighting`}),s.map(n=>R.jsx(tj,{light:n,draft:e,set:t},n))]})]})},tj=({light:e,draft:t,set:n})=>{let r=H(),i=F(t=>t.states[e]?.attributes.friendly_name??e,e),a=F(t=>{let n=t.entities[e]?.device_id,r=Object.values(t.entities).find(e=>e.device_id===n&&e.entity_id.startsWith(`select.`));return((r&&t.states[r.entity_id]?.attributes.options)??[]).join(`
`)},``),o=t.rooms.lighting[e]??{hidden_scenes:[],button:``},s=t=>n(n=>({...n,rooms:{...n.rooms,lighting:{...n.rooms.lighting,[e]:{...o,...t}}}}));return R.jsxs(`div`,{className:`item`,children:[R.jsx(`div`,{className:`item-head`,children:i}),R.jsx(xk,{label:r(`editor_hidden_scenes`),hint:r(`bl_shown_scenes_hint`),value:o.hidden_scenes,suggestions:a?a.split(`
`):[],onChange:e=>s({hidden_scenes:e})}),R.jsx(rA,{label:r(`bl_button_entity`),hint:r(`bl_button_entity_hint`),value:o.button,onChange:e=>s({button:e})})]})},nj=()=>{let e=H();return R.jsxs(`section`,{children:[R.jsx(`h2`,{children:e(`editor_plug_appliances`)}),R.jsx(`p`,{className:`hint`,children:e(`editor_plug_appliances_hint`)})]})},rj=({title:e,hint:t,value:n,domains:r,onChange:i})=>R.jsxs(`section`,{children:[R.jsx(`h2`,{children:e}),R.jsx(`p`,{className:`hint`,children:t}),R.jsx(iA,{label:e,value:n,domains:r,onChange:i})]}),ij=({cinema:e,onChange:t,controls:n})=>{let r=H(),[i,a]=k.useState(()=>JSON.stringify(e.options,null,2)),[o,s]=k.useState(!1);return R.jsxs(`div`,{className:`item`,children:[R.jsxs(`div`,{className:`item-head`,children:[R.jsx(`span`,{children:e.name||e.entity||r(`editor_cinema`)}),n]}),R.jsxs(vk,{children:[R.jsx(rA,{label:r(`editor_cinema_main`),value:e.entity,domains:[`media_player`],onChange:n=>t({...e,entity:n})}),R.jsx(bk,{label:r(`editor_name`),value:e.name,onChange:n=>t({...e,name:n})})]}),R.jsxs(`label`,{children:[R.jsx(`span`,{className:`label`,children:r(`editor_cinema_options`)}),R.jsx(`textarea`,{value:i,spellCheck:!1,onChange:n=>{a(n.target.value);try{let r=JSON.parse(n.target.value);r&&typeof r==`object`&&!Array.isArray(r)?(s(!1),t({...e,options:r})):s(!0)}catch{s(!0)}}})]}),R.jsx(`p`,{className:`hint`,style:o?{color:`var(--error-color, #db4437)`}:void 0,children:r(o?`editor_json_invalid`:`editor_cinema_options_hint`)})]})},aj=({draft:e,set:t})=>{let n=H(),r=e.media,i=e=>t(t=>({...t,media:{...t.media,...e}}));return R.jsxs(R.Fragment,{children:[R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`editor_cinemas`)}),R.jsx(`p`,{className:`hint`,children:n(`editor_cinemas_hint`)}),r.cinemas.map((e,t)=>R.jsx(ij,{cinema:e,onChange:e=>i({cinemas:r.cinemas.map((n,r)=>r===t?e:n)}),controls:R.jsx(aA,{index:t,length:r.cinemas.length,onMove:e=>i({cinemas:TA(r.cinemas,t,e)}),onRemove:()=>i({cinemas:r.cinemas.filter((e,n)=>n!==t)})})},`${t}-${e.entity}`)),R.jsx(dA,{type:`button`,onClick:()=>i({cinemas:[...r.cinemas,{entity:``,name:``,options:{}}]}),children:n(`editor_add_cinema`)})]}),R.jsxs(`section`,{children:[R.jsx(`h2`,{children:`Music Assistant`}),R.jsx(rA,{label:n(`editor_music_player`),hint:n(`editor_music_player_hint`),value:r.music_assistant,domains:[`media_player`],integration:`music_assistant`,onChange:e=>i({music_assistant:e})})]}),R.jsx(rj,{title:n(`editor_players`),hint:n(`editor_players_hint`),value:r.players,domains:[`media_player`],onChange:e=>i({players:e})})]})},oj=({draft:e,set:t})=>{let n=H();return R.jsxs(R.Fragment,{children:[R.jsxs(`section`,{children:[R.jsx(`h2`,{children:n(`page_system`)}),R.jsx(iA,{label:n(`system_stats`),hint:n(`editor_stats_hint`),value:e.system.stats,domains:[`sensor`],onChange:e=>t(t=>({...t,system:{...t.system,stats:e}}))}),R.jsx(iA,{label:n(`zigbee_join`),hint:n(`editor_zigbee_hint`),value:e.system.zigbee,domains:[`switch`],onChange:e=>t(t=>({...t,system:{...t.system,zigbee:e}}))}),R.jsx(Sk,{label:n(`battery_threshold`),value:e.battery_threshold,min:5,max:90,unit:`%`,onChange:e=>t(t=>({...t,battery_threshold:e}))}),R.jsx(Ck,{label:n(`confirm_unlock`),hint:n(`confirm_unlock_hint`),value:e.confirm_unlock,onChange:e=>t(t=>({...t,confirm_unlock:e}))})]}),R.jsx(rj,{title:n(`hidden_items`),hint:n(`editor_hidden_hint`),value:e.hidden_entities,onChange:e=>t(t=>({...t,hidden_entities:e}))})]})},sj=({draft:e,set:t})=>{let n=H(),[r,i]=k.useState(()=>JSON.stringify(e,null,2)),[a,o]=k.useState(``);return R.jsxs(`section`,{children:[R.jsx(`h2`,{children:`JSON`}),R.jsx(`p`,{className:`hint`,children:n(`editor_json_hint`)}),R.jsx(`textarea`,{style:{minHeight:480},value:r,spellCheck:!1,onChange:e=>i(e.target.value)}),a&&R.jsx(`p`,{className:`hint`,style:{color:`var(--error-color, #db4437)`},children:a}),R.jsx(dA,{type:`button`,onClick:()=>{try{let e=JSON.parse(r);t(()=>({...mo,...e})),o(``)}catch(e){o(String(e.message))}},children:n(`editor_json_apply`)})]})},cj=({screen:e,draft:t,set:n})=>{let r=H();switch(e){case`pages`:return R.jsx(bA,{draft:t,set:n});case`home`:return R.jsx(EA,{draft:t,set:n});case`rooms`:return R.jsx(ej,{draft:t,set:n});case`openings`:return R.jsx(rj,{title:r(`chip_openings`),hint:r(`editor_openings_hint`),value:t.openings,onChange:e=>n(t=>({...t,openings:e}))});case`climate`:return R.jsx(rj,{title:r(`page_climate`),hint:r(`editor_climate_hint`),value:t.climate.entities,domains:[`climate`,`humidifier`,`water_heater`,`fan`],onChange:e=>n(t=>({...t,climate:{entities:e}}))});case`security`:return R.jsxs(R.Fragment,{children:[R.jsx(rj,{title:r(`cameras`),hint:r(`editor_cameras_hint`),value:t.security.cameras,domains:[`camera`],onChange:e=>n(t=>({...t,security:{...t.security,cameras:e}}))}),R.jsx(rj,{title:r(`locks`),hint:r(`editor_auto_hint`),value:t.security.locks,domains:[`lock`],onChange:e=>n(t=>({...t,security:{...t.security,locks:e}}))})]});case`media`:return R.jsx(aj,{draft:t,set:n});case`intercom`:return R.jsxs(R.Fragment,{children:[R.jsx(rj,{title:r(`cameras`),hint:r(`editor_intercom_hint`),value:t.intercom.cameras,domains:[`camera`],onChange:e=>n(t=>({...t,intercom:{...t.intercom,cameras:e}}))}),R.jsx(rj,{title:r(`editor_doors`),hint:r(`editor_intercom_hint`),value:t.intercom.doors,domains:[`lock`,`button`,`switch`],onChange:e=>n(t=>({...t,intercom:{...t.intercom,doors:e}}))})]});case`energy`:return R.jsxs(R.Fragment,{children:[R.jsx(rj,{title:r(`energy_now`),hint:r(`editor_energy_power_hint`),value:t.energy.power,domains:[`sensor`],onChange:e=>n(t=>({...t,energy:{...t.energy,power:e}}))}),R.jsx(rj,{title:r(`editor_energy_meters`),hint:r(`editor_energy_meters_hint`),value:t.energy.energy,domains:[`sensor`],onChange:e=>n(t=>({...t,energy:{...t.energy,energy:e}}))}),R.jsx(rj,{title:r(`editor_water_meters`),hint:r(`editor_energy_meters_hint`),value:t.energy.water,domains:[`sensor`],onChange:e=>n(t=>({...t,energy:{...t.energy,water:e}}))})]});case`appliances`:return R.jsxs(R.Fragment,{children:[R.jsx(rj,{title:r(`section_appliances`),hint:r(`editor_appliances_hint`),value:t.appliances,domains:[`sensor`],onChange:e=>n(t=>({...t,appliances:e}))}),R.jsx(nj,{})]});case`system`:return R.jsx(oj,{draft:t,set:n});case`json`:return R.jsx(sj,{draft:t,set:n},JSON.stringify(t).length)}},lj=()=>{let e=H(),t=ow(),{view:n,error:r}=Co(),[i,a]=k.useState(null),o=i!==null,s=i??n?.config??null,c=n?.config,[l,u]=k.useState(``),[d,f]=k.useState(`home`),[p,m]=k.useState(!1),h=n?.is_admin??!1,g=t||typeof window<`u`&&window.innerWidth<1100;k.useEffect(()=>{if(!o)return;let e=e=>e.preventDefault();return window.addEventListener(`beforeunload`,e),()=>window.removeEventListener(`beforeunload`,e)},[o]);let _=k.useCallback(e=>{a(t=>t??c?e(t??c):t),u(``)},[c]),v=k.useCallback(e=>_(()=>e),[_]),y=async()=>{if(s)try{await so({type:`better_mobile_dashboard/save_config`,config:s}),a(null),u(e(`saved`))}catch(e){u(String(e?.message??e))}},b=async()=>{if(s)try{let t=await so({type:`better_wall_dashboard/document`}),n=mk(t),{config:r,found:i}=hk(s,t,n[0]?.id);_(()=>r),u(i.length?e(`editor_imported`,{what:i.map(t=>e(`editor_screen_${t}`)).join(`, `)}):e(`editor_imported_nothing`))}catch{u(e(`editor_no_wall`))}};return r?R.jsx(cA,{style:{padding:24},children:r}):!n||!s?R.jsx(cA,{style:{padding:24},children:e(`loading`)}):h?R.jsx(eA,{children:R.jsxs(cA,{children:[R.jsxs(lA,{children:[t&&R.jsx(yk,{type:`button`,"aria-label":`menu`,onClick:lf,children:R.jsx(B,{icon:`mdi:menu`})}),R.jsx(`h1`,{children:e(`editor_title`)}),l&&!t&&R.jsx(`span`,{className:`status`,children:l}),t?R.jsx(yk,{type:`button`,"aria-label":e(`editor_import`),title:e(`editor_import_hint`),onClick:()=>void b(),children:R.jsx(B,{icon:`mdi:import`})}):R.jsx(dA,{type:`button`,onClick:()=>void b(),title:e(`editor_import_hint`),children:e(`editor_import`)}),g&&R.jsx(yk,{type:`button`,"aria-label":e(`editor_preview`),onClick:()=>m(e=>!e),children:R.jsx(B,{icon:p?`mdi:close`:`mdi:cellphone`})}),R.jsx(yk,{type:`button`,"aria-label":e(`editor_open_dashboard`),onClick:t_,children:R.jsx(B,{icon:`mdi:open-in-app`})}),t?R.jsx(yk,{type:`button`,"aria-label":e(`editor_discard`),disabled:!o,onClick:()=>a(null),children:R.jsx(B,{icon:`mdi:undo`})}):R.jsx(dA,{type:`button`,disabled:!o,onClick:()=>a(null),children:e(`editor_discard`)}),R.jsx(dA,{type:`button`,$primary:!0,disabled:!o,onClick:()=>void y(),children:e(`save`)})]}),l&&t&&R.jsx(uA,{children:l}),R.jsxs(fA,{"data-narrow":g,children:[R.jsx(pA,{"aria-label":e(`editor_title`),children:oA.map(t=>R.jsxs(`button`,{type:`button`,"aria-current":t===d?`page`:void 0,onClick:()=>f(t),children:[R.jsx(B,{icon:sA[t]}),e(`editor_screen_${t}`)]},t))}),R.jsx(mA,{children:R.jsx(cj,{screen:d,draft:s,set:_})}),(!g||p)&&R.jsx(hA,{children:R.jsx(yA,{children:R.jsx(So,{config:s,onConfig:v,personal:n.personal,children:R.jsx(ck,{})})})})]})]})}):R.jsx(cA,{style:{padding:24},children:e(`editor_admins_only`)})};function uj(e,t){k.useLayoutEffect(()=>{let n=e.current;if(!n)return;if(!t){n.style.setProperty(`--u`,`12px`);return}let r=()=>{let e=n.offsetWidth;if(!e)return;let t=Math.max(11,Math.min(14,e/34.5));n.style.setProperty(`--u`,`${t.toFixed(2)}px`)};r();let i=new ResizeObserver(r);return i.observe(n),()=>i.disconnect()},[e,t])}var dj=({styleTarget:e})=>{let t=k.useRef(null),n=uw();uj(t,n===`dashboard`);let r=co(),i=k.useMemo(()=>function(e){return Object.fromEntries(Object.entries(e?xa:Sa).map(([e,t])=>[`--bmd-${e}`,t]))}(r),[r]);return k.useLayoutEffect(()=>{let e=t.current?.getRootNode();e instanceof ShadowRoot&&e.host.style.setProperty(`--bmd-host-page`,i[`--bmd-page`])},[i]),R.jsx(na,{target:e,disableCSSOMInjection:!0,children:R.jsxs(aa,{theme:N,children:[R.jsx(lo,{}),R.jsx(`div`,{ref:t,className:`bmd-root`,"data-theme":r?`dark`:`light`,style:{width:`100%`,height:`100%`,"--u":`12px`,...i},children:R.jsx(xo,{children:n===`editor`?R.jsx(lj,{}):R.jsx(ck,{})})})]})})},fj=null,pj=`
  :host {
    display: block;
    position: relative;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    background: var(--bmd-host-page, #131313);
  }
  .bmd-host { width: 100%; height: 100%; }
`;function mj(e){let t=e.shadowRoot??e.attachShadow({mode:`open`});if(!t.querySelector(`style[data-host]`)){let e=document.createElement(`style`);e.dataset.host=``,e.textContent=pj,t.append(e)}if(!fj){fj=document.createElement(`div`),fj.className=`bmd-host`;let e=document.createElement(`div`),t=document.createElement(`div`);t.style.cssText=`width:100%;height:100%`,fj.append(e,t),gt.createRoot(t).render(R.jsx(dj,{styleTarget:e}))}t.append(fj),function(e){for(let t of e.querySelectorAll(`dialog[open]`))t.matches(`:modal`)||(t.removeAttribute(`open`),t.showModal())}(fj),rf(e)}function hj(e){fj&&e.shadowRoot?.contains(fj)&&rf(null)}var gj=class extends HTMLElement{route;_panel;_hass=null;_narrow=!1;get hass(){return this._hass}set hass(e){this._hass=e,this.isConnected&&to(e)}get panel(){return this._panel}set panel(e){this._panel=e,this.isConnected&&this.applyMode()}applyMode(){lw(this._panel?.config?.mode===`editor`?`editor`:`dashboard`)}get narrow(){return this._narrow}set narrow(e){this._narrow=!!e,this.isConnected&&aw(this._narrow)}connectedCallback(){for(let e of[`narrow`,`hass`,`panel`]){if(!Object.prototype.hasOwnProperty.call(this,e))continue;let t=this[e];delete this[e],this[e]=t}mj(this),this.applyMode(),aw(this._narrow),to(this._hass)}disconnectedCallback(){hj(this),eu()}};eO(globalThis.__betterMobileDashboardEntry??import.meta.url),customElements.get(`better-mobile-dashboard-panel`)||customElements.define(`better-mobile-dashboard-panel`,gj);