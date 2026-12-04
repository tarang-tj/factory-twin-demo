(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var Gd={exports:{}},Ml={};var Kv;function eT(){if(Kv)return Ml;Kv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Ml.Fragment=t,Ml.jsx=i,Ml.jsxs=i,Ml}var Qv;function nT(){return Qv||(Qv=1,Gd.exports=eT()),Gd.exports}var j=nT(),Vd={exports:{}},ce={};var Jv;function iT(){if(Jv)return ce;Jv=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=S&&U[S]||U["@@iterator"],typeof U=="function"?U:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function C(U,et,Mt){this.props=U,this.context=et,this.refs=y,this.updater=Mt||b}C.prototype.isReactComponent={},C.prototype.setState=function(U,et){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,et,"setState")},C.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function I(){}I.prototype=C.prototype;function N(U,et,Mt){this.props=U,this.context=et,this.refs=y,this.updater=Mt||b}var P=N.prototype=new I;P.constructor=N,M(P,C.prototype),P.isPureReactComponent=!0;var O=Array.isArray;function E(){}var D={H:null,A:null,T:null,S:null},G=Object.prototype.hasOwnProperty;function H(U,et,Mt){var Et=Mt.ref;return{$$typeof:o,type:U,key:et,ref:Et!==void 0?Et:null,props:Mt}}function W(U,et){return H(U.type,et,U.props)}function J(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function ft(U){var et={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Mt){return et[Mt]})}var F=/\/+/g;function tt(U,et){return typeof U=="object"&&U!==null&&U.key!=null?ft(""+U.key):et.toString(36)}function Y(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(E,E):(U.status="pending",U.then(function(et){U.status==="pending"&&(U.status="fulfilled",U.value=et)},function(et){U.status==="pending"&&(U.status="rejected",U.reason=et)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function k(U,et,Mt,Et,Tt){var Ht=typeof U;(Ht==="undefined"||Ht==="boolean")&&(U=null);var ne=!1;if(U===null)ne=!0;else switch(Ht){case"bigint":case"string":case"number":ne=!0;break;case"object":switch(U.$$typeof){case o:case t:ne=!0;break;case _:return ne=U._init,k(ne(U._payload),et,Mt,Et,Tt)}}if(ne)return Tt=Tt(U),ne=Et===""?"."+tt(U,0):Et,O(Tt)?(Mt="",ne!=null&&(Mt=ne.replace(F,"$&/")+"/"),k(Tt,et,Mt,"",function(Me){return Me})):Tt!=null&&(J(Tt)&&(Tt=W(Tt,Mt+(Tt.key==null||U&&U.key===Tt.key?"":(""+Tt.key).replace(F,"$&/")+"/")+ne)),et.push(Tt)),1;ne=0;var yt=Et===""?".":Et+":";if(O(U))for(var Gt=0;Gt<U.length;Gt++)Et=U[Gt],Ht=yt+tt(Et,Gt),ne+=k(Et,et,Mt,Ht,Tt);else if(Gt=T(U),typeof Gt=="function")for(U=Gt.call(U),Gt=0;!(Et=U.next()).done;)Et=Et.value,Ht=yt+tt(Et,Gt++),ne+=k(Et,et,Mt,Ht,Tt);else if(Ht==="object"){if(typeof U.then=="function")return k(Y(U),et,Mt,Et,Tt);throw et=String(U),Error("Objects are not valid as a React child (found: "+(et==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":et)+"). If you meant to render a collection of children, use an array instead.")}return ne}function at(U,et,Mt){if(U==null)return U;var Et=[],Tt=0;return k(U,Et,"","",function(Ht){return et.call(Mt,Ht,Tt++)}),Et}function nt(U){if(U._status===-1){var et=U._result,Mt=et();Mt.then(function(Et){(U._status===0||U._status===-1)&&(U._status=1,U._result=Et,Mt.status===void 0&&(Mt.status="fulfilled",Mt.value=Et))},function(Et){(U._status===0||U._status===-1)&&(U._status=2,U._result=Et,Mt.status===void 0&&(Mt.status="rejected",Mt.reason=Et))}),U._status===-1&&(U._status=0,U._result=Mt)}if(U._status===1)return U._result.default;throw U._result}var ut=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var et=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(et))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function xt(U){var et=D.T,Mt={};Mt.types=et!==null?et.types:null,D.T=Mt;try{var Et=U(),Tt=D.S;Tt!==null&&Tt(Mt,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(E,ut)}catch(Ht){ut(Ht)}finally{et!==null&&Mt.types!==null&&(et.types=Mt.types),D.T=et}}function Xt(U){var et=D.T;if(et!==null){var Mt=et.types;Mt===null?et.types=[U]:Mt.indexOf(U)===-1&&Mt.push(U)}else xt(Xt.bind(null,U))}var ee={map:at,forEach:function(U,et,Mt){at(U,function(){et.apply(this,arguments)},Mt)},count:function(U){var et=0;return at(U,function(){et++}),et},toArray:function(U){return at(U,function(et){return et})||[]},only:function(U){if(!J(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return ce.Activity=g,ce.Children=ee,ce.Component=C,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=N,ce.StrictMode=s,ce.Suspense=p,ce.ViewTransition=x,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=D,ce.__COMPILER_RUNTIME={__proto__:null,c:function(U){return D.H.useMemoCache(U)}},ce.addTransitionType=Xt,ce.cache=function(U){return function(){return U.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(U,et,Mt){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var Et=M({},U.props),Tt=U.key;if(et!=null)for(Ht in et.key!==void 0&&(Tt=""+et.key),et)!G.call(et,Ht)||Ht==="key"||Ht==="__self"||Ht==="__source"||Ht==="ref"&&et.ref===void 0||(Et[Ht]=et[Ht]);var Ht=arguments.length-2;if(Ht===1)Et.children=Mt;else if(1<Ht){for(var ne=Array(Ht),yt=0;yt<Ht;yt++)ne[yt]=arguments[yt+2];Et.children=ne}return H(U.type,Tt,Et)},ce.createContext=function(U){return U={$$typeof:h,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:c,_context:U},U},ce.createElement=function(U,et,Mt){var Et,Tt={},Ht=null;if(et!=null)for(Et in et.key!==void 0&&(Ht=""+et.key),et)G.call(et,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(Tt[Et]=et[Et]);var ne=arguments.length-2;if(ne===1)Tt.children=Mt;else if(1<ne){for(var yt=Array(ne),Gt=0;Gt<ne;Gt++)yt[Gt]=arguments[Gt+2];Tt.children=yt}if(U&&U.defaultProps)for(Et in ne=U.defaultProps,ne)Tt[Et]===void 0&&(Tt[Et]=ne[Et]);return H(U,Ht,Tt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(U){return{$$typeof:d,render:U}},ce.isValidElement=J,ce.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:nt}},ce.memo=function(U,et){return{$$typeof:m,type:U,compare:et===void 0?null:et}},ce.startTransition=xt,ce.unstable_useCacheRefresh=function(){return D.H.useCacheRefresh()},ce.use=function(U){return D.H.use(U)},ce.useActionState=function(U,et,Mt){return D.H.useActionState(U,et,Mt)},ce.useCallback=function(U,et){return D.H.useCallback(U,et)},ce.useContext=function(U){return D.H.useContext(U)},ce.useDebugValue=function(){},ce.useDeferredValue=function(U,et){return D.H.useDeferredValue(U,et)},ce.useEffect=function(U,et){return D.H.useEffect(U,et)},ce.useEffectEvent=function(U){return D.H.useEffectEvent(U)},ce.useId=function(){return D.H.useId()},ce.useImperativeHandle=function(U,et,Mt){return D.H.useImperativeHandle(U,et,Mt)},ce.useInsertionEffect=function(U,et){return D.H.useInsertionEffect(U,et)},ce.useLayoutEffect=function(U,et){return D.H.useLayoutEffect(U,et)},ce.useMemo=function(U,et){return D.H.useMemo(U,et)},ce.useOptimistic=function(U,et){return D.H.useOptimistic(U,et)},ce.useReducer=function(U,et,Mt){return D.H.useReducer(U,et,Mt)},ce.useRef=function(U){return D.H.useRef(U)},ce.useState=function(U){return D.H.useState(U)},ce.useSyncExternalStore=function(U,et,Mt){return D.H.useSyncExternalStore(U,et,Mt)},ce.useTransition=function(){return D.H.useTransition()},ce.version="19.3.1",ce}var $v;function vm(){return $v||($v=1,Vd.exports=iT()),Vd.exports}var je=vm(),Xd={exports:{}},yl={},kd={exports:{}},Wd={};var tx;function aT(){return tx||(tx=1,(function(o){function t(Y,k){var at=Y.length;Y.push(k);t:for(;0<at;){var nt=at-1>>>1,ut=Y[nt];if(0<l(ut,k))Y[nt]=k,Y[at]=ut,at=nt;else break t}}function i(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var k=Y[0],at=Y.pop();if(at!==k){Y[0]=at;t:for(var nt=0,ut=Y.length,xt=ut>>>1;nt<xt;){var Xt=2*(nt+1)-1,ee=Y[Xt],U=Xt+1,et=Y[U];if(0>l(ee,at))U<ut&&0>l(et,ee)?(Y[nt]=et,Y[U]=at,nt=U):(Y[nt]=ee,Y[Xt]=at,nt=Xt);else if(U<ut&&0>l(et,at))Y[nt]=et,Y[U]=at,nt=U;else break t}}return k}function l(Y,k){var at=Y.sortIndex-k.sortIndex;return at!==0?at:Y.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],_=1,g=null,x=3,S=!1,T=!1,b=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function N(Y){for(var k=i(m);k!==null;){if(k.callback===null)s(m);else if(k.startTime<=Y)s(m),k.sortIndex=k.expirationTime,t(p,k);else break;k=i(m)}}function P(Y){if(b=!1,N(Y),!T)if(i(p)!==null)T=!0,O||(O=!0,J());else{var k=i(m);k!==null&&tt(P,k.startTime-Y)}}var O=!1,E=-1,D=5,G=-1;function H(){return M?!0:!(o.unstable_now()-G<D)}function W(){if(M=!1,O){var Y=o.unstable_now();G=Y;var k=!0;try{t:{T=!1,b&&(b=!1,C(E),E=-1),S=!0;var at=x;try{e:{for(N(Y),g=i(p);g!==null&&!(g.expirationTime>Y&&H());){var nt=g.callback;if(typeof nt=="function"){g.callback=null,x=g.priorityLevel;var ut=nt(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof ut=="function"){g.callback=ut,N(Y),k=!0;break e}g===i(p)&&s(p),N(Y)}else s(p);g=i(p)}if(g!==null)k=!0;else{var xt=i(m);xt!==null&&tt(P,xt.startTime-Y),k=!1}}break t}finally{g=null,x=at,S=!1}k=void 0}}finally{k?J():O=!1}}}var J;if(typeof I=="function")J=function(){I(W)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,F=ft.port2;ft.port1.onmessage=W,J=function(){F.postMessage(null)}}else J=function(){y(W,0)};function tt(Y,k){E=y(function(){Y(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var k=3;break;default:k=x}var at=x;x=k;try{return Y()}finally{x=at}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(Y,k){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var at=x;x=Y;try{return k()}finally{x=at}},o.unstable_scheduleCallback=function(Y,k,at){var nt=o.unstable_now();switch(typeof at=="object"&&at!==null?(at=at.delay,at=typeof at=="number"&&0<at?nt+at:nt):at=nt,Y){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=at+ut,Y={id:_++,callback:k,priorityLevel:Y,startTime:at,expirationTime:ut,sortIndex:-1},at>nt?(Y.sortIndex=at,t(m,Y),i(p)===null&&Y===i(m)&&(b?(C(E),E=-1):b=!0,tt(P,at-nt))):(Y.sortIndex=ut,t(p,Y),T||S||(T=!0,O||(O=!0,J()))),Y},o.unstable_shouldYield=H,o.unstable_wrapCallback=function(Y){var k=x;return function(){var at=x;x=k;try{return Y.apply(this,arguments)}finally{x=at}}}})(Wd)),Wd}var ex;function sT(){return ex||(ex=1,kd.exports=aT()),kd.exports}var Yd={exports:{}},Hn={};var nx;function rT(){if(nx)return Hn;nx=1;var o=vm();function t(_){var g="https://react.dev/errors/"+_;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(_,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:_,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(_,g){if(_==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(_){return{$$typeof:c,_reason:_}},Hn.createPortal=function(_,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(t(299));return d(_,g,null,x)},Hn.flushSync=function(_){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,_)return _()}finally{p.T=g,s.p=x,s.d.f()}},Hn.preconnect=function(_,g){typeof _=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(_,g))},Hn.prefetchDNS=function(_){typeof _=="string"&&s.d.D(_)},Hn.preinit=function(_,g){if(typeof _=="string"&&g&&typeof g.as=="string"){var x=g.as,S=m(x,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,b=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(_,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:T,fetchPriority:b}):x==="script"&&s.d.X(_,{crossOrigin:S,integrity:T,fetchPriority:b,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Hn.preinitModule=function(_,g){if(typeof _=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);s.d.M(_,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(_)},Hn.preload=function(_,g){if(typeof _=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=m(x,g.crossOrigin);s.d.L(_,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Hn.preloadModule=function(_,g){if(typeof _=="string")if(g){var x=m(g.as,g.crossOrigin);s.d.m(_,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(_)},Hn.requestFormReset=function(_){s.d.r(_)},Hn.unstable_batchedUpdates=function(_,g){return _(g)},Hn.useFormState=function(_,g,x){return p.H.useFormState(_,g,x)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var ix;function oT(){if(ix)return Yd.exports;ix=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Yd.exports=rT(),Yd.exports}var ax;function lT(){if(ax)return yl;ax=1;var o=sT(),t=vm(),i=oT();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var v=!1,R=u.child;R;){if(R===a){v=!0,a=u,r=f;break}if(R===r){v=!0,r=u,a=f;break}R=R.sibling}if(!v){for(R=f.child;R;){if(R===a){v=!0,a=f,r=u;break}if(R===r){v=!0,r=f,a=u;break}R=R.sibling}if(!v)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function _(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=_(e),n!==null)return n;e=e.sibling}return null}function g(e,n,a,r,u,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,u,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&g(e.child,n,a,r,u,f))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function S(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=x(e);return a===null||b(n,e,a.child,{foundSelf:!1}),n}function b(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&b(e,n,a.child,r))return!0;a=a.sibling}return!1}function M(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,C=null;function I(e,n,a){return e===a?!0:e===n?(y=e,!0):!1}function N(e,n,a){return e===a?(C=e,!1):e===n?(C!==null&&(y=e),!0):!1}function P(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,u=e;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)e=a(e),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var E=Object.assign,D=Symbol.for("react.element"),G=Symbol.for("react.transitional.element"),H=Symbol.for("react.portal"),W=Symbol.for("react.fragment"),J=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),F=Symbol.for("react.consumer"),tt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),at=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),Xt=Symbol.for("react.legacy_hidden"),ee=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),et=Symbol.for("react.recoverable"),Mt=Symbol.iterator;function Et(e){return e===null||typeof e!="object"?null:(e=Mt&&e[Mt]||e["@@iterator"],typeof e=="function"?e:null)}var Tt=Symbol.for("react.client.reference");function Ht(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Tt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case W:return"Fragment";case ft:return"Profiler";case J:return"StrictMode";case k:return"Suspense";case at:return"SuspenseList";case xt:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case H:return"Portal";case tt:return e.displayName||"Context";case F:return(e._context.displayName||"Context")+".Consumer";case Y:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case nt:return n=e.displayName||null,n!==null?n:Ht(e.type)||"Memo";case ut:n=e._payload,e=e._init;try{return Ht(e(n))}catch{}}return null}var ne=Array.isArray,yt=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Me={pending:!1,data:null,method:null,action:null},_e=[],tn=-1;function Fe(e){return{current:e}}function Ne(e){0>tn||(e.current=_e[tn],_e[tn]=null,tn--)}function ie(e,n){tn++,_e[tn]=e.current,e.current=n}var hn=Fe(null),en=Fe(null),dn=Fe(null),Un=Fe(null);function Ln(e,n){switch(ie(dn,n),ie(en,e),ie(hn,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?sv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=sv(n),e=rv(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ne(hn),ie(hn,e)}function q(){Ne(hn),Ne(en),Ne(dn)}function Vn(e){var n=e.memoizedState;n!==null&&(Kr._currentValue=n.memoizedState,ie(Un,e)),n=hn.current;var a=rv(n,e.type);n!==a&&(ie(en,e),ie(hn,a))}function Ge(e){en.current===e&&(Ne(hn),Ne(en)),Un.current===e&&(Ne(Un),Kr._currentValue=Me)}var Ye,It;function qe(e){if(Ye===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ye=n&&n[1]||"",It=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ye+e+It}var $t=!1;function re(e,n){if(!e||$t)return"";$t=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ft){var Z=Ft}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(Ft){Z=Ft}vt=!1;try{var lt=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new e}finally{vt&&(lt!==void 0?Object.defineProperty(e.prototype,"props",lt):delete e.prototype.props)}}}else{try{throw Error()}catch(Ft){Z=Ft}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ft){if(Ft&&Z&&typeof Ft.stack=="string")return[Ft.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),v=f[0],R=f[1];if(v&&R){var z=v.split(`
`),Q=R.split(`
`);for(u=r=0;r<z.length&&!z[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(r===z.length||u===Q.length)for(r=z.length-1,u=Q.length-1;1<=r&&0<=u&&z[r]!==Q[u];)u--;for(;1<=r&&0<=u;r--,u--)if(z[r]!==Q[u]){if(r!==1||u!==1)do if(r--,u--,0>u||z[r]!==Q[u]){var ct=`
`+z[r].replace(" at new "," at ");return e.displayName&&ct.includes("<anonymous>")&&(ct=ct.replace("<anonymous>",e.displayName)),ct}while(1<=r&&0<=u);break}}}finally{$t=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?qe(a):""}function L(e,n){switch(e.tag){case 26:case 27:case 5:return qe(e.type);case 16:return qe("Lazy");case 13:return e.child!==n&&n!==null?qe("Suspense Fallback"):qe("Suspense");case 19:return qe("SuspenseList");case 0:case 15:return re(e.type,!1);case 11:return re(e.type.render,!1);case 1:return re(e.type,!0);case 31:return qe("Activity");case 30:return qe("ViewTransition");default:return""}}function A(e){try{var n="",a=null;do n+=L(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var st=Object.prototype.hasOwnProperty,At=o.unstable_scheduleCallback,St=o.unstable_cancelCallback,Dt=o.unstable_shouldYield,Ot=o.unstable_requestPaint,dt=o.unstable_now,gt=o.unstable_getCurrentPriorityLevel,Nt=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,mt=o.unstable_NormalPriority,pt=o.unstable_LowPriority,Ut=o.unstable_IdlePriority,Rt=o.log,Lt=o.unstable_setDisableYieldValue,Kt=null,te=null;function bt(e){if(typeof Rt=="function"&&Lt(e),te&&typeof te.setStrictMode=="function")try{te.setStrictMode(Kt,e)}catch{}}var Wt=Math.clz32?Math.clz32:Ue,he=Math.log,Bt=Math.LN2;function Ue(e){return e>>>=0,e===0?32:31-(he(e)/Bt|0)|0}var an=256,ci=262144,Ns=4194304;function Fi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ur(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,v=e.pingedLanes;e=e.warmLanes;var R=r&134217727;return R!==0?(r=R&~f,r!==0?u=Fi(r):(v&=R,v!==0?u=Fi(v):a||(a=R&~e,a!==0&&(u=Fi(a))))):(R=r&~f,R!==0?u=Fi(R):v!==0?u=Fi(v):a||(a=r&~e,a!==0&&(u=Fi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Va(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function wo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-Wt(a),u=1<<r;n|=e[r],a&=~u}return n}function ga(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cr(){var e=Ns;return Ns<<=1,(Ns&62914560)===0&&(Ns=4194304),e}function fr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Xa(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hr(e,n,a,r,u,f){var v=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var R=e.entanglements,z=e.expirationTimes,Q=e.hiddenUpdates;for(a=v&~a;0<a;){var ct=31-Wt(a),vt=1<<ct;R[ct]=0,z[ct]=-1;var Z=Q[ct];if(Z!==null)for(Q[ct]=null,ct=0;ct<Z.length;ct++){var lt=Z[ct];lt!==null&&(lt.lane&=-536870913)}a&=~vt}r!==0&&Co(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(v&~n))}function Co(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-Wt(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Do(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-Wt(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function ka(e,n){var a=n&-n;return a=(a&42)!==0?1:No(a),(a&(e.suspendedLanes|n))!==0?0:a}function No(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function dr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Uo(){var e=Gt.p;return e!==0?e:(e=window.event,e===void 0?32:Xv(e.type))}function ql(e,n){var a=Gt.p;try{return Gt.p=e,n()}finally{Gt.p=a}}var Bi=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Bi,On="__reactProps$"+Bi,w="__reactContainer$"+Bi,V="__reactEvents$"+Bi,ht="__reactListeners$"+Bi,rt="__reactHandles$"+Bi,ot="__reactResources$"+Bi,wt="__reactMarker$"+Bi,kt="__reactLoad$"+Bi;function Ct(e){delete e[Sn],delete e[On],delete e[ht],delete e[rt]}function zt(e){var n;if(n=e[Sn])return n;for(var a=e.parentNode;a;){if(n=a[w]||a[Sn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Ev(e);e!==null;){if(a=e[Sn])return a;e=Ev(e)}return n}e=a,a=e.parentNode}return null}function qt(e){if(e=e[Sn]||e[w]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ae(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function de(e){var n=e[ot];return n||(n=e[ot]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Pt(e){e[wt]=!0}function xe(e){e[kt]=void 0}var sn=new Set,Ve={};function we(e,n){rn(e,n),rn(e+"Capture",n)}function rn(e,n){for(Ve[e]=n,e=0;e<n.length;e++)sn.add(n[e])}var Zt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},Ce={};function _a(e){return st.call(Ce,e)?!0:st.call(bn,e)?!1:Zt.test(e)?Ce[e]=!0:(bn[e]=!0,!1)}var oe=!1;function Us(){var e=oe;return oe=!1,e}function fi(e,n,a){if(_a(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function Ei(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pe(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Le(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $n(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function $e(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(v){a=""+v,f.call(this,v)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(v){a=""+v},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function un(e){if(!e._valueTracker){var n=$n(e)?"checked":"value";e._valueTracker=$e(e,n,""+e[n])}}function Ti(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=$n(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Zl=/[\n"\\]/g;function bi(e){return e.replace(Zl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function vf(e,n,a,r,u,f,v,R){e.name="",v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"?e.type=v:e.removeAttribute("type"),n!=null?v==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Le(n)):e.value!==""+Le(n)&&(e.value=""+Le(n)):v!=="submit"&&v!=="reset"||e.removeAttribute("value"),n!=null?v==="number"&&e.value==n?xf(e,Le(e.value)):xf(e,Le(n)):a!=null?xf(e,Le(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?e.name=""+Le(R):e.removeAttribute("name")}function Zm(e,n,a,r,u,f,v,R){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){un(e);return}a=a!=null?""+Le(a):"",n=n!=null?""+Le(n):a,R||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=R?e.checked:!!r,e.defaultChecked=!!r,v!=null&&typeof v!="function"&&typeof v!="symbol"&&typeof v!="boolean"&&(e.name=v),un(e)}function xf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function pr(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Le(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function jm(e,n,a){if(n!=null&&(n=""+Le(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Le(a):""}function Km(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(ne(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Le(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),un(e)}function mr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var EM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qm(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||EM.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Jm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",oe=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(Qm(e,u,r),oe=!0)}else for(var f in n)n.hasOwnProperty(f)&&Qm(e,f,n[f])}function Sf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bM=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jl(e){return bM.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ta(){}var Mf=null;function yf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gr=null,_r=null;function $m(e){var n=qt(e);if(n&&(e=n.stateNode)){var a=e[On]||null;t:switch(e=n.stateNode,n.type){case"input":if(vf(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+bi(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[On]||null;if(!u)throw Error(s(90));vf(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Ti(r)}break t;case"textarea":jm(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&pr(e,!!a.multiple,n,!1)}}}var Ef=!1;function tg(e,n,a){if(Ef)return e(n,a);Ef=!0;try{var r=e(n);return r}finally{if(Ef=!1,(gr!==null||_r!==null)&&(ju(),gr&&(n=gr,e=_r,_r=gr=null,$m(n),e)))for(n=0;n<e.length;n++)$m(e[n])}}function Lo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tf=!1;if(va)try{var Oo={};Object.defineProperty(Oo,"passive",{get:function(){Tf=!0}}),window.addEventListener("test",Oo,Oo),window.removeEventListener("test",Oo,Oo)}catch{Tf=!1}var Wa=null,bf=null,Kl=null;function eg(){if(Kl)return Kl;var e,n=bf,a=n.length,r,u="value"in Wa?Wa.value:Wa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var v=a-e;for(r=1;r<=v&&n[a-r]===u[f-r];r++);return Kl=u.slice(e,1<r?1-r:void 0)}function Ql(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Jl(){return!0}function ng(){return!1}function qn(e){function n(a,r,u,f,v){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=v,this.currentTarget=null;for(var R in e)e.hasOwnProperty(R)&&(a=e[R],this[R]=a?a(f):f[R]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Jl:ng,this.isPropagationStopped=ng,this}return E(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Jl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Jl)},persist:function(){},isPersistent:Jl}),n}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$l=qn(Ya),Po=E({},Ya,{view:0,detail:0}),AM=qn(Po),Af,Rf,Io,tu=E({},Po,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Io&&(Io&&e.type==="mousemove"?(Af=e.screenX-Io.screenX,Rf=e.screenY-Io.screenY):Rf=Af=0,Io=e),Af)},movementY:function(e){return"movementY"in e?e.movementY:Rf}}),ig=qn(tu),RM=E({},tu,{dataTransfer:0}),wM=qn(RM),CM=E({},Po,{relatedTarget:0}),wf=qn(CM),DM=E({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),NM=qn(DM),UM=E({},Ya,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),LM=qn(UM),OM=E({},Ya,{data:0}),ag=qn(OM),PM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},IM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FM(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=zM[e])?!!n[e]:!1}function Cf(){return FM}var BM=E({},Po,{key:function(e){if(e.key){var n=PM[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?IM[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cf,charCode:function(e){return e.type==="keypress"?Ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),HM=qn(BM),GM=E({},tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sg=qn(GM),VM=E({},Ya,{submitter:0}),XM=qn(VM),kM=E({},Po,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cf}),WM=qn(kM),YM=E({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),qM=qn(YM),ZM=E({},tu,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jM=qn(ZM),KM=E({},Ya,{newState:0,oldState:0,source:0}),QM=qn(KM),JM=[9,13,27,32],Df=va&&"CompositionEvent"in window,zo=null;va&&"documentMode"in document&&(zo=document.documentMode);var $M=va&&"TextEvent"in window&&!zo,rg=va&&(!Df||zo&&8<zo&&11>=zo),og=" ",lg=!1;function ug(e,n){switch(e){case"keyup":return JM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vr=!1;function ty(e,n){switch(e){case"compositionend":return cg(n);case"keypress":return n.which!==32?null:(lg=!0,og);case"textInput":return e=n.data,e===og&&lg?null:e;default:return null}}function ey(e,n){if(vr)return e==="compositionend"||!Df&&ug(e,n)?(e=eg(),Kl=bf=Wa=null,vr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return rg&&n.locale!=="ko"?null:n.data;default:return null}}var ny={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ny[e.type]:n==="textarea"}function hg(e,n,a,r){gr?_r?_r.push(r):_r=[r]:gr=r,n=ec(n,"onChange"),0<n.length&&(a=new $l("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Fo=null,Bo=null;function iy(e){$_(e,0)}function eu(e){var n=ae(e);if(Ti(n))return e}function dg(e,n){if(e==="change")return n}var pg=!1;if(va){var Nf;if(va){var Uf="oninput"in document;if(!Uf){var mg=document.createElement("div");mg.setAttribute("oninput","return;"),Uf=typeof mg.oninput=="function"}Nf=Uf}else Nf=!1;pg=Nf&&(!document.documentMode||9<document.documentMode)}function gg(){Fo&&(Fo.detachEvent("onpropertychange",_g),Bo=Fo=null)}function _g(e){if(e.propertyName==="value"&&eu(Bo)){var n=[];hg(n,Bo,e,yf(e)),tg(iy,n)}}function ay(e,n,a){e==="focusin"?(gg(),Fo=n,Bo=a,Fo.attachEvent("onpropertychange",_g)):e==="focusout"&&gg()}function sy(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return eu(Bo)}function ry(e,n){if(e==="click")return eu(n)}function oy(e,n){if(e==="input"||e==="change")return eu(n)}function ly(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var hi=typeof Object.is=="function"?Object.is:ly;function Ho(e,n){if(hi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!st.call(n,u)||!hi(e[u],n[u]))return!1}return!0}function Lf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function vg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function xg(e,n){var a=vg(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=vg(a)}}function Sg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Sg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Mg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Lf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Lf(e.document)}return n}function Of(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var uy=va&&"documentMode"in document&&11>=document.documentMode,xr=null,Pf=null,Go=null,If=!1;function yg(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;If||xr==null||xr!==Lf(r)||(r=xr,"selectionStart"in r&&Of(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Go&&Ho(Go,r)||(Go=r,r=ec(Pf,"onSelect"),0<r.length&&(n=new $l("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=xr)))}function Ls(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Sr={animationend:Ls("Animation","AnimationEnd"),animationiteration:Ls("Animation","AnimationIteration"),animationstart:Ls("Animation","AnimationStart"),transitionrun:Ls("Transition","TransitionRun"),transitionstart:Ls("Transition","TransitionStart"),transitioncancel:Ls("Transition","TransitionCancel"),transitionend:Ls("Transition","TransitionEnd")},zf={},Eg={};va&&(Eg=document.createElement("div").style,"AnimationEvent"in window||(delete Sr.animationend.animation,delete Sr.animationiteration.animation,delete Sr.animationstart.animation),"TransitionEvent"in window||delete Sr.transitionend.transition);function Os(e){if(zf[e])return zf[e];if(!Sr[e])return e;var n=Sr[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Eg)return zf[e]=n[a];return e}var Tg=Os("animationend"),bg=Os("animationiteration"),Ag=Os("animationstart"),cy=Os("transitionrun"),fy=Os("transitionstart"),hy=Os("transitioncancel"),Rg=Os("transitionend"),wg=new Map,Ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ff.push("scrollEnd");function Hi(e,n){wg.set(e,n),we(n,[e])}var dy=0;function xa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ki.identifierPrefix;var a=dy++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Cg(e){if(e==null||typeof e=="string")return e;var n=null,a=Hr;if(a!==null)for(var r=0;r<a.length;r++){var u=e[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??e.default}function Sa(e,n){return e=Cg(e),n=Cg(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var nu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ai=[],Mr=0,Bf=0;function iu(){for(var e=Mr,n=Bf=Mr=0;n<e;){var a=Ai[n];Ai[n++]=null;var r=Ai[n];Ai[n++]=null;var u=Ai[n];Ai[n++]=null;var f=Ai[n];if(Ai[n++]=null,r!==null&&u!==null){var v=r.pending;v===null?u.next=u:(u.next=v.next,v.next=u),r.pending=u}f!==0&&Dg(a,u,f)}}function au(e,n,a,r){Ai[Mr++]=e,Ai[Mr++]=n,Ai[Mr++]=a,Ai[Mr++]=r,Bf|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Hf(e,n,a,r){return au(e,n,a,r),su(e)}function Ps(e,n){return au(e,null,null,n),su(e)}function Dg(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-Wt(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function su(e){if(50<ul)throw ul=0,Zu=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var yr={};function py(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(e,n,a,r){return new py(e,n,a,r)}function Gf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ma(e,n){var a=e.alternate;return a===null?(a=ti(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Ng(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function ru(e,n,a,r,u,f){var v=0;if(r=e,typeof r=="function")Gf(r)&&(v=1);else if(typeof r=="string")v=VE(e,a,hn.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(r){case xt:return e=ti(31,a,n,u),e.elementType=xt,e.lanes=f,e;case W:return Is(a.children,u,f,n);case J:v=8,u|=24;break;case ft:return e=ti(12,a,n,u|2),e.elementType=ft,e.lanes=f,e;case k:return e=ti(13,a,n,u),e.elementType=k,e.lanes=f,e;case at:return e=ti(19,a,n,u),e.elementType=at,e.lanes=f,e;case Xt:case U:return e=u|32,e=ti(30,a,n,e),e.elementType=U,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case tt:v=10;break t;case F:v=9;break t;case Y:v=11;break t;case nt:v=14;break t;case ut:v=16,r=null;break t}v=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ti(v,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function Is(e,n,a,r){return e=ti(7,e,r,n),e.lanes=a,e}function Vf(e,n,a){return e=ti(6,e,null,n),e.lanes=a,e}function Ug(e){var n=ti(18,null,null,0);return n.stateNode=e,n}function Xf(e,n,a){return n=ti(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Lg=new WeakMap;function Ri(e,n){if(typeof e=="object"&&e!==null){var a=Lg.get(e);return a!==void 0?a:(n={value:e,source:n,stack:A(n)},Lg.set(e,n),n)}return{value:e,source:n,stack:A(n)}}var Er=[],Tr=0,ou=null,Vo=0,wi=[],Ci=0,qa=null,ea=1,na="";function ya(e,n){Er[Tr++]=Vo,Er[Tr++]=ou,ou=e,Vo=n}function Og(e,n,a){wi[Ci++]=ea,wi[Ci++]=na,wi[Ci++]=qa,qa=e;var r=ea;e=na;var u=32-Wt(r)-1;r&=~(1<<u),a+=1;var f=32-Wt(n)+u;if(30<f){var v=u-u%5;f=(r&(1<<v)-1).toString(32),r>>=v,u-=v,ea=1<<32-Wt(n)+u|a<<u|r,na=f+e}else ea=1<<f|a<<u|r,na=e}function lu(e){e.return!==null&&(ya(e,1),Og(e,1,0))}function kf(e){for(;e===ou;)ou=Er[--Tr],Er[Tr]=null,Vo=Er[--Tr],Er[Tr]=null;for(;e===qa;)qa=wi[--Ci],wi[Ci]=null,na=wi[--Ci],wi[Ci]=null,ea=wi[--Ci],wi[Ci]=null}function Pg(e,n){wi[Ci++]=ea,wi[Ci++]=na,wi[Ci++]=qa,ea=n.id,na=n.overflow,qa=e}var An=null,Qe=null,Se=!1,Za=null,Di=!1,Wf=Error(s(519));function ja(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(Ri(n,e)),Wf}function Ig(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Sn]=e,n[On]=r,a){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(a=0;a<fl.length;a++)Ee(fl[a],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),Zm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Km(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||iv(n.textContent,a)?(r.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),r.onScroll!=null&&Ee("scroll",n),r.onScrollEnd!=null&&Ee("scrollend",n),r.onClick!=null&&(n.onclick=ta),n=!0):n=!1,n||ja(e,!0)}function uu(e){for(An=e.return;An;)switch(An.tag){case 5:case 31:case 13:Di=!1;return;case 27:case 3:Di=!0;return;default:An=An.return}}function br(e){if(e!==An)return!1;if(!Se)return uu(e),Se=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Md(e.type,e.memoizedProps)),a=!a),a&&Qe&&ja(e),uu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=yv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));Qe=yv(e)}else n===27?(n=Qe,fs(e.type)?(e=Dd,Dd=null,Qe=e):Qe=n):Qe=An?Ui(e.stateNode.nextSibling):null;return!0}function zs(){Qe=An=null,Se=!1}function Yf(){var e=Za;return e!==null&&(ii===null?ii=e:ii.push.apply(ii,e),Za=null),e}function Xo(e){Za===null?Za=[e]:Za.push(e)}var qf=Fe(null),Fs=null,Ea=null;function Ka(e,n,a){ie(qf,n._currentValue),n._currentValue=a}function Ta(e){e._currentValue=qf.current,Ne(qf)}function cu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function Zf(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var v=u.child;f=f.firstContext;t:for(;f!==null;){var R=f;f=u;for(var z=0;z<n.length;z++)if(R.context===n[z]){f.lanes|=a,R=f.alternate,R!==null&&(R.lanes|=a),cu(f.return,a,e),r||(v=null);break t}f=R.next}}else if(u.tag===18){if(v=u.return,v===null)throw Error(s(341));v.lanes|=a,f=v.alternate,f!==null&&(f.lanes|=a),cu(v,a,e),v=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,v=u.alternate,v!==null&&(v.lanes|=a),cu(u.return,a,e),v=u.child,v=v!==null?v.sibling:null):v=u.child;if(v!==null)v.return=u;else for(v=u;v!==null;){if(v===e){v=null;break}if(u=v.sibling,u!==null){u.return=v.return,v=u;break}v=v.return}u=v}}function Bs(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var v=u.alternate;if(v===null)throw Error(s(387));if(v=v.memoizedProps,v!==null){var R=u.type;hi(u.pendingProps.value,v.value)||(e!==null?e.push(R):e=[R])}}else if(u===Un.current){if(v=u.alternate,v===null)throw Error(s(387));v.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Kr):e=[Kr])}u=u.return}return e!==null&&Zf(n,e,a,r),n.flags|=262144,e!==null}function fu(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Hs(e){Fs=e,Ea=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return zg(Fs,e)}function hu(e,n){return Fs===null&&Hs(e),zg(e,n)}function zg(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ea===null){if(e===null)throw Error(s(308));Ea=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ea=Ea.next=n;return a}var my=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},gy=o.unstable_scheduleCallback,_y=o.unstable_NormalPriority,mn={$$typeof:tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jf(){return{controller:new my,data:new Map,refCount:0}}function ko(e){e.refCount--,e.refCount===0&&gy(_y,function(){e.controller.abort()})}function Fg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Wo=null;function vy(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Yo=null,Kf=0,Gs=0,Ar=null;function xy(e,n){if(Yo===null){var a=Yo=[];Kf=0,Gs=hd(),Ar={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Kf++,n.then(Bg,Bg),n}function Bg(){if(--Kf===0&&(Wo=null,Yo!==null)){Ar!==null&&(Ar.status="fulfilled");var e=Yo;Yo=null,Gs=0,Ar=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Sy(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Hg=yt.S;yt.S=function(e,n){if(U_=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&xy(e,n),Wo!==null)for(var a=kr;a!==null;)Fg(a,Wo),a=a.next;if(a=e.types,a!==null){for(var r=kr;r!==null;)Fg(r,a),r=r.next;if(Gs!==0){r=Wo,r===null&&(r=Wo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}Hg!==null&&Hg(e,n)};var Vs=Fe(null);function Qf(){var e=Vs.current;return e!==null?e:Ke.pooledCache}function du(e,n){n===null?ie(Vs,Vs.current):ie(Vs,n.pool)}function Gg(){var e=Qf();return e===null?null:{parent:mn._currentValue,pool:e}}var Rr=Error(s(460)),Jf=Error(s(474)),pu=Error(s(542)),mu={then:function(){}};function Vg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Xg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ta,ta),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Wg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(ta,ta);else{if(e=Ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Wg(e),e}throw ks=n,Rr}}function Xs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ks=a,Rr):a}}var ks=null;function kg(){if(ks===null)throw Error(s(459));var e=ks;return ks=null,e}function Wg(e){if(e===Rr||e===pu)throw Error(s(483))}var wr=null,qo=0;function gu(e){var n=qo;return qo+=1,wr===null&&(wr=[]),Xg(wr,e,n)}function Qa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function _u(e,n){throw n.$$typeof===D?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Yg(e){function n(K,X){if(e){var it=K.deletions;it===null?(K.deletions=[X],K.flags|=16):it.push(X)}}function a(K,X){if(!e)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function u(K,X){return K=Ma(K,X),K.index=0,K.sibling=null,K}function f(K,X,it){return K.index=it,e?(it=K.alternate,it!==null?(it=it.index,it<X?(K.flags|=2,X):it):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function v(K){return e&&K.alternate===null&&(K.flags|=134217730),K}function R(K,X,it,_t){return X===null||X.tag!==6?(X=Vf(it,K.mode,_t),X.return=K,X):(X=u(X,it),X.return=K,X)}function z(K,X,it,_t){var Yt=it.type;return Yt===W?(K=ct(K,X,it.props.children,_t,it.key),Qa(K,it),K):X!==null&&(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Xs(Yt)===X.type)?(X=u(X,it.props),Qa(X,it),X.return=K,X):(X=ru(it.type,it.key,it.props,null,K.mode,_t),Qa(X,it),X.return=K,X)}function Q(K,X,it,_t){return X===null||X.tag!==4||X.stateNode.containerInfo!==it.containerInfo||X.stateNode.implementation!==it.implementation?(X=Xf(it,K.mode,_t),X.return=K,X):(X=u(X,it.children||[]),X.return=K,X)}function ct(K,X,it,_t,Yt){return X===null||X.tag!==7?(X=Is(it,K.mode,_t,Yt),X.return=K,X):(X=u(X,it),X.return=K,X)}function vt(K,X,it){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=Vf(""+X,K.mode,it),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case G:return it=ru(X.type,X.key,X.props,null,K.mode,it),Qa(it,X),it.return=K,it;case H:return X=Xf(X,K.mode,it),X.return=K,X;case ut:return X=Xs(X),vt(K,X,it)}if(ne(X)||Et(X))return X=Is(X,K.mode,it,null),X.return=K,X;if(typeof X.then=="function")return vt(K,gu(X),it);if(X.$$typeof===tt)return vt(K,hu(K,X),it);_u(K,X)}return null}function Z(K,X,it,_t){var Yt=X!==null?X.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Yt!==null?null:R(K,X,""+it,_t);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case G:return it.key===Yt?z(K,X,it,_t):null;case H:return it.key===Yt?Q(K,X,it,_t):null;case ut:return it=Xs(it),Z(K,X,it,_t)}if(ne(it)||Et(it))return Yt!==null?null:ct(K,X,it,_t,null);if(typeof it.then=="function")return Z(K,X,gu(it),_t);if(it.$$typeof===tt)return Z(K,X,hu(K,it),_t);_u(K,it)}return null}function lt(K,X,it,_t,Yt){if(typeof _t=="string"&&_t!==""||typeof _t=="number"||typeof _t=="bigint")return K=K.get(it)||null,R(X,K,""+_t,Yt);if(typeof _t=="object"&&_t!==null){switch(_t.$$typeof){case G:return K=K.get(_t.key===null?it:_t.key)||null,z(X,K,_t,Yt);case H:return K=K.get(_t.key===null?it:_t.key)||null,Q(X,K,_t,Yt);case ut:return _t=Xs(_t),lt(K,X,it,_t,Yt)}if(ne(_t)||Et(_t))return K=K.get(it)||null,ct(X,K,_t,Yt,null);if(typeof _t.then=="function")return lt(K,X,it,gu(_t),Yt);if(_t.$$typeof===tt)return lt(K,X,it,hu(X,_t),Yt);_u(X,_t)}return null}function Ft(K,X,it,_t){for(var Yt=null,Ae=null,Qt=X,se=X=0,vn=null;Qt!==null&&se<it.length;se++){Qt.index>se?(vn=Qt,Qt=null):vn=Qt.sibling;var De=Z(K,Qt,it[se],_t);if(De===null){Qt===null&&(Qt=vn);break}e&&Qt&&De.alternate===null&&n(K,Qt),X=f(De,X,se),Ae===null?Yt=De:Ae.sibling=De,Ae=De,Qt=vn}if(se===it.length)return a(K,Qt),Se&&ya(K,se),Yt;if(Qt===null){for(;se<it.length;se++)Qt=vt(K,it[se],_t),Qt!==null&&(X=f(Qt,X,se),Ae===null?Yt=Qt:Ae.sibling=Qt,Ae=Qt);return Se&&ya(K,se),Yt}for(Qt=r(Qt);se<it.length;se++)vn=lt(Qt,K,se,it[se],_t),vn!==null&&(e&&(De=vn.alternate,De!==null&&Qt.delete(De.key===null?se:De.key)),X=f(vn,X,se),Ae===null?Yt=vn:Ae.sibling=vn,Ae=vn);return e&&Qt.forEach(function(gs){return n(K,gs)}),Se&&ya(K,se),Yt}function jt(K,X,it,_t){if(it==null)throw Error(s(151));for(var Yt=null,Ae=null,Qt=X,se=X=0,vn=null,De=it.next();Qt!==null&&!De.done;se++,De=it.next()){Qt.index>se?(vn=Qt,Qt=null):vn=Qt.sibling;var gs=Z(K,Qt,De.value,_t);if(gs===null){Qt===null&&(Qt=vn);break}e&&Qt&&gs.alternate===null&&n(K,Qt),X=f(gs,X,se),Ae===null?Yt=gs:Ae.sibling=gs,Ae=gs,Qt=vn}if(De.done)return a(K,Qt),Se&&ya(K,se),Yt;if(Qt===null){for(;!De.done;se++,De=it.next())De=vt(K,De.value,_t),De!==null&&(X=f(De,X,se),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return Se&&ya(K,se),Yt}for(Qt=r(Qt);!De.done;se++,De=it.next())De=lt(Qt,K,se,De.value,_t),De!==null&&(e&&(vn=De.alternate,vn!==null&&Qt.delete(vn.key===null?se:vn.key)),X=f(De,X,se),Ae===null?Yt=De:Ae.sibling=De,Ae=De);return e&&Qt.forEach(function(tT){return n(K,tT)}),Se&&ya(K,se),Yt}function ge(K,X,it,_t){if(typeof it=="object"&&it!==null&&it.type===W&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case G:t:{for(var Yt=it.key;X!==null;){if(X.key===Yt){if(Yt=it.type,Yt===W){if(X.tag===7){a(K,X.sibling),_t=u(X,it.props.children),Qa(_t,it),_t.return=K,K=_t;break t}}else if(X.elementType===Yt||typeof Yt=="object"&&Yt!==null&&Yt.$$typeof===ut&&Xs(Yt)===X.type){a(K,X.sibling),_t=u(X,it.props),Qa(_t,it),_t.return=K,K=_t;break t}a(K,X);break}else n(K,X);X=X.sibling}it.type===W?(_t=Is(it.props.children,K.mode,_t,it.key),Qa(_t,it),_t.return=K,K=_t):(_t=ru(it.type,it.key,it.props,null,K.mode,_t),Qa(_t,it),_t.return=K,K=_t)}return v(K);case H:t:{for(Yt=it.key;X!==null;){if(X.key===Yt)if(X.tag===4&&X.stateNode.containerInfo===it.containerInfo&&X.stateNode.implementation===it.implementation){a(K,X.sibling),_t=u(X,it.children||[]),_t.return=K,K=_t;break t}else{a(K,X);break}else n(K,X);X=X.sibling}_t=Xf(it,K.mode,_t),_t.return=K,K=_t}return v(K);case ut:return it=Xs(it),ge(K,X,it,_t)}if(ne(it))return Ft(K,X,it,_t);if(Et(it)){if(Yt=Et(it),typeof Yt!="function")throw Error(s(150));return it=Yt.call(it),jt(K,X,it,_t)}if(typeof it.then=="function")return ge(K,X,gu(it),_t);if(it.$$typeof===tt)return ge(K,X,hu(K,it),_t);_u(K,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,X!==null&&X.tag===6?(a(K,X.sibling),_t=u(X,it),_t.return=K,K=_t):(a(K,X),_t=Vf(it,K.mode,_t),_t.return=K,K=_t),v(K)):a(K,X)}return function(K,X,it,_t){try{qo=0;var Yt=ge(K,X,it,_t);return wr=null,Yt}catch(Qt){if(Qt===Rr||Qt===pu)throw Qt;var Ae=ti(29,Qt,null,K.mode);return Ae.lanes=_t,Ae.return=K,Ae}}}var Ws=Yg(!0),qg=Yg(!1),Ja=!1;function $f(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function th(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ts(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=su(e),Dg(e,null,a),n}return au(e,r,n,a),su(e)}function Zo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Do(e,a)}}function eh(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var v={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=v:f=f.next=v,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var nh=!1;function jo(){if(nh){var e=Ar;if(e!==null)throw e}}function Ko(e,n,a,r){nh=!1;var u=e.updateQueue;Ja=!1;var f=u.firstBaseUpdate,v=u.lastBaseUpdate,R=u.shared.pending;if(R!==null){u.shared.pending=null;var z=R,Q=z.next;z.next=null,v===null?f=Q:v.next=Q,v=z;var ct=e.alternate;ct!==null&&(ct=ct.updateQueue,R=ct.lastBaseUpdate,R!==v&&(R===null?ct.firstBaseUpdate=Q:R.next=Q,ct.lastBaseUpdate=z))}if(f!==null){var vt=u.baseState;v=0,ct=Q=z=null,R=f;do{var Z=R.lane&-536870913,lt=Z!==R.lane;if(lt?(be&Z)===Z:(r&Z)===Z){Z!==0&&Z===Gs&&(nh=!0),ct!==null&&(ct=ct.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});t:{var Ft=e,jt=R;Z=n;var ge=a;switch(jt.tag){case 1:if(Ft=jt.payload,typeof Ft=="function"){vt=Ft.call(ge,vt,Z);break t}vt=Ft;break t;case 3:Ft.flags=Ft.flags&-65537|128;case 0:if(Ft=jt.payload,Z=typeof Ft=="function"?Ft.call(ge,vt,Z):Ft,Z==null)break t;vt=E({},vt,Z);break t;case 2:Ja=!0}}Z=R.callback,Z!==null&&(e.flags|=64,lt&&(e.flags|=8192),lt=u.callbacks,lt===null?u.callbacks=[Z]:lt.push(Z))}else lt={lane:Z,tag:R.tag,payload:R.payload,callback:R.callback,next:null},ct===null?(Q=ct=lt,z=vt):ct=ct.next=lt,v|=Z;if(R=R.next,R===null){if(R=u.shared.pending,R===null)break;lt=R,R=lt.next,lt.next=null,u.lastBaseUpdate=lt,u.shared.pending=null}}while(!0);ct===null&&(z=vt),u.baseState=z,u.firstBaseUpdate=Q,u.lastBaseUpdate=ct,f===null&&(u.shared.lanes=0),os|=v,e.lanes=v,e.memoizedState=vt}}function Zg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function jg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Zg(a[e],n)}var es=Fe(null),vu=Fe(0);function Kg(e,n){e=Ca,ie(vu,e),ie(es,n),Ca=e|n.baseLanes}function ih(){ie(vu,Ca),ie(es,es.current)}function ah(){Ca=vu.current,Ne(es),Ne(vu)}var In=Fe(null),Xn=null;function ns(e){var n=e.alternate;ie(zn,zn.current&1),ie(In,e),Xn===null&&(n===null||es.current!==null||n.memoizedState!==null)&&(Xn=e)}function sh(e){ie(zn,zn.current),ie(In,e),Xn===null&&(Xn=e)}function Qg(e){e.tag===22?(ie(zn,zn.current),ie(In,e),Xn===null&&(Xn=e)):is()}function is(){ie(zn,zn.current),ie(In,In.current)}function di(e){Ne(In),Xn===e&&(Xn=null),Ne(zn)}var zn=Fe(0);function Qo(e,n){ie(In,In.current),ie(zn,n)}function rh(e){Ne(zn),Ne(In),Xn===e&&(Xn=null)}function xu(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||wd(a)||Cd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,me=null,Ze=null,gn=null,Su=!1,Cr=!1,Ys=!1,Mu=0,Jo=0,Dr=null,My=0;function cn(){throw Error(s(321))}function oh(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!hi(e[a],n[a]))return!1;return!0}function lh(e,n,a,r,u,f){return ba=f,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=e===null||e.memoizedState===null?O0:P0,Ys=!1,f=a(r,u),Ys=!1,Cr&&(f=$g(n,a,r,u)),Jg(e),f}function Jg(e){yt.H=wu;var n=Ze!==null&&Ze.next!==null;if(ba=0,gn=Ze=me=null,Su=!1,Jo=0,Dr=null,n)throw Error(s(300));e===null||_n||(e=e.dependencies,e!==null&&fu(e)&&(_n=!0))}function $g(e,n,a,r){me=e;var u=0;do{if(Cr&&(Dr=null),Jo=0,Cr=!1,25<=u)throw Error(s(301));if(u+=1,gn=Ze=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}yt.H=Cy,f=n(a,r)}while(Cr);return f}function yy(){var e=yt.H,n=e.useState()[0];return n=typeof n.then=="function"?$o(n):n,e=e.useState()[0],(Ze!==null?Ze.memoizedState:null)!==e&&(me.flags|=1024),n}function uh(){var e=Mu!==0;return Mu=0,e}function ch(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function fh(e){if(Su){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Su=!1}ba=0,gn=Ze=me=null,Cr=!1,Jo=Mu=0,Dr=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?me.memoizedState=gn=e:gn=gn.next=e,gn}function pn(){if(Ze===null){var e=me.alternate;e=e!==null?e.memoizedState:null}else e=Ze.next;var n=gn===null?me.memoizedState:gn.next;if(n!==null)gn=n,Ze=e;else{if(e===null)throw me.alternate===null?Error(s(467)):Error(s(310));Ze=e,e={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},gn===null?me.memoizedState=gn=e:gn=gn.next=e}return gn}function yu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(e){var n=Jo;return Jo+=1,Dr===null&&(Dr=[]),e=Xg(Dr,e,n),n=me,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?O0:P0),e}function Eu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return $o(e);if(e.$$typeof===et)return;if(e.$$typeof===tt)return Pn(e)}throw Error(s(438,String(e)))}function hh(e){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=me.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=yu(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=ee;return n.index++,a}function Aa(e,n){return typeof n=="function"?n(e):n}function Tu(e){var n=pn();return dh(n,Ze,e)}function dh(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var v=u.next;u.next=f.next,f.next=v}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var R=v=null,z=null,Q=n,ct=!1;do{var vt=Q.lane&-536870913;if(vt!==Q.lane?(be&vt)===vt:(ba&vt)===vt){var Z=Q.revertLane;if(Z===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),vt===Gs&&(ct=!0);else if((ba&Z)===Z){Q=Q.next,Z===Gs&&(ct=!0);continue}else vt={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(R=z=vt,v=f):z=z.next=vt,me.lanes|=Z,os|=Z;vt=Q.action,Ys&&a(f,vt),f=Q.hasEagerState?Q.eagerState:a(f,vt)}else Z={lane:vt,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(R=z=Z,v=f):z=z.next=Z,me.lanes|=vt,os|=vt;Q=Q.next}while(Q!==null&&Q!==n);if(z===null?v=f:z.next=R,!hi(f,e.memoizedState)&&(_n=!0,ct&&(a=Ar,a!==null)))throw a;e.memoizedState=f,e.baseState=v,e.baseQueue=z,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ph(e){var n=pn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var v=u=u.next;do f=e(f,v.action),v=v.next;while(v!==u);hi(f,n.memoizedState)||(_n=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function t0(e,n,a){var r=me,u=pn(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var v=!hi((Ze||u).memoizedState,a);if(v&&(u.memoizedState=a,_n=!0),u=u.queue,_h(i0.bind(null,r,u,e),[e]),e=u.getSnapshot!==n||v||gn!==null&&(gn.memoizedState.tag&1)!==0,Nr(e?9:8,{destroy:void 0},n0.bind(null,r,u,a,n),null),e){if(r.flags|=2048,Ke===null)throw Error(s(349));f||(ba&127)!==0||e0(r,n,a)}return a}function e0(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=yu(),me.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function n0(e,n,a,r){n.value=a,n.getSnapshot=r,a0(n)&&s0(e)}function i0(e,n,a){return a(function(){a0(n)&&s0(e)})}function a0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!hi(e,a)}catch{return!0}}function s0(e){var n=Ps(e,2);n!==null&&ai(n,e,2)}function mh(e){var n=Zn();if(typeof e=="function"){var a=e;if(e=a(),Ys){bt(!0);try{a()}finally{bt(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:e},n}function r0(e,n,a,r){return e.baseState=a,dh(e,Ze,typeof r=="function"?r:Aa)}function Ey(e,n,a,r,u){if(Ru(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(v){f.listeners.push(v)}};yt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,o0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function o0(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=yt.T,v={};v.types=f!==null?f.types:null,yt.T=v;try{var R=a(u,r),z=yt.S;z!==null&&z(v,R),l0(e,n,R)}catch(Q){gh(e,n,Q)}finally{f!==null&&v.types!==null&&(f.types=v.types),yt.T=f}}else try{f=a(u,r),l0(e,n,f)}catch(Q){gh(e,n,Q)}}function l0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){u0(e,n,r)},function(r){return gh(e,n,r)}):u0(e,n,a)}function u0(e,n,a){n.status="fulfilled",n.value=a,c0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,o0(e,a)))}function gh(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,c0(n),n=n.next;while(n!==r)}e.action=null}function c0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function f0(e,n){return n}function h0(e,n){if(Se){var a=Ke.formState;if(a!==null){t:{var r=me;if(Se){if(Qe){e:{for(var u=Qe,f=Di;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ui(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Qe=Ui(u.nextSibling),r=u.data==="F!";break t}}ja(r)}r=!1}r&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:f0,lastRenderedState:n},a.queue=r,a=N0.bind(null,me,r),r.dispatch=a,r=mh(!1),f=yh.bind(null,me,!1,r.queue),r=Zn(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=Ey.bind(null,me,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function d0(e){var n=pn();return p0(n,Ze,e)}function p0(e,n,a){if(n=dh(e,n,f0)[0],e=Tu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=$o(n)}catch(v){throw v===Rr?pu:v}else r=n;n=pn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(me.flags|=2048,Nr(9,{destroy:void 0},Ty.bind(null,u,a),null)),[r,f,e]}function Ty(e,n){e.action=n}function m0(e){var n=pn(),a=Ze;if(a!==null)return p0(n,a,e);pn(),n=n.memoizedState,a=pn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Nr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=me.updateQueue,n===null&&(n=yu(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function g0(){return pn().memoizedState}function bu(e,n,a,r){var u=Zn();me.flags|=e,u.memoizedState=Nr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Au(e,n,a,r){var u=pn();r=r===void 0?null:r;var f=u.memoizedState.inst;Ze!==null&&r!==null&&oh(r,Ze.memoizedState.deps)?u.memoizedState=Nr(n,f,a,r):(me.flags|=e,u.memoizedState=Nr(1|n,f,a,r))}function _0(e,n){bu(8390656,8,e,n)}function _h(e,n){Au(2048,8,e,n)}function by(e){me.flags|=4;var n=me.updateQueue;if(n===null)n=yu(),me.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function v0(e){var n=pn().memoizedState;return by({ref:n,nextImpl:e}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function x0(e,n){return Au(4,2,e,n)}function S0(e,n){return Au(4,4,e,n)}function M0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function y0(e,n,a){a=a!=null?a.concat([e]):null,Au(4,4,M0.bind(null,n,e),a)}function vh(){}function E0(e,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&oh(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function T0(e,n){var a=pn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&oh(n,r[1]))return r[0];if(r=e(),Ys){bt(!0);try{e()}finally{bt(!1)}}return a.memoizedState=[r,n],r}function xh(e,n,a){return a===void 0||(ba&1073741824)!==0&&(be&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=O_(),me.lanes|=e,os|=e,a)}function b0(e,n,a,r){return hi(a,n)?a:es.current!==null?(e=xh(e,a,r),hi(e,n)||(_n=!0),e):(ba&106)===0||(ba&1073741824)!==0&&(be&261930)===0?(_n=!0,e.memoizedState=a):(e=O_(),me.lanes|=e,os|=e,n)}function A0(e,n,a,r,u){var f=Gt.p;Gt.p=f!==0&&8>f?f:8;var v=yt.T,R={};R.types=v!==null?v.types:null,yt.T=R,yh(e,!1,n,a);try{var z=u(),Q=yt.S;if(Q!==null&&Q(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var ct=Sy(z,r);tl(e,n,ct,_i(e))}else tl(e,n,r,_i(e))}catch(vt){tl(e,n,{then:function(){},status:"rejected",reason:vt},_i())}finally{Gt.p=f,v!==null&&R.types!==null&&(v.types=R.types),yt.T=v}}function Ay(){}function Sh(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=R0(e).queue;A0(e,u,n,Me,a===null?Ay:function(){return w0(e),a(r)})}function R0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Me,baseState:Me,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:Me},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function w0(e){var n=R0(e);n.next===null&&(n=e.alternate.memoizedState),tl(e,n.next.queue,{},_i())}function Mh(){return Pn(Kr)}function C0(){return pn().memoizedState}function D0(){return pn().memoizedState}function Ry(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=_i();e=$a(a);var r=ts(n,e,a);r!==null&&(ai(r,n,a),Zo(r,n,a)),n={cache:jf()},e.payload=n;return}n=n.return}}function wy(e,n,a){var r=_i();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Ru(e)?U0(n,a):(a=Hf(e,n,a,r),a!==null&&(ai(a,e,r),L0(a,n,r)))}function N0(e,n,a){var r=_i();tl(e,n,a,r)}function tl(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ru(e))U0(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var v=n.lastRenderedState,R=f(v,a);if(u.hasEagerState=!0,u.eagerState=R,hi(R,v))return au(e,n,u,0),Ke===null&&iu(),!1}catch{}if(a=Hf(e,n,u,r),a!==null)return ai(a,e,r),L0(a,n,r),!0}return!1}function yh(e,n,a,r){if(r={lane:2,revertLane:hd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Ru(e)){if(n)throw Error(s(479))}else n=Hf(e,a,r,2),n!==null&&ai(n,e,2)}function Ru(e){var n=e.alternate;return e===me||n!==null&&n===me}function U0(e,n){Cr=Su=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function L0(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Do(e,a)}}var wu={readContext:Pn,use:Eu,useCallback:cn,useContext:cn,useEffect:cn,useImperativeHandle:cn,useLayoutEffect:cn,useInsertionEffect:cn,useMemo:cn,useReducer:cn,useRef:cn,useState:cn,useDebugValue:cn,useDeferredValue:cn,useTransition:cn,useSyncExternalStore:cn,useId:cn,useHostTransitionStatus:cn,useFormState:cn,useActionState:cn,useOptimistic:cn,useMemoCache:cn,useCacheRefresh:cn,useEffectEvent:cn},O0={readContext:Pn,use:Eu,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:_0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,bu(4194308,4,M0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return bu(4194308,4,e,n)},useInsertionEffect:function(e,n){bu(4,2,e,n)},useMemo:function(e,n){var a=Zn();n=n===void 0?null:n;var r=e();if(Ys){bt(!0);try{e()}finally{bt(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Zn();if(a!==void 0){var u=a(n);if(Ys){bt(!0);try{a(n)}finally{bt(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=wy.bind(null,me,e),[r.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=mh(e);var n=e.queue,a=N0.bind(null,me,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:vh,useDeferredValue:function(e,n){var a=Zn();return xh(a,e,n)},useTransition:function(){var e=mh(!1);return e=A0.bind(null,me,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=me,u=Zn();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(be&127)!==0||e0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,_0(i0.bind(null,r,f,e),[e]),r.flags|=2048,Nr(9,{destroy:void 0},n0.bind(null,r,f,a,n),null),a},useId:function(){var e=Zn(),n=Ke.identifierPrefix;if(Se){var a=na,r=ea;a=(r&~(1<<32-Wt(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Mu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=My++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Mh,useFormState:h0,useActionState:h0,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=yh.bind(null,me,!0,a),a.dispatch=n,[e,n]},useMemoCache:hh,useCacheRefresh:function(){return Zn().memoizedState=Ry.bind(null,me)},useEffectEvent:function(e){var n=Zn(),a={impl:e};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},P0={readContext:Pn,use:Eu,useCallback:E0,useContext:Pn,useEffect:_h,useImperativeHandle:y0,useInsertionEffect:x0,useLayoutEffect:S0,useMemo:T0,useReducer:Tu,useRef:g0,useState:function(){return Tu(Aa)},useDebugValue:vh,useDeferredValue:function(e,n){var a=pn();return b0(a,Ze.memoizedState,e,n)},useTransition:function(){var e=Tu(Aa)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:$o(e),n]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Mh,useFormState:d0,useActionState:d0,useOptimistic:function(e,n){var a=pn();return r0(a,Ze,e,n)},useMemoCache:hh,useCacheRefresh:D0,useEffectEvent:v0},Cy={readContext:Pn,use:Eu,useCallback:E0,useContext:Pn,useEffect:_h,useImperativeHandle:y0,useInsertionEffect:x0,useLayoutEffect:S0,useMemo:T0,useReducer:ph,useRef:g0,useState:function(){return ph(Aa)},useDebugValue:vh,useDeferredValue:function(e,n){var a=pn();return Ze===null?xh(a,e,n):b0(a,Ze.memoizedState,e,n)},useTransition:function(){var e=ph(Aa)[0],n=pn().memoizedState;return[typeof e=="boolean"?e:$o(e),n]},useSyncExternalStore:t0,useId:C0,useHostTransitionStatus:Mh,useFormState:m0,useActionState:m0,useOptimistic:function(e,n){var a=pn();return Ze!==null?r0(a,Ze,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:hh,useCacheRefresh:D0,useEffectEvent:v0};function Eh(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:E({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Th={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=_i(),u=$a(r);u.payload=n,a!=null&&(u.callback=a),n=ts(e,u,r),n!==null&&(ai(n,e,r),Zo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=_i(),u=$a(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=ts(e,u,r),n!==null&&(ai(n,e,r),Zo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=_i(),r=$a(a);r.tag=2,n!=null&&(r.callback=n),n=ts(e,r,a),n!==null&&(ai(n,e,a),Zo(n,e,a))}};function I0(e,n,a,r,u,f,v){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,v):n.prototype&&n.prototype.isPureReactComponent?!Ho(a,r)||!Ho(u,f):!0}function z0(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Th.enqueueReplaceState(n,n.state,null)}function qs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=E({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function F0(e){nu(e)}function B0(e){console.error(e)}function H0(e){nu(e)}function Cu(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function G0(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function bh(e,n,a){return a=$a(a),a.tag=3,a.payload={element:null},a.callback=function(){Cu(e,n)},a}function V0(e){return e=$a(e),e.tag=3,e}function X0(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){G0(n,a,r)}}var v=a.stateNode;v!==null&&typeof v.componentDidCatch=="function"&&(e.callback=function(){G0(n,a,r),typeof u!="function"&&(ls===null?ls=new Set([this]):ls.add(this));var R=r.stack;this.componentDidCatch(r.value,{componentStack:R!==null?R:""})})}function Dy(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Bs(n,a,u,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Xn===null?Ku():a.alternate===null&&fn===0&&(fn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===mu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),ud(e,r,u)),!1;case 22:return a.flags|=65536,r===mu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),ud(e,r,u)),!1}throw Error(s(435,a.tag))}return ud(e,r,u),Ku(),!1}if(Se)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==Wf&&(e=Error(s(422),{cause:r}),Xo(Ri(e,a)))):(r!==Wf&&(n=Error(s(423),{cause:r}),Xo(Ri(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=Ri(r,a),u=bh(e.stateNode,r,u),eh(e,u),fn!==4&&(fn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ri(f,a),ll===null?ll=[f]:ll.push(f),fn!==4&&(fn=2),n===null)return!0;r=Ri(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=bh(a.stateNode,r,e),eh(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ls===null||!ls.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=V0(u),X0(u,e,a,r),eh(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ah=Error(s(461)),_n=!1;function Mn(e,n,a,r){n.child=e===null?qg(n,null,a,r):Ws(n,e.child,a,r)}function k0(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var v={};for(var R in r)R!=="ref"&&(v[R]=r[R])}else v=r;return Hs(n),r=lh(e,n,a,v,f,u),R=uh(),e!==null&&!_n?(ch(e,n,u),Ra(e,n,u)):(Se&&R&&lu(n),n.flags|=1,Mn(e,n,r,u),n.child)}function W0(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!Gf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Y0(e,n,f,r,u)):(e=ru(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!Oh(e,u)){var v=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ho,a(v,r)&&e.ref===n.ref)return Ra(e,n,u)}return n.flags|=1,e=Ma(f,r),e.ref=n.ref,e.return=n,n.child=e}function Y0(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Ho(f,r)&&e.ref===n.ref)if(_n=!1,n.pendingProps=r=f,Oh(e,u))(e.flags&131072)!==0&&(_n=!0);else return n.lanes=e.lanes,Ra(e,n,u)}return Rh(e,n,a,r,u)}function q0(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Z0(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&du(n,f!==null?f.cachePool:null),f!==null?Kg(n,f):ih(),Qg(n);else return r=n.lanes=536870912,Z0(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(du(n,f.cachePool),Kg(n,f),is(),n.memoizedState=null):(e!==null&&du(n,null),ih(),is());return Mn(e,n,u,a),n.child}function el(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Z0(e,n,a,r,u){var f=Qf();return f=f===null?null:{parent:mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&du(n,null),ih(),Qg(n),e!==null&&Bs(e,n,r,!0),n.childLanes=u,null}function Du(e,n){return n=Nu({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function j0(e,n,a){return Ws(n,e.child,null,a),e=Du(n,n.pendingProps),e.flags|=2,di(n),n.memoizedState=null,e}function Ny(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Se){if(r.mode==="hidden")return e=Du(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},el(null,e);if(sh(n),(e=Qe)?(e=Mv(e,Di),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=Ug(e),a.return=n,n.child=a,An=n,Qe=null)):e=null,e===null)throw ja(n);return n.lanes=536870912,null}return Du(n,r)}var f=e.memoizedState;if(f!==null){var v=f.dehydrated;if(sh(n),u)if(n.flags&256)n.flags&=-257,n=j0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(_n||Bs(e,n,a,!1),u=(a&e.childLanes)!==0,_n||u){if(es.current===null){if(r=Ke,r!==null&&(v=ka(r,a),v!==0&&v!==f.retryLane))throw f.retryLane=v,Ps(e,v),ai(r,e,v),Ah;Ku()}n=j0(e,n,a)}else e=f.treeContext,Qe=Ui(v.nextSibling),An=n,Se=!0,Za=null,Di=!1,e!==null&&Pg(n,e),n=Du(n,r),n.flags|=134221824;return n}return e=Ma(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ur(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Rh(e,n,a,r,u){return Hs(n),a=lh(e,n,a,r,void 0,u),r=uh(),e!==null&&!_n?(ch(e,n,u),Ra(e,n,u)):(Se&&r&&lu(n),n.flags|=1,Mn(e,n,a,u),n.child)}function K0(e,n,a,r,u,f){return Hs(n),n.updateQueue=null,a=$g(n,r,a,u),Jg(e),r=uh(),e!==null&&!_n?(ch(e,n,f),Ra(e,n,f)):(Se&&r&&lu(n),n.flags|=1,Mn(e,n,a,f),n.child)}function Q0(e,n,a,r,u){if(Hs(n),n.stateNode===null){var f=yr,v=a.contextType;typeof v=="object"&&v!==null&&(f=Pn(v)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Th,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},$f(n),v=a.contextType,f.context=typeof v=="object"&&v!==null?Pn(v):yr,f.state=n.memoizedState,v=a.getDerivedStateFromProps,typeof v=="function"&&(Eh(n,a,v,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(v=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),v!==f.state&&Th.enqueueReplaceState(f,f.state,null),Ko(n,r,f,u),jo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var R=n.memoizedProps,z=qs(a,R);f.props=z;var Q=f.context,ct=a.contextType;v=yr,typeof ct=="object"&&ct!==null&&(v=Pn(ct));var vt=a.getDerivedStateFromProps;ct=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",R=n.pendingProps!==R,ct||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(R||Q!==v)&&z0(n,f,r,v),Ja=!1;var Z=n.memoizedState;f.state=Z,Ko(n,r,f,u),jo(),Q=n.memoizedState,R||Z!==Q||Ja?(typeof vt=="function"&&(Eh(n,a,vt,r),Q=n.memoizedState),(z=Ja||I0(n,a,z,r,Z,Q,v))?(ct||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Q),f.props=r,f.state=Q,f.context=v,r=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,th(e,n),v=n.memoizedProps,ct=qs(a,v),f.props=ct,vt=n.pendingProps,Z=f.context,Q=a.contextType,z=yr,typeof Q=="object"&&Q!==null&&(z=Pn(Q)),R=a.getDerivedStateFromProps,(Q=typeof R=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(v!==vt||Z!==z)&&z0(n,f,r,z),Ja=!1,Z=n.memoizedState,f.state=Z,Ko(n,r,f,u),jo();var lt=n.memoizedState;v!==vt||Z!==lt||Ja||e!==null&&e.dependencies!==null&&fu(e.dependencies)?(typeof R=="function"&&(Eh(n,a,R,r),lt=n.memoizedState),(ct=Ja||I0(n,a,ct,r,Z,lt,z)||e!==null&&e.dependencies!==null&&fu(e.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,lt,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,lt,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=lt),f.props=r,f.state=lt,f.context=z,r=ct):(typeof f.componentDidUpdate!="function"||v===e.memoizedProps&&Z===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||v===e.memoizedProps&&Z===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ur(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Ws(n,e.child,null,u),n.child=Ws(n,null,a,u)):Mn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Ra(e,n,u),e}function J0(e,n,a,r){return zs(),n.flags|=256,Mn(e,n,a,r),n.child}var wh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ch(e){return{baseLanes:e,cachePool:Gg()}}function Dh(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=gi),e}function $0(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,v;if((v=f)||(v=e!==null&&e.memoizedState===null?!1:(zn.current&2)!==0),v&&(u=!0,n.flags&=-129),v=(n.flags&32)!==0,n.flags&=-33,e===null){if(Se){if(u?ns(n):is(),(e=Qe)?(e=Mv(e,Di),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:ea,overflow:na}:null,retryLane:536870912,hydrationErrors:null},a=Ug(e),a.return=n,n.child=a,An=n,Qe=null)):e=null,e===null)throw ja(n);return Cd(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(is(),u=n.mode,f=Nu({mode:"hidden",children:f},u),r=Is(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Ch(a),r.childLanes=Dh(e,v,a),n.memoizedState=wh,el(null,r)):(ns(n),Nh(n,f))}var R=e.memoizedState;if(R!==null){var z=R.dehydrated;if(z!==null)return Uy(e,n,f,v,r,z,R,a)}return u?(is(),u=r.fallback,f=n.mode,R=e.child,z=R.sibling,r=Ma(R,{mode:"hidden",children:r.children}),r.subtreeFlags=R.subtreeFlags&1206910976,z!==null?u=Ma(z,u):(u=Is(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,el(null,r),r=n.child,u=e.child.memoizedState,u===null?u=Ch(a):(f=u.cachePool,f!==null?(R=mn._currentValue,f=f.parent!==R?{parent:R,pool:R}:f):f=Gg(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Dh(e,v,a),n.memoizedState=wh,el(e.child,r)):(ns(n),a=e.child,e=a.sibling,a=Ma(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(v=n.deletions,v===null?(n.deletions=[e],n.flags|=16):v.push(e)),n.child=a,n.memoizedState=null,a)}function Nh(e,n){return n=Nu({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Nu(e,n){return e=ti(22,e,null,n),e.lanes=0,e}function Uu(e,n,a){return Ws(n,e.child,null,a),e=Nh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Uy(e,n,a,r,u,f,v,R){if(a)return n.flags&256?(ns(n),n.flags&=-257,Uu(e,n,R)):n.memoizedState!==null?(is(),n.child=e.child,n.flags|=128,null):(is(),f=u.fallback,v=n.mode,u=Nu({mode:"visible",children:u.children},v),f=Is(f,v,R,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ws(n,e.child,null,R),u=n.child,u.memoizedState=Ch(R),u.childLanes=Dh(e,r,R),n.memoizedState=wh,el(null,u));if(ns(n),Cd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var z=r.dgst;return r=z,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Xo({value:u,source:null,stack:null})),Uu(e,n,R)}if(_n||Bs(e,n,R,!1),r=(R&e.childLanes)!==0,_n||r){if(es.current!==null)return Uu(e,n,R);if(r=Ke,r!==null&&(u=ka(r,R),u!==0&&u!==v.retryLane))throw v.retryLane=u,Ps(e,u),ai(r,e,u),Ah;return wd(f)||Ku(),Uu(e,n,R)}return wd(f)?(n.flags|=192,n.child=e.child,null):(e=v.treeContext,Qe=Ui(f.nextSibling),An=n,Se=!0,Za=null,Di=!1,e!==null&&Pg(n,e),n=Nh(n,u.children),n.flags|=134221824,n)}function t_(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),cu(e.return,n,a)}function e_(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&xu(a)===null&&(n=e),e=e.sibling}return n}function Lu(e,n,a,r,u,f){var v=e.memoizedState;v===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(v.isBackwards=n,v.rendering=null,v.renderingStartTime=0,v.last=r,v.tail=a,v.tailMode=u,v.treeForkCount=f)}function Uh(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function Lh(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var v=zn.current;if(n.flags&128)return Qo(n,v),null;var R=(v&2)!==0;if(R?(v=v&1|2,n.flags|=128):v&=1,Qo(n,v),u==="backwards"&&e!==null?(Uh(e),Mn(e,n,r,a),Uh(e)):Mn(e,n,r,a),r=Se?Vo:0,!R&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&t_(e,a,n);else if(e.tag===19)t_(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":a=e_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,Uh(n)),Lu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&xu(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}Lu(n,!0,a,null,f,r);break;case"together":Lu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=e_(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Lu(n,!1,u,a,f,r)}return n.child}function n_(e,n,a){var r=n.pendingProps;return Ka(n,n.type,r.value),Mn(e,n,r.children,a),n.child}function Ra(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),os|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Bs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Ma(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Ma(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function Oh(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&fu(e)))}function Ly(e,n,a){switch(n.tag){case 3:Ln(n,n.stateNode.containerInfo),Ka(n,mn,e.memoizedState.cache),zs();break;case 27:case 5:Vn(n);break;case 4:Ln(n,n.stateNode.containerInfo);break;case 10:Ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,sh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ns(n),n.flags|=128,null;r=Bs(e,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?$0(e,n,a):(ns(n),e=Ra(e,n,a),e!==null?e.sibling:null)}ns(n);break;case 19:if(n.flags&128)return Lh(e,n,a);if(u=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Bs(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return Lh(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Qo(n,zn.current),r)break;return null;case 22:return n.lanes=0,q0(e,n,a,n.pendingProps);case 24:Ka(n,mn,e.memoizedState.cache)}return Ra(e,n,a)}function i_(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)_n=!0;else{if(!Oh(e,a)&&(n.flags&128)===0)return _n=!1,Ly(e,n,a);_n=(e.flags&131072)!==0}else _n=!1,Se&&(n.flags&1048576)!==0&&Og(n,Vo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=Xs(n.elementType),n.type=e,typeof e=="function")Gf(e)?(r=qs(e,r),n.tag=1,n=Q0(null,n,e,r,a)):(n.tag=0,n=Rh(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===Y){n.tag=11,n=k0(null,n,e,r,a);break t}else if(u===nt){n.tag=14,n=W0(null,n,e,r,a);break t}else if(u===tt){n.tag=10,n.type=e,n=n_(null,n,a);break t}}throw n=Ht(e)||e,Error(s(306,n,""))}}return n;case 0:return Rh(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=qs(r,n.pendingProps),Q0(e,n,r,u,a);case 3:t:{if(Ln(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,th(e,n),Ko(n,r,null,a);var v=n.memoizedState;if(r=v.cache,Ka(n,mn,r),r!==f.cache&&Zf(n,[mn],a,!0),jo(),r=v.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:v.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=J0(e,n,r,a);break t}else if(r!==u){u=Ri(Error(s(424)),n),Xo(u),n=J0(e,n,r,a);break t}else for(e=n.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Qe=Ui(e.firstChild),An=n,Se=!0,Za=null,Di=!0,a=qg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(zs(),r===u){n=Ra(e,n,a);break t}Mn(e,n,r,a)}n=n.child}return n;case 26:return Ur(e,n),e===null?(a=wv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=ov(n.type,n.pendingProps,dn.current,n)):n.memoizedState=wv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Vn(n),e===null&&Se&&(r=n.stateNode=Tv(n.type,n.pendingProps,dn.current),An=n,Di=!0,u=Qe,fs(n.type)?(Dd=u,Qe=Ui(r.firstChild)):Qe=u),Mn(e,n,n.pendingProps.children,a),Ur(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Se&&((u=r=Qe)&&(r=RE(r,n.type,n.pendingProps,Di),r!==null?(n.stateNode=r,An=n,Qe=Ui(r.firstChild),Di=!1,u=!0):u=!1),u||ja(n)),Vn(n),u=n.type,f=n.pendingProps,v=e!==null?e.memoizedProps:null,r=f.children,Md(u,f)?r=null:v!==null&&Md(u,v)&&(n.flags|=32),n.memoizedState!==null&&(u=lh(e,n,yy,null,null,a),Kr._currentValue=u),Ur(e,n),Mn(e,n,r,a),n.child;case 6:return e===null&&Se&&((e=a=Qe)&&(a=wE(a,n.pendingProps,Di),a!==null?(n.stateNode=a,An=n,Qe=null,e=!0):e=!1),e||ja(n)),null;case 13:return $0(e,n,a);case 4:return Ln(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Ws(n,null,r,a):Mn(e,n,r,a),n.child;case 11:return k0(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Ur(e,n),Mn(e,n,r,a),n.child;case 8:return Mn(e,n,n.pendingProps.children,a),n.child;case 12:return Mn(e,n,n.pendingProps.children,a),n.child;case 10:return n_(e,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,Hs(n),u=Pn(u),r=r(u),n.flags|=1,Mn(e,n,r,a),n.child;case 14:return W0(e,n,n.type,n.pendingProps,a);case 15:return Y0(e,n,n.type,n.pendingProps,a);case 19:return Lh(e,n,a);case 31:return Ny(e,n,a);case 22:return q0(e,n,a,n.pendingProps);case 24:return Hs(n),r=Pn(mn),e===null?(u=Qf(),u===null&&(u=Ke,f=jf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},$f(n),Ka(n,mn,u)):((e.lanes&a)!==0&&(th(e,n),Ko(n,null,null,a),jo()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ka(n,mn,r)):(r=f.cache,Ka(n,mn,r),r!==u.cache&&Zf(n,[mn],a,!0))),Mn(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:Se&&lu(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Ur(e,n),Mn(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function wa(e){e.flags|=4}function Ph(e,n,a,r,u){var f;if((f=(e.mode&32)!==0)&&(f=a===null?Uv(n,r):Uv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(F_())e.flags|=8192;else throw ks=mu,Jf}else e.flags&=-16777217}function a_(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Lv(n))if(F_())e.flags|=8192;else throw ks=mu,Jf}function Ou(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?cr():536870912,e.lanes|=n,zr|=n)}function nl(e,n){if(!Se)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function Je(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Oy(e,n,a){var r=n.pendingProps;switch(kf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Je(n),null;case 1:return Je(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(mn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(br(n)?wa(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Yf())),Je(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(wa(n),f!==null?(Je(n),a_(n,f)):(Je(n),Ph(n,u,null,r,a))):f?f!==e.memoizedState?(wa(n),Je(n),a_(n,f)):(Je(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&wa(n),Je(n),Ph(n,u,e,r,a)),null;case 27:if(Ge(n),a=dn.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}e=hn.current,br(n)?Ig(n):(e=Tv(u,r,a),n.stateNode=e,wa(n))}return Je(n),n.subtreeFlags&=-33554433,null;case 5:if(Ge(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Je(n),n.subtreeFlags&=-33554433,null}if(f=hn.current,br(n))Ig(n);else{var v=dl(dn.current);switch(f){case 1:f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=v.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=v.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=v.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?v.createElement("select",{is:r.is}):v.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?v.createElement(u,{is:r.is}):v.createElement(u)}}f[Sn]=n,f[On]=r;t:for(v=n.child;v!==null;){if(v.tag===5||v.tag===6)f.appendChild(v.stateNode);else if(v.tag!==4&&v.tag!==27&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===n)break t;for(;v.sibling===null;){if(v.return===null||v.return===n)break t;v=v.return}v.sibling.return=v.return,v=v.sibling}n.stateNode=f;t:switch(Bn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&wa(n)}}return Je(n),n.subtreeFlags&=-33554433,Ph(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&wa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=dn.current,br(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=An,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Sn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||iv(e.nodeValue,a)),e||ja(n,!0)}else e=dl(e).createTextNode(r),e[Sn]=n,n.stateNode=e}return Je(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=br(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Sn]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),e=!1}else a=Yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(di(n),n):(di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Je(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=br(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Sn]=n}else zs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Je(n),u=!1}else u=Yf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(di(n),n):(di(n),null)}return di(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ou(n,n.updateQueue),Je(n),null);case 4:return q(),e===null&&gd(n.stateNode.containerInfo),n.flags|=67108864,Je(n),null;case 10:return Ta(n.type),Je(n),null;case 19:if(rh(n),r=n.memoizedState,r===null)return Je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)nl(r,!1);else{if(fn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=xu(e),f!==null){for(n.flags|=128,nl(r,!1),e=f.updateQueue,n.updateQueue=e,Ou(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Ng(a,e),a=a.sibling;return Qo(n,zn.current&1|2),Se&&ya(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&dt()>Yu&&(n.flags|=128,u=!0,nl(r,!1),n.lanes=4194304)}else{if(!u)if(e=xu(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Ou(n,e),nl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return Je(n),null}else 2*dt()-r.renderingStartTime>Yu&&a!==536870912&&(n.flags|=128,u=!0,nl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;t:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=dt(),e.sibling=null,f=zn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?Qo(n,f):(a=f,ie(In,n),ie(zn,a),Xn===null&&(Xn=n)),Se&&ya(n,r.treeForkCount),e}return Je(n),null;case 22:case 23:return di(n),ah(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Je(n),n.subtreeFlags&6&&(n.flags|=8192)):Je(n),a=n.updateQueue,a!==null&&Ou(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Ne(Vs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ta(mn),Je(n),null;case 25:return null;case 30:return n.flags|=33554432,Je(n),null}throw Error(s(156,n.tag))}function Py(e,n){switch(kf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ta(mn),q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ge(n),null;case 31:if(n.memoizedState!==null){if(di(n),n.alternate===null)throw Error(s(340));zs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(di(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));zs()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return rh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return Ta(n.type),null;case 22:case 23:return di(n),ah(),e!==null&&Ne(Vs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ta(mn),null;case 25:return null;default:return null}}function s_(e,n){switch(kf(n),n.tag){case 3:Ta(mn),q();break;case 26:case 27:case 5:Ge(n);break;case 4:q();break;case 31:n.memoizedState!==null&&di(n);break;case 13:di(n);break;case 19:rh(n);break;case 10:Ta(n.type);break;case 22:case 23:di(n),ah(),e!==null&&Ne(Vs);break;case 24:Ta(mn)}}function il(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,v=a.inst;r=f(),v.destroy=r}a=a.next}while(a!==u)}}catch(R){ke(n,n.return,R)}}function as(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var v=r.inst,R=v.destroy;if(R!==void 0){v.destroy=void 0,u=n;var z=a,Q=R;try{Q()}catch(ct){ke(u,z,ct)}}}r=r.next}while(r!==f)}}catch(ct){ke(n,n.return,ct)}}function r_(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{jg(n,a)}catch(r){ke(e,e.return,r)}}}function o_(e,n,a){a.props=qs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){ke(e,n,r)}}function ia(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var u=e.stateNode,f=xa(e.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=pv(f)),r=u.ref;break;case 7:if(e.stateNode===null){var v=new vi(e);g(e.child,!1,bE,v,void 0,void 0),e.stateNode=v}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(R){ke(e,n,R)}}function Fn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ke(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(e,n,u)}else a.current=null}function Pu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Sv(e.stateNode,n[a])}function l_(e){for(var n=e.return;n!==null&&(zh(n)&&Sv(e.stateNode,n.stateNode),!Ih(n));)n=n.return}function al(e){for(var n=e.return;n!==null&&(zh(n)&&AE(e.stateNode,n.stateNode),!Ih(n));)n=n.return}function Ih(e){return e.tag===5||e.tag===3||e.tag===27}function zh(e){return e&&e.tag===7&&e.stateNode!==null}function Fh(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ke(e,e.return,u)}}function Bh(e,n,a){try{var r=e.stateNode;oE(r,e.type,a,n),r[On]=n}catch(u){ke(e,e.return,u)}}function u_(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fs(e.type)||e.tag===4}function Hh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||u_(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gh(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ta)),Pu(e,r),oe=!0;else if(u!==4&&(u===27&&(Pu(e,r),r=null,fs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(Gh(e,n,a,r),e=e.sibling;e!==null;)Gh(e,n,a,r),e=e.sibling}function Iu(e,n,a,r){var u=e.tag;if(u===5||u===6)u=e.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Pu(e,r),oe=!0;else if(u!==4&&(u===27&&(Pu(e,r),r=null,fs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Iu(e,n,a,r),e=e.sibling;e!==null;)Iu(e,n,a,r),e=e.sibling}function c_(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Bn(n,r,a),n[Sn]=e,n[On]=a}catch(f){ke(e,e.return,f)}}var zu=!1,pi=null;function f_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(zu=!0)}var aa=null;function h_(){var e=aa;return aa=null,e}var ei=0;function Lr(e,n,a,r,u){return ei=0,d_(e.child,n,a,r,u)}function d_(e,n,a,r,u){for(var f=!1;e!==null;){if(e.tag===5){var v=e.stateNode;if(r!==null){var R=Td(v);r.push(R),R.view&&(f=!0)}else f||Td(v).view&&(f=!0);zu=!0,hv(v,ei===0?n:n+"_"+ei,a),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||d_(e.child,n,a,r,u)&&(f=!0));e=e.sibling}return f}function sa(e,n){for(;e!==null;)e.tag===5?dv(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||sa(e.child,n)),e=e.sibling}function Fu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Fu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Sa(n.default,n.share),n!=="none"&&(Lr(e,a,n,null,!1)||sa(e.child,!1))}e=e.sibling}}function Vh(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,u=xa(r,a),f=Sa(r.default,a.paired?r.share:r.enter);f!=="none"?Lr(e,u,f,null,!1)?(Fu(e),a.paired||n||Gr(e,r.onEnter)):sa(e.child,!1):Fu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vh(e,n),e=e.sibling;else Fu(e)}function Xh(e){if(pi!==null&&pi.size!==0){var n=pi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=Sa(a.default,a.share);if(f!=="none"&&(Lr(e,r,f,null,!1)?(f=e.stateNode,u.paired=f,f.paired=u,Gr(e,a.onShare)):sa(e.child,!1)),n.delete(r),n.size===0)break}}}Xh(e)}e=e.sibling}}}function kh(e){if(e.tag===30){var n=e.memoizedProps,a=xa(n,e.stateNode),r=pi!==null?pi.get(a):void 0,u=Sa(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Lr(e,a,u,null,!1)?r!==void 0?(u=e.stateNode,r.paired=u,u.paired=r,pi.delete(a),Gr(e,n.onShare)):Gr(e,n.onExit):sa(e.child,!1)),pi!==null&&Xh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)kh(e),e=e.sibling;else pi!==null&&Xh(e)}function p_(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=xa(n,e.stateNode);n=Sa(n.default,n.update),e.flags&=-5,n!=="none"&&Lr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&p_(e);e=e.sibling}}function Wh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,sa(e.child,!1))}Wh(e)}e=e.sibling}}function Bu(e){if(e.tag===30)e.stateNode.paired=null,sa(e.child,!1),Wh(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Bu(e),e=e.sibling;else Wh(e)}function m_(e){for(e=e.child;e!==null;)e.tag===30?sa(e.child,!1):(e.subtreeFlags&33554432)!==0&&m_(e),e=e.sibling}function Yh(e,n,a,r,u,f,v){for(var R=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&ei<f.length){var Q=f[ei],ct=Td(z);(Q.view||ct.view)&&(R=!0);var vt;if(vt=(e.flags&4)===0)if(ct.clip)vt=!0;else{vt=Q.rect;var Z=ct.rect;vt=vt.y!==Z.y||vt.x!==Z.x||vt.height!==Z.height||vt.width!==Z.width}vt&&(e.flags|=4),ct.abs?ct=!Q.abs:(Q=Q.rect,ct=ct.rect,ct=Q.height!==ct.height||Q.width!==ct.width),ct&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&hv(z,ei===0?a:a+"_"+ei,u),R&&(e.flags&4)!==0||(aa===null&&(aa=[]),aa.push(z,ei===0?r:r+"_"+ei,n.memoizedProps)),ei++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&v?e.flags|=n.flags&32:Yh(e,n.child,a,r,u,f,v)&&(R=!0));n=n.sibling}return R}function g_(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,u=xa(a,r),f=Sa(a.default,a.update),v;v=e.memoizedState,e.memoizedState=null,r=e;var R=e.child;ei=0,u=Yh(r,R,u,u,f,v,!1),(e.flags&4)!==0&&u&&Gr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&g_(e);e=e.sibling}}var Rn=!1,Be=!1,ra=!1,qh=!1,__=typeof WeakSet=="function"?WeakSet:Set,wn=null,oa=!1,sl=!1,Hu=!1,Zh=!1;function Iy(e,n,a){if(e=e.containerInfo,xd=Qr,e=Mg(e),Of(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,v=u.focusNode;u=u.focusOffset;try{r.nodeType,v.nodeType}catch{r=null;break t}var R=0,z=-1,Q=-1,ct=0,vt=0,Z=e,lt=null;e:for(;;){for(var Ft;Z!==r||f!==0&&Z.nodeType!==3||(z=R+f),Z!==v||u!==0&&Z.nodeType!==3||(Q=R+u),Z.nodeType===3&&(R+=Z.nodeValue.length),(Ft=Z.firstChild)!==null;)lt=Z,Z=Ft;for(;;){if(Z===e)break e;if(lt===r&&++ct===f&&(z=R),lt===v&&++vt===u&&(Q=R),(Ft=Z.nextSibling)!==null)break;Z=lt,lt=Z.parentNode}Z=Ft}r=z===-1||Q===-1?null:{start:z,end:Q}}else r=null}r=r||{start:0,end:0}}else r=null;for(Sd={focusedElem:e,selectionRange:r},Qr=!1,a=(a&335544064)===a,wn=n,n=a?9270:1024;wn!==null;){if(e=wn,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&kh(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&f_(e),Gu(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&kh(r),Gu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&f_(e),Gu(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,wn=r):(a&&p_(e),Gu(a))}}pi=null}function Gu(e){for(;wn!==null;){var n=wn,a=e,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var v=qs(n.type,u);a=f.getSnapshotBeforeUpdate(v,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(R){ke(n,n.return,R)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Rd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Rd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=xa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=Sa(u.default,u.update),u!=="none"&&Lr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,wn=r;break}wn=n.return}}function v_(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:la(e,a),r&4&&il(5,a);break;case 1:if(la(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(v){ke(a,a.return,v)}else{var u=qs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(v){ke(a,a.return,v)}}r&64&&r_(a),r&512&&ia(a,a.return);break;case 3:if(la(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{jg(e,n)}catch(v){ke(a,a.return,v)}}break;case 27:n===null&&r&4&&c_(a);case 26:case 5:la(e,a),n===null&&r&4&&Fh(a),r&512&&ia(a,a.return);break;case 12:la(e,a);break;case 31:la(e,a),r&4&&y_(e,a);break;case 13:la(e,a),r&4&&E_(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Zy.bind(null,a),CE(e,a))));break;case 22:if(r=a.memoizedState!==null||Rn,!r){var f=n!==null&&n.memoizedState!==null||Be;n=Rn,u=Be,Rn=r,(Be=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Xi(e,a,r)):la(e,a),Rn=n,Be=u}break;case 30:la(e,a),r&512&&ia(a,a.return);break;case 7:r&512&&ia(a,a.return);default:la(e,a)}}function jh(e,n){for(e=e.child;e!==null;)x_(e,n),e=e.sibling}function x_(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=e.stateNode,f=e.memoizedProps.style,v=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=v==null||typeof v=="boolean"?"":(""+v).trim()}}catch(z){ke(e,e.return,z)}Kh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,oe=!0}catch(z){ke(e,e.return,z)}break;case 18:try{var R=e.stateNode;n?fv(R,!0):fv(e.stateNode,!1)}catch(z){ke(e,e.return,z)}break;case 22:case 23:e.memoizedState===null&&jh(e,n);break;default:jh(e,n)}}function Kh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var a=e,r=n;switch(a.tag){case 4:x_(a,r);break t;case 22:a.memoizedState===null&&Kh(a,r);break t;default:Kh(a,r)}}e=e.sibling}}function S_(e){var n=e.alternate;n!==null&&(e.alternate=null,S_(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ct(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var nn=null,ni=!1;function Gi(e,n,a){for(a=a.child;a!==null;)M_(e,n,a),a=a.sibling}function M_(e,n,a){if(te&&typeof te.onCommitFiberUnmount=="function")try{te.onCommitFiberUnmount(Kt,a)}catch{}switch(a.tag){case 26:Be||Fn(a,n),Gi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||Fn(a,n),al(a);var r=nn,u=ni;fs(a.type)&&(nn=a.stateNode,ni=!1),Gi(e,n,a),bv(a.stateNode,a.type,a.memoizedProps),nn=r,ni=u;break;case 5:Be||Fn(a,n),al(a);case 6:if(a.tag===6&&al(a),r=nn,u=ni,nn=null,Gi(e,n,a),nn=r,ni=u,nn!==null)if(ni)try{(nn.nodeType===9?nn.body:nn.nodeName==="HTML"?nn.ownerDocument.body:nn).removeChild(a.stateNode),oe=!0}catch(f){ke(a,n,f)}else try{nn.removeChild(a.stateNode),oe=!0}catch(f){ke(a,n,f)}break;case 18:nn!==null&&(ni?(e=nn,cv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Jr(e)):cv(nn,a.stateNode));break;case 4:r=nn,u=ni,nn=a.stateNode.containerInfo,ni=!0,Gi(e,n,a),nn=r,ni=u;break;case 0:case 11:case 14:case 15:as(2,a,n),Be||as(4,a,n),Gi(e,n,a);break;case 1:Be||(Fn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&o_(a,n,r)),Gi(e,n,a);break;case 21:Gi(e,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Gi(e,n,a),Be=r;break;case 30:Fn(a,n),Gi(e,n,a);break;case 7:Be||Fn(a,n),Gi(e,n,a);break;default:Gi(e,n,a)}}function y_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Jr(e)}catch(a){ke(n,n.return,a)}}}function E_(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Jr(e)}catch(a){ke(n,n.return,a)}}function zy(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new __),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new __),n;default:throw Error(s(435,e.tag))}}function Vu(e,n){var a=zy(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=jy.bind(null,e,r);r.then(u,u)}})}function jn(e,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],v=e,R=n,z=R;t:for(;z!==null;){switch(z.tag){case 27:if(fs(z.type)){nn=z.stateNode,ni=!1;break t}break;case 5:nn=z.stateNode,ni=!1;break t;case 3:case 4:nn=z.stateNode.containerInfo,ni=!0;break t}z=z.return}if(nn===null)throw Error(s(160));M_(v,R,f),nn=null,ni=!1,v=f.alternate,v!==null&&(v.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)T_(n,e,a),n=n.sibling}var Vi=null;function T_(e,n,a){var r=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var v=r[f];v.ref.impl=v.nextImpl}jn(n,e,a),Kn(e),u&4&&(as(3,e,e.return),il(3,e),as(5,e,e.return));break;case 1:jn(n,e,a),Kn(e),u&512&&(Be||r===null||Fn(r,r.return)),u&64&&Rn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Vi,jn(n,e,a),Kn(e),u&512&&(Be||r===null||Fn(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Rn)e.stateNode=ov(e.type,e.memoizedProps,n.containerInfo,e);else{t:{n=e.type,a=e.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[wt]||r[Sn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Bn(r,n,a),r[Sn]=e,Pt(r),n=r;break t;case"link":if(f=Nv("link","href",u).get(n+(a.href||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(v,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Nv("meta","content",u).get(n+(a.content||""))){for(v=0;v<f.length;v++)if(r=f[v],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(v,1);break e}}r=u.createElement(n),Bn(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Sn]=e,Pt(r),n=r}e.stateNode=n}else Rn||Od(f,e.type,e.stateNode);else e.stateNode=Dv(f,a,e.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):u.count--,a===null?Rn||Od(f,e.type,e.stateNode):Dv(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Bh(e,e.memoizedProps,r.memoizedProps);break;case 27:jn(n,e,a),Kn(e),u&512&&(Be||r===null||Fn(r,r.return)),r!==null&&u&4&&Bh(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=ra,ra=!1,jn(n,e,a),ra=f,Kn(e),u&512&&(Be||r===null||Fn(r,r.return)),e.flags&32){n=e.stateNode;try{mr(n,""),oe=!0}catch(ct){ke(e,e.return,ct)}}u&4&&e.stateNode!=null&&(n=e.memoizedProps,Bh(e,n,r!==null?r.memoizedProps:n)),u&1024&&(qh=!0);break;case 6:if(jn(n,e,a),Kn(e),u&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,oe=!0}catch(ct){ke(e,e.return,ct)}}break;case 3:if(oe=!1,ic=null,f=Vi,Vi=pl(n.containerInfo),jn(n,e,a),Vi=f,Kn(e),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Jr(n.containerInfo)}catch(ct){ke(e,e.return,ct)}qh&&(qh=!1,b_(e)),oe=!1;break;case 4:u=ra,ra=Rn,r=Us(),f=Vi,Vi=pl(e.stateNode.containerInfo),jn(n,e,a),Kn(e),Vi=f,oe&&sl&&(Hu=!0),oe=r,ra=u;break;case 12:jn(n,e,a),Kn(e);break;case 31:jn(n,e,a),Kn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vu(e,n)));break;case 13:jn(n,e,a),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Wu=dt()),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vu(e,n)));break;case 22:f=e.memoizedState!==null,v=r!==null&&r.memoizedState!==null;var R=Rn,z=Be,Q=ra;Rn=R||f,ra=Q||f,Be=z||v,jn(n,e,a),Be=z,ra=Q,Rn=R,Kn(e),u&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||v||Rn||Be||(n=v||Be,a=Rn,r=Be,Rn=f||Rn,Be=n,ss(e,2),Rn=a,Be=r),!f&&ra||jh(e,f)),u&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Vu(e,a))));break;case 19:jn(n,e,a),Kn(e),u&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Vu(e,n)));break;case 30:u&512&&(Be||r===null||Fn(r,r.return)),u=Us(),f=sl,v=(a&335544064)===a,R=e.memoizedProps,sl=v&&Sa(R.default,R.update)!=="none",jn(n,e,a),Kn(e),v&&r!==null&&oe&&(e.flags|=4),sl=f,oe=u;break;case 21:break;case 7:u&512&&(Be||r===null||Fn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:jn(n,e,a),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(u_(r)){a=r;break}r=r.return}r=null;for(var u=e.return;u!==null;){if(zh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(Ih(u))break;u=u.return}var v=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var R=a.stateNode,z=Hh(e);Iu(e,z,R,v);break;case 5:var Q=a.stateNode;a.flags&32&&(mr(Q,""),a.flags&=-33);var ct=Hh(e);Iu(e,ct,Q,v);break;case 3:case 4:var vt=a.stateNode.containerInfo,Z=Hh(e);Gh(e,Z,vt,v);break;default:throw Error(s(161))}}catch(lt){ke(e,e.return,lt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function b_(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;b_(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Qr=!0,n.reset(),Qr=!1),e=e.sibling}}function Or(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)A_(n,e),n=n.sibling;else g_(n)}function A_(e,n){var a=e.alternate;if(a===null)Vh(e,!1);else switch(e.tag){case 3:if(Zh=oa=!1,h_(),Or(n,e),!oa&&!Hu){if(e=aa,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var u=e[r+1];dv(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zh=!0}aa=null;break;case 5:Or(n,e);break;case 4:r=oa,oa=!1,Or(n,e),oa&&(Hu=!0),oa=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?Vh(e,!1):Or(n,e));break;case 30:r=oa,u=h_(),oa=!1,Or(n,e),oa&&(e.flags|=4);var f=e.memoizedProps,v=e.stateNode;n=xa(f,v),v=xa(a.memoizedProps,v);var R=Sa(f.default,f.update);R==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ei=0,n=Yh(e,a,n,v,R,f,!0),ei!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Gr(e,e.memoizedProps.onUpdate),aa=u):u!==null&&(u.push.apply(u,aa),aa=u),oa=(e.flags&32)!==0?!0:r;break;default:Or(n,e)}}function la(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)v_(e,n.alternate,n),n=n.sibling}function ss(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:as(4,a,a.return),ss(a,r);break;case 1:Fn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&o_(a,a.return,u),ss(a,r);break;case 27:(r&2)!==0&&bv(a.stateNode,a.type,a.memoizedProps);case 5:Fn(a,a.return),a.tag!==5&&a.tag!==27||al(a),ss(a,r);break;case 6:al(a);break;case 26:Fn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Be||u.parentNode.removeChild(u),ss(a,r);break;case 22:a.memoizedState===null&&ss(a,r);break;case 30:Fn(a,a.return),ss(a,r);break;case 7:Fn(a,a.return);default:ss(a,r)}e=e.sibling}}function Xi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,v=f.flags,R=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Xi(u,f,a),il(4,f);break;case 1:if(Xi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ct){ke(r,r.return,ct)}if(r=f,u=r.updateQueue,u!==null){var z=r.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)Zg(Q[u],z)}catch(ct){ke(r,r.return,ct)}}R&&v&64&&r_(f),ia(f,f.return);break;case 27:(a&2)!==0&&c_(f);case 5:f.tag!==5&&f.tag!==27||l_(f),Xi(u,f,a),R&&r===null&&v&4&&Fh(f),ia(f,f.return);break;case 6:l_(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Rn||Od(pl(z.ownerDocument),f.type,z),Xi(u,f,a),R&&r===null&&v&4&&Fh(f),ia(f,f.return);break;case 12:Xi(u,f,a);break;case 31:Xi(u,f,a),R&&v&4&&y_(u,f);break;case 13:Xi(u,f,a),R&&v&4&&E_(u,f);break;case 22:f.memoizedState===null&&Xi(u,f,a),ia(f,f.return);break;case 30:Xi(u,f,a),ia(f,f.return);break;case 7:ia(f,f.return);default:Xi(u,f,a)}n=n.sibling}}function Qh(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&ko(a))}function Jh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ko(e))}function Ni(e,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)R_(e,n,a,r),n=n.sibling;else u&&m_(n)}function R_(e,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Bu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ni(e,n,a,r),f&2048&&il(9,n);break;case 1:Ni(e,n,a,r);break;case 3:Ni(e,n,a,r),u&&Zh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&ko(f)));break;case 12:if(f&2048){Ni(e,n,a,r),f=n.stateNode;try{var v=n.memoizedProps,R=v.id,z=v.onPostCommit;typeof z=="function"&&z(R,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){ke(n,n.return,Q)}}else Ni(e,n,a,r);break;case 31:Ni(e,n,a,r);break;case 13:Ni(e,n,a,r);break;case 23:break;case 22:v=n.stateNode,R=n.alternate,n.memoizedState!==null?(u&&R!==null&&R.memoizedState===null&&Bu(R),v._visibility&2?Ni(e,n,a,r):rl(e,n)):(u&&R!==null&&R.memoizedState!==null&&Bu(n),v._visibility&2?Ni(e,n,a,r):(v._visibility|=2,Pr(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Qh(R,n);break;case 24:Ni(e,n,a,r),f&2048&&Jh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(sa(f.child,!0),sa(n.child,!0))),Ni(e,n,a,r);break;default:Ni(e,n,a,r)}}function Pr(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,v=n,R=a,z=r,Q=v.flags;switch(v.tag){case 0:case 11:case 15:Pr(f,v,R,z,u),il(8,v);break;case 23:break;case 22:var ct=v.stateNode;v.memoizedState!==null?ct._visibility&2?Pr(f,v,R,z,u):rl(f,v):(ct._visibility|=2,Pr(f,v,R,z,u)),u&&Q&2048&&Qh(v.alternate,v);break;case 24:Pr(f,v,R,z,u),u&&Q&2048&&Jh(v.alternate,v);break;default:Pr(f,v,R,z,u)}n=n.sibling}}function rl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:rl(a,r),u&2048&&Qh(r.alternate,r);break;case 24:rl(a,r),u&2048&&Jh(r.alternate,r);break;default:rl(a,r)}n=n.sibling}}var Zs=8192;function js(e,n,a){if(e.subtreeFlags&Zs)for(e=e.child;e!==null;)w_(e,n,a),e=e.sibling}function w_(e,n,a){switch(e.tag){case 26:js(e,n,a),e.flags&Zs&&(e.memoizedState!==null?XE(a,Vi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Pv(a,e)));break;case 5:js(e,n,a),e.flags&Zs&&(e=e.stateNode,(n&335544128)===n&&Pv(a,e));break;case 3:case 4:var r=Vi;Vi=pl(e.stateNode.containerInfo),js(e,n,a),Vi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,js(e,n,a),Zs=r):js(e,n,a));break;case 30:if((e.flags&Zs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var u=e.stateNode;u.paired=null,pi===null&&(pi=new Map),pi.set(r,u)}js(e,n,a);break;default:js(e,n,a)}}function C_(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ol(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,N_(r,e)}C_(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)D_(e),e=e.sibling}function D_(e){switch(e.tag){case 0:case 11:case 15:ol(e),e.flags&2048&&as(9,e,e.return);break;case 3:ol(e);break;case 12:ol(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Xu(e)):ol(e);break;default:ol(e)}}function Xu(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];wn=r,N_(r,e)}C_(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:as(8,n,n.return),Xu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Xu(n));break;default:Xu(n)}e=e.sibling}}function N_(e,n){for(;wn!==null;){var a=wn;switch(a.tag){case 0:case 11:case 15:as(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ko(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,wn=r;else t:for(a=e;wn!==null;){r=wn;var u=r.sibling,f=r.return;if(S_(r),r===a){wn=null;break t}if(u!==null){u.return=f,wn=u;break t}wn=f}}}var Fy={getCacheForType:function(e){var n=Pn(mn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(mn).controller.signal}},By=typeof WeakMap=="function"?WeakMap:Map,Oe=0,Ke=null,ye=null,be=0,Xe=0,mi=null,rs=!1,Ir=!1,$h=!1,Ca=0,fn=0,os=0,Ks=0,ku=0,gi=0,zr=0,ll=null,ii=null,td=!1,Wu=0,U_=0,Yu=1/0,qu=null,ls=null,on=0,ki=null,Qs=null,ua=0,ed=0,nd=null,L_=null,Fr=null,Br=null,Hr=null,ul=0,Zu=null;function _i(){return(Oe&2)!==0&&be!==0?be&-be:yt.T!==null?hd():Uo()}function O_(){if(gi===0)if((be&536870912)===0||Se){var e=ci;ci<<=1,(ci&3932160)===0&&(ci=262144),gi=e}else gi=536870912;return e=In.current,e!==null&&(e.flags|=32),gi}function Gr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=pv(xa(e.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,r))}}function ai(e,n,a){(e===Ke&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)&&(Vr(e,0),us(e,be,gi,!1)),Xa(e,a),((Oe&2)===0||e!==Ke)&&(e===Ke&&((Oe&2)===0&&(Ks|=a),fn===4&&us(e,be,gi,!1)),ca(e))}function P_(e,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Va(e,n),u=r?Vy(e,n):ad(e,n,!0),f=r;do{if(u===0){Ir&&!r&&us(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Hy(a)){u=ad(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var v=0;else v=e.pendingLanes&-536870913,v=v!==0?v:v&536870912?536870912:0;if(v!==0){n=v;t:{var R=e;u=ll;var z=R.current.memoizedState.isDehydrated;if(z&&(Vr(R,v).flags|=256),v=ad(R,v,!1),v!==2&&v!==6){if($h&&!z){R.errorRecoveryDisabledLanes|=f,Ks|=f,u=4;break t}f=ii,ii=u,f!==null&&(ii===null?ii=f:ii.push.apply(ii,f))}u=v}if(f=!1,u!==2)continue}}if(u===1){Vr(e,0),us(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:us(r,n,gi,!rs);break t;case 2:ii=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Wu+300-dt(),10<u)){if(us(r,n,gi,!rs),ur(r,0,!0)!==0)break t;ua=n,r.timeoutHandle=Ed(I_.bind(null,r,a,ii,qu,td,n,gi,Ks,zr,rs,f,"Throttled",-0,0),u);break t}I_(r,a,ii,qu,td,n,gi,Ks,zr,rs,f,null,-0,0)}}break}while(!0);ca(e)}function I_(e,n,a,r,u,f,v,R,z,Q,ct,vt,Z,lt){e.timeoutHandle=-1;var Ft=n.subtreeFlags,jt=(f&335544064)===f;if(vt=null,(jt||Ft&8192||(Ft&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ta},pi=null,w_(n,f,vt),jt&&(Ft=vt,jt=e.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ft.count++,Ft.waitingForViewTransition=!0,Ft=_l.bind(Ft),jt.finished.then(Ft,Ft))),Ft=(f&62914560)===f?Wu-dt():(f&4194048)===f?U_-dt():0,Ft=kE(vt,Ft),Ft!==null)){ua=f,e.cancelPendingCommit=Ft(k_.bind(null,e,n,f,a,r,u,v,R,z,Q,ct,vt,null,Z,lt)),us(e,f,v,!Q);return}k_(e,n,f,a,r,u,v,R,z,Q,ct,vt)}function Hy(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!hi(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function us(e,n,a,r){n=wo(e,n),n&=~ku,n&=~Ks,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-Wt(u),v=1<<f;r[f]=-1,u&=~v}a!==0&&Co(e,a,n)}function ju(){return(Oe&6)===0?(cl(0),!1):!0}function id(){if(ye!==null){if(Xe===0)var e=ye.return;else e=ye,Ea=Fs=null,fh(e),wr=null,qo=0,e=ye;for(;e!==null;)s_(e.alternate,e),e=e.return;ye=null}}function Vr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,cE(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),ua=0,id(),Ke=e,ye=a=Ma(e.current,null),be=n,Xe=0,mi=null,rs=!1,Ir=Va(e,n),$h=!1,zr=gi=ku=Ks=os=fn=0,ii=ll=null,td=!1,Ca=wo(e,n),iu(),a}function z_(e,n){me=null,yt.H=wu,n===Rr||n===pu?(n=kg(),Xe=3):n===Jf?(n=kg(),Xe=4):Xe=n===Ah?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,mi=n,ye===null&&(fn=1,Cu(e,Ri(n,e.current)))}function F_(){var e=In.current;return e===null?!0:(be&4194048)===be?Xn===null:(be&62914560)===be||(be&536870912)!==0?e===Xn:!1}function B_(){var e=yt.H;return yt.H=wu,e===null?wu:e}function H_(){var e=yt.A;return yt.A=Fy,e}function Ku(){fn=4,rs||(be&4194048)!==be&&In.current!==null||(Ir=!0),(os&134217727)===0&&(Ks&134217727)===0||Ke===null||us(Ke,be,gi,!1)}function ad(e,n,a){var r=Oe;Oe|=2;var u=B_(),f=H_();(Ke!==e||be!==n)&&(qu=null,Vr(e,n)),n=!1;var v=fn;t:do try{if(Xe!==0&&ye!==null){var R=ye,z=mi;switch(Xe){case 8:id(),v=6;break t;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var Q=Xe;if(Xe=0,mi=null,Xr(e,R,z,Q),a&&Ir){v=0;break t}break;default:Q=Xe,Xe=0,mi=null,Xr(e,R,z,Q)}}Gy(),v=fn;break}catch(ct){z_(e,ct)}while(!0);return n&&e.shellSuspendCounter++,Ea=Fs=null,Oe=r,yt.H=u,yt.A=f,ye===null&&(Ke=null,be=0,iu()),v}function Gy(){for(;ye!==null;)G_(ye)}function Vy(e,n){var a=Oe;Oe|=2;var r=B_(),u=H_();Ke!==e||be!==n?(qu=null,Yu=dt()+500,Vr(e,n)):Ir=Va(e,n);t:do try{if(Xe!==0&&ye!==null){n=ye;var f=mi;e:switch(Xe){case 1:Xe=0,mi=null,Xr(e,n,f,1);break;case 2:case 9:if(Vg(f)){Xe=0,mi=null,V_(n);break}n=function(){Xe!==2&&Xe!==9||Ke!==e||(Xe=7),ca(e)},f.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:Vg(f)?(Xe=0,mi=null,V_(n)):(Xe=0,mi=null,Xr(e,n,f,7));break;case 5:var v=null;switch(ye.tag){case 26:v=ye.memoizedState;case 5:case 27:var R=ye;if(v?Lv(v):R.stateNode.complete){Xe=0,mi=null;var z=R.sibling;if(z!==null)ye=z;else{var Q=R.return;Q!==null?(ye=Q,Qu(Q)):ye=null}break e}}Xe=0,mi=null,Xr(e,n,f,5);break;case 6:Xe=0,mi=null,Xr(e,n,f,6);break;case 8:id(),fn=6;break t;default:throw Error(s(462))}}Xy();break}catch(ct){z_(e,ct)}while(!0);return Ea=Fs=null,yt.H=r,yt.A=u,Oe=a,ye!==null?0:(Ke=null,be=0,iu(),fn)}function Xy(){for(;ye!==null&&!Dt();)G_(ye)}function G_(e){var n=i_(e.alternate,e,Ca);e.memoizedProps=e.pendingProps,n===null?Qu(e):ye=n}function V_(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=K0(a,n,n.pendingProps,n.type,void 0,be);break;case 11:n=K0(a,n,n.pendingProps,n.type.render,n.ref,be);break;case 5:fh(n);var r=n;r===An&&(Se?(uu(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(uu(r),Se=!0));default:s_(a,n),n=ye=Ng(n,Ca),n=i_(a,n,Ca)}e.memoizedProps=e.pendingProps,n===null?Qu(e):ye=n}function Xr(e,n,a,r){Ea=Fs=null,fh(n),wr=null,qo=0;var u=n.return;try{if(Dy(e,u,n,a,be)){fn=1,Cu(e,Ri(a,e.current)),ye=null;return}}catch(f){if(u!==null)throw ye=u,f;fn=1,Cu(e,Ri(a,e.current)),ye=null;return}n.flags&32768?(Se||r===1?e=!0:Ir||(be&536870912)!==0?e=!1:(rs=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),X_(n,e)):Qu(n)}function Qu(e){var n=e;do{if((n.flags&32768)!==0){X_(n,rs);return}e=n.return;var a=Oy(n.alternate,n,Ca);if(a!==null){ye=a;return}if(n=n.sibling,n!==null){ye=n;return}ye=n=e}while(n!==null);fn===0&&(fn=5)}function X_(e,n){do{var a=Py(e.alternate,e);if(a!==null){a.flags&=32767,ye=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){ye=e;return}ye=e=a}while(e!==null);fn=6,ye=null}function k_(e,n,a,r,u,f,v,R,z,Q,ct,vt){e.cancelPendingCommit=null;do Ju();while(on!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Ke&&(ye=Ke=null,be=0),Qs=n,ki=e,ua=a,nd=u,L_=r,ky(e,n,a,v,R,z,vt)}}function ky(e,n,a,r,u,f,v){var R=n.lanes|n.childLanes;if(ed=R,R|=Bf,hr(e,a,R,r,u,f),Br=null,(a&335544064)===a?(Hr=vy(e),r=10262):(Hr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,Ky(mt,function(){return ld(),null})):(e.callbackNode=null,e.callbackPriority=0),zu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,u=Gt.p,Gt.p=2,f=Oe,Oe|=4;try{Iy(e,n,a)}finally{Oe=f,Gt.p=u,yt.T=r}}on=1,zu?Fr=gE(v,e.containerInfo,Hr,sd,rd,Yy,od,ld,Wy):(sd(),rd(),od())}function Wy(e){if(on!==0){var n=ki.onRecoverableError;n(e,{componentStack:null})}}function Yy(){on===3&&(on=0,A_(Qs,ki),on=4)}function sd(){if(on===1){on=0;var e=ki,n=Qs,a=ua,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var u=Gt.p;Gt.p=2;var f=Oe;Oe|=4;try{sl=Hu=!1,T_(n,e,a),a=Sd;var v=Mg(e.containerInfo),R=a.focusedElem,z=a.selectionRange;if(v!==R&&R&&R.ownerDocument&&Sg(R.ownerDocument.documentElement,R)){if(z!==null&&Of(R)){var Q=z.start,ct=z.end;if(ct===void 0&&(ct=Q),"selectionStart"in R)R.selectionStart=Q,R.selectionEnd=Math.min(ct,R.value.length);else{var vt=R.ownerDocument||document,Z=vt&&vt.defaultView||window;if(Z.getSelection){var lt=Z.getSelection(),Ft=R.textContent.length,jt=Math.min(z.start,Ft),ge=z.end===void 0?jt:Math.min(z.end,Ft);!lt.extend&&jt>ge&&(v=ge,ge=jt,jt=v);var K=xg(R,jt),X=xg(R,ge);if(K&&X&&(lt.rangeCount!==1||lt.anchorNode!==K.node||lt.anchorOffset!==K.offset||lt.focusNode!==X.node||lt.focusOffset!==X.offset)){var it=vt.createRange();it.setStart(K.node,K.offset),lt.removeAllRanges(),jt>ge?(lt.addRange(it),lt.extend(X.node,X.offset)):(it.setEnd(X.node,X.offset),lt.addRange(it))}}}}for(vt=[],lt=R;lt=lt.parentNode;)lt.nodeType===1&&vt.push({element:lt,left:lt.scrollLeft,top:lt.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<vt.length;R++){var _t=vt[R];_t.element.scrollLeft=_t.left,_t.element.scrollTop=_t.top}}Qr=!!xd,Sd=xd=null}finally{Oe=f,Gt.p=u,yt.T=r}}e.current=n,on=2}}function rd(){if(on===2){on=0;var e=ki,n=Qs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=Gt.p;Gt.p=2;var u=Oe;Oe|=4;try{v_(e,n.alternate,n)}finally{Oe=u,Gt.p=r,yt.T=a}}on=3}}function od(){if(on===4||on===3){on=0;var e=Fr;Fr=null,Ot();var n=ki,a=Qs,r=ua,u=L_,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?on=5:(on=0,Qs=ki=null,W_(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ls=null),dr(r),a=a.stateNode,te&&typeof te.onCommitFiberRoot=="function")try{te.onCommitFiberRoot(Kt,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=yt.T,f=Gt.p,Gt.p=2,yt.T=null;try{for(var v=n.onRecoverableError,R=0;R<u.length;R++){var z=u[R];v(z.value,{componentStack:z.stack})}}finally{yt.T=a,Gt.p=f}}if(u=Br,v=Hr,Hr=null,u!==null&&(Br=null,v===null&&(v=[]),e!==null))for(z=0;z<u.length;z++)a=(0,u[z])(v),a!==void 0&&e.finished.finally(a);(ua&3)!==0&&Ju(),ca(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Zu?ul++:(ul=0,Zu=n):(ul=0,Zu=null),cl(0)}}function W_(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ko(n)))}function Ju(){return Fr!==null&&(Fr.skipTransition(),Fr=null),sd(),rd(),od(),ld()}function ld(){if(on!==5)return!1;var e=ki,n=ed;ed=0;var a=dr(ua),r=yt.T,u=Gt.p;try{Gt.p=32>a?32:a,yt.T=null,a=nd,nd=null;var f=ki,v=ua;if(on=0,Qs=ki=null,ua=0,(Oe&6)!==0)throw Error(s(331));var R=Oe;if(Oe|=4,D_(f.current),R_(f,f.current,v,a),Oe=R,cl(0,!1),te&&typeof te.onPostCommitFiberRoot=="function")try{te.onPostCommitFiberRoot(Kt,f)}catch{}return!0}finally{Gt.p=u,yt.T=r,W_(e,n)}}function Y_(e,n,a){n=Ri(a,n),n=bh(e.stateNode,n,2),e=ts(e,n,2),e!==null&&(Xa(e,2),ca(e))}function ke(e,n,a){if(e.tag===3)Y_(e,e,a);else for(;n!==null;){if(n.tag===3){Y_(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ls===null||!ls.has(r))){e=Ri(a,e),a=V0(2),r=ts(n,a,2),r!==null&&(X0(a,r,n,e),Xa(r,2),ca(r));break}}n=n.return}}function ud(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new By;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||($h=!0,u.add(a),e=qy.bind(null,e,n,a),n.then(e,e))}function qy(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ke===e&&(be&a)===a&&((fn===4||fn===3&&(be&62914560)===be&&300>dt()-Wu)&&(Oe&2)===0?Vr(e,0):ku|=a,zr===be&&(zr=0)),ca(e)}function q_(e,n){n===0&&(n=cr()),e=Ps(e,n),e!==null&&(Xa(e,n),ca(e))}function Zy(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),q_(e,a)}function jy(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),q_(e,a)}function Ky(e,n){return At(e,n)}var kr=null,Wr=null,cd=!1,$u=!1,fd=!1,cs=0;function ca(e){e!==Wr&&e.next===null&&(Wr===null?kr=Wr=e:Wr=Wr.next=e),$u=!0,cd||(cd=!0,Jy())}function cl(e,n){if(!fd&&$u){fd=!0;do for(var a=!1,r=kr;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var v=r.suspendedLanes,R=r.pingedLanes;f=(1<<31-Wt(42|e)+1)-1,f&=u&~(v&~R),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Q_(r,f))}else f=be,f=ur(r,r===Ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Va(r,f)||(a=!0,Q_(r,f));r=r.next}while(a);fd=!1}}function Qy(){Z_()}function Z_(){$u=cd=!1;var e=0;cs!==0&&uE()&&(e=cs);for(var n=dt(),a=null,r=kr;r!==null;){var u=r.next,f=j_(r,n);f===0?(r.next=null,a===null?kr=u:a.next=u,u===null&&(Wr=a)):(a=r,(e!==0||(f&3)!==0)&&($u=!0)),r=u}on!==0&&on!==5||cl(e),cs!==0&&(cs=0)}function j_(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var v=31-Wt(f),R=1<<v,z=u[v];z===-1?((R&a)===0||(R&r)!==0)&&(u[v]=ga(R,n)):z<=n&&(e.expiredLanes|=R),f&=~R}if(n=Ke,a=be,a=ur(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&St(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Va(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&St(r),dr(a)){case 2:case 8:a=B;break;case 32:a=mt;break;case 268435456:a=Ut;break;default:a=mt}return r=K_.bind(null,e),a=At(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&St(r),e.callbackPriority=2,e.callbackNode=null,2}function K_(e,n){if(on!==0&&on!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ju()&&e.callbackNode!==a)return null;var r=be;return r=ur(e,e===Ke?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(P_(e,r,n),j_(e,dt()),e.callbackNode!=null&&e.callbackNode===a?K_.bind(null,e):null)}function Q_(e,n){if(Ju())return null;P_(e,n,!0)}function Jy(){fE(function(){(Oe&6)!==0?At(Nt,Qy):Z_()})}function hd(){if(cs===0){var e=Gs;e===0&&(e=an,an<<=1,(an&261888)===0&&(an=256)),cs=e}return cs}function J_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:jl(e)}function $y(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=J_((u[On]||null).action),v=r.submitter;v&&(n=(n=v[On]||null)?J_(n.formAction):v.getAttribute("formAction"),n!==null&&(f=n,v=null));var R=new $l("action","action",null,r,u);e.push({event:R,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(cs!==0){var z=new FormData(u,v);Sh(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(R.preventDefault(),z=new FormData(u,v),Sh(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var dd=0;dd<Ff.length;dd++){var pd=Ff[dd],tE=pd.toLowerCase(),eE=pd[0].toUpperCase()+pd.slice(1);Hi(tE,"on"+eE)}Hi(Tg,"onAnimationEnd"),Hi(bg,"onAnimationIteration"),Hi(Ag,"onAnimationStart"),Hi("dblclick","onDoubleClick"),Hi("focusin","onFocus"),Hi("focusout","onBlur"),Hi(cy,"onTransitionRun"),Hi(fy,"onTransitionStart"),Hi(hy,"onTransitionCancel"),Hi(Rg,"onTransitionEnd"),rn("onMouseEnter",["mouseout","mouseover"]),rn("onMouseLeave",["mouseout","mouseover"]),rn("onPointerEnter",["pointerout","pointerover"]),rn("onPointerLeave",["pointerout","pointerover"]),we("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),we("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),we("onBeforeInput",["compositionend","keypress","textInput","paste"]),we("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),we("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),we("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));function $_(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var v=r.length-1;0<=v;v--){var R=r[v],z=R.instance,Q=R.currentTarget;if(R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=Q;try{f(u)}catch(ct){nu(ct)}u.currentTarget=null,f=z}else for(v=0;v<r.length;v++){if(R=r[v],z=R.instance,Q=R.currentTarget,R=R.listener,z!==f&&u.isPropagationStopped())break t;f=R,u.currentTarget=Q;try{f(u)}catch(ct){nu(ct)}u.currentTarget=null,f=z}}}}function Ee(e,n){var a=n[V];a===void 0&&(a=n[V]=new Set);var r=e+"__bubble";a.has(r)||(tv(n,e,2,!1),a.add(r))}function md(e,n,a){var r=0;n&&(r|=4),tv(a,e,r,n)}var tc="_reactListening"+Math.random().toString(36).slice(2);function gd(e){if(!e[tc]){e[tc]=!0,sn.forEach(function(a){a!=="selectionchange"&&(nE.has(a)||md(a,!1,e),md(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[tc]||(n[tc]=!0,md("selectionchange",!1,n))}}function tv(e,n,a,r){switch(Xv(n)){case 2:var u=ZE;break;case 8:u=jE;break;default:u=Id}a=u.bind(null,n,a,e),u=void 0,!Tf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function _d(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var v=r.tag;if(v===3||v===4){var R=r.stateNode.containerInfo;if(R===u)break;if(v===4)for(v=r.return;v!==null;){var z=v.tag;if((z===3||z===4)&&v.stateNode.containerInfo===u)return;v=v.return}for(;R!==null;){if(v=zt(R),v===null)return;if(z=v.tag,z===5||z===6||z===26||z===27){r=f=v;continue t}R=R.parentNode}}r=r.return}tg(function(){var Q=f,ct=yf(a),vt=[];t:{var Z=wg.get(e);if(Z!==void 0){var lt=$l,Ft=e;switch(e){case"keypress":if(Ql(a)===0)break t;case"keydown":case"keyup":lt=HM;break;case"focusin":Ft="focus",lt=wf;break;case"focusout":Ft="blur",lt=wf;break;case"beforeblur":case"afterblur":lt=wf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":lt=ig;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":lt=wM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":lt=WM;break;case Tg:case bg:case Ag:lt=NM;break;case Rg:lt=qM;break;case"scroll":case"scrollend":lt=AM;break;case"wheel":lt=jM;break;case"copy":case"cut":case"paste":lt=LM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":lt=sg;break;case"submit":lt=XM;break;case"toggle":case"beforetoggle":lt=QM}var jt=(n&4)!==0,ge=!jt&&(e==="scroll"||e==="scrollend"),K=jt?Z!==null?Z+"Capture":null:Z;jt=[];for(var X=Q,it;X!==null;){var _t=X;if(it=_t.stateNode,_t=_t.tag,_t!==5&&_t!==26&&_t!==27||it===null||K===null||(_t=Lo(X,K),_t!=null&&jt.push(hl(X,_t,it))),ge)break;X=X.return}0<jt.length&&(Z=new lt(Z,Ft,null,a,ct),vt.push({event:Z,listeners:jt}))}}if((n&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",Z=e==="mouseout"||e==="pointerout",lt&&a!==Mf&&(Ft=a.relatedTarget||a.fromElement)&&(zt(Ft)||Ft[w]))break t;(Z||lt)&&(Ft=ct.window===ct?ct:(lt=ct.ownerDocument)?lt.defaultView||lt.parentWindow:window,Z?(lt=a.relatedTarget||a.toElement,Z=Q,lt=lt?zt(lt):null,lt!==null&&(ge=c(lt),jt=lt.tag,lt!==ge||jt!==5&&jt!==27&&jt!==6)&&(lt=null)):(Z=null,lt=Q),Z!==lt&&(jt=ig,_t="onMouseLeave",K="onMouseEnter",X="mouse",(e==="pointerout"||e==="pointerover")&&(jt=sg,_t="onPointerLeave",K="onPointerEnter",X="pointer"),ge=Z==null?Ft:ae(Z),it=lt==null?Ft:ae(lt),Ft=new jt(_t,X+"leave",Z,a,ct),Ft.target=ge,Ft.relatedTarget=it,_t=null,zt(ct)===Q&&(jt=new jt(K,X+"enter",lt,a,ct),jt.target=it,jt.relatedTarget=ge,_t=jt),ge=_t,jt=Z&&lt?O(Z,lt,iE):null,Z!==null&&ev(vt,Ft,Z,jt,!1),lt!==null&&ge!==null&&ev(vt,ge,lt,jt,!0)))}t:{if(Z=Q?ae(Q):window,lt=Z.nodeName&&Z.nodeName.toLowerCase(),lt==="select"||lt==="input"&&Z.type==="file")var Yt=dg;else if(fg(Z))if(pg)Yt=oy;else{Yt=sy;var Ae=ay}else lt=Z.nodeName,!lt||lt.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?Q&&Sf(Q.elementType)&&(Yt=dg):Yt=ry;if(Yt&&(Yt=Yt(e,Q))){hg(vt,Yt,a,ct);break t}Ae&&Ae(e,Z,Q)}switch(Ae=Q?ae(Q):window,e){case"focusin":(fg(Ae)||Ae.contentEditable==="true")&&(xr=Ae,Pf=Q,Go=null);break;case"focusout":Go=Pf=xr=null;break;case"mousedown":If=!0;break;case"contextmenu":case"mouseup":case"dragend":If=!1,yg(vt,a,ct);break;case"selectionchange":if(uy)break;case"keydown":case"keyup":yg(vt,a,ct)}var Qt;if(Df)t:{switch(e){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else vr?ug(e,a)&&(se="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(rg&&a.locale!=="ko"&&(vr||se!=="onCompositionStart"?se==="onCompositionEnd"&&vr&&(Qt=eg()):(Wa=ct,bf="value"in Wa?Wa.value:Wa.textContent,vr=!0)),Ae=ec(Q,se),0<Ae.length&&(se=new ag(se,e,null,a,ct),vt.push({event:se,listeners:Ae}),Qt?se.data=Qt:(Qt=cg(a),Qt!==null&&(se.data=Qt)))),(Qt=$M?ty(e,a):ey(e,a))&&(se=ec(Q,"onBeforeInput"),0<se.length&&(Ae=new ag("onBeforeInput","beforeinput",null,a,ct),vt.push({event:Ae,listeners:se}),Ae.data=Qt)),$y(vt,e,Q,a,ct)}$_(vt,n)})}function hl(e,n,a){return{instance:e,listener:n,currentTarget:a}}function ec(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Lo(e,a),u!=null&&r.unshift(hl(e,u,f)),u=Lo(e,n),u!=null&&r.push(hl(e,u,f))),e.tag===3)return r;e=e.return}return[]}function iE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ev(e,n,a,r,u){for(var f=n._reactName,v=[];a!==null&&a!==r;){var R=a,z=R.alternate,Q=R.stateNode;if(R=R.tag,z!==null&&z===r)break;R!==5&&R!==26&&R!==27||Q===null||(z=Q,u?(Q=Lo(a,f),Q!=null&&v.unshift(hl(a,Q,z))):u||(Q=Lo(a,f),Q!=null&&v.push(hl(a,Q,z)))),a=a.return}v.length!==0&&e.push({event:n,listeners:v})}var aE=/\r\n?/g,sE=/\u0000|\uFFFD/g;function nv(e){return(typeof e=="string"?e:""+e).replace(aE,`
`).replace(sE,"")}function iv(e,n){return n=nv(n),nv(e)===n}function We(e,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||mr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&mr(e,""+r);else return;break;case"className":Ei(e,"class",r);break;case"tabIndex":Ei(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ei(e,a,r);break;case"style":Jm(e,r,f);return;case"data":if(n!=="object"){Ei(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=jl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&We(e,n,"name",u.name,u,null),We(e,n,"formEncType",u.formEncType,u,null),We(e,n,"formMethod",u.formMethod,u,null),We(e,n,"formTarget",u.formTarget,u,null)):(We(e,n,"encType",u.encType,u,null),We(e,n,"method",u.method,u,null),We(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=jl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=ta);return;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=jl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),fi(e,"popover",r);break;case"xlinkActuate":pe(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pe(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pe(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pe(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pe(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pe(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pe(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pe(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pe(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":fi(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=TM.get(a)||a,fi(e,a,r);else return}oe=!0}function vd(e,n,a,r,u,f){switch(a){case"style":Jm(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));f?.__html!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")mr(e,r);else if(typeof r=="number"||typeof r=="bigint")mr(e,""+r);else return;break;case"onScroll":r!=null&&Ee("scroll",e);return;case"onScrollEnd":r!=null&&Ee("scrollend",e);return;case"onClick":r!=null&&(e.onclick=ta);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,u);break t}oe=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):fi(e,a,r)}return}oe=!0}function Bn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var v=a[f];if(v!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(e,n,f,v,a,null)}}u&&We(e,n,"srcSet",a.srcSet,a,null),r&&We(e,n,"src",a.src,a,null);return;case"input":Ee("invalid",e);var R=f=v=u=null,z=null,Q=null;for(r in a)if(a.hasOwnProperty(r)){var ct=a[r];if(ct!=null)switch(r){case"name":u=ct;break;case"type":v=ct;break;case"checked":z=ct;break;case"defaultChecked":Q=ct;break;case"value":f=ct;break;case"defaultValue":R=ct;break;case"children":case"dangerouslySetInnerHTML":if(ct!=null)throw Error(s(137,n));break;default:We(e,n,r,ct,a,null)}}Zm(e,f,R,z,Q,v,u,!1);return;case"select":Ee("invalid",e),r=v=f=null;for(u in a)if(a.hasOwnProperty(u)&&(R=a[u],R!=null))switch(u){case"value":f=R;break;case"defaultValue":v=R;break;case"multiple":r=R;default:We(e,n,u,R,a,null)}n=f,a=v,e.multiple=!!r,n!=null?pr(e,!!r,n,!1):a!=null&&pr(e,!!r,a,!0);return;case"textarea":Ee("invalid",e),f=u=r=null;for(v in a)if(a.hasOwnProperty(v)&&(R=a[v],R!=null))switch(v){case"value":r=R;break;case"defaultValue":u=R;break;case"children":f=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(s(91));break;default:We(e,n,v,R,a,null)}Km(e,r,u,f);return;case"option":for(z in a)a.hasOwnProperty(z)&&(r=a[z],r!=null)&&(z==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":We(e,n,z,r,a,null));return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(r=0;r<fl.length;r++)Ee(fl[r],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(r=a[Q],r!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(e,n,Q,r,a,null)}return;default:if(Sf(n)){for(ct in a)a.hasOwnProperty(ct)&&(r=a[ct],r!==void 0&&vd(e,n,ct,r,a,void 0));return}}for(R in a)a.hasOwnProperty(R)&&(r=a[R],r!=null&&We(e,n,R,r,a,null))}var rE={};function oE(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,v=null,R=null,z=null,Q=null,ct=null;for(lt in a){var vt=a[lt];if(a.hasOwnProperty(lt)&&vt!=null)switch(lt){case"checked":break;case"value":break;case"defaultValue":z=vt;default:r.hasOwnProperty(lt)||We(e,n,lt,null,r,vt)}}for(var Z in r){var lt=r[Z];if(vt=a[Z],r.hasOwnProperty(Z)&&(lt!=null||vt!=null))switch(Z){case"type":lt!==vt&&(oe=!0),f=lt;break;case"name":lt!==vt&&(oe=!0),u=lt;break;case"checked":lt!==vt&&(oe=!0),Q=lt;break;case"defaultChecked":lt!==vt&&(oe=!0),ct=lt;break;case"value":lt!==vt&&(oe=!0),v=lt;break;case"defaultValue":lt!==vt&&(oe=!0),R=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:lt!==vt&&We(e,n,Z,lt,r,vt)}}vf(e,v,R,z,Q,ct,f,u);return;case"select":lt=v=R=Z=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":lt=z;default:r.hasOwnProperty(f)||We(e,n,f,null,r,z)}for(u in r)if(f=r[u],z=a[u],r.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(oe=!0),Z=f;break;case"defaultValue":f!==z&&(oe=!0),R=f;break;case"multiple":f!==z&&(oe=!0),v=f;default:f!==z&&We(e,n,u,f,r,z)}n=R,a=v,r=lt,Z!=null?pr(e,!!a,Z,!1):!!r!=!!a&&(n!=null?pr(e,!!a,n,!0):pr(e,!!a,a?[]:"",!1));return;case"textarea":lt=Z=null;for(R in a)if(u=a[R],a.hasOwnProperty(R)&&u!=null&&!r.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:We(e,n,R,null,r,u)}for(v in r)if(u=r[v],f=a[v],r.hasOwnProperty(v)&&(u!=null||f!=null))switch(v){case"value":u!==f&&(oe=!0),Z=u;break;case"defaultValue":u!==f&&(oe=!0),lt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&We(e,n,v,u,r,f)}jm(e,Z,lt);return;case"option":for(var Ft in a)Z=a[Ft],a.hasOwnProperty(Ft)&&Z!=null&&!r.hasOwnProperty(Ft)&&(Ft==="selected"?e.selected=!1:We(e,n,Ft,null,r,Z));for(z in r)Z=r[z],lt=a[z],r.hasOwnProperty(z)&&Z!==lt&&(Z!=null||lt!=null)&&(z==="selected"?(Z!==lt&&(oe=!0),e.selected=Z&&typeof Z!="function"&&typeof Z!="symbol"):We(e,n,z,Z,r,lt));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Z=a[jt],a.hasOwnProperty(jt)&&Z!=null&&!r.hasOwnProperty(jt)&&We(e,n,jt,null,r,Z);for(Q in r)if(Z=r[Q],lt=a[Q],r.hasOwnProperty(Q)&&Z!==lt&&(Z!=null||lt!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:We(e,n,Q,Z,r,lt)}return;default:if(Sf(n)){for(var ge in a)Z=a[ge],a.hasOwnProperty(ge)&&Z!==void 0&&!r.hasOwnProperty(ge)&&vd(e,n,ge,void 0,r,Z);for(ct in r)Z=r[ct],lt=a[ct],!r.hasOwnProperty(ct)||Z===lt||Z===void 0&&lt===void 0||vd(e,n,ct,Z,r,lt);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&We(e,n,K,null,r,Z);for(vt in r)Z=r[vt],lt=a[vt],!r.hasOwnProperty(vt)||Z===lt||Z==null&&lt==null||We(e,n,vt,Z,r,lt)}function av(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function lE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,v=u.initiatorType,R=u.duration;if(f&&R&&av(v)){for(v=0,R=u.responseEnd,r+=1;r<a.length;r++){var z=a[r],Q=z.startTime;if(Q>R)break;var ct=z.transferSize,vt=z.initiatorType;ct&&av(vt)&&(z=z.responseEnd,v+=ct*(z<R?1:(R-Q)/(z-Q)))}if(--r,n+=8*(f+v)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var xd=null,Sd=null;function dl(e){return e.nodeType===9?e:e.ownerDocument}function sv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function rv(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function ov(e,n,a,r){return a=dl(a).createElement(e),a[Sn]=r,a[On]=n,Bn(a,e,n),Pt(a),a}function Md(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var yd=null;function uE(){var e=window.event;return e&&e.type==="popstate"?e===yd?!1:(yd=e,!0):(yd=null,!1)}var Ed=typeof setTimeout=="function"?setTimeout:void 0,cE=typeof clearTimeout=="function"?clearTimeout:void 0,lv=typeof Promise=="function"?Promise:void 0,uv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ed,fE=typeof queueMicrotask=="function"?queueMicrotask:typeof lv<"u"?function(e){return lv.resolve(null).then(e).catch(hE)}:Ed;function hE(e){setTimeout(function(){throw e})}function fs(e){return e==="head"}function cv(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),Jr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Nd(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,Nd(a);for(var f=a.firstChild;f;){var v=f.nextSibling,R=f.nodeName;f[wt]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=v}}else a==="body"&&Nd(e.ownerDocument.body);a=u}while(a);Jr(n)}function fv(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function hv(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function dv(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function dE(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Td(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return dE(n,a,e)}function pE(e){return e.documentElement.clientHeight}function mE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function gE(e,n,a,r,u,f,v,R,z){var Q=n.nodeType===9?n:n.ownerDocument;try{var ct=Q.startViewTransition({update:function(){var Z=Q.defaultView,lt=Z.navigation&&Z.navigation.transition,Ft=Q.fonts.status;r();var jt=[];if(Ft==="loaded"&&(pE(Q),Q.fonts.status==="loading"&&jt.push(Q.fonts.ready)),Ft=jt.length,e!==null)for(var ge=e.suspenseyImages,K=0,X=0;X<ge.length;X++){var it=ge[X];if(!it.complete){var _t=it.getBoundingClientRect();if(0<_t.bottom&&0<_t.right&&_t.top<Z.innerHeight&&_t.left<Z.innerWidth){if(K+=Ov(it),K>ac){jt.length=Ft;break}it=new Promise(mE.bind(it)),jt.push(it)}}}if(0<jt.length)return Z=Promise.race([Promise.all(jt),new Promise(function(Yt){return setTimeout(Yt,500)})]).then(u,u),(lt?Promise.allSettled([lt.finished,Z]):Z).then(f,f);if(u(),lt)return lt.finished.then(f,f);f()},types:a});Q.__reactViewTransition=ct;var vt=[];return ct.ready.then(function(){for(var Z=Q.documentElement.getAnimations({subtree:!0}),lt=0;lt<Z.length;lt++){var Ft=Z[lt],jt=Ft.effect,ge=jt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){vt.push(Ft),Ft=jt.getKeyframes();for(var K=ge=void 0,X=!0,it=0;it<Ft.length;it++){var _t=Ft[it],Yt=_t.width;if(ge===void 0)ge=Yt;else if(ge!==Yt){X=!1;break}if(Yt=_t.height,K===void 0)K=Yt;else if(K!==Yt){X=!1;break}delete _t.width,delete _t.height,_t.transform==="none"&&delete _t.transform}X&&ge!==void 0&&K!==void 0&&(jt.setKeyframes(Ft),X=getComputedStyle(jt.target,jt.pseudoElement),X.width!==ge||X.height!==K)&&(X=Ft[0],X.width=ge,X.height=K,X=Ft[Ft.length-1],X.width=ge,X.height=K,jt.setKeyframes(Ft))}}v()},function(Z){Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null);try{typeof Z=="object"&&Z!==null&&Z.name==="InvalidStateError"&&(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null),Z!==null&&z(Z)}finally{r(),u(),v()}}),ct.finished.finally(function(){for(var Z=0;Z<vt.length;Z++)vt[Z].cancel();Q.__reactViewTransition===ct&&(Q.__reactViewTransition=null),R()}),ct}catch{return r(),u(),v(),null}}function Js(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Js.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:E({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Js.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[u])}return r},Js.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function pv(e){return{name:e,group:new Js("group",e),imagePair:new Js("image-pair",e),old:new Js("old",e),new:new Js("new",e)}}function vi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}vi.prototype.addEventListener=function(e,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(gv(f,e,n,a)===-1){var v=this,R=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(R=function(z){v.removeEventListener(e,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),r!==null&&(u=v.removeEventListener.bind(v,e,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Yr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:R,cleanup:u}),g(this._fragmentFiber.child,!1,_E,e,R,r)}this._eventListeners=f}};function _E(e,n,a,r){return M(e).addEventListener(n,a,r),!1}vi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=gv(r,e,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Yr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,vE,e,a,u),r.splice(n,1),f!==null&&f()}};function vE(e,n,a,r){return M(e).removeEventListener(n,a,r),!1}function Yr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function mv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function gv(e,n,a,r){if(e.length===0)return-1;r=mv(r);for(var u=0;u<e.length;u++){var f=e[u];if(f.type===n&&f.listener===a&&mv(f.optionsOrUseCapture)===r)return u}return-1}vi.prototype.dispatchEvent=function(e){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Yr(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Yr(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},vi.prototype.focus=function(e){g(this._fragmentFiber.child,!0,_v,e,void 0,void 0)};function _v(e,n){return e.tag===6?!1:(e=M(e),DE(e,n))}vi.prototype.focusLast=function(e){var n=[];g(this._fragmentFiber.child,!0,bd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!_v(n[a],e);a--);};function bd(e,n){return n.push(e),!1}vi.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=M(e),e=dl(e).activeElement,e!==null&&g(this._fragmentFiber.child,!1,xE,e,void 0,void 0))};function xE(e,n){return e.tag===6?!1:(e=M(e),e===n||e.contains(n)?(n.blur(),!0):!1)}vi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),g(this._fragmentFiber.child,!1,SE,e,void 0,void 0)};function SE(e,n){return e.tag===6||(e=M(e),n.observe(e)),!1}vi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),g(this._fragmentFiber.child,!1,ME,e,void 0,void 0);for(var a=n=0;a<Wi.length;a++){var r=Wi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Wi[n++]=r}Wi.length=n}};function ME(e,n){return e.tag===6||(e=M(e),n.unobserve(e)),!1}var Wi=[],Ad=!1;function yE(e,n,a){Wi.push({fragmentInstance:e,observer:n,instance:a}),Ad||(Ad=!0,NE(function(){Ad=!1;var r=Wi;Wi=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}vi.prototype.getClientRects=function(){var e=[];return g(this._fragmentFiber.child,!1,EE,e,void 0,void 0),e};function EE(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=M(e),n.push.apply(n,e.getClientRects());return!1}vi.prototype.getRootNode=function(e){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(e)},vi.prototype.compareDocumentPosition=function(e){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,bd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(e);return a===e?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=M(a).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var v=n.compareDocumentPosition(e),R=u.compareDocumentPosition(e),z=v&Node.DOCUMENT_POSITION_CONTAINED_BY||R&Node.DOCUMENT_POSITION_CONTAINED_BY;return R=r&&f&&v&Node.DOCUMENT_POSITION_FOLLOWING&&R&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&u===e||z||R?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:v,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||TE(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function TE(e,n,a,r,u){var f=zt(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,P),n===null?n=!1:(g(n,!0,I,f,a),f=y,y=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,P),n===null?n=!1:(g(n,!0,N,f,r),f=y,C=y=null,n=f!==null)),n):!1}function vv(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}vi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,bd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=M(r),vv(e,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),vv(u,a)):M(u).scrollIntoView(e),r+=a?-1:1}};function bE(e,n){return e=M(e),xv(e,n),!1}function xv(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Sv(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.addEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var v=0,R=0;R<Wi.length;R++){var z=Wi[R];(z.fragmentInstance!==n||z.observer!==f||z.instance!==e)&&(Wi[v++]=z)}Wi.length=v,f.observe(e)}),xv(e,n))}function AE(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];e.removeEventListener(u.type,u.attachedListener,Yr(u.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?yE(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Rd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Rd(a),Ct(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function RE(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[wt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ui(e.nextSibling),e===null)break}return null}function wE(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ui(e.nextSibling),e===null))return null;return e}function Mv(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ui(e.nextSibling),e===null))return null;return e}function wd(e){return e.data==="$?"||e.data==="$~"}function Cd(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function CE(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ui(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Dd=null;function yv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ui(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Ev(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function DE(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function NE(e){uv(function(){uv(function(n){return e(n)})})}function Tv(e,n,a){switch(n=dl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function bv(e,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&We(e,n,r,null,rE,u)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ta&&(e.onclick=null),Ct(e)}function Nd(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ct(e)}var Li=new Map,Av=new Set;function pl(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Da=Gt.d;Gt.d={f:UE,r:LE,D:OE,C:PE,L:IE,m:zE,X:BE,S:FE,M:HE};function UE(){var e=Da.f(),n=ju();return e||n}function LE(e){var n=qt(e);n!==null&&n.tag===5&&n.type==="form"?w0(n):Da.r(e)}var qr=typeof document>"u"?null:document;function Rv(e,n,a){var r=qr;if(r&&typeof n=="string"&&n){var u=bi(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Av.has(u)||(Av.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Bn(n,"link",e),Pt(n),r.head.appendChild(n)))}}function OE(e){Da.D(e),Rv("dns-prefetch",e,null)}function PE(e,n){Da.C(e,n),Rv("preconnect",e,n)}function IE(e,n,a){Da.L(e,n,a);var r=qr;if(r&&e&&n){var u='link[rel="preload"][as="'+bi(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+bi(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+bi(a.imageSizes)+'"]')):u+='[href="'+bi(e)+'"]';var f=u;switch(n){case"style":f=Zr(e);break;case"script":f=jr(e)}if(!(Li.has(f)||(e=E({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Li.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(ml(f))||n==="script"&&r.querySelector(gl(f))))){var v=r.createElement("link");Bn(v,"link",e),n==="style"&&(v[kt]=!0,v.onload=v.onerror=function(){xe(v)}),Pt(v),r.head.appendChild(v)}}}function zE(e,n){Da.m(e,n);var a=qr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+bi(r)+'"][href="'+bi(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=jr(e)}if(!Li.has(f)&&(e=E({rel:"modulepreload",href:e},n),Li.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(gl(f)))return}r=a.createElement("link"),Bn(r,"link",e),Pt(r),a.head.appendChild(r)}}}function FE(e,n,a){Da.S(e,n,a);var r=qr;if(r&&e){var u=de(r).hoistableStyles,f=Zr(e);n=n||"default";var v=u.get(f);if(!v){var R={loading:0,preload:null};if(v=r.querySelector(ml(f)))R.loading=5;else{e=E({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Li.get(f))&&Ud(e,a);var z=v=r.createElement("link");Pt(z),Bn(z,"link",e),z._p=new Promise(function(Q,ct){z.onload=Q,z.onerror=ct}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,nc(v,n,r)}v={type:"stylesheet",instance:v,count:1,state:R},u.set(f,v)}}}function BE(e,n){Da.X(e,n);var a=qr;if(a&&e){var r=de(a).hoistableScripts,u=jr(e),f=r.get(u);f||(f=a.querySelector(gl(u)),f||(e=E({src:e,async:!0},n),(n=Li.get(u))&&Ld(e,n),f=a.createElement("script"),Pt(f),Bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function HE(e,n){Da.M(e,n);var a=qr;if(a&&e){var r=de(a).hoistableScripts,u=jr(e),f=r.get(u);f||(f=a.querySelector(gl(u)),f||(e=E({src:e,async:!0,type:"module"},n),(n=Li.get(u))&&Ld(e,n),f=a.createElement("script"),Pt(f),Bn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function wv(e,n,a,r){var u=(u=dn.current)?pl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Zr(a.href),n=de(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Zr(a.href);var f=de(u).hoistableStyles,v=f.get(e);if(v||(u=u.ownerDocument||u,v={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,v),(f=u.querySelector(ml(e)))?f._p||(v.instance=f,v.state.loading=5):(f=Li.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Li.set(e,f)),GE(u,e,f,v.state))),n&&r===null)throw Error(s(528,""));return v}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=jr(a),n=de(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Zr(e){return'href="'+bi(e)+'"'}function ml(e){return'link[rel="stylesheet"]['+e+"]"}function Cv(e){return E({},e,{"data-precedence":e.precedence,precedence:null})}function GE(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[kt]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[kt]=!0,n.onload=n.onerror=xe.bind(null,n),Bn(n,"link",a),Pt(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function jr(e){return'[src="'+bi(e)+'"]'}function gl(e){return"script[async]"+e}function Dv(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+bi(a.href)+'"]');if(r)return n.instance=r,Pt(r),r;var u=E({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Pt(r),Bn(r,"style",u),nc(r,a.precedence,e),n.instance=r;case"stylesheet":u=Zr(a.href);var f=e.querySelector(ml(u));if(f)return n.state.loading|=4,n.instance=f,Pt(f),f;r=Cv(a),(u=Li.get(u))&&Ud(r,u),f=(e.ownerDocument||e).createElement("link"),Pt(f);var v=f;return v._p=new Promise(function(R,z){v.onload=R,v.onerror=z}),Bn(f,"link",r),n.state.loading|=4,nc(f,a.precedence,e),n.instance=f;case"script":return f=jr(a.src),(u=e.querySelector(gl(f)))?(n.instance=u,Pt(u),u):(r=a,(u=Li.get(f))&&(r=E({},a),Ld(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),Pt(u),Bn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,nc(r,a.precedence,e));return n.instance}function nc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,v=0;v<r.length;v++){var R=r[v];if(R.dataset.precedence===n)f=R;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Ud(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Ld(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var ic=null;function Nv(e,n,a){if(ic===null){var r=new Map,u=ic=new Map;u.set(a,r)}else u=ic,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[wt]||f[Sn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var v=f.getAttribute(n)||"";v=e+v;var R=r.get(v);R?R.push(f):r.set(v,[f])}}return r}function Od(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function VE(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;return n.rel==="stylesheet"?(e=n.disabled,typeof n.precedence=="string"&&e==null):!0;case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Uv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Lv(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Ov(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Pv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Ov(n),e.suspenseyImages.push(n)),e=WE.bind(e),n.decode().then(e,e))}function XE(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Zr(r.href),f=n.querySelector(ml(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=_l.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Pt(f);return}f=n.ownerDocument||n,r=Cv(r),(u=Li.get(u))&&Ud(r,u),f=f.createElement("link"),Pt(f);var v=f;v._p=new Promise(function(R,z){v.onload=R,v.onerror=z}),Bn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=_l.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var ac=0;function kE(e,n){return e.stylesheets&&e.count===0&&rc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&ac===0&&(ac=62500*lE());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&rc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>ac?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Iv(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)rc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function _l(){this.count--,Iv(this)}function WE(){this.imgCount--,Iv(this)}var sc=null;function rc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,sc=new Map,n.forEach(YE,e),sc=null,_l.call(e))}function YE(e,n){if(!(n.state.loading&4)){var a=sc.get(e);if(a)var r=a.get(null);else{a=new Map,sc.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var v=u[f];(v.nodeName==="LINK"||v.getAttribute("media")!=="not all")&&(a.set(v.dataset.precedence,v),r=v)}r&&a.set(null,r)}u=n.instance,v=u.getAttribute("data-precedence"),f=a.get(v)||r,f===r&&a.set(null,u),a.set(v,u),this.count++,r=_l.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var Kr={$$typeof:tt,Provider:null,Consumer:null,_currentValue:Me,_currentValue2:Me,_threadCount:0};function qE(e,n,a,r,u,f,v,R,z){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fr(0),this.hiddenUpdates=fr(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=v,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function zv(e,n,a,r,u,f,v,R,z,Q,ct,vt){return e=new qE(e,n,a,v,z,Q,ct,vt,R),n=1,f===!0&&(n|=24),f=ti(3,null,null,n),e.current=f,f.stateNode=e,n=jf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},$f(f),e}function Fv(e){return e?(e=yr,e):yr}function Bv(e,n,a,r,u,f){u=Fv(u),r.context===null?r.context=u:r.pendingContext=u,r=$a(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ts(e,r,n),a!==null&&(ai(a,e,n),Zo(a,e,n))}function Hv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Pd(e,n){Hv(e,n),(e=e.alternate)&&Hv(e,n)}function Gv(e){if(e.tag===13||e.tag===31){var n=Ps(e,67108864);n!==null&&ai(n,e,67108864),Pd(e,67108864)}}function Vv(e){if(e.tag===13||e.tag===31){var n=_i();n=No(n);var a=Ps(e,n);a!==null&&ai(a,e,n),Pd(e,n)}}var Qr=!0;function ZE(e,n,a,r){var u=yt.T;yt.T=null;var f=Gt.p;try{Gt.p=2,Id(e,n,a,r)}finally{Gt.p=f,yt.T=u}}function jE(e,n,a,r){var u=yt.T;yt.T=null;var f=Gt.p;try{Gt.p=8,Id(e,n,a,r)}finally{Gt.p=f,yt.T=u}}function Id(e,n,a,r){if(Qr){var u=zd(r);if(u===null)_d(e,n,r,oc,a),kv(e,r);else if(QE(u,e,n,a,r))r.stopPropagation();else if(kv(e,r),n&4&&-1<KE.indexOf(e)){for(;u!==null;){var f=qt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var v=Fi(f.pendingLanes);if(v!==0){var R=f;for(R.pendingLanes|=2,R.entangledLanes|=2;v;){var z=1<<31-Wt(v);R.entanglements[1]|=z,v&=~z}ca(f),(Oe&6)===0&&(Yu=dt()+500,cl(0))}}break;case 31:case 13:R=Ps(f,2),R!==null&&ai(R,f,2),ju(),Pd(f,2)}if(f=zd(r),f===null&&_d(e,n,r,oc,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else _d(e,n,r,null,a)}}function zd(e){return e=yf(e),Fd(e)}var oc=null;function Fd(e){if(oc=null,e=zt(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return oc=e,null}function Xv(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gt()){case Nt:return 2;case B:return 8;case mt:case pt:return 32;case Ut:return 268435456;default:return 32}default:return 32}}var Bd=!1,hs=null,ds=null,ps=null,vl=new Map,xl=new Map,ms=[],KE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function kv(e,n){switch(e){case"focusin":case"focusout":hs=null;break;case"dragenter":case"dragleave":ds=null;break;case"mouseover":case"mouseout":ps=null;break;case"pointerover":case"pointerout":vl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":xl.delete(n.pointerId)}}function Sl(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=qt(n),n!==null&&Gv(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function QE(e,n,a,r,u){switch(n){case"focusin":return hs=Sl(hs,e,n,a,r,u),!0;case"dragenter":return ds=Sl(ds,e,n,a,r,u),!0;case"mouseover":return ps=Sl(ps,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return vl.set(f,Sl(vl.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,xl.set(f,Sl(xl.get(f)||null,e,n,a,r,u)),!0}return!1}function Wv(e){var n=zt(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,ql(e.priority,function(){Vv(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,ql(e.priority,function(){Vv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function lc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=zd(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Mf=r,a.target.dispatchEvent(r),Mf=null}else return n=qt(a),n!==null&&Gv(n),e.blockedOn=a,!1;n.shift()}return!0}function Yv(e,n,a){lc(e)&&a.delete(n)}function JE(){Bd=!1,hs!==null&&lc(hs)&&(hs=null),ds!==null&&lc(ds)&&(ds=null),ps!==null&&lc(ps)&&(ps=null),vl.forEach(Yv),xl.forEach(Yv)}function uc(e,n){e.blockedOn===n&&(e.blockedOn=null,Bd||(Bd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,JE)))}var cc=null;function qv(e){cc!==e&&(cc=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){cc===e&&(cc=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(Fd(r||a)===null)continue;break}var f=qt(a);f!==null&&(e.splice(n,3),n-=3,Sh(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Jr(e){function n(z){return uc(z,e)}hs!==null&&uc(hs,e),ds!==null&&uc(ds,e),ps!==null&&uc(ps,e),vl.forEach(n),xl.forEach(n);for(var a=0;a<ms.length;a++){var r=ms[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<ms.length&&(a=ms[0],a.blockedOn===null);)Wv(a),a.blockedOn===null&&ms.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],v=u[On]||null;if(typeof f=="function")v||qv(a);else if(v){var R=null;if(f&&f.hasAttribute("formAction")){if(u=f,v=f[On]||null)R=v.formAction;else if(Fd(u)!==null)continue}else R=v.action;typeof R=="function"?a[r+1]=R:(a.splice(r,3),r-=3),qv(a)}}}function Zv(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(v){return u=v})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Hd(e){this._internalRoot=e}fc.prototype.render=Hd.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=_i();Bv(a,r,e,n,null,null)},fc.prototype.unmount=Hd.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Bv(e.current,2,null,e,null,null),ju(),n[w]=null}};function fc(e){this._internalRoot=e}fc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Uo();e={blockedOn:null,target:e,priority:n};for(var a=0;a<ms.length&&n!==0&&n<ms[a].priority;a++);ms.splice(a,0,e),a===0&&Wv(e)}};var jv=t.version;if(jv!=="19.3.1")throw Error(s(527,jv,"19.3.1"));Gt.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?_(e):null,e=e===null?null:e.stateNode,e};var $E={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hc.isDisabled&&hc.supportsFiber)try{Kt=hc.inject($E),te=hc}catch{}}return yl.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=F0,f=B0,v=H0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(v=n.onRecoverableError)),n=zv(e,1,!1,null,null,a,r,null,u,f,v,Zv),e[w]=n.current,gd(e),new Hd(n)},yl.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=F0,v=B0,R=H0,z=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(v=a.onCaughtError),a.onRecoverableError!==void 0&&(R=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=zv(e,1,!0,n,a??null,r,u,z,f,v,R,Zv),n.context=Fv(null),a=n.current,r=_i(),r=No(r),u=$a(r),u.callback=null,ts(a,u,r),a=r,n.current.lanes=a,Xa(n,a),ca(n),e[w]=n.current,gd(e),new fc(n)},yl.version="19.3.1",yl}var sx;function uT(){if(sx)return Xd.exports;sx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Xd.exports=lT(),Xd.exports}var cT=uT();async function ES(o,t){const i=await fetch(o,void 0);if(!i.ok){let s=`${i.status} ${i.statusText}`;try{const l=await i.json();typeof l.detail=="string"&&(s=l.detail)}catch{}throw new Error(s)}return await i.json()}const fT="2026-12-04",mf=o=>`./api/${o}`,hT=()=>ES(mf("runs.json")),dT=o=>ES(mf(`lines/${encodeURIComponent(o)}.json`)),pT=()=>Promise.resolve([]),TS=o=>mf(`reports/${encodeURIComponent(o.run_id)}.html`),mT=(o,t)=>mf(`compare/${encodeURIComponent(o)}--${encodeURIComponent(t)}.html`);class gT{constructor(t,i,s){this.windowSeconds=t,this.pace=i,this.playing=s,document.addEventListener("visibilitychange",this.onVisibility)}windowSeconds;pace;t=0;playing;frames=0;pending=0;inFrame=!1;wanted=!1;last=0;listeners=new Set;changed=new Set;onFrame(t){return this.listeners.add(t),this.wake(),()=>this.listeners.delete(t)}onChange(t){return this.changed.add(t),()=>this.changed.delete(t)}setPlaying(t){this.playing=t,this.changed.forEach(i=>i()),this.wake()}seek(t){this.t=Math.min(Math.max(t,0),this.windowSeconds),this.wake()}wake=()=>{if(this.inFrame){this.wanted=!0;return}this.pending===0&&!document.hidden&&(this.last=0,this.pending=requestAnimationFrame(this.frame))};get running(){return this.pending!==0}dispose(){cancelAnimationFrame(this.pending),this.pending=0,this.listeners.clear(),this.changed.clear(),document.removeEventListener("visibilitychange",this.onVisibility)}onVisibility=()=>{document.hidden?(cancelAnimationFrame(this.pending),this.pending=0):this.wake()};frame=t=>{this.pending=0;const i=this.last===0?0:Math.min((t-this.last)/1e3,.1);this.last=t,this.frames+=1,this.playing&&this.listeners.size>0&&(this.t+=i*this.pace,this.t>=this.windowSeconds&&(this.t=0));let s=this.playing&&this.listeners.size>0;this.inFrame=!0,this.wanted=!1;for(const l of this.listeners)s=l(i,t)||s;this.inFrame=!1,(s||this.wanted)&&!document.hidden&&(this.pending=requestAnimationFrame(this.frame))}}const bS=0,Ll=1,AS=2,RS=3;function _T(o){const t=o.floor,i=t.jobs.length,s=t.visit_job.length,l=o.flow.map(T=>o.stations.indexOf(T.station)),c=new Int32Array(o.stations.length);l.forEach((T,b)=>c[T]=b);const h=new Int32Array(i+1);for(let T=0;T<s;T++)h[t.visit_job[T]+1]+=1;for(let T=0;T<i;T++)h[T+1]+=h[T];const d=h.slice(0,i),p=new Int32Array(s),m=new Float64Array(s),_=new Float64Array(s),g=new Int32Array(s);for(let T=0;T<s;T++){const b=d[t.visit_job[T]]++;p[b]=t.visit_station[T],m[b]=t.visit_start[T],_[b]=t.visit_end[T],g[b]=t.visit_lane[T]}const x=Array.from({length:i},(T,b)=>b).filter(T=>t.left_at[T]<0&&h[T+1]>h[T]).sort((T,b)=>_[h[T+1]-1]-_[h[b+1]-1]),S=new Int32Array(i);return x.forEach((T,b)=>S[T]=b),{line:o,floor:t,order:l,bayOf:c,first:h,station:p,start:m,end:_,lane:g,rank:S}}function wS(o){const t=o.floor.jobs.length;return{where:new Int8Array(t),bay:new Int32Array(t),lane:new Int32Array(t),since:new Float64Array(t),lines:o.order.map(()=>[]),work:o.order.map(()=>[])}}function Tp(o,t,i){const{first:s,station:l,start:c,end:h,lane:d,bayOf:p}=o,m=o.floor.release;for(const g of i.lines)g.length=0;for(const g of i.work)g.length=0;const _=o.floor.left_at;for(let g=0;g<m.length;g++){let x=bS;if(t>=m[g]){let S=m[g],T=s[g];for(;T<s[g+1];T++){if(t<c[T]){x=Ll,i.bay[g]=p[l[T]];break}if(t<h[T]){x=AS,i.bay[g]=p[l[T]],i.lane[g]=d[T],i.work[i.bay[g]].push(g);break}S=h[T]}T===s[g+1]&&(x=_[g]<0?RS:Ll,x===Ll&&(i.bay[g]=p[_[g]])),x===Ll&&(i.since[g]=S,i.lines[i.bay[g]].push(g))}i.where[g]=x}for(const g of i.lines)g.sort((x,S)=>i.since[x]-i.since[S]||x-S)}function Jc(o,t){let i=0,s=o.times.length;for(;i<s;){const l=i+s>>1;o.times[l]<=t?i=l+1:s=l}return i===0?0:o.counts[i-1]}function vT(o,t,i){for(const s of o.floor.closed)if(s.station===t&&s.start<=i&&i<s.end)return s.why;return""}const Hc=o=>Math.abs(o)>=1e3?Math.round(o).toLocaleString("en-US"):Number(o.toPrecision(4)).toString(),$r=o=>o.toFixed(2),qd=o=>Number(o.toFixed(1)).toString(),bp=o=>`${Math.round(o*100)}%`,zi=o=>o.toLocaleString("en-US"),El=(o,t)=>o.metrics.find(i=>i.name===t),Ap=o=>String(o).padStart(2,"0");function CS(o,t){const i=new Date(o),s=new Date(i.getTime()+t*1e3),l=Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate());return`Day ${Math.floor((s.getTime()-l)/864e5)+1}, ${Ap(s.getUTCHours())}:${Ap(s.getUTCMinutes())}`}function xT(o,t){const i=new Date(o).getTime(),s=[];if(t>2*86400){const d=t/86400,p=Math.max(1,Math.round(d/14)),m=new Date(i),_=Date.UTC(m.getUTCFullYear(),m.getUTCMonth(),m.getUTCDate());for(let g=0;g<=d+1;g+=p){const x=(_+g*864e5-i)/1e3;g===0&&x<0?s.push([0,"day 1"]):x>=0&&x<t&&s.push([x,`day ${g+1}`])}return s}const l=t/3600,c=[1,2,3,6,12].find(d=>l/d<=12)??12,h=Math.ceil(i/36e5/c)*c;for(let d=h;d*36e5<i+t*1e3;d+=c)s.push([(d*36e5-i)/1e3,`${Ap(new Date(d*36e5).getUTCHours())}:00`]);return s}function rx(o){const[t,i]=je.useState({line:null,error:""});return je.useEffect(()=>{let s=!0;if(i({line:null,error:""}),!!o)return dT(o).then(l=>s&&i({line:l,error:""})).catch(l=>s&&i({line:null,error:l.message})),()=>{s=!1}},[o]),t}function ST(){const[o,t]=je.useState([]),[i,s]=je.useState(""),[l,c]=je.useState([]),[h,d]=je.useState(""),[p,m]=je.useState(""),_=()=>{hT().then(S=>{t(S);const T=S.filter(b=>b.viewable);d(b=>T.some(M=>M.id===b)?b:T[0]?.id??""),m(b=>T.some(M=>M.id===b)?b:"")}).catch(S=>s(S.message)),pT().then(c).catch(()=>c([]))};return je.useEffect(_,[]),{runs:je.useMemo(()=>o.filter(S=>S.viewable),[o]),nearby:l,error:i,first:h,second:p,setFirst:S=>{d(S),S===p&&m("")},setSecond:m,refresh:_}}function MT(){const o="(prefers-reduced-motion: reduce)",[t,i]=je.useState(()=>window.matchMedia(o).matches);return je.useEffect(()=>{const s=window.matchMedia(o),l=()=>i(s.matches);return s.addEventListener("change",l),()=>s.removeEventListener("change",l)},[]),t}function yT(o,t){const[i,s]=je.useState(null);return je.useEffect(()=>{if(!o){s(null);return}const l=new gT(o.window_seconds,o.floor.pace,!t);return s({model:_T(o),clock:l}),()=>l.dispose()},[o,t]),i}function xm(o,t){const[i,s]=je.useState(t);return je.useEffect(()=>{s(t());const l=o.onFrame(()=>(s(t()),!1)),c=o.onChange(()=>s(t()));return()=>{l(),c()}},[o]),i}const ET=(o,t)=>xm(o,()=>CS(t.window_start,o.t));function TT({line:o}){const t=o.headline,i=El(o,"mean_lead_time_hours"),s=El(o,"mean_wip_jobs"),l=El(o,"throughput_jobs"),c=El(o,"on_time_percent"),h=El(o,"lead_time_error_percent"),d=`10th to 90th percentile of ${zi(o.runs)} runs`;return j.jsxs("section",{className:"answer","aria-label":"Where the line jams",children:[j.jsx("p",{className:"q",children:"Where does this line jam?"}),j.jsxs("h1",{className:t.station.length>7?"long":"",children:[j.jsx("span",{"data-fig":"neck",children:t.station}),j.jsxs("small",{"data-fig":"use",children:["is working ",bp(t.use)," of its open time.",t.next_station!==null&&t.next_use!==null?` Next is ${t.next_station} at ${bp(t.next_use)}.`:" It is the only station."]})]}),j.jsxs("div",{className:"figs",children:[i&&j.jsxs("div",{className:"fig",children:["Order to finished ",j.jsxs("b",{"data-fig":"lead",children:[$r(i.median)," h"]}),j.jsxs("span",{"data-fig":"lead-range",children:[$r(i.p10)," to ",$r(i.p90)," h, ",d]})]}),s&&j.jsxs("div",{className:"fig",children:["Jobs waiting or in work ",j.jsxs("b",{"data-fig":"wip",children:[$r(s.median)," jobs"]}),j.jsxs("span",{"data-fig":"wip-range",children:[$r(s.p10)," to ",$r(s.p90),", ",d]})]}),l&&j.jsxs("div",{className:"fig",children:["Jobs finished in the window ",j.jsxs("b",{"data-fig":"done",children:[Hc(l.median)," jobs"]}),j.jsx("span",{"data-fig":"on-time",children:c?`${qd(c.median)}% finished on time (${qd(c.p10)} to ${qd(c.p90)}%)`:""})]})]}),j.jsxs("p",{className:"trust",children:["Built from the logs:"," ",j.jsxs("b",{"data-fig":"trust",children:[o.trust.observed," values measured, ",o.trust.inferred," worked out, ",o.trust.user," set by you"]}),"."," ",h?j.jsxs(j.Fragment,{children:["Replaying the logged window, the twin is off by ",j.jsxs("b",{"data-fig":"error",children:[h.median.toFixed(1),"%"]})," on lead time."]}):"This run is a what-if, so it has no replay error of its own; the replay run of the same logs has it."," ",j.jsx("span",{"data-fig":"logs",children:o.trust.statement})]})]})}const $c=40,Rp=4;function bT(o,t){return t===0?"":o.length===0?`${zi(t)} not drawn`:o.length<t?`${o.slice(0,2).join(", ")} and others not drawn (${zi(t)} in all)`:o.length>2?`${o.slice(0,2).join(", ")} and ${o.length-2} more`:o.join(", ")}function wp(o,t,i,s){const l=o.order[t],c=o.line.flow[t],h=Jc(o.floor.waiting[l],i),d=Jc(o.floor.working[l],i),p=vT(o,l,i),m=bT(s.work[t].map(x=>o.floor.jobs[x]),d),_=o.floor.machines[l],g=_>Rp?`, ${Rp} drawn`:"";return{name:c.station,use:`working ${bp(c.use)} of open time`+(_>1?`, ${zi(_)} machines${g}`:""),waiting:h?`${zi(h)} waiting`+(h>$c?`, ${$c} drawn`:""):"",hand:p?`closed, ${p}`+(m?`, holding ${m}`:""):m?`in work: ${m}`:"idle",waitingCount:h,inWork:d,closed:p!=="",working:p===""&&d>0,bottleneck:c.bottleneck}}const Cp=(o,t)=>zi(Jc(o.floor.finished,t)),DS=o=>[o.use,o.waiting,o.hand].join("|");function AT({model:o,clock:t,why:i}){const s=je.useMemo(()=>wS(o),[o]),l=xm(t,()=>(Tp(o,t.t,s),o.order.map((c,h)=>DS(wp(o,h,t.t,s))).join("#")+Cp(o,t.t)));return Tp(o,t.t,s),j.jsxs("div",{className:"flat","data-key":l.length,children:[j.jsx("p",{className:"flat-why",role:"status",children:i}),j.jsxs("div",{className:"flat-line",children:[o.order.map((c,h)=>{const d=wp(o,h,t.t,s),p=Math.min(d.waitingCount,$c),m=2*Math.PI*22;return j.jsxs("div",{className:`flat-bay${d.bottleneck?" jam":""}${d.closed?" closed":""}`,"data-bay":h,children:[j.jsx("div",{className:"flat-queue","aria-hidden":"true",children:Array.from({length:p},(_,g)=>j.jsx("i",{},g))}),j.jsxs("div",{className:"flat-box",children:[j.jsxs("svg",{viewBox:"0 0 52 52",width:"52",height:"52","aria-hidden":"true",children:[j.jsx("circle",{cx:"26",cy:"26",r:"22",className:"rail"}),j.jsx("circle",{cx:"26",cy:"26",r:"22",className:"arc",strokeDasharray:`${o.line.flow[h].use*m} ${m}`,transform:"rotate(-90 26 26)"})]}),j.jsx("b",{children:d.name}),j.jsx("span",{className:"use",children:d.use}),j.jsx("em",{children:d.waiting}),j.jsx("span",{className:"hand",children:d.hand}),j.jsx("div",{className:"flat-work","aria-hidden":"true",children:Array.from({length:Math.min(d.inWork,12)},(_,g)=>j.jsx("i",{},g))})]})]},d.name)}),j.jsx("div",{className:"flat-bay done","data-bay":"done",children:j.jsxs("div",{className:"flat-box",children:[j.jsx("b",{children:Cp(o,t.t)}),j.jsx("span",{children:"finished"})]})})]})]})}function ox(o,t){if(!/^\d+(\.\d+)?$/.test(t.trim()))return"not a plain number";const i=Number(t);return o==="capacity"&&(!Number.isInteger(i)||i<1)?"capacity is a whole number of 1 or more":o!=="setup_s"&&i<=0?"must be greater than 0":i>=1e9?"too large for the twin (it refuses 1,000,000,000 and above)":""}function RT({line:o}){const[t,i]=je.useState({}),s=(_,g)=>JSON.stringify([_,g]),l=o.table.filter(_=>{const g=t[s(_.station,_.field)];return _.field===""||g===void 0||g.trim()===""||g.trim()===_.value?!1:!(/^\d+(\.\d+)?$/.test(g.trim())&&Number(g)===Number(_.value))}),c=l.filter(_=>ox(_.field,t[s(_.station,_.field)])!==""),h=new Map;for(const _ of l)(_.field==="mtbf_s"||_.field==="mttr_s")&&h.set(_.station,(h.get(_.station)??new Set).add(_.field));const d=[...h].filter(([_,g])=>g.size===1&&o.table.some(x=>x.station===_&&x.field==="mtbf_s"&&x.value==="")),p=new Map;for(const _ of l){if(c.includes(_))continue;const g=Number(t[s(_.station,_.field)]),x=Number.isInteger(g)?g.toFixed(1):String(g);p.set(_.station,[...p.get(_.station)??[],`      ${_.field}: ${x}`])}const m=p.size?`  overrides:
`+[...p].map(([_,g])=>`    ${JSON.stringify(_)}:
${g.join(`
`)}`).join(`
`):"(no value changed yet)";return j.jsxs(j.Fragment,{children:[j.jsx("div",{className:"scroll",children:j.jsxs("table",{children:[j.jsx("thead",{children:j.jsxs("tr",{children:[j.jsx("th",{children:"Station"}),j.jsx("th",{children:"Value"}),j.jsx("th",{children:"Number"}),j.jsx("th",{children:"Source"}),j.jsx("th",{children:"Basis"})]})}),j.jsx("tbody",{children:o.table.map(_=>{const g=s(_.station,_.field||_.label),x=t[s(_.station,_.field)]??_.value,S=l.includes(_);return j.jsxs("tr",{children:[j.jsx("td",{children:_.station}),j.jsx("td",{children:_.label}),j.jsx("td",{children:_.field?j.jsx("input",{type:"text",inputMode:"decimal","aria-label":`${_.label} at ${_.station}`,className:`${S?"changed":""} ${c.includes(_)?"bad":""}`,value:x,onChange:T=>i(b=>({...b,[s(_.station,_.field)]:T.target.value}))}):_.value}),j.jsx("td",{children:j.jsx("span",{className:"tag",children:_.source})}),j.jsx("td",{children:_.basis})]},g)})})]})}),c.map(_=>j.jsxs("p",{className:"warn",children:[_.label," at ",_.station,": ",ox(_.field,t[s(_.station,_.field)]),". It is left out below."]},s(_.station,_.field))),d.map(([_])=>j.jsxs("p",{className:"warn",children:[_," has no stops in the log: give both the time between stops and the length of a stop, or neither."]},_)),j.jsxs("p",{className:"sub",children:["Change a number, then paste this under ",j.jsx("span",{className:"mono",children:"inputs:"})," in the scenario file and run it again. The changed values are then used and shown as typed in. This page reruns nothing."]}),j.jsx("textarea",{readOnly:!0,value:m,"aria-label":`Overrides to paste for ${o.name}`})]})}function lx({line:o}){return j.jsxs("section",{className:"run","aria-label":o.name,children:[j.jsx("h2",{children:o.name}),j.jsxs("p",{className:"sub",children:["Seed ",o.seed,", run 0 of ",o.runs,", ",o.model]}),o.sources.length===0&&j.jsx("p",{className:"sub warn",children:"The scenario describes no data source, so this page cannot say where the logs came from."}),o.sources.map(t=>j.jsxs("p",{className:"sub",children:[j.jsx("span",{className:"tag",children:t.kind==="real"?"Real":"Synthetic"})," ",t.name,": ",t.origin]},t.name)),j.jsxs("h3",{children:["Results, all ",o.runs," runs"]}),j.jsx("div",{className:"scroll",children:j.jsxs("table",{className:"results",children:[j.jsx("thead",{children:j.jsxs("tr",{children:[j.jsx("th",{children:"Measure"}),j.jsx("th",{children:"Median"}),j.jsx("th",{children:"10th to 90th percentile"})]})}),j.jsx("tbody",{children:o.metrics.map(t=>j.jsxs("tr",{children:[j.jsxs("td",{children:[t.name," ",j.jsxs("span",{className:"sub",children:["(",t.unit,")"]})]}),j.jsx("td",{className:"num",children:Hc(t.median)}),j.jsxs("td",{className:"num",children:[Hc(t.p10)," to ",Hc(t.p90)]})]},t.name))})]})}),j.jsx("h3",{children:"Flow of the line in run 0"}),j.jsx("div",{className:"scroll",children:j.jsxs("table",{className:"flow",children:[j.jsx("thead",{children:j.jsxs("tr",{children:[j.jsx("th",{children:"Station, in the order jobs reach it"}),j.jsx("th",{children:"Jobs started"}),j.jsx("th",{children:"Share of open time in work"}),j.jsx("th",{children:"Machines"})]})}),j.jsx("tbody",{children:o.flow.map(t=>j.jsxs("tr",{className:t.bottleneck?"hot":"",children:[j.jsxs("td",{children:[t.station,t.bottleneck?" (bottleneck)":""]}),j.jsx("td",{className:"num",children:zi(t.started)}),j.jsx("td",{className:"num",children:t.use.toFixed(2)}),j.jsx("td",{className:"num",children:zi(o.floor.machines[o.stations.indexOf(t.station)])})]},t.station))})]})}),j.jsx("h3",{children:"The line as built"}),j.jsx(RT,{line:o}),j.jsx("p",{children:j.jsx("a",{className:"button",href:TS(o),target:"_blank",rel:"noreferrer",children:"Open this run's report"})}),j.jsx("h3",{children:"Assumptions"}),j.jsx("ol",{className:"sub",children:o.assumptions.map(t=>j.jsx("li",{children:t},t))}),j.jsxs("p",{className:"mono",children:["Run ",o.run_id,", results SHA-256 ",o.results_sha256]})]})}const NS=88,wT=150,US=18,CT=10,DT=12;function NT(o,t){const i=Math.min(window.devicePixelRatio,2),s=o.clientWidth,l=o.clientHeight;o.width=Math.round(s*i),o.height=Math.round(l*i);const c=t.line.window_seconds,h=t.order.length,d=Math.max(3,Math.min(22,(l-US)/h)),p=document.createElement("canvas");p.width=o.width,p.height=o.height;const m=p.getContext("2d");m.scale(i,i),m.font="13px Barlow, system-ui, sans-serif";const _=Math.max(0,...t.line.flow.map(b=>m.measureText(b.station).width)),g=Math.min(Math.max(NS,Math.ceil(_)+10),wT,Math.round(s/3)),x=s-g;t.order.forEach((b,M)=>{const y=M*d,C=t.line.flow[M];if(d>=12){m.fillStyle="#8E99C4",m.font=`${d<14?11:13}px Barlow, system-ui, sans-serif`;let G=C.station;for(;G.length>1&&m.measureText(G).width>g-8;)G=G.slice(0,-1);m.fillText(G,0,y+Math.min(d-2,13))}m.fillStyle=C.bottleneck?"#FFB547":"#5EE6C8",m.globalAlpha=.85;const I=t.floor.machines[b],N=(d-2)/I,{visit_station:P,visit_start:O,visit_end:E,visit_lane:D}=t.floor;for(let G=0;G<P.length;G++){if(P[G]!==b)continue;const H=(Math.min(E[G],c)-O[G])/c*x;m.fillRect(g+O[G]/c*x,y+D[G]%I*N,Math.max(H,.8),Math.max(N-.5,.8))}m.globalAlpha=.72,m.fillStyle="#0A1026";for(const G of t.floor.closed)G.station===b&&m.fillRect(g+G.start/c*x,y,(G.end-G.start)/c*x,d-2);m.globalAlpha=1}),m.fillStyle="#8E99C4",m.font="13px Barlow, system-ui, sans-serif";const S=xT(t.line.window_start,c);for(const[b,M]of S)m.fillText(M,g+b/c*x,h*d+14);const T=o.getContext("2d");return{rowHeight:d,label:g,marks:S.map(([,b])=>b),redraw(b){T.setTransform(1,0,0,1,0,0),T.clearRect(0,0,o.width,o.height),T.drawImage(p,0,0),T.fillStyle="#fff",T.fillRect(Math.round((g+b/c*x-1)*i),0,2*i,h*d*i)},under(b,M){const y=Math.floor(M/d);return b<g||y<0||y>=h?null:{bay:y,t:(b-g)/x*c}}}}function UT({model:o,clock:t}){const i=o.line,s=je.useRef(null),l=je.useRef(null),c=xm(t,()=>t.playing),h=ET(t,i),[d,p]=je.useState("");je.useEffect(()=>{const T=s.current,b=()=>{T.clientWidth===0||T.clientHeight===0||(l.current=NT(T,o),T.dataset.marks=l.current.marks.join(", "),l.current.redraw(t.t))};b(),document.fonts.ready.then(b).catch(()=>{});const M=new ResizeObserver(b);M.observe(T);let y=-1;const C=t.onFrame(()=>(t.t!==y&&l.current?.redraw(y=t.t),!1));return()=>{C(),M.disconnect()}},[o,t]);const m=T=>{const b=s.current.getBoundingClientRect(),M=l.current?.label??NS;return Math.max(0,T-b.left-M)/(b.width-M)*i.window_seconds},_=(T,b)=>{const M=s.current.getBoundingClientRect(),y=l.current?.under(T-M.left,b-M.top);if(!y)return"";const C=o.floor,I=o.order[y.bay];for(let O=0;O<C.visit_station.length;O++)if(C.visit_station[O]===I&&C.visit_start[O]<=y.t&&y.t<C.visit_end[O]){const E=D=>(D/3600).toFixed(2);return`${C.jobs[C.visit_job[O]]} at ${i.stations[I]}: ${E(C.visit_start[O])} h to ${E(C.visit_end[O])} h (${E(C.visit_end[O]-C.visit_start[O])} h)`}const N=Jc(C.working[I],y.t),P=N>0?`${zi(N)} in work, not drawn,`:"no job in work";return`${i.stations[I]}: ${P} at ${CS(i.window_start,y.t)}`},g=i.window_seconds/100,x=o.floor.jobs_not_sent,S=o.order.length;return j.jsxs("footer",{className:"strip",children:[j.jsxs("div",{className:"bar",children:[j.jsx("button",{type:"button",className:"play","aria-label":c?"Pause the run":"Play the run","aria-pressed":c,onClick:()=>t.setPlaying(!t.playing),children:j.jsx("span",{className:c?"glyph pause":"glyph go","aria-hidden":"true"})}),j.jsx("div",{className:"clock","data-fig":"clock",title:"On the logs' own clock (UTC)",children:h}),j.jsxs("span",{className:"meta",children:["run 0 of ",i.runs,", seed ",i.seed]}),j.jsx("span",{className:"meta readout","data-fig":"bar",role:"status",children:d})]}),j.jsx("div",{className:"week-scroll",children:j.jsx("canvas",{ref:s,className:S>4?"week many":"week",style:S>CT?{height:S*DT+US}:void 0,role:"slider",tabIndex:0,"aria-label":"Time in the run. Arrow keys step through the window.","aria-valuemin":0,"aria-valuemax":Math.round(i.window_seconds),"aria-valuenow":Math.round(t.t),"aria-valuetext":h,onPointerDown:T=>{T.currentTarget.setPointerCapture(T.pointerId),t.seek(m(T.clientX))},onPointerMove:T=>{T.buttons&1?t.seek(m(T.clientX)):p(_(T.clientX,T.clientY))},onPointerLeave:()=>p(""),onKeyDown:T=>{const b={ArrowRight:g,ArrowUp:g,ArrowLeft:-g,ArrowDown:-g,PageUp:g*10,PageDown:-g*10};if(T.key==="Home")t.seek(0);else if(T.key==="End")t.seek(i.window_seconds);else if(T.key in b)t.seek(t.t+b[T.key]);else return;T.preventDefault()}})}),x>0&&j.jsxs("p",{className:"meta","data-fig":"not-drawn",children:[zi(x)," of ",zi(o.floor.jobs_total)," jobs are not drawn: the floor is sent at most"," ",zi(o.floor.limit)," station visits. The counts in the tags still include every job; the crates, the names of jobs in work and the bars below are only those of the jobs sent."]})]})}const ux="mean_lead_time_hours";function cx({runs:o,shown:t,nearby:i,onPick:s}){const l=o.filter(p=>p.medians&&typeof p.medians[ux]=="number").map(p=>({id:p.id,name:p.name,hours:p.medians[ux]})).sort((p,m)=>p.hours-m.hours),c=l.find(p=>p.id===t),h=Math.log(Math.max(l[0]?.hours??1,1e-6)),d=Math.log(Math.max(l[l.length-1]?.hours??1,1e-6));return j.jsxs("aside",{className:"whatif","aria-label":"Stored runs compared",children:[j.jsx("h2",{children:"Try a change before the floor does"}),l.length<2?j.jsxs("p",{"data-fig":"whatif-empty",children:["There is nothing to compare yet: this is the only stored run in the folder being served. To make a what-if, copy the scenario file, change something under ",j.jsx("span",{className:"mono",children:"what_if"})," (a machine, shift hours, lot size, a rush order, a stop), run it into the same runs folder, and it is listed here."]}):j.jsxs(j.Fragment,{children:[j.jsxs("p",{children:["Hours from order to finished, the median of each of the ",l.length," stored runs. Pick one to put it on the floor."]}),j.jsx("div",{children:l.map(p=>{const m=d>h?(Math.log(Math.max(p.hours,1e-6))-h)/(d-h):0,_=p.id===t?"base":c&&p.hours<c.hours?"good":"";return j.jsxs("button",{type:"button",className:`case ${_}`,"data-run":p.id,"aria-pressed":p.id===t,onClick:()=>s(p.id),children:[j.jsxs("span",{children:[p.name,p.id===t?" (shown)":""]}),j.jsx("b",{children:p.hours.toFixed(1)}),j.jsx("i",{style:{width:`${6+m*94}%`}})]},p.id)})})]}),i.map(p=>j.jsxs("p",{"data-fig":"nearby",children:["Stored runs of this line that are not listed here: ",p.runs," in ",j.jsx("span",{className:"mono folder",children:p.folder}),". To set them side by side, stop this server and start it on that folder:"," ",j.jsx("span",{className:"mono command",children:p.command})]},p.folder))]})}const Ts={made:0,released:0,frames:0,movingAt:0,geometries:0,textures:0},LT=4;function OT(){Ts.frames+=1,Ts.frames===LT&&(Ts.movingAt=performance.now())}function fx(o){const t=o.getContext(),i=t.drawingBufferWidth,s=t.drawingBufferHeight,l=new Uint8Array(i*s*4);t.readPixels(0,0,i,s,t.RGBA,t.UNSIGNED_BYTE,l);let c=0;for(let h=0;h<l.length;h+=4)l[h]+l[h+1]+l[h+2]>120&&(c+=1);return c}function PT(o){const{renderer:t,scene:i,camera:s,backdrop:l,bays:c,crates:h}=o,d=p=>{for(const _ of[...l,c,h.mesh])_.visible=_===p;t.setRenderTarget(null),t.render(i,s);const m=fx(t);for(const _ of[...l,c,h.mesh])_.visible=!0;return m};return()=>{o.frame();const p=d(c),m=d(h.mesh);return t.setRenderTarget(null),t.clear(),o.frame(),{lit:fx(t),bays:p,crates:m,inLine:[...h.drawn.inLine],inWork:[...h.drawn.inWork],onPallet:h.drawn.onPallet,pixelRatio:t.getPixelRatio(),flying:o.flying(),startDistance:o.startDistance,cameraDistance:s.position.distanceTo(o.look)}}}const Sm="187",go={ROTATE:0,DOLLY:1,PAN:2},mo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},IT=0,hx=1,zT=2,Gc=1,FT=2,Ol=3,sr=0,oi=1,Fa=2,ar=0,zl=1,tf=2,dx=3,px=4,BT=5,po=100,HT=101,GT=102,VT=103,XT=104,kT=200,WT=201,YT=202,qT=203,LS=204,OS=205,ZT=206,jT=207,KT=208,QT=209,JT=210,$T=211,tb=212,eb=213,nb=214,Dp=0,Np=1,Up=2,Fl=3,Lp=4,Op=5,Pp=6,Ip=7,PS=0,ib=1,ab=2,Ha=0,Mm=1,ym=2,Em=3,Tm=4,bm=5,Am=6,Rm=7,IS=300,vo=301,Bl=302,Zd=303,jd=304,zp=1e3,Ba=1001,Fp=1002,Gn=1003,sb=1004,dc=1005,ri=1006,Kd=1007,bs=1008,Mi=1009,zS=1010,FS=1011,Hl=1012,wm=1013,ma=1014,Ki=1015,li=1016,Cm=1017,Dm=1018,xo=1020,BS=35902,HS=35899,GS=1021,VS=1022,pa=1023,ws=1026,As=1027,Nm=1028,Um=1029,rr=1030,Lm=1031,Om=1033,Vc=33776,Xc=33777,kc=33778,Wc=33779,Bp=35840,Hp=35841,Gp=35842,Vp=35843,Xp=36196,kp=37492,Wp=37496,Yp=37488,qp=37489,ef=37490,Zp=37491,jp=37808,Kp=37809,Qp=37810,Jp=37811,$p=37812,tm=37813,em=37814,nm=37815,im=37816,am=37817,sm=37818,rm=37819,om=37820,lm=37821,um=36492,cm=36494,fm=36495,hm=36283,dm=36284,nf=36285,pm=36286,rb=3200,mm=0,ob=1,Es="",Pi="srgb",af="srgb-linear",sf="linear",He="srgb",Qd=7680,lb=519,ub=512,cb=513,fb=514,XS=515,hb=516,db=517,kS=518,WS=519,pb=35044,mx="300 es",Qi=2e3,Gl=2001;function mb(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function rf(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function gb(){const o=rf("canvas");return o.style.display="block",o}const gx={};function _x(...o){const t="THREE."+o.shift();console.log(t,...o)}function YS(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function ue(...o){o=YS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function Pe(...o){o=YS(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function Yc(...o){const t=o.join(" ");t in gx||(gx[t]=!0,ue(...o))}function _b(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}const vb={[Dp]:Dp,[Up]:Pp,[Lp]:Lp,[Fl]:Op,[Np]:Np,[Pp]:Up,[Ip]:Ip,[Op]:Fl};class Ds{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qc=Math.PI/180,of=180/Math.PI;function Wl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(kn[o&255]+kn[o>>8&255]+kn[o>>16&255]+kn[o>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[i&63|128]+kn[i>>8&255]+"-"+kn[i>>16&255]+kn[i>>24&255]+kn[s&255]+kn[s>>8&255]+kn[s>>16&255]+kn[s>>24&255]).toLowerCase()}function Te(o,t,i){return Math.max(t,Math.min(i,o))}function xb(o,t){return(o%t+t)%t}function Jd(o,t,i){return(1-i)*o+i*t}function Sb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Pm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mb(o,t){if(t.constructor===Float32Array)return o;const i=Pm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function yb(o,t){if(t.constructor===Float32Array)return o;const i=Pm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Eb={DEG2RAD:qc},km=class km{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Te(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};km.prototype.isVector2=!0;let Jt=km;class Ji{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],_=s[l+2],g=s[l+3],x=c[h+0],S=c[h+1],T=c[h+2],b=c[h+3];if(g!==b||p!==x||m!==S||_!==T){let M=p*x+m*S+_*T+g*b;M<0&&(x=-x,S=-S,T=-T,b=-b,M=-M);let y=1-d;if(M<.9995){const C=Math.acos(M),I=Math.sin(C);y=Math.sin(y*C)/I,d=Math.sin(d*C)/I,p=p*y+x*d,m=m*y+S*d,_=_*y+T*d,g=g*y+b*d}else{p=p*y+x*d,m=m*y+S*d,_=_*y+T*d,g=g*y+b*d;const C=1/Math.sqrt(p*p+m*m+_*_+g*g);p*=C,m*=C,_*=C,g*=C}}t[i]=p,t[i+1]=m,t[i+2]=_,t[i+3]=g}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],_=s[l+3],g=c[h],x=c[h+1],S=c[h+2],T=c[h+3];return t[i]=d*T+_*g+p*S-m*x,t[i+1]=p*T+_*x+m*g-d*S,t[i+2]=m*T+_*S+d*x-p*g,t[i+3]=_*T-d*g-p*x-m*S,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),_=d(l/2),g=d(c/2),x=p(s/2),S=p(l/2),T=p(c/2);switch(h){case"XYZ":this._x=x*_*g+m*S*T,this._y=m*S*g-x*_*T,this._z=m*_*T+x*S*g,this._w=m*_*g-x*S*T;break;case"YXZ":this._x=x*_*g+m*S*T,this._y=m*S*g-x*_*T,this._z=m*_*T-x*S*g,this._w=m*_*g+x*S*T;break;case"ZXY":this._x=x*_*g-m*S*T,this._y=m*S*g+x*_*T,this._z=m*_*T+x*S*g,this._w=m*_*g-x*S*T;break;case"ZYX":this._x=x*_*g-m*S*T,this._y=m*S*g+x*_*T,this._z=m*_*T-x*S*g,this._w=m*_*g+x*S*T;break;case"YZX":this._x=x*_*g+m*S*T,this._y=m*S*g+x*_*T,this._z=m*_*T-x*S*g,this._w=m*_*g-x*S*T;break;case"XZY":this._x=x*_*g-m*S*T,this._y=m*S*g-x*_*T,this._z=m*_*T+x*S*g,this._w=m*_*g+x*S*T;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],_=i[6],g=i[10],x=s+d+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(_-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(_-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+_)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+_)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,_=i._w;return this._x=s*_+h*d+l*m-c*p,this._y=l*_+h*p+c*d-s*m,this._z=c*_+h*m+s*p-l*d,this._w=h*_-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,c=t._z,h=t._w,d=this.dot(t);d<0&&(s=-s,l=-l,c=-c,h=-h,d=-d);let p=1-i;if(d<.9995){const m=Math.acos(d),_=Math.sin(m);p=Math.sin(p*m)/_,i=Math.sin(i*m)/_,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+c*i,this._w=this._w*p+h*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Wm=class Wm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(vx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(vx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),_=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*_,this.y=s+p*_+d*m-c*g,this.z=l+p*g+c*_-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this.z=Te(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this.z=Te(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return $d.copy(this).projectOnVector(t),this.sub($d)}reflect(t){return this.sub($d.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Te(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wm.prototype.isVector3=!0;let $=Wm;const $d=new $,vx=new Ji,Ym=class Ym{constructor(t,i,s,l,c,h,d,p,m){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const _=this.elements;return _[0]=t,_[1]=l,_[2]=d,_[3]=i,_[4]=c,_[5]=p,_[6]=s,_[7]=h,_[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],_=s[4],g=s[7],x=s[2],S=s[5],T=s[8],b=l[0],M=l[3],y=l[6],C=l[1],I=l[4],N=l[7],P=l[2],O=l[5],E=l[8];return c[0]=h*b+d*C+p*P,c[3]=h*M+d*I+p*O,c[6]=h*y+d*N+p*E,c[1]=m*b+_*C+g*P,c[4]=m*M+_*I+g*O,c[7]=m*y+_*N+g*E,c[2]=x*b+S*C+T*P,c[5]=x*M+S*I+T*O,c[8]=x*y+S*N+T*E,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8];return i*h*_-i*d*m-s*c*_+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=_*h-d*m,x=d*p-_*c,S=m*c-h*p,T=i*g+s*x+l*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/T;return t[0]=g*b,t[1]=(l*m-_*s)*b,t[2]=(d*s-l*h)*b,t[3]=x*b,t[4]=(_*i-l*p)*b,t[5]=(l*c-d*i)*b,t[6]=S*b,t[7]=(s*p-m*i)*b,t[8]=(h*i-s*c)*b,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return Yc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tp.makeScale(t,i)),this}rotate(t){return Yc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tp.makeRotation(-t)),this}translate(t,i){return Yc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tp.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ym.prototype.isMatrix3=!0;let fe=Ym;const tp=new fe,xx=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sx=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tb(){const o={enabled:!0,workingColorSpace:af,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===He&&(l.r=Ga(l.r),l.g=Ga(l.g),l.b=Ga(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===He&&(l.r=_o(l.r),l.g=_o(l.g),l.b=_o(l.b))),l},workingToColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},colorSpaceToWorking:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Es?sf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[h].fromXYZ).multiply(this.spaces[c].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[af]:{primaries:t,whitePoint:s,transfer:sf,toXYZ:xx,fromXYZ:Sx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pi},outputColorSpaceConfig:{drawingBufferColorSpace:Pi}},[Pi]:{primaries:t,whitePoint:s,transfer:He,toXYZ:xx,fromXYZ:Sx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pi}}}),o}const Re=Tb();function Ga(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function _o(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let to;class bb{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{to===void 0&&(to=rf("canvas")),to.width=t.width,to.height=t.height;const l=to.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=to}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=rf("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ga(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ga(i[s]/255)*255):i[s]=Ga(i[s]);return{data:i,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ab=0;class Im{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Wl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(ep(l[h].image)):c.push(ep(l[h]))}else c=ep(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function ep(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?bb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}let Rb=0;const np=new $;class Yn extends Ds{constructor(t=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,s=Ba,l=Ba,c=ri,h=bs,d=pa,p=Mi,m=Yn.DEFAULT_ANISOTROPY,_=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Wl(),this.name="",this.source=new Im(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(np).x}get height(){return this.source.getSize(np).y}get depth(){return this.source.getSize(np).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){ue(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==IS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zp:t.x=t.x-Math.floor(t.x);break;case Ba:t.x=t.x<0?0:1;break;case Fp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zp:t.y=t.y-Math.floor(t.y);break;case Ba:t.y=t.y<0?0:1;break;case Fp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=IS;Yn.DEFAULT_ANISOTROPY=1;const qm=class qm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],_=p[4],g=p[8],x=p[1],S=p[5],T=p[9],b=p[2],M=p[6],y=p[10];if(Math.abs(_-x)<.01&&Math.abs(g-b)<.01&&Math.abs(T-M)<.01){if(Math.abs(_+x)<.1&&Math.abs(g+b)<.1&&Math.abs(T+M)<.1&&Math.abs(m+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(m+1)/2,N=(S+1)/2,P=(y+1)/2,O=(_+x)/4,E=(g+b)/4,D=(T+M)/4;return I>N&&I>P?I<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(I),l=O/s,c=E/s):N>P?N<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(N),s=O/l,c=D/l):P<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(P),s=E/c,l=D/c),this.set(s,l,c,i),this}let C=Math.sqrt((M-T)*(M-T)+(g-b)*(g-b)+(x-_)*(x-_));return Math.abs(C)<.001&&(C=1),this.x=(M-T)/C,this.y=(g-b)/C,this.z=(x-_)/C,this.w=Math.acos((m+S+y-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Te(this.x,t.x,i.x),this.y=Te(this.y,t.y,i.y),this.z=Te(this.z,t.z,i.z),this.w=Te(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Te(this.x,t,i),this.y=Te(this.y,t,i),this.z=Te(this.z,t,i),this.w=Te(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Te(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qm.prototype.isVector4=!0;let ln=qm;class wb extends Ds{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new ln(0,0,t,i),this.scissorTest=!1,this.viewport=new ln(0,0,t,i),this.textures=[];const l=s.count;for(let c=0;c<l;c++)this.textures[c]=new Yn({width:t,height:i,depth:s.depth}),this.textures[c].isRenderTargetTexture=!0,this.textures[c].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Im(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends wb{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class qS extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cb extends Yn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ba,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const pf=class pf{constructor(t,i,s,l,c,h,d,p,m,_,g,x,S,T,b,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,_,g,x,S,T,b,M)}set(t,i,s,l,c,h,d,p,m,_,g,x,S,T,b,M){const y=this.elements;return y[0]=t,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=p,y[2]=m,y[6]=_,y[10]=g,y[14]=x,y[3]=S,y[7]=T,y[11]=b,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pf().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/eo.setFromMatrixColumn(t,0).length(),c=1/eo.setFromMatrixColumn(t,1).length(),h=1/eo.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),_=Math.cos(c),g=Math.sin(c);if(t.order==="XYZ"){const x=h*_,S=h*g,T=d*_,b=d*g;i[0]=p*_,i[4]=-p*g,i[8]=m,i[1]=S+T*m,i[5]=x-b*m,i[9]=-d*p,i[2]=b-x*m,i[6]=T+S*m,i[10]=h*p}else if(t.order==="YXZ"){const x=p*_,S=p*g,T=m*_,b=m*g;i[0]=x+b*d,i[4]=T*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*_,i[9]=-d,i[2]=S*d-T,i[6]=b+x*d,i[10]=h*p}else if(t.order==="ZXY"){const x=p*_,S=p*g,T=m*_,b=m*g;i[0]=x-b*d,i[4]=-h*g,i[8]=T+S*d,i[1]=S+T*d,i[5]=h*_,i[9]=b-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const x=h*_,S=h*g,T=d*_,b=d*g;i[0]=p*_,i[4]=T*m-S,i[8]=x*m+b,i[1]=p*g,i[5]=b*m+x,i[9]=S*m-T,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const x=h*p,S=h*m,T=d*p,b=d*m;i[0]=p*_,i[4]=b-x*g,i[8]=T*g+S,i[1]=g,i[5]=h*_,i[9]=-d*_,i[2]=-m*_,i[6]=S*g+T,i[10]=x-b*g}else if(t.order==="XZY"){const x=h*p,S=h*m,T=d*p,b=d*m;i[0]=p*_,i[4]=-g,i[8]=m*_,i[1]=x*g+b,i[5]=h*_,i[9]=S*g-T,i[2]=T*g-S,i[6]=d*_,i[10]=b*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Db,t,Nb)}lookAt(t,i,s){const l=this.elements;return xi.subVectors(t,i),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),_s.crossVectors(s,xi),_s.lengthSq()===0&&(Math.abs(s.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),_s.crossVectors(s,xi)),_s.normalize(),pc.crossVectors(xi,_s),l[0]=_s.x,l[4]=pc.x,l[8]=xi.x,l[1]=_s.y,l[5]=pc.y,l[9]=xi.y,l[2]=_s.z,l[6]=pc.z,l[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],_=s[1],g=s[5],x=s[9],S=s[13],T=s[2],b=s[6],M=s[10],y=s[14],C=s[3],I=s[7],N=s[11],P=s[15],O=l[0],E=l[4],D=l[8],G=l[12],H=l[1],W=l[5],J=l[9],ft=l[13],F=l[2],tt=l[6],Y=l[10],k=l[14],at=l[3],nt=l[7],ut=l[11],xt=l[15];return c[0]=h*O+d*H+p*F+m*at,c[4]=h*E+d*W+p*tt+m*nt,c[8]=h*D+d*J+p*Y+m*ut,c[12]=h*G+d*ft+p*k+m*xt,c[1]=_*O+g*H+x*F+S*at,c[5]=_*E+g*W+x*tt+S*nt,c[9]=_*D+g*J+x*Y+S*ut,c[13]=_*G+g*ft+x*k+S*xt,c[2]=T*O+b*H+M*F+y*at,c[6]=T*E+b*W+M*tt+y*nt,c[10]=T*D+b*J+M*Y+y*ut,c[14]=T*G+b*ft+M*k+y*xt,c[3]=C*O+I*H+N*F+P*at,c[7]=C*E+I*W+N*tt+P*nt,c[11]=C*D+I*J+N*Y+P*ut,c[15]=C*G+I*ft+N*k+P*xt,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],_=t[2],g=t[6],x=t[10],S=t[14],T=t[3],b=t[7],M=t[11],y=t[15],C=p*S-m*x,I=d*S-m*g,N=d*x-p*g,P=h*S-m*_,O=h*x-p*_,E=h*g-d*_;return i*(b*C-M*I+y*N)-s*(T*C-M*P+y*O)+l*(T*I-b*P+y*E)-c*(T*N-b*O+M*E)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[1],h=t[5],d=t[9],p=t[2],m=t[6],_=t[10];return i*(h*_-d*m)-s*(c*_-d*p)+l*(c*m-h*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],_=t[8],g=t[9],x=t[10],S=t[11],T=t[12],b=t[13],M=t[14],y=t[15],C=i*d-s*h,I=i*p-l*h,N=i*m-c*h,P=s*p-l*d,O=s*m-c*d,E=l*m-c*p,D=_*b-g*T,G=_*M-x*T,H=_*y-S*T,W=g*M-x*b,J=g*y-S*b,ft=x*y-S*M,F=C*ft-I*J+N*W+P*H-O*G+E*D;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const tt=1/F;return t[0]=(d*ft-p*J+m*W)*tt,t[1]=(l*J-s*ft-c*W)*tt,t[2]=(b*E-M*O+y*P)*tt,t[3]=(x*O-g*E-S*P)*tt,t[4]=(p*H-h*ft-m*G)*tt,t[5]=(i*ft-l*H+c*G)*tt,t[6]=(M*N-T*E-y*I)*tt,t[7]=(_*E-x*N+S*I)*tt,t[8]=(h*J-d*H+m*D)*tt,t[9]=(s*H-i*J-c*D)*tt,t[10]=(T*O-b*N+y*C)*tt,t[11]=(g*N-_*O-S*C)*tt,t[12]=(d*G-h*W-p*D)*tt,t[13]=(i*W-s*G+l*D)*tt,t[14]=(b*I-T*P-M*C)*tt,t[15]=(_*P-g*I+x*C)*tt,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,_=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,_*d+s,_*p-l*h,0,m*p-l*d,_*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,_=h+h,g=d+d,x=c*m,S=c*_,T=c*g,b=h*_,M=h*g,y=d*g,C=p*m,I=p*_,N=p*g,P=s.x,O=s.y,E=s.z;return l[0]=(1-(b+y))*P,l[1]=(S+N)*P,l[2]=(T-I)*P,l[3]=0,l[4]=(S-N)*O,l[5]=(1-(x+y))*O,l[6]=(M+C)*O,l[7]=0,l[8]=(T+I)*E,l[9]=(M-C)*E,l[10]=(1-(x+b))*E,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const c=this.determinantAffine();if(c===0)return s.set(1,1,1),i.identity(),this;let h=eo.set(l[0],l[1],l[2]).length();const d=eo.set(l[4],l[5],l[6]).length(),p=eo.set(l[8],l[9],l[10]).length();c<0&&(h=-h),Yi.copy(this);const m=1/h,_=1/d,g=1/p;return Yi.elements[0]*=m,Yi.elements[1]*=m,Yi.elements[2]*=m,Yi.elements[4]*=_,Yi.elements[5]*=_,Yi.elements[6]*=_,Yi.elements[8]*=g,Yi.elements[9]*=g,Yi.elements[10]*=g,i.setFromRotationMatrix(Yi),s.x=h,s.y=d,s.z=p,this}makePerspective(t,i,s,l,c,h,d=Qi,p=!1){const m=this.elements,_=2*c/(i-t),g=2*c/(s-l),x=(i+t)/(i-t),S=(s+l)/(s-l);let T,b;if(p)T=c/(h-c),b=h*c/(h-c);else if(d===Qi)T=-(h+c)/(h-c),b=-2*h*c/(h-c);else if(d===Gl)T=-h/(h-c),b=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=x,m[12]=0,m[1]=0,m[5]=g,m[9]=S,m[13]=0,m[2]=0,m[6]=0,m[10]=T,m[14]=b,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=Qi,p=!1){const m=this.elements,_=2/(i-t),g=2/(s-l),x=-(i+t)/(i-t),S=-(s+l)/(s-l);let T,b;if(p)T=1/(h-c),b=h/(h-c);else if(d===Qi)T=-2/(h-c),b=-(h+c)/(h-c);else if(d===Gl)T=-1/(h-c),b=-c/(h-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=_,m[4]=0,m[8]=0,m[12]=x,m[1]=0,m[5]=g,m[9]=0,m[13]=S,m[2]=0,m[6]=0,m[10]=T,m[14]=b,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};pf.prototype.isMatrix4=!0;let ze=pf;const eo=new $,Yi=new ze,Db=new $(0,0,0),Nb=new $(1,1,1),_s=new $,pc=new $,xi=new $,Mx=new ze,yx=new Ji;class Cs{constructor(t=0,i=0,s=0,l=Cs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],_=l[9],g=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-_,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-_,S),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Mx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return yx.setFromEuler(this),this.setFromQuaternion(yx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cs.DEFAULT_ORDER="XYZ";class ZS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ub=0;const Ex=new $,no=new Ji,Na=new ze,mc=new $,Tl=new $,Lb=new $,Ob=new Ji,Tx=new $(1,0,0),bx=new $(0,1,0),Ax=new $(0,0,1),Rx={type:"added"},Pb={type:"removed"},io={type:"childadded",child:null},ip={type:"childremoved",child:null};class Dn extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ub++}),this.uuid=Wl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new $,i=new Cs,s=new Ji,l=new $(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new ze},normalMatrix:{value:new fe}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ZS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return no.setFromAxisAngle(t,i),this.quaternion.multiply(no),this}rotateOnWorldAxis(t,i){return no.setFromAxisAngle(t,i),this.quaternion.premultiply(no),this}rotateX(t){return this.rotateOnAxis(Tx,t)}rotateY(t){return this.rotateOnAxis(bx,t)}rotateZ(t){return this.rotateOnAxis(Ax,t)}translateOnAxis(t,i){return Ex.copy(t).applyQuaternion(this.quaternion),this.position.add(Ex.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Tx,t)}translateY(t){return this.translateOnAxis(bx,t)}translateZ(t){return this.translateOnAxis(Ax,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Na.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?mc.copy(t):mc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Na.lookAt(Tl,mc,this.up):Na.lookAt(mc,Tl,this.up),this.quaternion.setFromRotationMatrix(Na),l&&(Na.extractRotation(l.matrixWorld),no.setFromRotationMatrix(Na),this.quaternion.premultiply(no.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rx),io.child=t,this.dispatchEvent(io),io.child=null):Pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Pb),ip.child=t,this.dispatchEvent(ip),ip.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Na.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Na.multiply(t.parent.matrixWorld)),t.applyMatrix4(Na),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rx),io.child=t,this.dispatchEvent(io),io.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,t,Lb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,Ob,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,c=this.matrix.elements;c[12]+=i-c[0]*i-c[4]*s-c[8]*l,c[13]+=s-c[1]*i-c[5]*s-c[9]*l,c[14]+=l-c[2]*i-c[6]*s-c[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const c=this.children;for(let h=0,d=c.length;h<d;h++)c[h].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,_=p.length;m<_;m++){const g=p[m];c(t.shapes,g)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),_=h(t.images),g=h(t.shapes),x=h(t.skeletons),S=h(t.animations),T=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),_.length>0&&(s.images=_),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const p=[];for(const m in d){const _=d[m];delete _.metadata,p.push(_)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dn.DEFAULT_UP=new $(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pl extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ib={type:"move"};class ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pl,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pl,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pl,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const b of t.hand.values()){const M=i.getJointPose(b,s),y=this._getHandJoint(m,b);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=_.position.distanceTo(g.position),S=.02,T=.005;m.inputState.pinching&&x>S+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&x<=S-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ib)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new Pl;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const jS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},gc={h:0,s:0,l:0};function sp(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class le{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=Pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Re.workingColorSpace){return this.r=t,this.g=i,this.b=s,Re.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Re.workingColorSpace){if(t=xb(t,1),i=Te(i,0,1),s=Te(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=sp(h,c,t+1/3),this.g=sp(h,c,t),this.b=sp(h,c,t-1/3)}return Re.colorSpaceToWorking(this,l),this}setStyle(t,i=Pi){function s(c){c!==void 0&&parseFloat(c)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseFloat(c[1]))/100,Math.min(100,parseFloat(c[2]))/100,Math.min(100,parseFloat(c[3]))/100,i);break;case"hsl":case"hsla":if(c=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:ue("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=Pi){const s=jS[t.toLowerCase()];return s!==void 0?this.setHex(s,i):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ga(t.r),this.g=Ga(t.g),this.b=Ga(t.b),this}copyLinearToSRGB(t){return this.r=_o(t.r),this.g=_o(t.g),this.b=_o(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pi){return Re.workingToColorSpace(Wn.copy(this),t),Math.round(Te(Wn.r*255,0,255))*65536+Math.round(Te(Wn.g*255,0,255))*256+Math.round(Te(Wn.b*255,0,255))}getHexString(t=Pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Re.workingColorSpace){Re.workingToColorSpace(Wn.copy(this),i);const s=Wn.r,l=Wn.g,c=Wn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const _=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=_<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return t.h=p,t.s=m,t.l=_,t}getRGB(t,i=Re.workingColorSpace){return Re.workingToColorSpace(Wn.copy(this),i),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Pi){Re.workingToColorSpace(Wn.copy(this),t);const i=Wn.r,s=Wn.g,l=Wn.b;return t!==Pi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+i,vs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(vs),t.getHSL(gc);const s=Jd(vs.h,gc.h,i),l=Jd(vs.s,gc.s,i),c=Jd(vs.l,gc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wn=new le;le.NAMES=jS;class zm{constructor(t,i=1,s=1e3){this.isFog=!0,this.name="",this.color=new le(t),this.near=i,this.far=s}clone(){return new zm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zb extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const qi=new $,Ua=new $,rp=new $,La=new $,ao=new $,so=new $,wx=new $,op=new $,lp=new $,up=new $,cp=new ln,fp=new ln,hp=new ln;class ji{constructor(t=new $,i=new $,s=new $){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),qi.subVectors(t,i),l.cross(qi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){qi.subVectors(l,i),Ua.subVectors(s,i),rp.subVectors(t,i);const h=qi.dot(qi),d=qi.dot(Ua),p=qi.dot(rp),m=Ua.dot(Ua),_=Ua.dot(rp),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,S=(m*p-d*_)*x,T=(h*_-d*p)*x;return c.set(1-S-T,T,S)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,La)===null?!1:La.x>=0&&La.y>=0&&La.x+La.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,La)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,La.x),p.addScaledVector(h,La.y),p.addScaledVector(d,La.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return cp.setScalar(0),fp.setScalar(0),hp.setScalar(0),cp.fromBufferAttribute(t,i),fp.fromBufferAttribute(t,s),hp.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(cp,c.x),h.addScaledVector(fp,c.y),h.addScaledVector(hp,c.z),h}static isFrontFacing(t,i,s,l){return qi.subVectors(s,i),Ua.subVectors(t,i),qi.cross(Ua).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),Ua.subVectors(this.a,this.b),qi.cross(Ua).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ji.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return ji.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return ji.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return ji.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ji.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;ao.subVectors(l,s),so.subVectors(c,s),op.subVectors(t,s);const p=ao.dot(op),m=so.dot(op);if(p<=0&&m<=0)return i.copy(s);lp.subVectors(t,l);const _=ao.dot(lp),g=so.dot(lp);if(_>=0&&g<=_)return i.copy(l);const x=p*g-_*m;if(x<=0&&p>=0&&_<=0&&p-_>0)return h=p/(p-_),i.copy(s).addScaledVector(ao,h);up.subVectors(t,c);const S=ao.dot(up),T=so.dot(up);if(T>=0&&S<=T)return i.copy(c);const b=S*m-p*T;if(b<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(s).addScaledVector(so,d);const M=_*T-S*g;if(M<=0&&g-_>=0&&S-T>=0)return wx.subVectors(c,l),d=(g-_)/(g-_+(S-T)),i.copy(l).addScaledVector(wx,d);const y=1/(M+b+x);return h=b*y,d=x*y,i.copy(s).addScaledVector(ao,h).addScaledVector(so,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class or{constructor(t=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Zi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Zi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Zi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Zi):Zi.fromBufferAttribute(c,h),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_c.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),_c.copy(s.boundingBox)),_c.applyMatrix4(t.matrixWorld),this.union(_c)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bl),vc.subVectors(this.max,bl),ro.subVectors(t.a,bl),oo.subVectors(t.b,bl),lo.subVectors(t.c,bl),xs.subVectors(oo,ro),Ss.subVectors(lo,oo),$s.subVectors(ro,lo);let i=[0,-xs.z,xs.y,0,-Ss.z,Ss.y,0,-$s.z,$s.y,xs.z,0,-xs.x,Ss.z,0,-Ss.x,$s.z,0,-$s.x,-xs.y,xs.x,0,-Ss.y,Ss.x,0,-$s.y,$s.x,0];return!dp(i,ro,oo,lo,vc)||(i=[1,0,0,0,1,0,0,0,1],!dp(i,ro,oo,lo,vc))?!1:(xc.crossVectors(xs,Ss),i=[xc.x,xc.y,xc.z],dp(i,ro,oo,lo,vc))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Oa=[new $,new $,new $,new $,new $,new $,new $,new $],Zi=new $,_c=new or,ro=new $,oo=new $,lo=new $,xs=new $,Ss=new $,$s=new $,bl=new $,vc=new $,xc=new $,tr=new $;function dp(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){tr.fromArray(o,c);const d=l.x*Math.abs(tr.x)+l.y*Math.abs(tr.y)+l.z*Math.abs(tr.z),p=t.dot(tr),m=i.dot(tr),_=s.dot(tr);if(Math.max(-Math.max(p,m,_),Math.min(p,m,_))>d)return!1}return!0}const xn=new $,Sc=new Jt;let Fb=0;class Rs extends Ds{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fb++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=pb,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=t!==void 0?Pm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Sc.fromBufferAttribute(this,i),Sc.applyMatrix3(t),this.setXY(i,Sc.x,Sc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(t),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),c=this._normalize(c)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):Mb(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):yb(t,this.array)}}class KS extends Rs{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class QS extends Rs{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Nn extends Rs{constructor(t,i,s){super(new Float32Array(t),i,s)}}const Bb=new or,Al=new $,pp=new $;class Eo{constructor(t=new $,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):Bb.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Al.subVectors(t,this.center);const i=Al.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Al,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Al.copy(t.center).add(pp)),this.expandByPoint(Al.copy(t.center).sub(pp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Hb=0;const Oi=new ze,mp=new Dn,uo=new $,Si=new or,Rl=new or,Cn=new $;class $i extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=Wl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mb(t)?QS:KS)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new fe().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,i,s){return Oi.makeTranslation(t,i,s),this.applyMatrix4(Oi),this}scale(t,i,s){return Oi.makeScale(t,i,s),this.applyMatrix4(Oi),this}lookAt(t){return mp.lookAt(t),mp.updateMatrix(),this.applyMatrix4(mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Nn(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const c=t[l];i.setXYZ(l,c.x,c.y,c.z||0)}t.length>i.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];Si.setFromBufferAttribute(c),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const s=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Rl.setFromBufferAttribute(d),this.morphTargetsRelative?(Cn.addVectors(Si.min,Rl.min),Si.expandByPoint(Cn),Cn.addVectors(Si.max,Rl.max),Si.expandByPoint(Cn)):(Si.expandByPoint(Rl.min),Si.expandByPoint(Rl.max))}Si.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)Cn.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(Cn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,_=d.count;m<_;m++)Cn.fromBufferAttribute(d,m),p&&(uo.fromBufferAttribute(t,m),Cn.add(uo)),l=Math.max(l,s.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&Pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;let h=this.getAttribute("tangent");(h===void 0||h.count!==s.count)&&(h=new Rs(new Float32Array(4*s.count),4),this.setAttribute("tangent",h));const d=[],p=[],m=new Uint8Array(s.count);for(let G=0;G<s.count;G++)d[G]=new $,p[G]=new $;const _=new $,g=new $,x=new $,S=new Jt,T=new Jt,b=new Jt,M=new $,y=new $;function C(G,H,W){m[G]=m[H]=m[W]=1,_.fromBufferAttribute(s,G),g.fromBufferAttribute(s,H),x.fromBufferAttribute(s,W),S.fromBufferAttribute(c,G),T.fromBufferAttribute(c,H),b.fromBufferAttribute(c,W),g.sub(_),x.sub(_),T.sub(S),b.sub(S);const J=1/(T.x*b.y-b.x*T.y);isFinite(J)&&(M.copy(g).multiplyScalar(b.y).addScaledVector(x,-T.y).multiplyScalar(J),y.copy(x).multiplyScalar(T.x).addScaledVector(g,-b.x).multiplyScalar(J),d[G].add(M),d[H].add(M),d[W].add(M),p[G].add(y),p[H].add(y),p[W].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let G=0,H=I.length;G<H;++G){const W=I[G],J=W.start,ft=W.count;for(let F=J,tt=J+ft;F<tt;F+=3)C(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const N=new $,P=new $,O=new $,E=new $;function D(G){O.fromBufferAttribute(l,G),E.copy(O);const H=d[G];N.copy(H),N.sub(O.multiplyScalar(O.dot(H))).normalize(),P.crossVectors(E,H);const J=P.dot(p[G])<0?-1:1;h.setXYZW(G,N.x,N.y,N.z,J)}for(let G=0,H=s.count;G<H;++G)m[G]&&D(G);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new Rs(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new $,c=new $,h=new $,d=new $,p=new $,m=new $,_=new $,g=new $;if(t)for(let x=0,S=t.count;x<S;x+=3){const T=t.getX(x+0),b=t.getX(x+1),M=t.getX(x+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,b),m.fromBufferAttribute(s,M),d.add(_),p.add(_),m.add(_),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(b,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),_.subVectors(h,c),g.subVectors(l,c),_.cross(g),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Cn.fromBufferAttribute(t,i),Cn.normalize(),t.setXYZ(i,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(d,p){const m=d.array,_=d.itemSize,g=d.normalized,x=new m.constructor(p.length*_);let S=0,T=0;for(let b=0,M=p.length;b<M;b++){d.isInterleavedBufferAttribute?S=p[b]*d.data.stride+d.offset:S=p[b]*_;for(let y=0;y<_;y++)x[T++]=m[S++]}return new Rs(x,_,g)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new $i,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let _=0,g=m.length;_<g;_++){const x=m[_],S=t(x,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],_=[];for(let g=0,x=m.length;g<x;g++){const S=m[g];_.push(S.toJSON(t.data))}_.length>0&&(l[p]=_,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere=d.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const m in l){const _=l[m];this.setAttribute(m,_.clone(i))}const c=t.morphAttributes;for(const m in c){const _=[],g=c[m];for(let x=0,S=g.length;x<S;x++)_.push(g[x].clone(i));this.morphAttributes[m]=_}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,_=h.length;m<_;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gp=new $,Gb=new $,Vb=new fe;class Ia{constructor(t=new $(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=gp.subVectors(s,i).cross(Gb.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(gp),c=this.normal.dot(l);if(c===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const h=-(t.start.dot(this.normal)+this.constant)/c;return s===!0&&(h<0||h>1)?null:i.copy(t.start).addScaledVector(l,h)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||Vb.getNormalMatrix(t),l=this.coplanarPoint(gp).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let Xb=0;class To extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=Wl(),this.name="",this.type="Material",this.blending=zl,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=LS,this.blendDst=OS,this.blendEquation=po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Fl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lb,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qd,this.stencilZFail=Qd,this.stencilZPass=Qd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){ue(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){ue(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(c=>c.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new Ia().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Jt().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const Pa=new $,_p=new $,Mc=new $,yc=new $;class Fm{constructor(t=new $,i=new $(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=Pa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(Pa.copy(this.origin).addScaledVector(this.direction,i),Pa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){_p.copy(t).add(i).multiplyScalar(.5),Mc.copy(i).sub(t).normalize(),yc.copy(this.origin).sub(_p);const c=t.distanceTo(i)*.5,h=-this.direction.dot(Mc),d=yc.dot(this.direction),p=-yc.dot(Mc),m=yc.lengthSq(),_=Math.abs(1-h*h);let g,x,S,T;if(_>0)if(g=h*p-d,x=h*d-p,T=c*_,g>=0)if(x>=-T)if(x<=T){const b=1/_;g*=b,x*=b,S=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;else x=-c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;else x<=-T?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+m):x<=T?(g=0,x=Math.min(Math.max(-c,-p),c),S=x*(x+2*p)+m):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+m);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(_p).addScaledVector(Mc,x),S}intersectSphere(t,i){if(t.radius<0)return null;Pa.subVectors(t.center,this.origin);const s=Pa.dot(this.direction),l=Pa.dot(Pa)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(s=(t.min.x-x.x)*m,l=(t.max.x-x.x)*m):(s=(t.max.x-x.x)*m,l=(t.min.x-x.x)*m),_>=0?(c=(t.min.y-x.y)*_,h=(t.max.y-x.y)*_):(c=(t.max.y-x.y)*_,h=(t.min.y-x.y)*_),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(t.min.z-x.z)*g,p=(t.max.z-x.z)*g):(d=(t.max.z-x.z)*g,p=(t.min.z-x.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,Pa)!==null}intersectTriangle(t,i,s,l,c){const h=this.origin,d=this.direction,p=d.x,m=d.y,_=d.z,g=t.x-h.x,x=t.y-h.y,S=t.z-h.z,T=i.x-h.x,b=i.y-h.y,M=i.z-h.z,y=s.x-h.x,C=s.y-h.y,I=s.z-h.z,N=Math.abs(p),P=Math.abs(m),O=Math.abs(_);let E,D,G,H,W,J,ft,F,tt,Y,k,at;if(N>=P&&N>=O?(G=p,J=g,tt=T,at=y,p>=0?(E=m,D=_,H=x,W=S,ft=b,F=M,Y=C,k=I):(E=_,D=m,H=S,W=x,ft=M,F=b,Y=I,k=C)):P>=O?(G=m,J=x,tt=b,at=C,m>=0?(E=_,D=p,H=S,W=g,ft=M,F=T,Y=I,k=y):(E=p,D=_,H=g,W=S,ft=T,F=M,Y=y,k=I)):(G=_,J=S,tt=M,at=I,_>=0?(E=p,D=m,H=g,W=x,ft=T,F=b,Y=y,k=C):(E=m,D=p,H=x,W=g,ft=b,F=T,Y=C,k=y)),G===0)return null;const nt=E/G,ut=D/G,xt=1/G,Xt=H-nt*J,ee=W-ut*J,U=ft-nt*tt,et=F-ut*tt,Mt=Y-nt*at,Et=k-ut*at,Tt=Mt*et-Et*U,Ht=Xt*Et-ee*Mt,ne=U*ee-et*Xt;if(l){if(Tt<0||Ht<0||ne<0)return null}else if((Tt<0||Ht<0||ne<0)&&(Tt>0||Ht>0||ne>0))return null;const yt=Tt+Ht+ne;if(yt===0)return null;const Gt=xt*(Tt*J+Ht*tt+ne*at);return(yt>0?Gt<0:Gt>0)?null:this.at(Gt/yt,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class za extends To{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=PS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cx=new ze,er=new Fm,Ec=new Eo,Dx=new $,Tc=new $,bc=new $,Ac=new $,vp=new $,Rc=new $,Nx=new $,wc=new $;class Jn extends Dn{constructor(t=new $i,i=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){Rc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const _=d[p],g=c[p];_!==0&&(vp.fromBufferAttribute(g,t),h?Rc.addScaledVector(vp,_):Rc.addScaledVector(vp.sub(i),_))}i.add(Rc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ec.copy(s.boundingSphere),Ec.applyMatrix4(c),er.copy(t.ray).recast(t.near),!(Ec.containsPoint(er.origin)===!1&&(er.intersectSphere(Ec,Dx)===null||er.origin.distanceToSquared(Dx)>(t.far-t.near)**2))&&(Cx.copy(c).invert(),er.copy(t.ray).applyMatrix4(Cx),!(s.boundingBox!==null&&er.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,er)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,b=x.length;T<b;T++){const M=x[T],y=h[M.materialIndex],C=Math.max(M.start,S.start),I=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let N=C,P=I;N<P;N+=3){const O=d.getX(N),E=d.getX(N+1),D=d.getX(N+2);l=Cc(this,y,t,s,m,_,g,O,E,D),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),b=Math.min(d.count,S.start+S.count);for(let M=T,y=b;M<y;M+=3){const C=d.getX(M),I=d.getX(M+1),N=d.getX(M+2);l=Cc(this,h,t,s,m,_,g,C,I,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,b=x.length;T<b;T++){const M=x[T],y=h[M.materialIndex],C=Math.max(M.start,S.start),I=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let N=C,P=I;N<P;N+=3){const O=N,E=N+1,D=N+2;l=Cc(this,y,t,s,m,_,g,O,E,D),l&&(l.faceIndex=Math.floor(N/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),b=Math.min(p.count,S.start+S.count);for(let M=T,y=b;M<y;M+=3){const C=M,I=M+1,N=M+2;l=Cc(this,h,t,s,m,_,g,C,I,N),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function kb(o,t,i,s,l,c,h,d){let p;if(t.side===oi?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===sr,d),p===null)return null;wc.copy(d),wc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(wc);return m<i.near||m>i.far?null:{distance:m,point:wc.clone(),object:o}}function Cc(o,t,i,s,l,c,h,d,p,m){o.getVertexPosition(d,Tc),o.getVertexPosition(p,bc),o.getVertexPosition(m,Ac);const _=kb(o,t,i,s,Tc,bc,Ac,Nx);if(_){const g=new $;ji.getBarycoord(Nx,Tc,bc,Ac,g),l&&(_.uv=ji.getInterpolatedAttribute(l,d,p,m,g,new Jt)),c&&(_.uv1=ji.getInterpolatedAttribute(c,d,p,m,g,new Jt)),h&&(_.normal=ji.getInterpolatedAttribute(h,d,p,m,g,new $),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new $,materialIndex:0};ji.getNormal(Tc,bc,Ac,x.normal),_.face=x,_.barycoord=g}return _}class JS extends Yn{constructor(t=null,i=1,s=1,l,c,h,d,p,m=Gn,_=Gn,g,x){super(null,h,d,p,m,_,l,c,g,x),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ux extends Rs{constructor(t,i,s,l=1){super(t,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const co=new ze,Lx=new ze,Dc=[],Ox=new or,Wb=new ze,wl=new Jn,Cl=new Eo;class Vl extends Jn{constructor(t,i,s){super(t,i),this.isInstancedMesh=!0,this.instanceMatrix=new Ux(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,Wb)}computeBoundingBox(){const t=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new or),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),Ox.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(Ox)}computeBoundingSphere(){const t=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Eo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,co),Cl.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(Cl)}copy(t,i){return super.copy(t,i),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,i){return this.instanceColor===null?i.setRGB(1,1,1):i.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,i){return i.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,c=s.length+1,h=t*c+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(t,i){const s=this.matrixWorld,l=this.count;if(wl.geometry=this.geometry,wl.material=this.material,wl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(s),t.ray.intersectsSphere(Cl)!==!1))for(let c=0;c<l;c++){this.getMatrixAt(c,co),Lx.multiplyMatrices(s,co),wl.matrixWorld=Lx,wl.raycast(t,Dc);for(let h=0,d=Dc.length;h<d;h++){const p=Dc[h];p.instanceId=c,p.object=this,i.push(p)}Dc.length=0}}setColorAt(t,i){return this.instanceColor===null&&(this.instanceColor=new Ux(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,i){return i.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new JS(new Float32Array(l*this.count),l,this.count,Nm,Ki));const c=this.morphTexture.source.data.data;let h=0;for(let m=0;m<s.length;m++)h+=s[m];const d=this.geometry.morphTargetsRelative?1:1-h,p=l*t;return c[p]=d,c.set(s,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const nr=new Eo,Yb=new Jt(.5,.5),Nc=new $;class Xl{constructor(t=new Ia,i=new Ia,s=new Ia,l=new Ia,c=new Ia,h=new Ia){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Qi,s=!1){const l=this.planes,c=t.elements,h=c[0],d=c[1],p=c[2],m=c[3],_=c[4],g=c[5],x=c[6],S=c[7],T=c[8],b=c[9],M=c[10],y=c[11],C=c[12],I=c[13],N=c[14],P=c[15];if(l[0].setComponents(m-h,S-_,y-T,P-C).normalize(),l[1].setComponents(m+h,S+_,y+T,P+C).normalize(),l[2].setComponents(m+d,S+g,y+b,P+I).normalize(),l[3].setComponents(m-d,S-g,y-b,P-I).normalize(),s)l[4].setComponents(p,x,M,N).normalize(),l[5].setComponents(m-p,S-x,y-M,P-N).normalize();else if(l[4].setComponents(m-p,S-x,y-M,P-N).normalize(),i===Qi)l[5].setComponents(m+p,S+x,y+M,P+N).normalize();else if(i===Gl)l[5].setComponents(p,x,M,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);const i=Yb.distanceTo(t.center);return nr.radius=.7071067811865476+i,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Nc.x=l.normal.x>0?t.max.x:t.min.x,Nc.y=l.normal.y>0?t.max.y:t.min.y,Nc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Px=new ze;class Bm{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const c=i[l];Px.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),s[l]===void 0&&(s[l]=new Xl),s[l].setFromProjectionMatrix(Px,c.coordinateSystem,c.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Xl),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new Bm().copy(this)}}class $S extends To{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lf=new $,uf=new $,Ix=new ze,Dl=new Fm,Uc=new Eo,xp=new $,zx=new $;class qb extends Dn{constructor(t=new $i,i=new $S){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)lf.fromBufferAttribute(i,l-1),uf.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=lf.distanceTo(uf);t.setAttribute("lineDistance",new Nn(s,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Uc.copy(s.boundingSphere),Uc.applyMatrix4(l),Uc.radius+=c,t.ray.intersectsSphere(Uc)===!1)return;Ix.copy(l).invert(),Dl.copy(t.ray).applyMatrix4(Ix);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,_=s.index,x=s.attributes.position;if(_!==null){const S=Math.max(0,h.start),T=Math.min(_.count,h.start+h.count);for(let b=S,M=T-1;b<M;b+=m){const y=_.getX(b),C=_.getX(b+1),I=Lc(this,t,Dl,p,y,C,b);I&&i.push(I)}if(this.isLineLoop){const b=_.getX(T-1),M=_.getX(S),y=Lc(this,t,Dl,p,b,M,T-1);y&&i.push(y)}}else{const S=Math.max(0,h.start),T=Math.min(x.count,h.start+h.count);for(let b=S,M=T-1;b<M;b+=m){const y=Lc(this,t,Dl,p,b,b+1,b);y&&i.push(y)}if(this.isLineLoop){const b=Lc(this,t,Dl,p,T-1,S,T-1);b&&i.push(b)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Lc(o,t,i,s,l,c,h){const d=o.geometry.attributes.position;if(lf.fromBufferAttribute(d,l),uf.fromBufferAttribute(d,c),i.distanceSqToSegment(lf,uf,xp,zx)>s)return;xp.applyMatrix4(o.matrixWorld);const m=t.ray.origin.distanceTo(xp);if(!(m<t.near||m>t.far))return{distance:m,point:zx.clone().applyMatrix4(o.matrixWorld),index:h,face:null,faceIndex:null,barycoord:null,object:o}}const Fx=new $,Bx=new $;class Zb extends qb{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)Fx.fromBufferAttribute(i,l),Bx.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+Fx.distanceTo(Bx);t.setAttribute("lineDistance",new Nn(s,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tM extends Yn{constructor(t=[],i=vo,s,l,c,h,d,p,m,_){super(t,i,s,l,c,h,d,p,m,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jb extends Yn{constructor(t,i,s,l,c,h,d,p,m){super(t,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends Yn{constructor(t,i,s=ma,l,c,h,d=Gn,p=Gn,m,_=ws,g=1){if(_!==ws&&_!==As)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:i,depth:g};super(x,l,c,h,d,p,_,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Im(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class eM extends So{constructor(t,i=ma,s=vo,l,c,h=Gn,d=Gn,p,m=ws){const _={width:t,height:t,depth:1},g=[_,_,_,_,_,_];super(t,t,i,s,l,c,h,d,p,m),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class nM extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class lr extends $i{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],_=[],g=[];let x=0,S=0;T("z","y","x",-1,-1,s,i,t,h,c,0),T("z","y","x",1,-1,s,i,-t,h,c,1),T("x","z","y",1,1,t,s,i,l,h,2),T("x","z","y",1,-1,t,s,-i,l,h,3),T("x","y","z",1,-1,t,i,s,l,c,4),T("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Nn(m,3)),this.setAttribute("normal",new Nn(_,3)),this.setAttribute("uv",new Nn(g,2));function T(b,M,y,C,I,N,P,O,E,D,G){const H=N/E,W=P/D,J=N/2,ft=P/2,F=O/2,tt=E+1,Y=D+1;let k=0,at=0;const nt=new $;for(let ut=0;ut<Y;ut++){const xt=ut*W-ft;for(let Xt=0;Xt<tt;Xt++){const ee=Xt*H-J;nt[b]=ee*C,nt[M]=xt*I,nt[y]=F,m.push(nt.x,nt.y,nt.z),nt[b]=0,nt[M]=0,nt[y]=O>0?1:-1,_.push(nt.x,nt.y,nt.z),g.push(Xt/E),g.push(1-ut/D),k+=1}}for(let ut=0;ut<D;ut++)for(let xt=0;xt<E;xt++){const Xt=x+xt+tt*ut,ee=x+xt+tt*(ut+1),U=x+(xt+1)+tt*(ut+1),et=x+(xt+1)+tt*ut;p.push(Xt,ee,et),p.push(ee,U,et),at+=6}d.addGroup(S,at,G),S+=at,x+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class bo extends $i{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,_=p+1,g=t/d,x=i/p,S=[],T=[],b=[],M=[];for(let y=0;y<_;y++){const C=y*x-h;for(let I=0;I<m;I++){const N=I*g-c;T.push(N,-C,0),b.push(0,0,1),M.push(I/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let C=0;C<d;C++){const I=C+m*y,N=C+m*(y+1),P=C+1+m*(y+1),O=C+1+m*y;S.push(I,N,O),S.push(N,P,O)}this.setIndex(S),this.setAttribute("position",new Nn(T,3)),this.setAttribute("normal",new Nn(b,3)),this.setAttribute("uv",new Nn(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.width,t.height,t.widthSegments,t.heightSegments)}}class cf extends $i{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2,h=0,d=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c,thetaStart:h,thetaLength:d},s=Math.floor(s),l=Math.floor(l);const p=[],m=[],_=[],g=[],x=new $,S=new $,T=new $;for(let b=0;b<=s;b++){const M=h+b/s*d;for(let y=0;y<=l;y++){const C=y/l*c;S.x=(t+i*Math.cos(M))*Math.cos(C),S.y=(t+i*Math.cos(M))*Math.sin(C),S.z=i*Math.sin(M),m.push(S.x,S.y,S.z),x.x=t*Math.cos(C),x.y=t*Math.sin(C),T.subVectors(S,x).normalize(),_.push(T.x,T.y,T.z),g.push(y/l),g.push(b/s)}}for(let b=1;b<=s;b++)for(let M=1;M<=l;M++){const y=(l+1)*b+M-1,C=(l+1)*(b-1)+M-1,I=(l+1)*(b-1)+M,N=(l+1)*b+M;p.push(y,C,N),p.push(C,I,N)}this.setIndex(p),this.setAttribute("position",new Nn(m,3)),this.setAttribute("normal",new Nn(_,3)),this.setAttribute("uv",new Nn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cf(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function Mo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(Hx(l))l.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(Hx(l[0])){const c=[];for(let h=0,d=l.length;h<d;h++)c[h]=l[h].clone();t[i][s]=c}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Qn(o){const t={};for(let i=0;i<o.length;i++){const s=Mo(o[i]);for(const l in s)t[l]=s[l]}return t}function Hx(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function Kb(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function iM(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const kl={clone:Mo,merge:Qn};var Qb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends To{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qb,this.fragmentShader=Jb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=Kb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new le().setHex(l.value);break;case"v2":this.uniforms[s].value=new Jt().fromArray(l.value);break;case"v3":this.uniforms[s].value=new $().fromArray(l.value);break;case"v4":this.uniforms[s].value=new ln().fromArray(l.value);break;case"m3":this.uniforms[s].value=new fe().fromArray(l.value);break;case"m4":this.uniforms[s].value=new ze().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class aM extends yi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ff extends To{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mm,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $b extends To{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tA extends To{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Hm extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}class eA extends Hm{constructor(t,i,s){super(t,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(i)}copy(t,i){return super.copy(t,i),this.groundColor.copy(t.groundColor),this}toJSON(t){const i=super.toJSON(t);return i.object.groundColor=this.groundColor.getHex(),i}}const Sp=new ze,Gx=new $,Vx=new $;class nA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xl,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;Gx.setFromMatrixPosition(t.matrixWorld),i.position.copy(Gx),Vx.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(Vx),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Sp,t.coordinateSystem,t.reversedDepth);const c=this._frameExtents,h=l?l.z/c.x:1,d=l?l.w/c.y:1,p=l?l.x/c.x:0,m=l?l.y/c.y:0;t.coordinateSystem===Gl||t.reversedDepth?i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,1,0,0,0,0,1):i.set(.5*h,0,0,.5*h+p,0,.5*d,0,.5*d+m,0,0,.5,.5,0,0,0,1),i.multiply(Sp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Oc=new $,Pc=new Ji,fa=new $;class sM extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oc,Pc,fa),fa.x===1&&fa.y===1&&fa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Pc,fa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Oc,Pc,fa),fa.x===1&&fa.y===1&&fa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,Pc,fa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ms=new $,Xx=new Jt,kx=new Jt;class Ii extends sM{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=of*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return of*2*Math.atan(Math.tan(qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,i){return this.getViewBounds(t,Xx,kx),i.subVectors(kx,Xx)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(qc*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class iA extends nA{constructor(){super(new Ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const i=this.camera,s=of*2*t.angle*this.focus,l=this.mapSize.width/this.mapSize.height*this.aspect,c=t.distance||i.far;(s!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=s,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){const t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}}class aA extends Hm{constructor(t,i,s=0,l=Math.PI/3,c=0,h=2){super(t,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.distance=s,this.angle=l,this.penumbra=c,this.decay=h,this.map=null,this.shadow=new iA}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.angle=this.angle,i.object.decay=this.decay,i.object.penumbra=this.penumbra,i.object.target=this.target.uuid,this.map&&this.map.isTexture&&(i.object.map=this.map.toJSON(t).uuid),i.object.shadow=this.shadow.toJSON(),i}}class rM extends sM{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=_*this.view.offsetY,p=d-_*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class sA extends Hm{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const fo=-90,ho=1;class gm extends Dn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ii(fo,ho,t,i);l.layers=this.layers,this.add(l);const c=new Ii(fo,ho,t,i);c.layers=this.layers,this.add(c);const h=new Ii(fo,ho,t,i);h.layers=this.layers,this.add(h);const d=new Ii(fo,ho,t,i);d.layers=this.layers,this.add(d);const p=new Ii(fo,ho,t,i);p.layers=this.layers,this.add(p);const m=new Ii(fo,ho,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===Qi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Gl)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,_]=this.children,g=t.getRenderTarget(),x=t.getActiveCubeFace(),S=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const b=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,c),t.setRenderTarget(s,1,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,2,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,3,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,m),s.texture.mipmapsAutoUpdate=b,t.setRenderTarget(s,5,l),M&&t.autoClear===!1&&t.clearDepth(),t.render(i,_),t.setRenderTarget(g,x,S),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class rA extends Ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class oA{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=lA.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lA(){this._document.hidden===!1&&this.reset()}class Wx{constructor(t=1,i=0,s=0){this.radius=t,this.phi=i,this.theta=s}set(t,i,s){return this.radius=t,this.phi=i,this.theta=s,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Te(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,i,s){return this.radius=Math.sqrt(t*t+i*i+s*s),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,s),this.phi=Math.acos(Te(i/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class uA extends Zb{constructor(t=10,i=10,s=4473924,l=8947848){s=new le(s),l=new le(l);const c=i/2,h=t/i,d=t/2,p=[],m=[];for(let x=0,S=0,T=-d;x<=i;x++,T+=h){p.push(-d,0,T,d,0,T),p.push(T,0,-d,T,0,d);const b=x===c?s:l;b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3,b.toArray(m,S),S+=3}const _=new $i;_.setAttribute("position",new Nn(p,3)),_.setAttribute("color",new Nn(m,3));const g=new $S({vertexColors:!0,toneMapped:!1});super(_,g),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}class cA extends Ds{constructor(t,i=null){super(),this.object=t,this.domElement=i,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Yx(o,t,i,s){const l=fA(s);switch(i){case GS:return o*t;case Nm:return o*t/l.components*l.byteLength;case Um:return o*t/l.components*l.byteLength;case rr:return o*t*2/l.components*l.byteLength;case Lm:return o*t*2/l.components*l.byteLength;case VS:return o*t*3/l.components*l.byteLength;case pa:return o*t*4/l.components*l.byteLength;case Om:return o*t*4/l.components*l.byteLength;case Vc:case Xc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case kc:case Wc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Hp:case Vp:return Math.max(o,16)*Math.max(t,8)/4;case Bp:case Gp:return Math.max(o,8)*Math.max(t,8)/2;case Xp:case kp:case Yp:case qp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Wp:case ef:case Zp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case jp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Kp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Qp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Jp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case $p:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case tm:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case em:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case nm:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case im:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case am:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case sm:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case rm:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case om:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case lm:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case um:case cm:case fm:return Math.ceil(o/4)*Math.ceil(t/4)*16;case hm:case dm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case nf:case pm:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fA(o){switch(o){case Mi:case zS:return{byteLength:1,components:1};case Hl:case FS:case li:return{byteLength:2,components:1};case Cm:case Dm:return{byteLength:2,components:4};case ma:case wm:case Ki:return{byteLength:4,components:1};case BS:case HS:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sm}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sm);function oM(){let o=null,t=!1,i=null,s=null;function l(c,h){s=o.requestAnimationFrame(l),i(c,h)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function hA(o){const t=new WeakMap;function i(d,p){const m=d.array,_=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,_),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)S=o.HALF_FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const _=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,_);else{g.sort((S,T)=>S.start-T.start);let x=0;for(let S=1;S<g.length;S++){const T=g[x],b=g[S];b.start<=T.start+T.count+1?T.count=Math.max(T.count,b.start+b.count-T.start):(++x,g[x]=b)}g.length=x+1;for(let S=0,T=g.length;S<T;S++){const b=g[S];o.bufferSubData(m,b.start*_.BYTES_PER_ELEMENT,_,b.start,b.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const _=t.get(d);(!_||_.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var dA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pA=`#ifdef USE_ALPHAHASH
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
#endif`,mA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_A=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xA=`#ifdef USE_AOMAP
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
#endif`,SA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,MA=`#ifdef USE_BATCHING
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
#endif`,yA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,EA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,TA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,AA=`#ifdef USE_IRIDESCENCE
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
#endif`,RA=`#ifdef USE_BUMPMAP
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
#endif`,wA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,CA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,DA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,PA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,IA=`#define PI 3.141592653589793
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
} // validated`,zA=`vec3 transformedNormal = objectNormal;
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
#endif`,FA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,BA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,HA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,GA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,VA="gl_FragColor = linearToOutputTexel( gl_FragColor );",XA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kA=`#ifdef USE_ENVMAP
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
#endif`,WA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,YA=`#ifdef USE_ENVMAP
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
#endif`,qA=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ZA=`#ifdef USE_ENVMAP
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
#endif`,jA=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,KA=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,QA=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,JA=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$A=`#ifdef USE_GRADIENTMAP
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
}`,t1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,a1=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,s1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u1=`PhysicalMaterial material;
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
#endif`,c1=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,f1=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,d1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,m1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y1=`#if defined( USE_POINTS_UV )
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
#endif`,E1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A1=`#if defined( USE_MORPHCOLORS )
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
#endif`,R1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`#ifdef USE_MORPHTARGETS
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
#endif`,C1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$1=`#ifdef USE_SKINNING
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
#endif`,tR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eR=`#ifdef USE_SKINNING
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
#endif`,nR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sR=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rR=`#ifdef USE_TRANSMISSION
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
#endif`,oR=`#ifdef USE_TRANSMISSION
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
#endif`,lR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dR=`uniform sampler2D t2D;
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
}`,pR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mR=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_R=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vR=`#include <common>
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
}`,xR=`#if DEPTH_PACKING == 3200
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
}`,SR=`#define DISTANCE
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
}`,MR=`#define DISTANCE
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
}`,yR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ER=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TR=`uniform float scale;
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
}`,bR=`uniform vec3 diffuse;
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
}`,AR=`#include <common>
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
}`,RR=`uniform vec3 diffuse;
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
}`,wR=`#define LAMBERT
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
}`,CR=`#define LAMBERT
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
}`,DR=`#define MATCAP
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
}`,NR=`#define MATCAP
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
}`,UR=`#define NORMAL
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
}`,LR=`#define NORMAL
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
}`,OR=`#define PHONG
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
}`,PR=`#define PHONG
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
}`,IR=`#define STANDARD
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
}`,zR=`#define STANDARD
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
}`,FR=`#define TOON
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
}`,BR=`#define TOON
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
}`,HR=`uniform float size;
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
}`,GR=`uniform vec3 diffuse;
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
}`,VR=`#include <common>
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
}`,XR=`uniform vec3 color;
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
}`,kR=`uniform float rotation;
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
}`,WR=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:dA,alphahash_pars_fragment:pA,alphamap_fragment:mA,alphamap_pars_fragment:gA,alphatest_fragment:_A,alphatest_pars_fragment:vA,aomap_fragment:xA,aomap_pars_fragment:SA,batching_pars_vertex:MA,batching_vertex:yA,begin_vertex:EA,beginnormal_vertex:TA,bsdfs:bA,iridescence_fragment:AA,bumpmap_pars_fragment:RA,clipping_planes_fragment:wA,clipping_planes_pars_fragment:CA,clipping_planes_pars_vertex:DA,clipping_planes_vertex:NA,color_fragment:UA,color_pars_fragment:LA,color_pars_vertex:OA,color_vertex:PA,common:IA,defaultnormal_vertex:zA,displacementmap_pars_vertex:FA,displacementmap_vertex:BA,emissivemap_fragment:HA,emissivemap_pars_fragment:GA,colorspace_fragment:VA,colorspace_pars_fragment:XA,envmap_fragment:kA,envmap_common_pars_fragment:WA,envmap_pars_fragment:YA,envmap_pars_vertex:qA,envmap_physical_pars_fragment:a1,envmap_vertex:ZA,fog_vertex:jA,fog_pars_vertex:KA,fog_fragment:QA,fog_pars_fragment:JA,gradientmap_pars_fragment:$A,lightmap_pars_fragment:t1,lights_lambert_fragment:e1,lights_lambert_pars_fragment:n1,lights_pars_begin:i1,lights_toon_fragment:s1,lights_toon_pars_fragment:r1,lights_phong_fragment:o1,lights_phong_pars_fragment:l1,lights_physical_fragment:u1,lights_physical_pars_fragment:c1,lights_fragment_begin:f1,lights_fragment_maps:h1,lights_fragment_end:d1,lightprobes_pars_fragment:p1,logdepthbuf_fragment:m1,logdepthbuf_pars_fragment:g1,logdepthbuf_pars_vertex:_1,logdepthbuf_vertex:v1,map_fragment:x1,map_pars_fragment:S1,map_particle_fragment:M1,map_particle_pars_fragment:y1,metalnessmap_fragment:E1,metalnessmap_pars_fragment:T1,morphinstance_vertex:b1,morphcolor_vertex:A1,morphnormal_vertex:R1,morphtarget_pars_vertex:w1,morphtarget_vertex:C1,normal_fragment_begin:D1,normal_fragment_maps:N1,normal_pars_fragment:U1,normal_pars_vertex:L1,normal_vertex:O1,normalmap_pars_fragment:P1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:z1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:B1,opaque_fragment:H1,packing:G1,premultiplied_alpha_fragment:V1,project_vertex:X1,dithering_fragment:k1,dithering_pars_fragment:W1,roughnessmap_fragment:Y1,roughnessmap_pars_fragment:q1,shadowmap_pars_fragment:Z1,shadowmap_pars_vertex:j1,shadowmap_vertex:K1,shadowmask_pars_fragment:Q1,skinbase_vertex:J1,skinning_pars_vertex:$1,skinning_vertex:tR,skinnormal_vertex:eR,specularmap_fragment:nR,specularmap_pars_fragment:iR,tonemapping_fragment:aR,tonemapping_pars_fragment:sR,transmission_fragment:rR,transmission_pars_fragment:oR,uv_pars_fragment:lR,uv_pars_vertex:uR,uv_vertex:cR,worldpos_vertex:fR,background_vert:hR,background_frag:dR,backgroundCube_vert:pR,backgroundCube_frag:mR,cube_vert:gR,cube_frag:_R,depth_vert:vR,depth_frag:xR,distance_vert:SR,distance_frag:MR,equirect_vert:yR,equirect_frag:ER,linedashed_vert:TR,linedashed_frag:bR,meshbasic_vert:AR,meshbasic_frag:RR,meshlambert_vert:wR,meshlambert_frag:CR,meshmatcap_vert:DR,meshmatcap_frag:NR,meshnormal_vert:UR,meshnormal_frag:LR,meshphong_vert:OR,meshphong_frag:PR,meshphysical_vert:IR,meshphysical_frag:zR,meshtoon_vert:FR,meshtoon_frag:BR,points_vert:HR,points_frag:GR,shadow_vert:VR,shadow_frag:XR,sprite_vert:kR,sprite_frag:WR},Vt={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},da={basic:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Qn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Qn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new le(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Qn([Vt.points,Vt.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Qn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Qn([Vt.common,Vt.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Qn([Vt.sprite,Vt.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distance:{uniforms:Qn([Vt.common,Vt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distance_vert,fragmentShader:ve.distance_frag},shadow:{uniforms:Qn([Vt.lights,Vt.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};da.physical={uniforms:Qn([da.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const Ic={r:0,b:0,g:0},YR=new ze,lM=new fe;lM.set(-1,0,0,0,1,0,0,0,1);function qR(o,t,i,s,l,c){const h=new le(0);let d=l===!0?0:1,p,m,_=null,g=0,x=null;function S(C){let I=C.isScene===!0?C.background:null;if(I&&I.isTexture){const N=C.backgroundBlurriness>0;I=t.get(I,N)}return I}function T(C){let I=!1;const N=S(C);N===null?M(h,d):N&&N.isColor&&(M(N,1),I=!0);const P=o.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,c):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,c),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function b(C,I){const N=S(I);N&&N.isCubeTexture?(m===void 0&&(m=new Jn(new lr(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Mo(da.backgroundCube.uniforms),vertexShader:da.backgroundCube.vertexShader,fragmentShader:da.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(P,O,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=N,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(YR.makeRotationFromEuler(I.backgroundRotation)).transpose(),N.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(lM),m.material.toneMapped=Re.getTransfer(N.colorSpace)!==He,(_!==N||g!==N.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,_=N,g=N.version,x=o.toneMapping),m.layers.enableAll(),C.unshift(m,m.geometry,m.material,0,0,null)):N&&N.isTexture&&(p===void 0&&(p=new Jn(new bo(2,2),new yi({name:"BackgroundMaterial",uniforms:Mo(da.background.uniforms),vertexShader:da.background.vertexShader,fragmentShader:da.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=N,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=Re.getTransfer(N.colorSpace)!==He,N.matrixAutoUpdate===!0&&N.updateMatrix(),p.material.uniforms.uvTransform.value.copy(N.matrix),(_!==N||g!==N.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,_=N,g=N.version,x=o.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function M(C,I){C.getRGB(Ic,iM(o)),i.buffers.color.setClear(Ic.r,Ic.g,Ic.b,I,c)}function y(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return h},setClearColor:function(C,I=1){h.set(C),d=I,M(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(C){d=C,M(h,d)},render:T,addToRenderList:b,dispose:y}}function ZR(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(W,J,ft,F,tt){let Y=!1;const k=g(W,F,ft,J);c!==k&&(c=k,m(c.object)),Y=S(W,F,ft,tt),Y&&T(W,F,ft,tt),tt!==null&&t.update(tt,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,N(W,J,ft,F),tt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(tt).buffer))}function p(){return o.createVertexArray()}function m(W){return o.bindVertexArray(W)}function _(W){return o.deleteVertexArray(W)}function g(W,J,ft,F){const tt=F.wireframe===!0;let Y=s[J.id];Y===void 0&&(Y={},s[J.id]=Y);const k=W.isInstancedMesh===!0?W.id:0;let at=Y[k];at===void 0&&(at={},Y[k]=at);let nt=at[ft.id];nt===void 0&&(nt={},at[ft.id]=nt);let ut=nt[tt];return ut===void 0&&(ut=x(p()),nt[tt]=ut),ut}function x(W){const J=[],ft=[],F=[];for(let tt=0;tt<i;tt++)J[tt]=0,ft[tt]=0,F[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:ft,attributeDivisors:F,object:W,attributes:{},index:null}}function S(W,J,ft,F){const tt=c.attributes,Y=J.attributes;let k=0;const at=ft.getAttributes();for(const nt in at)if(at[nt].location>=0){const xt=tt[nt];let Xt=Y[nt];if(Xt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(Xt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(Xt=W.instanceColor)),xt===void 0||xt.attribute!==Xt||Xt&&xt.data!==Xt.data)return!0;k++}return c.attributesNum!==k||c.index!==F}function T(W,J,ft,F){const tt={},Y=J.attributes;let k=0;const at=ft.getAttributes();for(const nt in at)if(at[nt].location>=0){let xt=Y[nt];xt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(xt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(xt=W.instanceColor));const Xt={};Xt.attribute=xt,xt&&xt.data&&(Xt.data=xt.data),tt[nt]=Xt,k++}c.attributes=tt,c.attributesNum=k,c.index=F}function b(){const W=c.newAttributes;for(let J=0,ft=W.length;J<ft;J++)W[J]=0}function M(W){y(W,0)}function y(W,J){const ft=c.newAttributes,F=c.enabledAttributes,tt=c.attributeDivisors;ft[W]=1,F[W]===0&&(o.enableVertexAttribArray(W),F[W]=1),tt[W]!==J&&(o.vertexAttribDivisor(W,J),tt[W]=J)}function C(){const W=c.newAttributes,J=c.enabledAttributes;for(let ft=0,F=J.length;ft<F;ft++)J[ft]!==W[ft]&&(o.disableVertexAttribArray(ft),J[ft]=0)}function I(W,J,ft,F,tt,Y,k){k===!0?o.vertexAttribIPointer(W,J,ft,tt,Y):o.vertexAttribPointer(W,J,ft,F,tt,Y)}function N(W,J,ft,F){b();const tt=F.attributes,Y=ft.getAttributes(),k=J.defaultAttributeValues;for(const at in Y){const nt=Y[at];if(nt.location>=0){let ut=tt[at];if(ut===void 0&&(at==="instanceMatrix"&&W.instanceMatrix&&(ut=W.instanceMatrix),at==="instanceColor"&&W.instanceColor&&(ut=W.instanceColor)),ut!==void 0){const xt=ut.normalized,Xt=ut.itemSize,ee=t.get(ut);if(ee===void 0)continue;const U=ee.buffer,et=ee.type,Mt=ee.bytesPerElement,Et=et===o.INT||et===o.UNSIGNED_INT||ut.gpuType===wm;if(ut.isInterleavedBufferAttribute){const Tt=ut.data,Ht=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,ne=ut.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let yt=0;yt<nt.locationSize;yt++)y(nt.location+yt,Tt.meshPerAttribute);W.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let yt=0;yt<nt.locationSize;yt++)M(nt.location+yt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let yt=0;yt<nt.locationSize;yt++)I(nt.location+yt,Xt/nt.locationSize,et,xt,Ht*Mt,(ne+Xt/nt.locationSize*yt)*Mt,Et)}else{if(ut.isInstancedBufferAttribute){for(let Tt=0;Tt<nt.locationSize;Tt++)y(nt.location+Tt,ut.meshPerAttribute);W.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Tt=0;Tt<nt.locationSize;Tt++)M(nt.location+Tt);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Tt=0;Tt<nt.locationSize;Tt++)I(nt.location+Tt,Xt/nt.locationSize,et,xt,Xt*Mt,Xt/nt.locationSize*Tt*Mt,Et)}}else if(k!==void 0){const xt=k[at];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(nt.location,xt);break;case 3:o.vertexAttrib3fv(nt.location,xt);break;case 4:o.vertexAttrib4fv(nt.location,xt);break;default:o.vertexAttrib1fv(nt.location,xt)}}}}C()}function P(){G();for(const W in s){const J=s[W];for(const ft in J){const F=J[ft];for(const tt in F){const Y=F[tt];for(const k in Y)_(Y[k].object),delete Y[k];delete F[tt]}}delete s[W]}}function O(W){if(s[W.id]===void 0)return;const J=s[W.id];for(const ft in J){const F=J[ft];for(const tt in F){const Y=F[tt];for(const k in Y)_(Y[k].object),delete Y[k];delete F[tt]}}delete s[W.id]}function E(W){for(const J in s){const ft=s[J];for(const F in ft){const tt=ft[F];if(tt[W.id]===void 0)continue;const Y=tt[W.id];for(const k in Y)_(Y[k].object),delete Y[k];delete tt[W.id]}}}function D(W){for(const J in s){const ft=s[J],F=W.isInstancedMesh===!0?W.id:0,tt=ft[F];if(tt!==void 0){for(const Y in tt){const k=tt[Y];for(const at in k)_(k[at].object),delete k[at];delete tt[Y]}delete ft[F],Object.keys(ft).length===0&&delete s[J]}}}function G(){H(),h=!0,c!==l&&(c=l,m(c.object))}function H(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:G,resetDefaultState:H,dispose:P,releaseStatesOfGeometry:O,releaseStatesOfObject:D,releaseStatesOfProgram:E,initAttributes:b,enableAttribute:M,disableUnusedAttributes:C}}function jR(o,t,i){let s;function l(p){s=p}function c(p,m){o.drawArrays(s,p,m),i.update(m,s,1)}function h(p,m,_){_!==0&&(o.drawArraysInstanced(s,p,m,_),i.update(m,s,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,_);let x=0;for(let S=0;S<_;S++)x+=m[S];i.update(x,s,1)}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d}function KR(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(E){return!(E!==pa&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(E){const D=E===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mi&&E!==Ki&&!D&&s.convert(E)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(E){if(E==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const _=p(m);_!==m&&(ue("WebGLRenderer:",m,"not supported, using",_,"instead."),m=_);const g=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&g===!1;i.reversedDepthBuffer===!0&&g===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&g===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),C=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),N=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:x,reversedDepthBuffer:g,maxTextures:S,maxVertexTextures:T,maxTextureSize:b,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:C,maxVaryings:I,maxFragmentUniforms:N,maxSamples:P,samples:O}}function QR(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new Ia,d=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||s!==0||l;return l=x,s=g.length,S},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=_(g,x,0)},this.setState=function(g,x,S){const T=g.clippingPlanes,b=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!l||T===null||T.length===0||c&&!M)c?_(null):m();else{const C=c?0:s,I=C*4;let N=y.clippingState||null;p.value=N,N=_(T,x,I,S);for(let P=0;P!==I;++P)N[P]=i[P];y.clippingState=N,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=C}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function _(g,x,S,T){const b=g!==null?g.length:0;let M=null;if(b!==0){if(M=p.value,T!==!0||M===null){const y=S+b*4,C=x.matrixWorldInverse;d.getNormalMatrix(C),(M===null||M.length<y)&&(M=new Float32Array(y));for(let I=0,N=S;I!==b;++I,N+=4)h.copy(g[I]).applyMatrix4(C,d),h.normal.toArray(M,N),M[N+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,M}}class Gm extends ui{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new tM(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new lr(5,5,5),c=new yi({name:"CubemapFromEquirect",uniforms:Mo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:oi,blending:ar});c.uniforms.tEquirect.value=i;const h=new Jn(l,c),d=i.minFilter;return i.minFilter===bs&&(i.minFilter=ri),new gm(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const qx=256,JR=3,$R=20,uM=256,cM=16,tw=3,ew=new $,nw=new le;class hf{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gm(1,10,null),this._boxMesh=new Jn(new lr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,c={}){const{size:h=256,position:d=ew}=c,p=this._renderer;this._setSize(h);const m=this._allocateTarget(),_=this._getSourceTarget(!0);i>0&&(_.texture.mipmapsAutoUpdate=!1);const g=p.autoClear,x=p.autoClearColor,S=p.autoClearDepth,T=p.autoClearStencil,b=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,b===null&&(t.background=p.getClearColor(nw));const M=new gm(s,l,_);return M.position.copy(d),M.update(p,t),p.autoClear=g,p.autoClearColor=x,p.autoClearDepth=S,p.autoClearStencil=T,t.background=b,i>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(m,i)),this._applyPMREM(m),m}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(qx,Sb(t))}_fromTexture(t,i){t.mapping===vo||t.mapping===Bl?this._setSize(t.image.length===0?qx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=Zx(t,!1,!1),s=Math.log2(t)-JR;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=Zx(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,c=this._cubeCamera;l.material=s,c.renderTarget=t,c.activeMipmapLevel=i;const h=t.width>>i;t.viewport.set(0,0,h,h),c.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===vo||t.mapping===Bl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kx()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jx()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iw(),this._integrationMaterial=aw());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const c=this._integrationMaterial.uniforms;c.envMap.value=this._sourceTarget.texture,c.sourceLod.value=Math.log2(i/cM);for(let h=0;h<=s;h++){const d=hf.lodToRoughness(h,s);if(h>s-tw)c.roughness.value=d,this._renderCube(t,h,this._integrationMaterial);else{const p=d>0?Math.log2(i)+.5*Math.log2(6/(uM*Math.pow(d,4)))+.5:0;l.roughness.value=d,l.lodBias.value=p,this._renderCube(t,h,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=sw());const s=this._blurMaterial,l=s.uniforms,c=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=c.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(c,0,s)}}function Zx(o,t,i){return new Gm(o,{minFilter:bs,generateMipmaps:t,type:li,colorSpace:af,depthBuffer:i})}function Yl(o,t,i){return new yi({name:o,uniforms:t,vertexShader:ve.cube_vert,fragmentShader:i,side:oi,blending:ar,depthTest:!1,depthWrite:!1})}function iw(){return Yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uM}u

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
	`)}function aw(){return Yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cM}},`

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
	`)}function sw(){return Yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$R}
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
	`)}function jx(){return Yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kx(){return Yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rw(o){let t=new WeakMap,i=new WeakMap,s=null;function l(x,S=!1){return x==null?null:S?h(x):c(x)}function c(x){if(x&&x.isTexture){const S=x.mapping;if(S===Zd||S===jd)if(t.has(x)){const T=t.get(x).texture;return d(T,x.mapping)}else{const T=x.image;if(T&&T.height>0){const b=new Gm(T.height);return b.fromEquirectangularTexture(o,x),t.set(x,b),x.addEventListener("dispose",m),d(b.texture,x.mapping)}else return null}}return x}function h(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const S=x.mapping,T=S===Zd||S===jd,b=S===vo||S===Bl;if(T||b){let M=i.get(x);const y=M!==void 0?M.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==y)return s===null&&(s=new hf(o)),M=T?s.fromEquirectangular(x,M):s.fromCubemap(x,M),M.texture.pmremVersion=x.pmremVersion,i.set(x,M),M.texture;if(M!==void 0)return M.texture;{const C=x.image;return T&&C&&C.height>0||b&&C&&p(C)?(s===null&&(s=new hf(o)),M=T?s.fromEquirectangular(x):s.fromCubemap(x),M.texture.pmremVersion=x.pmremVersion,i.set(x,M),x.addEventListener("dispose",_),M.texture):null}}}return x}function d(x,S){return S===Zd?x.mapping=vo:S===jd&&(x.mapping=Bl),x}function p(x){let S=0;const T=6;for(let b=0;b<T;b++)x[b]!==void 0&&S++;return S===T}function m(x){const S=x.target;S.removeEventListener("dispose",m);const T=t.get(S);T!==void 0&&(t.delete(S),T.dispose())}function _(x){const S=x.target;S.removeEventListener("dispose",_);const T=i.get(S);T!==void 0&&(i.delete(S),T.dispose())}function g(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:g}}function ow(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Yc("WebGLRenderer: "+s+" extension not supported."),l}}}function lw(o,t,i,s){const l={},c=new WeakMap,h=new FinalizationRegistry(T=>delete l[T]);function d(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const M in T.attributes)t.remove(T.attributes[M]);T.removeEventListener("dispose",d),delete l[T.id],h.unregister(T);const b=c.get(T);b&&(t.remove(b),c.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function m(T,b){return l[b.id]!==void 0||(b.addEventListener("dispose",d),l[b.id]=new WeakRef(b),h.register(b,b.id,b),i.memory.geometries++),b}function _(T){const b=T.attributes;for(const M in b)t.update(b[M],o.ARRAY_BUFFER)}function g(T){const b=T.index,M=T.attributes.position;let y=0;if(M===void 0)return;const C=b!==null?b.array.length:M.array.length/3-1,I=M.count>=65535?QS:KS,N=new I(Math.ceil(C/3)*6,1),P=N.array;if(b!==null){const E=b.array;y=b.version;for(let D=0,G=0;D<C;D+=3){const H=E[D+0],W=E[D+1],J=E[D+2];P[G++]=H,P[G++]=W,P[G++]=W,P[G++]=J,P[G++]=J,P[G++]=H}}else{y=M.version;for(let E=0,D=0;E<C;E+=3){const G=E+0,H=E+1,W=E+2;P[D++]=G,P[D++]=H,P[D++]=H,P[D++]=W,P[D++]=W,P[D++]=G}}N.version=y;const O=c.get(T);O&&t.remove(O),c.set(T,N)}function x(T){const b=c.get(T);if(b){const M=T.index;M!==null&&b.version<M.version&&g(T)}else g(T);return c.get(T)}function S(){for(const T in l){const b=l[T].deref();b!==void 0&&p(b)}}return{get:m,update:_,getWireframeAttribute:x,dispose:S}}function uw(o,t,i){let s;function l(g){s=g}let c,h;function d(g){c=g.type,h=g.bytesPerElement}function p(g,x){o.drawElements(s,x,c,g*h),i.update(x,s,1)}function m(g,x,S){S!==0&&(o.drawElementsInstanced(s,x,c,g*h,S),i.update(x,s,S))}function _(g,x,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,c,g,0,S);let b=0;for(let M=0;M<S;M++)b+=x[M];i.update(b,s,1)}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=_}function cw(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:Pe("WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function fw(o,t,i){const s=new WeakMap,l=new ln;function c(h,d,p){const m=h.morphTargetInfluences,_=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=_!==void 0?_.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let H=function(){D.dispose(),s.delete(d),d.removeEventListener("dispose",H)};var S=H;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,b=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],C=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let N=0;T===!0&&(N=1),b===!0&&(N=2),M===!0&&(N=3);let P=d.attributes.position.count*N,O=1;P>t.maxTextureSize&&(O=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const E=new Float32Array(P*O*4*g),D=new qS(E,P,O,g);D.type=Ki,D.needsUpdate=!0;const G=N*4;for(let W=0;W<g;W++){const J=y[W],ft=C[W],F=I[W],tt=P*O*4*W;for(let Y=0;Y<J.count;Y++){const k=Y*G;T===!0&&(l.fromBufferAttribute(J,Y),E[tt+k+0]=l.x,E[tt+k+1]=l.y,E[tt+k+2]=l.z,E[tt+k+3]=0),b===!0&&(l.fromBufferAttribute(ft,Y),E[tt+k+4]=l.x,E[tt+k+5]=l.y,E[tt+k+6]=l.z,E[tt+k+7]=0),M===!0&&(l.fromBufferAttribute(F,Y),E[tt+k+8]=l.x,E[tt+k+9]=l.y,E[tt+k+10]=l.z,E[tt+k+11]=F.itemSize===4?l.w:1)}}x={count:g,texture:D,size:new Jt(P,O)},s.set(d,x),d.addEventListener("dispose",H)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const b=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",b),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function hw(o,t,i,s,l){let c=new WeakMap;function h(m){const _=l.render.frame,g=m.geometry,x=t.get(m,g);if(c.get(x)!==_&&(t.update(x),c.set(x,_)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),c.get(m)!==_&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),c.set(m,_))),m.isSkinnedMesh){const S=m.skeleton;c.get(S)!==_&&(S.update(),c.set(S,_))}return x}function d(){c=new WeakMap}function p(m){const _=m.target;_.removeEventListener("dispose",p),s.releaseStatesOfObject(_),i.remove(_.instanceMatrix),_.instanceColor!==null&&i.remove(_.instanceColor)}return{update:h,dispose:d}}const dw={[Mm]:"LINEAR_TONE_MAPPING",[ym]:"REINHARD_TONE_MAPPING",[Em]:"CINEON_TONE_MAPPING",[Tm]:"ACES_FILMIC_TONE_MAPPING",[Am]:"AGX_TONE_MAPPING",[Rm]:"NEUTRAL_TONE_MAPPING",[bm]:"CUSTOM_TONE_MAPPING"};function pw(o,t,i,s,l,c){const h=new ui(t,i,{type:o,depthBuffer:l,stencilBuffer:c,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,p=null,m=null;const _=new $i;_.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new Nn([0,2,0,0,2,0],2));const g=new aM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new Jn(_,g),S=new rM(-1,1,1,-1,0,1);let T=null,b=null,M=!1,y,C=null,I=[],N=!1;this.setSize=function(P,O){h.setSize(P,O),d!==null&&d.setSize(P,O),p!==null&&p.setSize(P,O);for(let E=0;E<I.length;E++){const D=I[E];D.setSize&&D.setSize(P,O)}},this.setEffects=function(P){I=P,N=I.length>0&&I[0].isRenderPass===!0;const O=h.width,E=h.height;I.length>0&&d===null&&(d=new ui(O,E,{type:li,depthBuffer:!1,stencilBuffer:!1}),p=new ui(O,E,{type:li,depthBuffer:!1,stencilBuffer:!1}));const D=l===!0&&I.some(G=>G.needsDepthTexture===!0);D!==(h.depthTexture!==null)&&(D===!0&&m===null&&(m=new So(O,E),c===!0&&(m.format=As,m.type=xo)),h.dispose(),h.depthTexture=D?m:null,h.resolveDepthBuffer=D,h.storeMultisampledDepthBuffer=D);for(let G=0;G<I.length;G++){const H=I[G];H.setSize&&H.setSize(O,E),D&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(m)}},this.begin=function(P,O){if(M||P.toneMapping===Ha&&I.length===0)return!1;if(C=O,O!==null){const E=O.width,D=O.height;(h.width!==E||h.height!==D)&&this.setSize(E,D)}return N===!1&&P.setRenderTarget(h),y=P.toneMapping,P.toneMapping=Ha,!0},this.hasRenderPass=function(){return N},this.end=function(P,O){P.toneMapping=y,M=!0;let E=h,D=d;for(let G=0;G<I.length;G++){const H=I[G];H.enabled!==!1&&(H.render(P,D,E,O),H.needsSwap!==!1&&(E=D,D=D===d?p:d))}if(T!==P.outputColorSpace||b!==P.toneMapping){T=P.outputColorSpace,b=P.toneMapping,g.defines={},Re.getTransfer(T)===He&&(g.defines.SRGB_TRANSFER="");const G=dw[b];G&&(g.defines[G]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=E.texture,P.setRenderTarget(C),P.render(x,S),C=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){h.dispose(),d!==null&&d.dispose(),p!==null&&p.dispose(),_.dispose(),g.dispose()}}const fM=new Yn,hM=new So(1,1),dM=new eM(1),pM=new qS,mM=new Cb,gM=new tM,Qx=[],Jx=[],$x=new Float32Array(16),tS=new Float32Array(9),eS=new Float32Array(4);function Ao(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=Qx[l];if(c===void 0&&(c=new Float32Array(l),Qx[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function En(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Tn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function gf(o,t){let i=Jx[t];i===void 0&&(i=new Int32Array(t),Jx[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function mw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function gw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2fv(this.addr,t),Tn(i,t)}}function _w(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(En(i,t))return;o.uniform3fv(this.addr,t),Tn(i,t)}}function vw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4fv(this.addr,t),Tn(i,t)}}function xw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;eS.set(s),o.uniformMatrix2fv(this.addr,!1,eS),Tn(i,s)}}function Sw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;tS.set(s),o.uniformMatrix3fv(this.addr,!1,tS),Tn(i,s)}}function Mw(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(En(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Tn(i,t)}else{if(En(i,s))return;$x.set(s),o.uniformMatrix4fv(this.addr,!1,$x),Tn(i,s)}}function yw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function Ew(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2iv(this.addr,t),Tn(i,t)}}function Tw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3iv(this.addr,t),Tn(i,t)}}function bw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4iv(this.addr,t),Tn(i,t)}}function Aw(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function Rw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(En(i,t))return;o.uniform2uiv(this.addr,t),Tn(i,t)}}function ww(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(En(i,t))return;o.uniform3uiv(this.addr,t),Tn(i,t)}}function Cw(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(En(i,t))return;o.uniform4uiv(this.addr,t),Tn(i,t)}}function _f(o){return o.version===0&&(o.compareFunction=WS,o.needsUpdate=!0),o}function Dw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?c=_f(hM):c=fM,i.setTexture2D(t||c,l)}function Nw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||mM,l)}function Uw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_CUBE_SHADOW?c=_f(dM):c=gM,i.setTextureCube(t||c,l)}function Lw(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||pM,l)}function Ow(o){switch(o){case 5126:return mw;case 35664:return gw;case 35665:return _w;case 35666:return vw;case 35674:return xw;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return yw;case 35667:case 35671:return Ew;case 35668:case 35672:return Tw;case 35669:case 35673:return bw;case 5125:return Aw;case 36294:return Rw;case 36295:return ww;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return Lw}}function Pw(o,t){o.uniform1fv(this.addr,t)}function Iw(o,t){const i=Ao(t,this.size,2);o.uniform2fv(this.addr,i)}function zw(o,t){const i=Ao(t,this.size,3);o.uniform3fv(this.addr,i)}function Fw(o,t){const i=Ao(t,this.size,4);o.uniform4fv(this.addr,i)}function Bw(o,t){const i=Ao(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Hw(o,t){const i=Ao(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Gw(o,t){const i=Ao(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Vw(o,t){o.uniform1iv(this.addr,t)}function Xw(o,t){o.uniform2iv(this.addr,t)}function kw(o,t){o.uniform3iv(this.addr,t)}function Ww(o,t){o.uniform4iv(this.addr,t)}function Yw(o,t){o.uniform1uiv(this.addr,t)}function qw(o,t){o.uniform2uiv(this.addr,t)}function Zw(o,t){o.uniform3uiv(this.addr,t)}function jw(o,t){o.uniform4uiv(this.addr,t)}function Kw(o,t,i){const s=this.cache,l=t.length,c=gf(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));let h;this.type===o.SAMPLER_2D_SHADOW?h=_f(hM):h=fM;for(let d=0;d!==l;++d)i.setTexture2D(t[d]||h,c[d])}function Qw(o,t,i){const s=this.cache,l=t.length,c=gf(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||mM,c[h])}function Jw(o,t,i){const s=this.cache,l=t.length,c=gf(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));let h;this.type===o.SAMPLER_CUBE_SHADOW?h=_f(dM):h=gM;for(let d=0;d!==l;++d)i.setTextureCube(t[d]||h,c[d])}function $w(o,t,i){const s=this.cache,l=t.length,c=gf(i,l);En(s,c)||(o.uniform1iv(this.addr,c),Tn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||pM,c[h])}function tC(o){switch(o){case 5126:return Pw;case 35664:return Iw;case 35665:return zw;case 35666:return Fw;case 35674:return Bw;case 35675:return Hw;case 35676:return Gw;case 5124:case 35670:return Vw;case 35667:case 35671:return Xw;case 35668:case 35672:return kw;case 35669:case 35673:return Ww;case 5125:return Yw;case 36294:return qw;case 36295:return Zw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Kw;case 35679:case 36299:case 36307:return Qw;case 35680:case 36300:case 36308:case 36293:return Jw;case 36289:case 36303:case 36311:case 36292:return $w}}class eC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Ow(i.type)}}class nC{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=tC(i.type)}}class iC{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Mp=/(\w+)(\])?(\[|\.)?/g;function nS(o,t){o.seq.push(t),o.map[t.id]=t}function aC(o,t,i){const s=o.name,l=s.length;for(Mp.lastIndex=0;;){const c=Mp.exec(s),h=Mp.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){nS(i,m===void 0?new eC(d,o,t):new nC(d,o,t));break}else{let g=i.map[d];g===void 0&&(g=new iC(d),nS(i,g)),i=g}}}class Zc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let h=0;h<s;++h){const d=t.getActiveUniform(i,h),p=t.getUniformLocation(i,d.name);aC(d,p,this)}const l=[],c=[];for(const h of this.seq)h.type===t.SAMPLER_2D_SHADOW||h.type===t.SAMPLER_CUBE_SHADOW||h.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(h):c.push(h);l.length>0&&(this.seq=l.concat(c))}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function iS(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const sC=37297;let rC=0;function oC(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const aS=new fe;function lC(o){Re._getMatrix(aS,Re.workingColorSpace,o);const t=`mat3( ${aS.elements.map(i=>i.toFixed(4))} )`;switch(Re.getTransfer(o)){case sf:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function sS(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),c=(o.getShaderInfoLog(t)||"").trim();if(s&&c==="")return"";const h=/ERROR: 0:(\d+)/.exec(c);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+c+`

`+oC(o.getShaderSource(t),d)}else return c}function uC(o,t){const i=lC(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cC={[Mm]:"Linear",[ym]:"Reinhard",[Em]:"Cineon",[Tm]:"ACESFilmic",[Am]:"AgX",[Rm]:"Neutral",[bm]:"Custom"};function fC(o,t){const i=cC[t];return i===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const zc=new $;function hC(){Re.getLuminanceCoefficients(zc);const o=zc.x.toFixed(4),t=zc.y.toFixed(4),i=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function pC(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function mC(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function Il(o){return o!==""}function rS(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oS(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const gC=/^[ \t]*#include +<([\w\d./]+)>/gm;function _m(o){return o.replace(gC,_C)}function _C(o,t){const i=ve[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _m(i)}const vC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lS(o){return o.replace(vC,xC)}function xC(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function uS(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const SC={[Gc]:"SHADOWMAP_TYPE_PCF",[Ol]:"SHADOWMAP_TYPE_VSM"};function MC(o){return SC[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yC={[Bl]:"ENVMAP_MODE_REFRACTION"};function EC(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":yC[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TC={[PS]:"ENVMAP_BLENDING_MULTIPLY",[ib]:"ENVMAP_BLENDING_MIX",[ab]:"ENVMAP_BLENDING_ADD"};function bC(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":TC[o.combine]||"ENVMAP_BLENDING_NONE"}function AC(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=MC(i),m=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=EC(i),g=bC(i),x=dC(i),S=pC(c),T=l.createProgram();let b,M,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S].filter(Il).join(`
`),b.length>0&&(b+=`
`),M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S].filter(Il).join(`
`),M.length>0&&(M+=`
`)):(b=[uS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),M=[uS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,S,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+_:"",i.envMap?"#define "+g:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ha?"#define TONE_MAPPING":"",i.toneMapping!==Ha?ve.tonemapping_pars_fragment:"",i.toneMapping!==Ha?fC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,uC("linearToOutputTexel",i.outputColorSpace),hC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Il).join(`
`)),h=_m(h),h=rS(h,i),h=oS(h,i),d=_m(d),d=rS(d,i),d=oS(d,i),h=lS(h),d=lS(d),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,b=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,M=["#define varying in",i.glslVersion===mx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===mx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);const C=y+b+h,I=y+M+d,N=iS(l,l.VERTEX_SHADER,C),P=iS(l,l.FRAGMENT_SHADER,I);l.attachShader(T,N),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(H){if(o.debug.checkShaderErrors){const W=l.getProgramInfoLog(T)||"",J=l.getShaderInfoLog(N)||"",ft=l.getShaderInfoLog(P)||"",F=W.trim(),tt=J.trim(),Y=ft.trim();let k=!0,at=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,N,P);else{const nt=sS(l,N,"vertex"),ut=sS(l,P,"fragment");Pe("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+F+`
`+nt+`
`+ut)}else F!==""?ue("WebGLProgram: Program Info Log:",F):(tt===""||Y==="")&&(at=!1);at&&(H.diagnostics={runnable:k,programLog:F,vertexShader:{log:tt,prefix:b},fragmentShader:{log:Y,prefix:M}})}l.deleteShader(N),l.deleteShader(P),E=new Zc(l,T),D=mC(l,T)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let D;this.getAttributes=function(){return D===void 0&&O(this),D};let G=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=l.getProgramParameter(T,sC)),G},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=rC++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=N,this.fragmentShader=P,this}let RC=0;class wC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new CC(t),i.set(t,s)),s}}class CC{constructor(t){this.id=RC++,this.code=t,this.usedTimes=0}}function DC(o){return o===rr||o===ef||o===nf}function NC(o,t,i,s,l,c){const h=new ZS,d=new wC,p=new Set,m=[],_=new Map,g=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(E){return p.add(E),E===0?"uv":`uv${E}`}function T(E,D,G,H,W,J){const ft=H.fog,F=W.geometry,tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Y=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap,k=t.get(E.envMap||tt,Y),at=x[E.type];let nt=s.precision;E.precision!==null&&(nt=s.getMaxPrecision(E.precision),nt!==E.precision&&ue("WebGLProgram.getParameters:",E.precision,"not supported, using",nt,"instead."));const ut=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xt=ut!==void 0?ut.length:0;let Xt=0;F.morphAttributes.position!==void 0&&(Xt=1),F.morphAttributes.normal!==void 0&&(Xt=2),F.morphAttributes.color!==void 0&&(Xt=3);let ee,U,et,Mt;if(at){const Bt=da[at];ee=Bt.vertexShader,U=Bt.fragmentShader}else{ee=E.vertexShader,U=E.fragmentShader;const Bt=d.getVertexShaderStage(E),Ue=d.getFragmentShaderStage(E);d.update(E,Bt,Ue),et=Bt.id,Mt=Ue.id}const Et=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Ht=W.isInstancedMesh===!0,ne=W.isBatchedMesh===!0,yt=!!E.map,Gt=!!E.matcap,Me=!!k,_e=Me&&k.isPMREMTexture===!0,tn=!!E.aoMap,Fe=!!E.lightMap,Ne=!!E.bumpMap&&E.wireframe===!1,ie=!!E.normalMap,hn=!!E.displacementMap,en=!!E.emissiveMap,dn=!!E.metalnessMap,Un=!!E.roughnessMap,Ln=E.anisotropy>0,q=E.clearcoat>0,Vn=E.diffuseRoughness>0,Ge=E.dispersion>0,Ye=E.retroreflectivity>0,It=E.iridescence>0,qe=E.sheen>0,$t=E.transmission>0,re=Ln&&!!E.anisotropyMap,L=q&&!!E.clearcoatMap,A=q&&!!E.clearcoatNormalMap,st=q&&!!E.clearcoatRoughnessMap,At=Vn&&!!E.diffuseRoughnessMap,St=It&&!!E.iridescenceMap,Dt=It&&!!E.iridescenceThicknessMap,Ot=qe&&!!E.sheenColorMap,dt=qe&&!!E.sheenRoughnessMap,gt=!!E.specularMap,Nt=!!E.specularColorMap,B=!!E.specularIntensityMap,mt=$t&&!!E.transmissionMap,pt=$t&&!!E.thicknessMap,Ut=!!E.gradientMap,Rt=!!E.alphaMap,Lt=E.alphaTest>0,Kt=!!E.alphaHash,te=!!E.extensions;let bt=Ha;E.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(bt=o.toneMapping);const Wt=_e?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,he={shaderID:at,shaderType:E.type,shaderName:E.name,vertexShader:ee,fragmentShader:U,defines:E.defines,customVertexShaderID:et,customFragmentShaderID:Mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:nt,batching:ne,batchingColor:ne&&W._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&W.instanceColor!==null,instancingMorph:Ht&&W.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!E.alphaToCoverage,map:yt,matcap:Gt,envMap:Me,envMapMode:Me&&k.mapping,envMapPMREM:_e,envMapMaxLod:_e?Wt.length-1:null,envMapSize:_e?Wt[0].width:null,aoMap:tn,lightMap:Fe,bumpMap:Ne,normalMap:ie,displacementMap:hn,emissiveMap:en,normalMapObjectSpace:ie&&E.normalMapType===ob,normalMapTangentSpace:ie&&E.normalMapType===mm,packedNormalMap:ie&&E.normalMapType===mm&&DC(E.normalMap.format),metalnessMap:dn,roughnessMap:Un,anisotropy:Ln,anisotropyMap:re,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:st,diffuseRoughness:Vn,diffuseRoughnessMap:At,dispersion:Ge,retroreflection:Ye,iridescence:It,iridescenceMap:St,iridescenceThicknessMap:Dt,sheen:qe,sheenColorMap:Ot,sheenRoughnessMap:dt,specularMap:gt,specularColorMap:Nt,specularIntensityMap:B,transmission:$t,transmissionMap:mt,thicknessMap:pt,gradientMap:Ut,opaque:E.transparent===!1&&E.blending===zl&&E.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Lt,alphaHash:Kt,combine:E.combine,mapUv:yt&&S(E.map.channel),aoMapUv:tn&&S(E.aoMap.channel),lightMapUv:Fe&&S(E.lightMap.channel),bumpMapUv:Ne&&S(E.bumpMap.channel),normalMapUv:ie&&S(E.normalMap.channel),displacementMapUv:hn&&S(E.displacementMap.channel),emissiveMapUv:en&&S(E.emissiveMap.channel),metalnessMapUv:dn&&S(E.metalnessMap.channel),roughnessMapUv:Un&&S(E.roughnessMap.channel),anisotropyMapUv:re&&S(E.anisotropyMap.channel),clearcoatMapUv:L&&S(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&S(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&S(E.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&S(E.diffuseRoughnessMap.channel),iridescenceMapUv:St&&S(E.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&S(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&S(E.sheenColorMap.channel),sheenRoughnessMapUv:dt&&S(E.sheenRoughnessMap.channel),specularMapUv:gt&&S(E.specularMap.channel),specularColorMapUv:Nt&&S(E.specularColorMap.channel),specularIntensityMapUv:B&&S(E.specularIntensityMap.channel),transmissionMapUv:mt&&S(E.transmissionMap.channel),thicknessMapUv:pt&&S(E.thicknessMap.channel),alphaMapUv:Rt&&S(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ie||Ln),vertexNormals:!!F.attributes.normal,vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!F.attributes.uv&&(yt||Rt),fog:!!ft,useFog:E.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:E.wireframe===!1&&(E.flatShading===!0||F.attributes.normal===void 0&&ie===!1&&(E.isMeshLambertMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isMeshPhysicalMaterial)),sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Tt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Xt,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:J.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:E.dithering,shadowMapEnabled:o.shadowMap.enabled&&G.length>0,shadowMapType:o.shadowMap.type,toneMapping:bt,decodeVideoTexture:yt&&E.map.isVideoTexture===!0&&Re.getTransfer(E.map.colorSpace)===He,decodeVideoTextureEmissive:en&&E.emissiveMap.isVideoTexture===!0&&Re.getTransfer(E.emissiveMap.colorSpace)===He,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Fa,flipSided:E.side===oi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:te&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&E.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return he.vertexUv1s=p.has(1),he.vertexUv2s=p.has(2),he.vertexUv3s=p.has(3),p.clear(),he}function b(E){const D=[];if(E.shaderID?D.push(E.shaderID):(D.push(E.customVertexShaderID),D.push(E.customFragmentShaderID)),E.defines!==void 0)for(const G in E.defines)D.push(G),D.push(E.defines[G]);return E.isRawShaderMaterial===!1&&(M(D,E),y(D,E),D.push(o.outputColorSpace)),D.push(E.customProgramCacheKey),D.join()}function M(E,D){E.push(D.precision),E.push(D.outputColorSpace),E.push(D.envMapMode),E.push(D.envMapPMREM),E.push(D.envMapMaxLod),E.push(D.envMapSize),E.push(D.mapUv),E.push(D.alphaMapUv),E.push(D.lightMapUv),E.push(D.aoMapUv),E.push(D.bumpMapUv),E.push(D.normalMapUv),E.push(D.displacementMapUv),E.push(D.emissiveMapUv),E.push(D.metalnessMapUv),E.push(D.roughnessMapUv),E.push(D.anisotropyMapUv),E.push(D.clearcoatMapUv),E.push(D.clearcoatNormalMapUv),E.push(D.clearcoatRoughnessMapUv),E.push(D.diffuseRoughnessMapUv),E.push(D.iridescenceMapUv),E.push(D.iridescenceThicknessMapUv),E.push(D.sheenColorMapUv),E.push(D.sheenRoughnessMapUv),E.push(D.specularMapUv),E.push(D.specularColorMapUv),E.push(D.specularIntensityMapUv),E.push(D.transmissionMapUv),E.push(D.thicknessMapUv),E.push(D.combine),E.push(D.fogExp2),E.push(D.sizeAttenuation),E.push(D.morphTargetsCount),E.push(D.numSunLights),E.push(D.numDirLights),E.push(D.numPointLights),E.push(D.numSpotLights),E.push(D.numSpotLightMaps),E.push(D.numHemiLights),E.push(D.numRectAreaLights),E.push(D.numSunLightShadows),E.push(D.numDirLightShadows),E.push(D.numPointLightShadows),E.push(D.numSpotLightShadows),E.push(D.numSpotLightShadowsWithMaps),E.push(D.numLightProbes),E.push(D.numLightProbeGrids),E.push(D.shadowMapType),E.push(D.toneMapping),E.push(D.numClippingPlanes),E.push(D.numClipIntersection),E.push(D.depthPacking)}function y(E,D){h.disableAll(),D.instancing&&h.enable(0),D.instancingColor&&h.enable(1),D.instancingMorph&&h.enable(2),D.matcap&&h.enable(3),D.envMap&&h.enable(4),D.normalMapObjectSpace&&h.enable(5),D.normalMapTangentSpace&&h.enable(6),D.clearcoat&&h.enable(7),D.iridescence&&h.enable(8),D.alphaTest&&h.enable(9),D.vertexColors&&h.enable(10),D.vertexAlphas&&h.enable(11),D.vertexUv1s&&h.enable(12),D.vertexUv2s&&h.enable(13),D.vertexUv3s&&h.enable(14),D.vertexTangents&&h.enable(15),D.anisotropy&&h.enable(16),D.alphaHash&&h.enable(17),D.batching&&h.enable(18),D.dispersion&&h.enable(19),D.retroreflection&&h.enable(24),D.diffuseRoughness&&h.enable(25),D.batchingColor&&h.enable(20),D.gradientMap&&h.enable(21),D.packedNormalMap&&h.enable(22),D.vertexNormals&&h.enable(23),E.push(h.mask),h.disableAll(),D.fog&&h.enable(0),D.useFog&&h.enable(1),D.flatShading&&h.enable(2),D.logarithmicDepthBuffer&&h.enable(3),D.reversedDepthBuffer&&h.enable(4),D.skinning&&h.enable(5),D.morphTargets&&h.enable(6),D.morphNormals&&h.enable(7),D.morphColors&&h.enable(8),D.premultipliedAlpha&&h.enable(9),D.shadowMapEnabled&&h.enable(10),D.doubleSided&&h.enable(11),D.flipSided&&h.enable(12),D.useDepthPacking&&h.enable(13),D.dithering&&h.enable(14),D.transmission&&h.enable(15),D.sheen&&h.enable(16),D.opaque&&h.enable(17),D.pointsUvs&&h.enable(18),D.decodeVideoTexture&&h.enable(19),D.decodeVideoTextureEmissive&&h.enable(20),D.alphaToCoverage&&h.enable(21),D.numLightProbeGrids>0&&h.enable(22),D.hasPositionAttribute&&h.enable(23),E.push(h.mask)}function C(E){const D=x[E.type];let G;if(D){const H=da[D];G=kl.clone(H.uniforms)}else G=E.uniforms;return G}function I(E,D){let G=_.get(D);return G!==void 0?++G.usedTimes:(G=new AC(o,D,E,l),m.push(G),_.set(D,G)),G}function N(E){if(--E.usedTimes===0){const D=m.indexOf(E);m[D]=m[m.length-1],m.pop(),_.delete(E.cacheKey),E.destroy()}}function P(E){d.remove(E)}function O(){d.dispose()}return{getParameters:T,getProgramCacheKey:b,getUniforms:C,acquireProgram:I,releaseProgram:N,releaseShaderCache:P,programs:m,dispose:O}}function UC(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function LC(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function cS(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function fS(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(x){let S=0;return x.isInstancedMesh&&(S+=2),x.isSkinnedMesh&&(S+=1),S}function d(x,S,T,b,M,y){let C=o[t];return C===void 0?(C={id:x.id,object:x,geometry:S,material:T,materialVariant:h(x),groupOrder:b,renderOrder:x.renderOrder,z:M,group:y},o[t]=C):(C.id=x.id,C.object=x,C.geometry=S,C.material=T,C.materialVariant=h(x),C.groupOrder=b,C.renderOrder=x.renderOrder,C.z=M,C.group=y),t++,C}function p(x,S,T,b,M,y,C){C.reversedDepth===!0&&(M=-M);const I=d(x,S,T,b,M,y);T.transmission>0?s.push(I):T.transparent===!0?l.push(I):i.push(I)}function m(x,S,T,b,M,y){const C=d(x,S,T,b,M,y);T.transmission>0?s.unshift(C):T.transparent===!0?l.unshift(C):i.unshift(C)}function _(x,S){i.length>1&&i.sort(x||LC),s.length>1&&s.sort(S||cS),l.length>1&&l.sort(S||cS)}function g(){for(let x=t,S=o.length;x<S;x++){const T=o[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:p,unshift:m,finish:g,sort:_}}function OC(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new fS,o.set(s,[h])):l>=c.length?(h=new fS,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function PC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new $,color:new le};break;case"SpotLight":i={position:new $,direction:new $,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new le,groundColor:new le};break;case"RectAreaLight":i={color:new le,position:new $,halfWidth:new $,halfHeight:new $};break}return o[t.id]=i,i}}}function IC(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let zC=0;function FC(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function BC(o){const t=new PC,i=IC(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new $);const l=new $,c=new ze,h=new ze;function d(m){let _=0,g=0,x=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let S=0,T=0,b=0,M=0,y=0,C=0,I=0,N=0,P=0,O=0,E=0,D=0,G=0,H=0;m.sort(FC);for(let J=0,ft=m.length;J<ft;J++){const F=m[J],tt=F.color,Y=F.intensity,k=F.distance;let at=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===rr?at=F.shadow.map.texture:at=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)_+=tt.r*Y,g+=tt.g*Y,x+=tt.b*Y;else if(F.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(F.sh.coefficients[nt],Y);H++}else if(F.isSunLight){const nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,xt=i.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[T]=xt,s.sunShadowMap[T]=at;const Xt=ut.getViewportCount();for(let ee=0;ee<Xt;ee++)s.sunShadowMatrix[b+ee]=ut.getMatrix(ee),s.sunShadowCascade[b+ee]=ut._cascadeData[ee];b+=Xt,T++}s.sun[S]=nt,S++}else if(F.isDirectionalLight){const nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,xt=i.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[M]=xt,s.directionalShadowMap[M]=at,s.directionalShadowMatrix[M]=F.shadow.matrix,P++}s.directional[M]=nt,M++}else if(F.isSpotLight){const nt=t.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(tt).multiplyScalar(Y),nt.distance=k,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,s.spot[C]=nt;const ut=F.shadow;if(F.map&&(s.spotLightMap[D]=F.map,D++,ut.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[C]=ut.matrix,F.castShadow){const xt=i.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[C]=xt,s.spotShadowMap[C]=at,E++}C++}else if(F.isRectAreaLight){const nt=t.get(F);nt.color.copy(tt).multiplyScalar(Y),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),s.rectArea[I]=nt,I++}else if(F.isPointLight){const nt=t.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){const ut=F.shadow,xt=i.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[y]=xt,s.pointShadowMap[y]=at,s.pointShadowMatrix[y]=F.shadow.matrix,O++}s.point[y]=nt,y++}else if(F.isHemisphereLight){const nt=t.get(F);nt.skyColor.copy(F.color).multiplyScalar(Y),nt.groundColor.copy(F.groundColor).multiplyScalar(Y),s.hemi[N]=nt,N++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Vt.LTC_FLOAT_1,s.rectAreaLTC2=Vt.LTC_FLOAT_2):(s.rectAreaLTC1=Vt.LTC_HALF_1,s.rectAreaLTC2=Vt.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=g,s.ambient[2]=x;const W=s.hash;(W.sunLength!==S||W.directionalLength!==M||W.pointLength!==y||W.spotLength!==C||W.rectAreaLength!==I||W.hemiLength!==N||W.numSunShadows!==T||W.numDirectionalShadows!==P||W.numPointShadows!==O||W.numSpotShadows!==E||W.numSpotMaps!==D||W.numLightProbes!==H)&&(s.sun.length=S,s.directional.length=M,s.spot.length=C,s.rectArea.length=I,s.point.length=y,s.hemi.length=N,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=b,s.sunShadowCascade.length=b,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.directionalShadowMatrix.length=P,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=E,s.spotShadowMap.length=E,s.spotLightMatrix.length=E+D-G,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=H,W.sunLength=S,W.directionalLength=M,W.pointLength=y,W.spotLength=C,W.rectAreaLength=I,W.hemiLength=N,W.numSunShadows=T,W.numDirectionalShadows=P,W.numPointShadows=O,W.numSpotShadows=E,W.numSpotMaps=D,W.numLightProbes=H,s.version=zC++)}function p(m,_){let g=0,x=0,S=0,T=0,b=0,M=0;const y=_.matrixWorldInverse;for(let C=0,I=m.length;C<I;C++){const N=m[C];if(N.isSunLight){const P=s.sun[g];P.direction.setFromMatrixPosition(N.matrixWorld),P.direction.transformDirection(y),g++}else if(N.isDirectionalLight){const P=s.directional[x];P.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(y),x++}else if(N.isSpotLight){const P=s.spot[T];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),P.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),P.direction.sub(l),P.direction.transformDirection(y),T++}else if(N.isRectAreaLight){const P=s.rectArea[b];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),h.identity(),c.copy(N.matrixWorld),c.premultiply(y),h.extractRotation(c),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),P.halfWidth.applyMatrix4(h),P.halfHeight.applyMatrix4(h),b++}else if(N.isPointLight){const P=s.point[S];P.position.setFromMatrixPosition(N.matrixWorld),P.position.applyMatrix4(y),S++}else if(N.isHemisphereLight){const P=s.hemi[M];P.direction.setFromMatrixPosition(N.matrixWorld),P.direction.transformDirection(y),M++}}}return{setup:d,setupView:p,state:s}}function hS(o){const t=new BC(o),i=[],s=[],l=[];function c(g){_.camera=g,i.length=0,s.length=0,l.length=0}function h(g){g.isLightProbeGrid?l.push(g):i.push(g)}function d(g){s.push(g)}function p(){t.setup(i),l.sort((g,x)=>g.priority-x.priority||g.id-x.id)}function m(g){t.setupView(i,g)}const _={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:c,state:_,setupLights:p,setupLightsView:m,pushLight:h,pushShadow:d}}function HC(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new hS(o),t.set(l,[d])):c>=h.length?(d=new hS(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}const GC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VC=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,XC=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],kC=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],dS=new ze,Nl=new $,yp=new $;function WC(o,t,i){let s=new Xl;const l=new Jt,c=new Jt,h=new ln,d=new $b,p=new tA,m={},_=i.maxTextureSize,g={[sr]:oi,[oi]:sr,[Fa]:Fa},x=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:GC,fragmentShader:VC}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const T=new $i;T.setAttribute("position",new Rs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new Jn(T,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gc;let y=this.type;this.render=function(O,E,D){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;this.type===FT&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gc);const G=o.getRenderTarget(),H=o.getActiveCubeFace(),W=o.getActiveMipmapLevel(),J=o.state;J.setBlending(ar),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const ft=y!==this.type;ft&&E.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(tt=>tt.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,tt=O.length;F<tt;F++){const Y=O[F],k=Y.shadow;if(k===void 0){ue("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const at=k.getFrameExtents();l.multiply(at),c.copy(k.mapSize),(l.x>_||l.y>_)&&(l.x>_&&(c.x=Math.floor(_/at.x),l.x=c.x*at.x,k.mapSize.x=c.x),l.y>_&&(c.y=Math.floor(_/at.y),l.y=c.y*at.y,k.mapSize.y=c.y));const nt=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=nt,k.map===null||ft===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ol){if(Y.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new ui(l.x,l.y,{format:rr,type:li,minFilter:ri,magFilter:ri,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new So(l.x,l.y,Ki),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=ws,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Gn,k.map.depthTexture.magFilter=Gn}else Y.isPointLight?(k.map=new Gm(l.x),k.map.depthTexture=new eM(l.x,ma)):(k.map=new ui(l.x,l.y),k.map.depthTexture=new So(l.x,l.y,ma)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=ws,this.type===Gc?(k.map.depthTexture.compareFunction=nt?kS:XS,k.map.depthTexture.minFilter=ri,k.map.depthTexture.magFilter=ri):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Gn,k.map.depthTexture.magFilter=Gn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==l.x||k.map.height!==l.y)&&k.map.setSize(l.x,l.y);const ut=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,D);const xt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:D.layers;for(let Xt=0;Xt<ut;Xt++){const ee=k.getCamera(Xt);if(Y.isPointLight){const U=k.camera,et=k.matrix,Mt=Y.distance||U.far;Mt!==U.far&&(U.far=Mt,U.updateProjectionMatrix()),Nl.setFromMatrixPosition(Y.matrixWorld),U.position.copy(Nl),yp.copy(U.position),yp.add(XC[Xt]),U.up.copy(kC[Xt]),U.lookAt(yp),U.updateMatrixWorld(),et.makeTranslation(-Nl.x,-Nl.y,-Nl.z),dS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),k._frustum.setFromProjectionMatrix(dS,U.coordinateSystem,U.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Xt),o.clear();else{Xt===0&&(o.setRenderTarget(k.map),o.clear());const U=k.getViewport(Xt);h.set(c.x*U.x,c.y*U.y,c.x*U.z,c.y*U.w),J.viewport(h)}s=k.getFrustum(Xt),N(E,D,ee,Y,xt,this.type)}k.isPointLightShadow!==!0&&this.type===Ol&&C(k,D),k.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(G,H,W)};function C(O,E){const D=t.update(b);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,S.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),O.mapPass===null?O.mapPass=new ui(l.x,l.y,{format:rr,type:li}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),x.uniforms.shadow_pass.value=O.map.depthTexture,x.uniforms.resolution.value.set(O.map.width,O.map.height),x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(E,null,D,x,b,null),S.uniforms.shadow_pass.value=O.mapPass.texture,S.uniforms.resolution.value.set(O.map.width,O.map.height),S.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(E,null,D,S,b,null)}function I(O,E,D,G){let H=null;const W=D.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(W!==void 0)H=W;else if(H=D.isPointLight===!0?p:d,o.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const J=H.uuid,ft=E.uuid;let F=m[J];F===void 0&&(F={},m[J]=F);let tt=F[ft];tt===void 0&&(tt=H.clone(),F[ft]=tt,E.addEventListener("dispose",P)),H=tt}if(H.visible=E.visible,H.wireframe=E.wireframe,G===Ol?H.side=E.shadowSide!==null?E.shadowSide:E.side:H.side=E.shadowSide!==null?E.shadowSide:g[E.side],H.alphaMap=E.alphaMap,H.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,H.map=E.map,H.clipShadows=E.clipShadows,H.clippingPlanes=E.clippingPlanes,H.clipIntersection=E.clipIntersection,H.displacementMap=E.displacementMap,H.displacementScale=E.displacementScale,H.displacementBias=E.displacementBias,H.wireframeLinewidth=E.wireframeLinewidth,H.linewidth=E.linewidth,D.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const J=o.properties.get(H);J.light=D}return H}function N(O,E,D,G,H,W){if(O.visible===!1)return;if(O.layers.test(H)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&W===Ol)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,O.matrixWorld);const F=t.update(O),tt=O.material;if(Array.isArray(tt)){const Y=F.groups;for(let k=0,at=Y.length;k<at;k++){const nt=Y[k],ut=tt[nt.materialIndex];if(ut&&ut.visible){const xt=I(O,ut,G,W);O.onBeforeShadow(o,O,E,D,F,xt,nt),o.renderBufferDirect(D,null,F,xt,O,nt),O.onAfterShadow(o,O,E,D,F,xt,nt)}}}else if(tt.visible){const Y=I(O,tt,G,W);O.onBeforeShadow(o,O,E,D,F,Y,null),o.renderBufferDirect(D,null,F,Y,O,null),O.onAfterShadow(o,O,E,D,F,Y,null)}}const ft=O.children;for(let F=0,tt=ft.length;F<tt;F++)N(ft[F],E,D,G,H,W)}function P(O){O.target.removeEventListener("dispose",P);for(const D in m){const G=m[D],H=O.target.uuid;H in G&&(G[H].dispose(),delete G[H])}}}function YC(o,t){function i(){let B=!1;const mt=new ln;let pt=null;const Ut=new ln(0,0,0,0);return{setMask:function(Rt){pt!==Rt&&!B&&(o.colorMask(Rt,Rt,Rt,Rt),pt=Rt)},setLocked:function(Rt){B=Rt},setClear:function(Rt,Lt,Kt,te,bt){bt===!0&&(Rt*=te,Lt*=te,Kt*=te),mt.set(Rt,Lt,Kt,te),Ut.equals(mt)===!1&&(o.clearColor(Rt,Lt,Kt,te),Ut.copy(mt))},reset:function(){B=!1,pt=null,Ut.set(-1,0,0,0)}}}function s(){let B=!1,mt=!1,pt=null,Ut=null,Rt=null;return{setReversed:function(Lt){if(mt!==Lt){const Kt=t.get("EXT_clip_control");Lt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),mt=Lt;const te=Rt;Rt=null,this.setClear(te)}},getReversed:function(){return mt},setTest:function(Lt){Lt?Tt(o.DEPTH_TEST):Ht(o.DEPTH_TEST)},setMask:function(Lt){pt!==Lt&&!B&&(o.depthMask(Lt),pt=Lt)},setFunc:function(Lt){if(mt&&(Lt=vb[Lt]),Ut!==Lt){switch(Lt){case Dp:o.depthFunc(o.NEVER);break;case Np:o.depthFunc(o.ALWAYS);break;case Up:o.depthFunc(o.LESS);break;case Fl:o.depthFunc(o.LEQUAL);break;case Lp:o.depthFunc(o.EQUAL);break;case Op:o.depthFunc(o.GEQUAL);break;case Pp:o.depthFunc(o.GREATER);break;case Ip:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Ut=Lt}},setLocked:function(Lt){B=Lt},setClear:function(Lt){Rt!==Lt&&(Rt=Lt,mt&&(Lt=1-Lt),o.clearDepth(Lt))},reset:function(){B=!1,pt=null,Ut=null,Rt=null,mt=!1}}}function l(){let B=!1,mt=null,pt=null,Ut=null,Rt=null,Lt=null,Kt=null,te=null,bt=null;return{setTest:function(Wt){B||(Wt?Tt(o.STENCIL_TEST):Ht(o.STENCIL_TEST))},setMask:function(Wt){mt!==Wt&&!B&&(o.stencilMask(Wt),mt=Wt)},setFunc:function(Wt,he,Bt){(pt!==Wt||Ut!==he||Rt!==Bt)&&(o.stencilFunc(Wt,he,Bt),pt=Wt,Ut=he,Rt=Bt)},setOp:function(Wt,he,Bt){(Lt!==Wt||Kt!==he||te!==Bt)&&(o.stencilOp(Wt,he,Bt),Lt=Wt,Kt=he,te=Bt)},setLocked:function(Wt){B=Wt},setClear:function(Wt){bt!==Wt&&(o.clearStencil(Wt),bt=Wt)},reset:function(){B=!1,mt=null,pt=null,Ut=null,Rt=null,Lt=null,Kt=null,te=null,bt=null}}}const c=new i,h=new s,d=new l;let p={};const m=new WeakMap;let _={},g={},x={},S=new WeakMap,T=[],b=null,M=!1,y=null,C=null,I=null,N=null,P=null,O=null,E=null,D=new le(0,0,0),G=0,H=!1,W=null,J=null,ft=null,F=null,tt=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,at=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(nt)[1]),k=at>=1):nt.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),k=at>=2);let ut=null,xt={};const Xt=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),U=new ln().fromArray(Xt),et=new ln().fromArray(ee);function Mt(B,mt,pt,Ut){const Rt=new Uint8Array(4),Lt=o.createTexture();o.bindTexture(B,Lt),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<pt;Kt++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(mt,0,o.RGBA,1,1,Ut,0,o.RGBA,o.UNSIGNED_BYTE,Rt):o.texImage2D(mt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Rt);return Lt}const Et={};Et[o.TEXTURE_2D]=Mt(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=Mt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=Mt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=Mt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),Tt(o.DEPTH_TEST),h.setFunc(Fl),Ne(!1),ie(hx),Tt(o.CULL_FACE),tn(ar);function Tt(B){_[B]!==!0&&(o.enable(B),_[B]=!0)}function Ht(B){_[B]!==!1&&(o.disable(B),_[B]=!1)}function ne(B,mt){return x[B]!==mt?(o.bindFramebuffer(B,mt),x[B]=mt,B===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=mt),B===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=mt),!0):!1}function yt(B,mt){let pt=T,Ut=!1;if(B){pt=S.get(mt),pt===void 0&&(pt=[],S.set(mt,pt));const Rt=B.textures;if(pt.length!==Rt.length||pt[0]!==o.COLOR_ATTACHMENT0){for(let Lt=0,Kt=Rt.length;Lt<Kt;Lt++)pt[Lt]=o.COLOR_ATTACHMENT0+Lt;pt.length=Rt.length,Ut=!0}}else pt[0]!==o.BACK&&(pt[0]=o.BACK,Ut=!0);Ut&&o.drawBuffers(pt)}function Gt(B){return b!==B?(o.useProgram(B),b=B,!0):!1}const Me={[po]:o.FUNC_ADD,[HT]:o.FUNC_SUBTRACT,[GT]:o.FUNC_REVERSE_SUBTRACT};Me[VT]=o.MIN,Me[XT]=o.MAX;const _e={[kT]:o.ZERO,[WT]:o.ONE,[YT]:o.SRC_COLOR,[LS]:o.SRC_ALPHA,[JT]:o.SRC_ALPHA_SATURATE,[KT]:o.DST_COLOR,[ZT]:o.DST_ALPHA,[qT]:o.ONE_MINUS_SRC_COLOR,[OS]:o.ONE_MINUS_SRC_ALPHA,[QT]:o.ONE_MINUS_DST_COLOR,[jT]:o.ONE_MINUS_DST_ALPHA,[$T]:o.CONSTANT_COLOR,[tb]:o.ONE_MINUS_CONSTANT_COLOR,[eb]:o.CONSTANT_ALPHA,[nb]:o.ONE_MINUS_CONSTANT_ALPHA};function tn(B,mt,pt,Ut,Rt,Lt,Kt,te,bt,Wt){if(B===ar){M===!0&&(Ht(o.BLEND),M=!1);return}if(M===!1&&(Tt(o.BLEND),M=!0),B!==BT){if(B!==y||Wt!==H){if((C!==po||P!==po)&&(o.blendEquation(o.FUNC_ADD),C=po,P=po),Wt)switch(B){case zl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tf:o.blendFunc(o.ONE,o.ONE);break;case dx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case px:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:Pe("WebGLState: Invalid blending: ",B);break}else switch(B){case zl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tf:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case dx:Pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case px:Pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Pe("WebGLState: Invalid blending: ",B);break}I=null,N=null,O=null,E=null,D.set(0,0,0),G=0,y=B,H=Wt}return}Rt=Rt||mt,Lt=Lt||pt,Kt=Kt||Ut,(mt!==C||Rt!==P)&&(o.blendEquationSeparate(Me[mt],Me[Rt]),C=mt,P=Rt),(pt!==I||Ut!==N||Lt!==O||Kt!==E)&&(o.blendFuncSeparate(_e[pt],_e[Ut],_e[Lt],_e[Kt]),I=pt,N=Ut,O=Lt,E=Kt),(te.equals(D)===!1||bt!==G)&&(o.blendColor(te.r,te.g,te.b,bt),D.copy(te),G=bt),y=B,H=!1}function Fe(B,mt){B.side===Fa?Ht(o.CULL_FACE):Tt(o.CULL_FACE);let pt=B.side===oi;mt&&(pt=!pt),Ne(pt),B.blending===zl&&B.transparent===!1?tn(ar):tn(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),c.setMask(B.colorWrite);const Ut=B.stencilWrite;d.setTest(Ut),Ut&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),en(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Tt(o.SAMPLE_ALPHA_TO_COVERAGE):Ht(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ne(B){W!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),W=B)}function ie(B){B!==IT?(Tt(o.CULL_FACE),B!==J&&(B===hx?o.cullFace(o.BACK):B===zT?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ht(o.CULL_FACE),J=B}function hn(B){B!==ft&&(k&&o.lineWidth(B),ft=B)}function en(B,mt,pt){B?(Tt(o.POLYGON_OFFSET_FILL),(F!==mt||tt!==pt)&&(F=mt,tt=pt,h.getReversed()&&(mt=-mt,pt=-pt),o.polygonOffset(mt,pt))):Ht(o.POLYGON_OFFSET_FILL)}function dn(B){B?Tt(o.SCISSOR_TEST):Ht(o.SCISSOR_TEST)}function Un(B){B===void 0&&(B=o.TEXTURE0+Y-1),ut!==B&&(o.activeTexture(B),ut=B)}function Ln(B,mt,pt){pt===void 0&&(ut===null?pt=o.TEXTURE0+Y-1:pt=ut);let Ut=xt[pt];Ut===void 0&&(Ut={type:void 0,texture:void 0},xt[pt]=Ut),(Ut.type!==B||Ut.texture!==mt)&&(ut!==pt&&(o.activeTexture(pt),ut=pt),o.bindTexture(B,mt||Et[B]),Ut.type=B,Ut.texture=mt)}function q(){const B=xt[ut];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Vn(){try{o.compressedTexImage2D(...arguments)}catch(B){Pe("WebGLState:",B)}}function Ge(){try{o.compressedTexImage3D(...arguments)}catch(B){Pe("WebGLState:",B)}}function Ye(){try{o.texSubImage2D(...arguments)}catch(B){Pe("WebGLState:",B)}}function It(){try{o.texSubImage3D(...arguments)}catch(B){Pe("WebGLState:",B)}}function qe(){try{o.compressedTexSubImage2D(...arguments)}catch(B){Pe("WebGLState:",B)}}function $t(){try{o.compressedTexSubImage3D(...arguments)}catch(B){Pe("WebGLState:",B)}}function re(){try{o.texStorage2D(...arguments)}catch(B){Pe("WebGLState:",B)}}function L(){try{o.texStorage3D(...arguments)}catch(B){Pe("WebGLState:",B)}}function A(){try{o.texImage2D(...arguments)}catch(B){Pe("WebGLState:",B)}}function st(){try{o.texImage3D(...arguments)}catch(B){Pe("WebGLState:",B)}}function At(B){return g[B]!==void 0?g[B]:o.getParameter(B)}function St(B,mt){g[B]!==mt&&(o.pixelStorei(B,mt),g[B]=mt)}function Dt(B){U.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),U.copy(B))}function Ot(B){et.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),et.copy(B))}function dt(B,mt){let pt=m.get(mt);pt===void 0&&(pt=new WeakMap,m.set(mt,pt));let Ut=pt.get(B);Ut===void 0&&(Ut=o.getUniformBlockIndex(mt,B.name),o.uniformBlockBinding(mt,Ut,Ut),pt.set(B,Ut))}function gt(B,mt,pt){const Rt=m.get(mt).get(B);p[Rt]!==pt&&(o.bindBufferBase(o.UNIFORM_BUFFER,Rt,pt),p[Rt]=pt)}function Nt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),_={},g={},ut=null,xt={},x={},p={},S=new WeakMap,T=[],b=null,M=!1,y=null,C=null,I=null,N=null,P=null,O=null,E=null,D=new le(0,0,0),G=0,H=!1,W=null,J=null,ft=null,F=null,tt=null,U.set(0,0,o.canvas.width,o.canvas.height),et.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:Tt,disable:Ht,bindFramebuffer:ne,drawBuffers:yt,useProgram:Gt,setBlending:tn,setMaterial:Fe,setFlipSided:Ne,setCullFace:ie,setLineWidth:hn,setPolygonOffset:en,setScissorTest:dn,activeTexture:Un,bindTexture:Ln,unbindTexture:q,compressedTexImage2D:Vn,compressedTexImage3D:Ge,texImage2D:A,texImage3D:st,pixelStorei:St,getParameter:At,updateUBOMapping:dt,uniformBlockBinding:gt,texStorage2D:re,texStorage3D:L,texSubImage2D:Ye,texSubImage3D:It,compressedTexSubImage2D:qe,compressedTexSubImage3D:$t,scissor:Dt,viewport:Ot,reset:Nt}}function qC(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Jt,_=new WeakMap,g=new Set;let x;const S=new WeakMap,T=new Set,b=new FinalizationRegistry(L=>T.delete(L));let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,A){return M?new OffscreenCanvas(L,A):rf("canvas")}function C(L,A,st){let At=1;const St=re(L);if((St.width>st||St.height>st)&&(At=st/Math.max(St.width,St.height)),At<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Dt=Math.floor(At*St.width),Ot=Math.floor(At*St.height);x===void 0&&(x=y(Dt,Ot));const dt=A?y(Dt,Ot):x;return dt.width=Dt,dt.height=Ot,dt.getContext("2d").drawImage(L,0,0,Dt,Ot),ue("WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+Dt+"x"+Ot+")."),dt}else return"data"in L&&ue("WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function I(L){return L.generateMipmaps}function N(L){o.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(L,A,st,At,St,Dt=!1){if(L!==null){if(o[L]!==void 0)return o[L];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ot;At&&(Ot=t.get("EXT_texture_norm16"),Ot||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===o.RED&&(st===o.FLOAT&&(dt=o.R32F),st===o.HALF_FLOAT&&(dt=o.R16F),st===o.UNSIGNED_BYTE&&(dt=o.R8),st===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.R16_EXT),st===o.SHORT&&Ot&&(dt=Ot.R16_SNORM_EXT)),A===o.RED_INTEGER&&(st===o.UNSIGNED_BYTE&&(dt=o.R8UI),st===o.UNSIGNED_SHORT&&(dt=o.R16UI),st===o.UNSIGNED_INT&&(dt=o.R32UI),st===o.BYTE&&(dt=o.R8I),st===o.SHORT&&(dt=o.R16I),st===o.INT&&(dt=o.R32I)),A===o.RG&&(st===o.FLOAT&&(dt=o.RG32F),st===o.HALF_FLOAT&&(dt=o.RG16F),st===o.UNSIGNED_BYTE&&(dt=o.RG8),st===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RG16_EXT),st===o.SHORT&&Ot&&(dt=Ot.RG16_SNORM_EXT)),A===o.RG_INTEGER&&(st===o.UNSIGNED_BYTE&&(dt=o.RG8UI),st===o.UNSIGNED_SHORT&&(dt=o.RG16UI),st===o.UNSIGNED_INT&&(dt=o.RG32UI),st===o.BYTE&&(dt=o.RG8I),st===o.SHORT&&(dt=o.RG16I),st===o.INT&&(dt=o.RG32I)),A===o.RGB_INTEGER&&(st===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),st===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),st===o.UNSIGNED_INT&&(dt=o.RGB32UI),st===o.BYTE&&(dt=o.RGB8I),st===o.SHORT&&(dt=o.RGB16I),st===o.INT&&(dt=o.RGB32I)),A===o.RGBA_INTEGER&&(st===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),st===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),st===o.UNSIGNED_INT&&(dt=o.RGBA32UI),st===o.BYTE&&(dt=o.RGBA8I),st===o.SHORT&&(dt=o.RGBA16I),st===o.INT&&(dt=o.RGBA32I)),A===o.RGB&&(st===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGB16_EXT),st===o.SHORT&&Ot&&(dt=Ot.RGB16_SNORM_EXT),st===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),st===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),A===o.RGBA){const gt=Dt?sf:Re.getTransfer(St);st===o.FLOAT&&(dt=o.RGBA32F),st===o.HALF_FLOAT&&(dt=o.RGBA16F),st===o.UNSIGNED_BYTE&&(dt=gt===He?o.SRGB8_ALPHA8:o.RGBA8),st===o.UNSIGNED_SHORT&&Ot&&(dt=Ot.RGBA16_EXT),st===o.SHORT&&Ot&&(dt=Ot.RGBA16_SNORM_EXT),st===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),st===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function E(L,A){let st;return L?A===null||A===ma||A===xo?st=o.DEPTH24_STENCIL8:A===Ki?st=o.DEPTH32F_STENCIL8:A===Hl&&(st=o.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ma||A===xo?st=o.DEPTH_COMPONENT24:A===Ki?st=o.DEPTH_COMPONENT32F:A===Hl&&(st=o.DEPTH_COMPONENT16),st}function D(L,A){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Gn&&L.minFilter!==ri?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function G(L){const A=new WeakRef(L);s.get(L).__ref=A,T.add(A),b.register(L,A,A)}function H(L){const A=s.get(L).__ref;A!==void 0&&(T.delete(A),b.unregister(A))}function W(L){ft(L.target)}function J(L){F(L.target)}function ft(L){L.removeEventListener("dispose",W),H(L),Y(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&g.delete(L)}function F(L){L.removeEventListener("dispose",J),H(L),at(L)}function tt(){for(const L of T){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?F(A):ft(A))}T.clear(),g.clear()}function Y(L){const A=s.get(L);if(A.__webglInit===void 0)return;const st=L.source,At=S.get(st);if(At){const St=At[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&k(L),Object.keys(At).length===0&&S.delete(st)}s.remove(L)}function k(L){const A=s.get(L);o.deleteTexture(A.__webglTexture);const st=L.source,At=S.get(st);delete At[A.__cacheKey],h.memory.textures--}function at(L){const A=s.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const st=L.depthTexture;if(st&&st.renderTarget===L&&ft(st),L.isWebGLCubeRenderTarget)for(let St=0;St<6;St++){if(Array.isArray(A.__webglFramebuffer[St]))for(let Dt=0;Dt<A.__webglFramebuffer[St].length;Dt++)o.deleteFramebuffer(A.__webglFramebuffer[St][Dt]);else o.deleteFramebuffer(A.__webglFramebuffer[St]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[St])}else{if(Array.isArray(A.__webglFramebuffer))for(let St=0;St<A.__webglFramebuffer.length;St++)o.deleteFramebuffer(A.__webglFramebuffer[St]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let St=0;St<A.__webglColorRenderbuffer.length;St++)A.__webglColorRenderbuffer[St]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[St]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const At=L.textures;for(let St=0,Dt=At.length;St<Dt;St++){const Ot=s.get(At[St]);Ot.__webglTexture&&(o.deleteTexture(Ot.__webglTexture),h.memory.textures--),s.remove(At[St])}s.remove(L)}let nt=0;function ut(){nt=0}function xt(){return nt}function Xt(L){nt=L}function ee(){const L=nt;return L>=l.maxTextures&&ue("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+l.maxTextures),nt+=1,L}function U(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function et(L,A){const st=s.get(L);if(L.isVideoTexture&&qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&st.__version!==L.version){const At=L.image;if(At===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(st,L,A);return}}else L.isExternalTexture&&(st.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,st.__webglTexture,o.TEXTURE0+A)}function Mt(L,A){const st=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){Fe(st,L,A);return}else L.isExternalTexture&&(st.__webglTexture=L.sourceTexture?L.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,st.__webglTexture,o.TEXTURE0+A)}function Et(L,A){const st=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&st.__version!==L.version){Fe(st,L,A);return}i.bindTexture(o.TEXTURE_3D,st.__webglTexture,o.TEXTURE0+A)}function Tt(L,A){const st=s.get(L);if(L.version>0&&st.__version!==L.version){Ne(st,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture,o.TEXTURE0+A)}const Ht={[zp]:o.REPEAT,[Ba]:o.CLAMP_TO_EDGE,[Fp]:o.MIRRORED_REPEAT},ne={[Gn]:o.NEAREST,[sb]:o.NEAREST_MIPMAP_NEAREST,[dc]:o.NEAREST_MIPMAP_LINEAR,[ri]:o.LINEAR,[Kd]:o.LINEAR_MIPMAP_NEAREST,[bs]:o.LINEAR_MIPMAP_LINEAR},yt={[ub]:o.NEVER,[WS]:o.ALWAYS,[cb]:o.LESS,[XS]:o.LEQUAL,[fb]:o.EQUAL,[kS]:o.GEQUAL,[hb]:o.GREATER,[db]:o.NOTEQUAL};function Gt(L,A){if(A.type===Ki&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ri||A.magFilter===Kd||A.magFilter===dc||A.magFilter===bs||A.minFilter===ri||A.minFilter===Kd||A.minFilter===dc||A.minFilter===bs)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Ht[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Ht[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Ht[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,ne[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,ne[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,yt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Gn||A.minFilter!==dc&&A.minFilter!==bs||A.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const st=t.get("EXT_texture_filter_anisotropic");o.texParameterf(L,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function Me(L,A){let st=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",W),G(A));const At=A.source;let St=S.get(At);St===void 0&&(St={},S.set(At,St));const Dt=U(A);if(Dt!==L.__cacheKey){St[Dt]===void 0&&(St[Dt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,st=!0),St[Dt].usedTimes++;const Ot=St[L.__cacheKey];Ot!==void 0&&(St[L.__cacheKey].usedTimes--,Ot.usedTimes===0&&k(A)),L.__cacheKey=Dt,L.__webglTexture=St[Dt].texture}return st}function _e(L,A,st){return Math.floor(Math.floor(L/st)/A)}function tn(L,A,st,At){const Dt=L.updateRanges;if(Dt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,A.width,A.height,st,At,A.data);else{Dt.sort((B,mt)=>B.start-mt.start);let Ot=0;for(let B=1;B<Dt.length;B++){const mt=Dt[Ot],pt=Dt[B],Ut=mt.start+mt.count,Rt=_e(pt.start,A.width,4),Lt=_e(mt.start,A.width,4);pt.start<=Ut+1&&Rt===Lt&&_e(pt.start+pt.count-1,A.width,4)===Rt?mt.count=Math.max(mt.count,pt.start+pt.count-mt.start):(++Ot,Dt[Ot]=pt)}Dt.length=Ot+1;const dt=i.getParameter(o.UNPACK_ROW_LENGTH),gt=i.getParameter(o.UNPACK_SKIP_PIXELS),Nt=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,A.width);for(let B=0,mt=Dt.length;B<mt;B++){const pt=Dt[B],Ut=Math.floor(pt.start/4),Rt=Math.ceil(pt.count/4),Lt=Ut%A.width,Kt=Math.floor(Ut/A.width),te=Rt,bt=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Kt),i.texSubImage2D(o.TEXTURE_2D,0,Lt,Kt,te,bt,st,At,A.data)}L.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,dt),i.pixelStorei(o.UNPACK_SKIP_PIXELS,gt),i.pixelStorei(o.UNPACK_SKIP_ROWS,Nt)}}function Fe(L,A,st){let At=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(At=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(At=o.TEXTURE_3D);const St=Me(L,A),Dt=A.source;i.bindTexture(At,L.__webglTexture,o.TEXTURE0+st);const Ot=s.get(Dt);if(Dt.version!==Ot.__version||St===!0){if(i.activeTexture(o.TEXTURE0+st),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const bt=Re.getPrimaries(Re.workingColorSpace),Wt=A.colorSpace===Es?null:Re.getPrimaries(A.colorSpace),he=A.colorSpace===Es||bt===Wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment);let gt=C(A.image,!1,l.maxTextureSize);gt=$t(A,gt);const Nt=c.convert(A.format,A.colorSpace),B=c.convert(A.type);let mt=O(A.internalFormat,Nt,B,A.normalized,A.colorSpace,A.isVideoTexture);Gt(At,A);let pt;const Ut=A.mipmaps,Rt=A.isVideoTexture!==!0,Lt=Ot.__version===void 0||St===!0,Kt=Dt.dataReady,te=D(A,gt);if(A.isDepthTexture)mt=E(A.format===As,A.type),Lt&&(Rt?i.texStorage2D(o.TEXTURE_2D,1,mt,gt.width,gt.height):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Nt,B,null));else if(A.isDataTexture)if(Ut.length>0){Rt&&Lt&&i.texStorage2D(o.TEXTURE_2D,te,mt,Ut[0].width,Ut[0].height);for(let bt=0,Wt=Ut.length;bt<Wt;bt++)pt=Ut[bt],Rt?Kt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,pt.width,pt.height,Nt,B,pt.data):i.texImage2D(o.TEXTURE_2D,bt,mt,pt.width,pt.height,0,Nt,B,pt.data);A.generateMipmaps=!1}else Rt?(Lt&&i.texStorage2D(o.TEXTURE_2D,te,mt,gt.width,gt.height),Kt&&tn(A,gt,Nt,B)):i.texImage2D(o.TEXTURE_2D,0,mt,gt.width,gt.height,0,Nt,B,gt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Rt&&Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,Ut[0].width,Ut[0].height,gt.depth);for(let bt=0,Wt=Ut.length;bt<Wt;bt++)if(pt=Ut[bt],A.format!==pa)if(Nt!==null)if(Rt){if(Kt)if(A.layerUpdates.size>0){const he=Yx(pt.width,pt.height,A.format,A.type);for(const Bt of A.layerUpdates){const Ue=pt.data.subarray(Bt*he/pt.data.BYTES_PER_ELEMENT,(Bt+1)*he/pt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,Bt,pt.width,pt.height,1,Nt,Ue)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Nt,pt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,bt,mt,pt.width,pt.height,gt.depth,0,pt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Kt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,bt,0,0,0,pt.width,pt.height,gt.depth,Nt,B,pt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,bt,mt,pt.width,pt.height,gt.depth,0,Nt,B,pt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Rt&&Lt&&i.texStorage2D(o.TEXTURE_2D,te,mt,Ut[0].width,Ut[0].height);for(let bt=0,Wt=Ut.length;bt<Wt;bt++)pt=Ut[bt],A.format!==pa?Nt!==null?Rt?Kt&&i.compressedTexSubImage2D(o.TEXTURE_2D,bt,0,0,pt.width,pt.height,Nt,pt.data):i.compressedTexImage2D(o.TEXTURE_2D,bt,mt,pt.width,pt.height,0,pt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Kt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,pt.width,pt.height,Nt,B,pt.data):i.texImage2D(o.TEXTURE_2D,bt,mt,pt.width,pt.height,0,Nt,B,pt.data)}else if(A.isDataArrayTexture)if(Rt){if(Lt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,te,mt,gt.width,gt.height,gt.depth),Kt)if(A.layerUpdates.size>0){const bt=Yx(gt.width,gt.height,A.format,A.type);for(const Wt of A.layerUpdates){const he=gt.data.subarray(Wt*bt/gt.data.BYTES_PER_ELEMENT,(Wt+1)*bt/gt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Wt,gt.width,gt.height,1,Nt,B,he)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Nt,B,gt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,mt,gt.width,gt.height,gt.depth,0,Nt,B,gt.data);else if(A.isData3DTexture)Rt?(Lt&&i.texStorage3D(o.TEXTURE_3D,te,mt,gt.width,gt.height,gt.depth),Kt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Nt,B,gt.data)):i.texImage3D(o.TEXTURE_3D,0,mt,gt.width,gt.height,gt.depth,0,Nt,B,gt.data);else if(A.isFramebufferTexture){if(Lt)if(Rt)i.texStorage2D(o.TEXTURE_2D,te,mt,gt.width,gt.height);else{let bt=gt.width,Wt=gt.height;for(let he=0;he<te;he++)i.texImage2D(o.TEXTURE_2D,he,mt,bt,Wt,0,Nt,B,null),bt>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in o){const bt=o.canvas;if(bt.hasAttribute("layoutsubtree")||bt.setAttribute("layoutsubtree","true"),gt.parentNode!==bt){bt.appendChild(gt),g.add(A),bt.onpaint=Wt=>{const he=Wt.changedElements;for(const Bt of g)he.includes(Bt.image)&&(Bt.needsUpdate=!0)},bt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,gt);else{const he=o.RGBA,Bt=o.RGBA,Ue=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,he,Bt,Ue,gt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(Rt&&Lt){const bt=re(Ut[0]);i.texStorage2D(o.TEXTURE_2D,te,mt,bt.width,bt.height)}for(let bt=0,Wt=Ut.length;bt<Wt;bt++)pt=Ut[bt],Rt?Kt&&i.texSubImage2D(o.TEXTURE_2D,bt,0,0,Nt,B,pt):i.texImage2D(o.TEXTURE_2D,bt,mt,Nt,B,pt);A.generateMipmaps=!1}else if(Rt){if(Lt){const bt=re(gt);i.texStorage2D(o.TEXTURE_2D,te,mt,bt.width,bt.height)}Kt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Nt,B,gt)}else i.texImage2D(o.TEXTURE_2D,0,mt,Nt,B,gt);I(A)&&A.mipmapsAutoUpdate===!0&&N(At),Ot.__version=Dt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Ne(L,A,st){if(A.image.length!==6)return;const At=Me(L,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+st);const Dt=s.get(St);if(St.version!==Dt.__version||At===!0){i.activeTexture(o.TEXTURE0+st);const Ot=Re.getPrimaries(Re.workingColorSpace),dt=A.colorSpace===Es?null:Re.getPrimaries(A.colorSpace),gt=A.colorSpace===Es||Ot===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const Nt=A.isCompressedTexture||A.image[0].isCompressedTexture,B=A.image[0]&&A.image[0].isDataTexture,mt=[];for(let Bt=0;Bt<6;Bt++)!Nt&&!B?mt[Bt]=C(A.image[Bt],!0,l.maxCubemapSize):mt[Bt]=B?A.image[Bt].image:A.image[Bt],mt[Bt]=$t(A,mt[Bt]);const pt=mt[0],Ut=c.convert(A.format,A.colorSpace),Rt=c.convert(A.type);let Lt=O(A.internalFormat,Ut,Rt,A.normalized,A.colorSpace);const Kt=A.isVideoTexture!==!0,te=Dt.__version===void 0||At===!0,bt=St.dataReady;let Wt=D(A,pt);Gt(o.TEXTURE_CUBE_MAP,A);let he;if(A.isDepthTexture){if(Lt=E(A.format===As,A.type),te)if(Kt)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Lt,pt.width,pt.height);else for(let Bt=0;Bt<6;Bt++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,pt.width,pt.height,0,Ut,Rt,null)}else if(Nt){Kt&&te&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Lt,pt.width,pt.height);for(let Bt=0;Bt<6;Bt++){he=mt[Bt].mipmaps;for(let Ue=0;Ue<he.length;Ue++){const an=he[Ue];A.format!==pa?Ut!==null?Kt?bt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,0,0,an.width,an.height,Ut,an.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,Lt,an.width,an.height,0,an.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,0,0,an.width,an.height,Ut,Rt,an.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue,Lt,an.width,an.height,0,Ut,Rt,an.data)}}}else{if(he=A.mipmaps,Kt&&te){he.length>0&&Wt++;const Bt=re(mt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Wt,Lt,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(B){Kt?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,mt[Bt].width,mt[Bt].height,Ut,Rt,mt[Bt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,mt[Bt].width,mt[Bt].height,0,Ut,Rt,mt[Bt].data);for(let Ue=0;Ue<he.length;Ue++){const ci=he[Ue].image[Bt].image;Kt?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,0,0,ci.width,ci.height,Ut,Rt,ci.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,Lt,ci.width,ci.height,0,Ut,Rt,ci.data)}}else{Kt?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Ut,Rt,mt[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Lt,Ut,Rt,mt[Bt]);for(let Ue=0;Ue<he.length;Ue++){const an=he[Ue];Kt?bt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,0,0,Ut,Rt,an.image[Bt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ue+1,Lt,Ut,Rt,an.image[Bt])}}}I(A)&&A.mipmapsAutoUpdate===!0&&N(o.TEXTURE_CUBE_MAP),Dt.__version=St.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ie(L,A,st,At,St,Dt){const Ot=c.convert(st.format,st.colorSpace),dt=c.convert(st.type),gt=O(st.internalFormat,Ot,dt,st.normalized,st.colorSpace),Nt=s.get(A),B=s.get(st);if(B.__renderTarget=A,!Nt.__hasExternalTextures){const mt=Math.max(1,A.width>>Dt),pt=Math.max(1,A.height>>Dt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,Dt,gt,mt,pt,A.depth,0,Ot,dt,null):i.texImage2D(St,Dt,gt,mt,pt,0,Ot,dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),It(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,At,St,B.__webglTexture,0,Ye(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,At,St,B.__webglTexture,Dt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function hn(L,A,st){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const At=A.depthTexture,St=At&&At.isDepthTexture?At.type:null,Dt=E(A.stencilBuffer,St),Ot=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;It(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(A),Dt,A.width,A.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(A),Dt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,L)}else{const At=A.textures;for(let St=0;St<At.length;St++){const Dt=At[St],Ot=c.convert(Dt.format,Dt.colorSpace),dt=c.convert(Dt.type),gt=O(Dt.internalFormat,Ot,dt,Dt.normalized,Dt.colorSpace);It(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ye(A),gt,A.width,A.height):st?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ye(A),gt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,gt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function en(L,A,st){const At=A.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const St=s.get(A.depthTexture);St.__renderTarget=A;const Dt=At?A.depthTexture.image[0]:A.depthTexture.image;(!St.__webglTexture||Dt.width!==A.width||Dt.height!==A.height)&&(Dt.width=A.width,Dt.height=A.height,A.depthTexture.needsUpdate=!0),At?Tt(A.depthTexture,0):et(A.depthTexture,0);const Ot=St.__webglTexture,dt=Ye(A),gt=At?o.TEXTURE_CUBE_MAP_POSITIVE_X+st:o.TEXTURE_2D,Nt=A.depthTexture.format===As?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(A.depthTexture.format===ws)It(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,gt,Ot,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,gt,Ot,0);else if(A.depthTexture.format===As)It(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Nt,gt,Ot,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Nt,gt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dn(L){const A=s.get(L),st=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const At=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),At){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,At.removeEventListener("dispose",St)};At.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=At}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(st)for(let At=0;At<6;At++)en(A.__webglFramebuffer[At],L,At);else L.texture.mipmaps.length>0?en(A.__webglFramebuffer[0],L,0):en(A.__webglFramebuffer,L,0);else if(st){A.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[At]),A.__webglDepthbuffer[At]===void 0)A.__webglDepthbuffer[At]=o.createRenderbuffer(),hn(A.__webglDepthbuffer[At],L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer[At];o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Dt)}}else if(L.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),hn(A.__webglDepthbuffer,L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Dt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,Dt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Un(L,A,st){const At=s.get(L);A!==void 0&&ie(At.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),st!==void 0&&dn(L)}function Ln(L){const A=L.texture,st=s.get(L),At=s.get(A);L.addEventListener("dispose",J),G(L);const St=L.textures,Dt=L.isWebGLCubeRenderTarget===!0,Ot=St.length>1;if(Ot||(At.__webglTexture===void 0&&(At.__webglTexture=o.createTexture()),At.__version=A.version,h.memory.textures++),Dt){st.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){st.__webglFramebuffer[dt]=[];for(let gt=0;gt<A.mipmaps.length;gt++)st.__webglFramebuffer[dt][gt]=o.createFramebuffer()}else st.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(A.mipmaps.length>0){st.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)st.__webglFramebuffer[dt]=o.createFramebuffer()}else st.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let dt=0,gt=St.length;dt<gt;dt++){const Nt=s.get(St[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=o.createTexture(),h.memory.textures++)}if(L.samples>0&&It(L)===!1){st.__webglMultisampledFramebuffer=o.createFramebuffer(),st.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let dt=0;dt<St.length;dt++){const gt=St[dt];st.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,st.__webglColorRenderbuffer[dt]);const Nt=c.convert(gt.format,gt.colorSpace),B=c.convert(gt.type),mt=O(gt.internalFormat,Nt,B,gt.normalized,gt.colorSpace,L.isXRRenderTarget===!0),pt=Ye(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,pt,mt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,st.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(st.__webglDepthRenderbuffer=o.createRenderbuffer(),hn(st.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(Dt){i.bindTexture(o.TEXTURE_CUBE_MAP,At.__webglTexture),Gt(o.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)ie(st.__webglFramebuffer[dt][gt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,gt);else ie(st.__webglFramebuffer[dt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);I(A)?N(o.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}else if(Ot){for(let dt=0,gt=St.length;dt<gt;dt++){const Nt=St[dt],B=s.get(Nt);let mt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(mt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(mt,B.__webglTexture),Gt(mt,Nt),ie(st.__webglFramebuffer,L,Nt,o.COLOR_ATTACHMENT0+dt,mt,0),I(Nt)&&N(mt)}i.unbindTexture()}else{let dt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(dt,At.__webglTexture),Gt(dt,A),A.mipmaps.length>0)for(let gt=0;gt<A.mipmaps.length;gt++)ie(st.__webglFramebuffer[gt],L,A,o.COLOR_ATTACHMENT0,dt,gt);else ie(st.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,dt,0);I(A)?N(dt):A.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),i.unbindTexture()}L.depthBuffer&&dn(L)}function q(L){const A=L.textures;for(let st=0,At=A.length;st<At;st++){const St=A[st];if(I(St)&&St.mipmapsAutoUpdate===!0){const Dt=P(L),Ot=s.get(St).__webglTexture;i.bindTexture(Dt,Ot),N(Dt),i.unbindTexture()}}}const Vn=[];function Ge(L){if(L.samples>0){if(It(L)===!1){const A=L.textures,st=L.width,At=L.height;let St=o.COLOR_BUFFER_BIT;const Dt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=s.get(L),dt=A.length>1;if(dt)for(let Nt=0;Nt<A.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const B=s.get(A[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,st,At,0,0,st,At,St,o.NEAREST),p===!0&&(Vn.length=0,Vn.push(o.COLOR_ATTACHMENT0+Nt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Vn.push(Dt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Vn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<A.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const B=s.get(A[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,B,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function Ye(L){return Math.min(l.maxSamples,L.samples)}function It(L){const A=s.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function qe(L){const A=h.render.frame;_.get(L)!==A&&(_.set(L,A),L.update())}function $t(L,A){const st=L.colorSpace,At=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||st!==af&&st!==Es&&(Re.getTransfer(st)===He?(At!==pa||St!==Mi)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Pe("WebGLTextures: Unsupported texture color space:",st)),A}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=ee,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=Xt,this.setTexture2D=et,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=Tt,this.rebindTextures=Un,this.setupRenderTarget=Ln,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=dn,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=It,this.dispose=tt}function ZC(o,t){function i(s,l=Es){let c;const h=Re.getTransfer(l);if(s===Mi)return o.UNSIGNED_BYTE;if(s===Cm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Dm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===BS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===HS)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===zS)return o.BYTE;if(s===FS)return o.SHORT;if(s===Hl)return o.UNSIGNED_SHORT;if(s===wm)return o.INT;if(s===ma)return o.UNSIGNED_INT;if(s===Ki)return o.FLOAT;if(s===li)return o.HALF_FLOAT;if(s===GS)return o.ALPHA;if(s===VS)return o.RGB;if(s===pa)return o.RGBA;if(s===ws)return o.DEPTH_COMPONENT;if(s===As)return o.DEPTH_STENCIL;if(s===Nm)return o.RED;if(s===Um)return o.RED_INTEGER;if(s===rr)return o.RG;if(s===Lm)return o.RG_INTEGER;if(s===Om)return o.RGBA_INTEGER;if(s===Vc||s===Xc||s===kc||s===Wc)if(h===He)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Vc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Vc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Wc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Bp||s===Hp||s===Gp||s===Vp)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Bp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Hp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Gp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Vp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Xp||s===kp||s===Wp||s===Yp||s===qp||s===ef||s===Zp)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Xp||s===kp)return h===He?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Wp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(s===Yp)return c.COMPRESSED_R11_EAC;if(s===qp)return c.COMPRESSED_SIGNED_R11_EAC;if(s===ef)return c.COMPRESSED_RG11_EAC;if(s===Zp)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===jp||s===Kp||s===Qp||s===Jp||s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===jp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Kp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Qp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Jp)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===$p)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===tm)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===em)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===nm)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===im)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===am)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===sm)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===rm)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===om)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===lm)return h===He?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===um||s===cm||s===fm)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===um)return h===He?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cm)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fm)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===hm||s===dm||s===nf||s===pm)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===hm)return c.COMPRESSED_RED_RGTC1_EXT;if(s===dm)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nf)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pm)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const jC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KC=`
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

}`;class QC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new nM(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new yi({vertexShader:jC,fragmentShader:KC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Jn(new bo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class JC extends Ds{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,_=null,g=null,x=null,S=null,T=null;const b=typeof XRWebGLBinding<"u",M=new QC,y={},C=i.getContextAttributes();let I=null,N=null;const P=[],O=[],E=new Jt;let D=null,G=null;const H=new Ii;H.viewport=new ln;const W=new Ii;W.viewport=new ln;const J=[H,W],ft=new rA;let F=null,tt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let et=P[U];return et===void 0&&(et=new ap,P[U]=et),et.getTargetRaySpace()},this.getControllerGrip=function(U){let et=P[U];return et===void 0&&(et=new ap,P[U]=et),et.getGripSpace()},this.getHand=function(U){let et=P[U];return et===void 0&&(et=new ap,P[U]=et),et.getHandSpace()};function Y(U){const et=O.indexOf(U.inputSource);if(et===-1)return;const Mt=P[et];Mt!==void 0&&(Mt.update(U.inputSource,U.frame,m||h),Mt.dispatchEvent({type:U.type,data:U.inputSource}))}function k(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",k),l.removeEventListener("inputsourceschange",at);for(let U=0;U<P.length;U++){const et=O[U];et!==null&&(O[U]=null,P[U].disconnect(et))}F=null,tt=null,M.reset();for(const U in y)delete y[U];if(t.setRenderTarget(I),S=null,x=null,g=null,l=null,N=null,ee.stop(),s.isPresenting=!1,t.setPixelRatio(D),t.setSize(E.width,E.height,!1),G!==null){const U=G.camera;U.fov=G.fov,U.zoom=G.zoom,U.updateProjectionMatrix(),G=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){c=U,s.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){d=U,s.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(U){m=U},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(l,i)),g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",k),l.addEventListener("inputsourceschange",at),C.xrCompatible!==!0&&await i.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(E),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Et=null,Tt=null;C.depth&&(Tt=C.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Mt=C.stencil?As:ws,Et=C.stencil?xo:ma);const Ht={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:c};g=this.getBinding(),x=g.createProjectionLayer(Ht),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),N=new ui(x.textureWidth,x.textureHeight,{format:pa,type:Mi,depthTexture:new So(x.textureWidth,x.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const Mt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,Mt),l.updateRenderState({baseLayer:S}),t.setPixelRatio(1),t.setSize(S.framebufferWidth,S.framebufferHeight,!1),N=new ui(S.framebufferWidth,S.framebufferHeight,{format:pa,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1,storeMultisampledDepthBuffer:S.ignoreDepthValues===!1,storeMultisampledStencilBuffer:S.ignoreDepthValues===!1})}N.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),ee.setContext(l),ee.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function at(U){for(let et=0;et<U.removed.length;et++){const Mt=U.removed[et],Et=O.indexOf(Mt);Et>=0&&(O[Et]=null,P[Et].disconnect(Mt))}for(let et=0;et<U.added.length;et++){const Mt=U.added[et];let Et=O.indexOf(Mt);if(Et===-1){for(let Ht=0;Ht<P.length;Ht++)if(Ht>=O.length){O.push(Mt),Et=Ht;break}else if(O[Ht]===null){O[Ht]=Mt,Et=Ht;break}if(Et===-1)break}const Tt=P[Et];Tt&&Tt.connect(Mt)}}function nt(U,et){et===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(et.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let et=U.near,Mt=U.far;M.texture!==null&&(M.depthNear>0&&(et=M.depthNear),M.depthFar>0&&(Mt=M.depthFar)),ft.near=W.near=H.near=et,ft.far=W.far=H.far=Mt,(F!==ft.near||tt!==ft.far)&&(l.updateRenderState({depthNear:ft.near,depthFar:ft.far}),F=ft.near,tt=ft.far),ft.layers.mask=U.layers.mask|6,H.layers.mask=ft.layers.mask&-5,W.layers.mask=ft.layers.mask&-3;const Et=U.parent,Tt=ft.cameras;nt(ft,Et);for(let Ht=0;Ht<Tt.length;Ht++)nt(Tt[Ht],Et);ft.projectionMatrix.copy(H.projectionMatrix),ft.projectionMatrixInverse.copy(H.projectionMatrixInverse),G===null&&U.isPerspectiveCamera&&(G={camera:U,fov:U.fov,zoom:U.zoom}),ut(U,ft,Et)};function ut(U,et,Mt){Mt===null?U.matrix.copy(et.matrixWorld):(U.matrix.copy(Mt.matrixWorld),U.matrix.invert(),U.matrix.multiply(et.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(et.projectionMatrix),U.projectionMatrixInverse.copy(et.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=of*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(U){p=U,x!==null&&(x.fixedFoveation=U),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=U)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ft)},this.getCameraTexture=function(U){return y[U]};let xt=null;function Xt(U,et){if(_=et.getViewerPose(m||h),T=et,_!==null){const Mt=_.views;S!==null&&(t.setRenderTargetFramebuffer(N,S.framebuffer),t.setRenderTarget(N));let Et=!1;Mt.length!==ft.cameras.length&&(ft.cameras.length=0,Et=!0);for(let yt=0;yt<Mt.length;yt++){const Gt=Mt[yt];let Me=null;if(S!==null)Me=S.getViewport(Gt);else{const tn=g.getViewSubImage(x,Gt);Me=tn.viewport,yt===0&&(t.setRenderTargetTextures(N,tn.colorTexture,tn.depthStencilTexture),t.setRenderTarget(N))}let _e=J[yt];_e===void 0&&(_e=new Ii,_e.layers.enable(yt),_e.viewport=new ln,J[yt]=_e),_e.matrix.fromArray(Gt.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Gt.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(Me.x,Me.y,Me.width,Me.height),yt===0&&(ft.matrix.copy(_e.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),Et===!0&&ft.cameras.push(_e)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&b){g=s.getBinding();const yt=g.getDepthInformation(Mt[0]);yt&&yt.isValid&&yt.texture&&M.init(yt,l.renderState)}if(Tt&&Tt.includes("camera-access")&&b){t.state.unbindTexture(),g=s.getBinding();for(let yt=0;yt<Mt.length;yt++){const Gt=Mt[yt].camera;if(Gt){let Me=y[Gt];Me||(Me=new nM,y[Gt]=Me);const _e=g.getCameraImage(Gt);Me.sourceTexture=_e}}}}for(let Mt=0;Mt<P.length;Mt++){const Et=O[Mt],Tt=P[Mt];Et!==null&&Tt!==void 0&&Tt.update(Et,et,m||h)}xt&&xt(U,et),et.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:et}),T=null}const ee=new oM;ee.setAnimationLoop(Xt),this.setAnimationLoop=function(U){xt=U},this.dispose=function(){}}}const $C=new ze,_M=new fe;_M.set(-1,0,0,0,1,0,0,0,1);function t3(o,t){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,iM(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,C,I,N){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?c(M,y):y.isMeshLambertMaterial?(c(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),_(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(c(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,N)):y.isMeshMatcapMaterial?(c(M,y),T(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),b(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,C,I):y.isSpriteMaterial?m(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===oi&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===oi&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const C=t.get(y),I=C.envMap,N=C.envMapRotation;I&&(M.envMap.value=I,M.envMapRotation.value.setFromMatrix4($C.makeRotationFromEuler(N)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(_M),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,C,I){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*C,M.scale.value=I*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,C){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,i(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===oi&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=C.texture,M.transmissionSamplerSize.value.set(C.width,C.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,y){y.matcap&&(M.matcap.value=y.matcap)}function b(M,y){const C=t.get(y).light;M.referencePosition.value.setFromMatrixPosition(C.matrixWorld),M.nearDistance.value=C.shadow.camera.near,M.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function e3(o,t,i,s){let l={},c={};function h(C,I){const N=I.program;s.uniformBlockBinding(C,N,l[C.id])}function d(C,I){let N=l[C.id];N===void 0&&(T(C),N=p(C),l[C.id]=N,C.addEventListener("dispose",M));const P=I.program;s.updateUBOMapping(C,P);const O=t.render.frame;c[C.id]!==O&&(m(C),c[C.id]=O)}function p(C){const I=o.createBuffer(),N=C.__size,P=C.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,N,P),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function m(C){const I=l[C.id],N=C.uniforms,P=C.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,E=N.length;O<E;O++){const D=N[O];if(Array.isArray(D))for(let G=0,H=D.length;G<H;G++)_(D[G],O,G,P);else _(D,O,0,P)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function _(C,I,N,P){if(x(C,I,N,P)===!0){const O=C.__offset,E=C.value;if(Array.isArray(E)){let D=0;for(let G=0;G<E.length;G++){const H=E[G],W=b(H,!0);g(H,C.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(E,C.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,C.__data)}}function g(C,I,N){typeof C=="number"||typeof C=="boolean"?I[N]=C:C.isMatrix3?(I[N]=C.elements[0],I[N+1]=C.elements[1],I[N+2]=C.elements[2],I[N+3]=0,I[N+4]=C.elements[3],I[N+5]=C.elements[4],I[N+6]=C.elements[5],I[N+7]=0,I[N+8]=C.elements[6],I[N+9]=C.elements[7],I[N+10]=C.elements[8],I[N+11]=0):ArrayBuffer.isView(C)?I.set(C.subarray(0,I.length-N),N):C.toArray(I,N)}function x(C,I,N,P){const O=C.value,E=I+"_"+N;if(Array.isArray(O)){P[E]===void 0&&(P[E]=[]);const D=P[E];let G=!1;for(let H=0;H<O.length;H++)S(O[H],D,H)===!0&&(G=!0);return G}return S(O,P,E)}function S(C,I,N){if(I[N]===void 0)return typeof C=="number"||typeof C=="boolean"?I[N]=C:ArrayBuffer.isView(C)?I[N]=C.slice():I[N]=C.clone(),!0;{const P=I[N];if(typeof C=="number"||typeof C=="boolean"){if(P!==C)return I[N]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(P.equals(C)===!1)return P.copy(C),!0}}return!1}function T(C){const I=C.uniforms;let N=0;const P=16;for(let E=0,D=I.length;E<D;E++){const G=Array.isArray(I[E])?I[E]:[I[E]];for(let H=0,W=G.length;H<W;H++){const J=G[H],ft=Array.isArray(J.value)?J.value:[J.value],F=Array.isArray(I[E])||Array.isArray(J.value);let tt=N;for(let k=0,at=ft.length;k<at;k++){const nt=ft[k],ut=b(nt,F),xt=N%P,Xt=xt%ut.boundary,ee=xt+Xt;N+=Xt,ee!==0&&P-ee<ut.storage&&(N+=P-ee),k===0&&(tt=N),N+=ut.storage}const Y=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new Y((N-tt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=tt}}const O=N%P;return O>0&&(N+=P-O),C.__size=N,C.__cache={},this}function b(C,I){const N={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(N.boundary=4,N.storage=4):C.isVector2?(N.boundary=8,N.storage=8):C.isVector3||C.isColor?(N.boundary=16,N.storage=12):C.isVector4?(N.boundary=16,N.storage=16):C.isMatrix3?(N.boundary=16,N.storage=48):C.isMatrix4?(N.boundary=16,N.storage=64):C.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(N.boundary=16,N.storage=C.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",C),I===!0&&(N.boundary=16,N.storage=Math.ceil(N.storage/16)*16),N}function M(C){const I=C.target;I.removeEventListener("dispose",M),o.deleteBuffer(l[I.id]),delete l[I.id],delete c[I.id]}function y(){for(const C in l)o.deleteBuffer(l[C]);l={},c={}}return{bind:h,update:d,dispose:y}}const n3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ha=null;function i3(){return ha===null&&(ha=new JS(n3,16,16,rr,li),ha.name="DFG_LUT",ha.minFilter=ri,ha.magFilter=ri,ha.wrapS=Ba,ha.wrapT=Ba,ha.generateMipmaps=!1,ha.needsUpdate=!0),ha}class a3{constructor(t={}){const{canvas:i=gb(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:x=!1,outputBufferType:S=Mi}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=h;const b=S,M=new Set([Om,Lm,Um]),y=new Set([Mi,ma,Hl,xo,Cm,Dm]),C=new Uint32Array(4),I=new Int32Array(4),N={textures:[],min:[],max:[],resolution:[]};let P=null,O=null;const E=[],D=[];let G=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ha,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let W=!1,J=null,ft=null,F=null,tt=null;this._outputColorSpace=Pi;let Y=0,k=0,at=null,nt=-1,ut=null;const xt=new ln,Xt=new ln;let ee=null;const U=new le(0);let et=0,Mt=i.width,Et=i.height,Tt=1,Ht=null,ne=null;const yt=new ln(0,0,Mt,Et),Gt=new ln(0,0,Mt,Et);let Me=!1;const _e=new Xl,tn=new Bm;let Fe=!1,Ne=!1;const ie=new ze,hn=new $,en=new ln,dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Un=!1;function Ln(){return at===null?Tt:1}let q=s;function Vn(w,V){return i.getContext(w,V)}let Ge,Ye,It,qe,$t,re,L,A,st,At,St,Dt,Ot,dt,gt,Nt,B,mt,pt,Ut,Rt,Lt,Kt;try{const w={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sm}`),i.addEventListener("webglcontextlost",Wt,!1),i.addEventListener("webglcontextrestored",he,!1),i.addEventListener("webglcontextcreationerror",Bt,!1),q===null){const V="webgl2";if(q=Vn(V,w),q===null)throw Vn(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(w){throw i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),Pe("WebGLRenderer: "+w.message),w}function te(){Ge=new ow(q),Ge.init(),Rt=new ZC(q,Ge),Ye=new KR(q,Ge,t,Rt),It=new YC(q,Ge),Ye.reversedDepthBuffer&&x&&It.buffers.depth.setReversed(!0),ft=q.createFramebuffer(),F=q.createFramebuffer(),tt=q.createFramebuffer(),qe=new cw(q),$t=new UC,re=new qC(q,Ge,It,$t,Ye,Rt,qe),L=new rw(H),A=new hA(q),Lt=new ZR(q,A),st=new lw(q,A,qe,Lt),At=new hw(q,st,A,Lt,qe),mt=new fw(q,Ye,re),gt=new QR($t),St=new NC(H,L,Ge,Ye,Lt,gt),Dt=new t3(H,$t),Ot=new OC,dt=new HC(Ge),B=new qR(H,L,It,At,T,p),Nt=new WC(H,At,Ye),Kt=new e3(q,qe,Ye,It),pt=new jR(q,Ge,qe),Ut=new uw(q,Ge,qe),qe.programs=St.programs,H.capabilities=Ye,H.extensions=Ge,H.properties=$t,H.renderLists=Ot,H.shadowMap=Nt,H.state=It,H.info=qe}b!==Mi&&(G=new pw(b,i.width,i.height,d,l,c));const bt=new JC(H,q);this.xr=bt,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const w=Ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w!==void 0&&(Tt=w,this.setSize(Mt,Et,!1))},this.getSize=function(w){return w.set(Mt,Et)},this.setSize=function(w,V,ht=!0){if(bt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=w,Et=V,i.width=Math.floor(w*Tt),i.height=Math.floor(V*Tt),ht===!0&&(i.style.width=w+"px",i.style.height=V+"px"),G!==null&&G.setSize(i.width,i.height),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(Mt*Tt,Et*Tt).floor()},this.setDrawingBufferSize=function(w,V,ht){Mt=w,Et=V,Tt=ht,i.width=Math.floor(w*ht),i.height=Math.floor(V*ht),this.setViewport(0,0,w,V)},this.setEffects=function(w){if(b===Mi){Pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let V=0;V<w.length;V++)if(w[V].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xt)},this.getViewport=function(w){return w.copy(yt)},this.setViewport=function(w,V,ht,rt){w.isVector4?yt.set(w.x,w.y,w.z,w.w):yt.set(w,V,ht,rt),It.viewport(xt.copy(yt).multiplyScalar(Ln()).round())},this.getScissor=function(w){return w.copy(Gt)},this.setScissor=function(w,V,ht,rt){w.isVector4?Gt.set(w.x,w.y,w.z,w.w):Gt.set(w,V,ht,rt),It.scissor(Xt.copy(Gt).multiplyScalar(Ln()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(w){It.setScissorTest(Me=w)},this.setOpaqueSort=function(w){Ht=w},this.setTransparentSort=function(w){ne=w},this.getClearColor=function(w){return w.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(w=!0,V=!0,ht=!0){let rt=0;if(w){let ot=!1;if(at!==null){const wt=at.texture.format;ot=M.has(wt)}if(ot){const wt=at.texture.type,kt=y.has(wt),Ct=B.getClearColor(),zt=B.getClearAlpha(),qt=Ct.r,ae=Ct.g,de=Ct.b;kt?(C[0]=qt,C[1]=ae,C[2]=de,C[3]=zt,q.clearBufferuiv(q.COLOR,0,C)):(I[0]=qt,I[1]=ae,I[2]=de,I[3]=zt,q.clearBufferiv(q.COLOR,0,I))}else rt|=q.COLOR_BUFFER_BIT}V&&(rt|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(rt|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt!==0&&q.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),J=w},this.dispose=function(){i.removeEventListener("webglcontextlost",Wt,!1),i.removeEventListener("webglcontextrestored",he,!1),i.removeEventListener("webglcontextcreationerror",Bt,!1),B.dispose(),Ot.dispose(),dt.dispose(),re.dispose(),$t.dispose(),L.dispose(),At.dispose(),st.dispose(),Lt.dispose(),Kt.dispose(),St.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Va),bt.removeEventListener("sessionend",wo),ga.stop()};function Wt(w){w.preventDefault(),_x("WebGLRenderer: Context Lost."),W=!0}function he(){_x("WebGLRenderer: Context Restored."),W=!1;const w=qe.autoReset,V=Nt.enabled,ht=Nt.autoUpdate,rt=Nt.needsUpdate,ot=Nt.type;te(),qe.autoReset=w,Nt.enabled=V,Nt.autoUpdate=ht,Nt.needsUpdate=rt,Nt.type=ot}function Bt(w){Pe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ue(w){const V=w.target;V.removeEventListener("dispose",Ue),an(V)}function an(w){ci(w),$t.remove(w)}function ci(w){const V=$t.get(w).programs;V!==void 0&&(V.forEach(function(ht){St.releaseProgram(ht)}),w.isShaderMaterial&&St.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,ht,rt,ot,wt){V===null&&(V=dn);const kt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ct=ql(w,V,ht,rt,ot);It.setMaterial(rt,kt);let zt=ht.index,qt=1;if(rt.wireframe===!0){if(zt=st.getWireframeAttribute(ht),zt===void 0)return;qt=2}const ae=ht.drawRange,de=ht.attributes.position;let Pt=ae.start*qt,xe=(ae.start+ae.count)*qt;wt!==null&&(Pt=Math.max(Pt,wt.start*qt),xe=Math.min(xe,(wt.start+wt.count)*qt)),zt!==null?(Pt=Math.max(Pt,0),xe=Math.min(xe,zt.count)):de!=null&&(Pt=Math.max(Pt,0),xe=Math.min(xe,de.count));const sn=xe-Pt;if(sn<0||sn===1/0)return;Lt.setup(ot,rt,Ct,ht,zt);let Ve,we=pt;if(zt!==null&&(Ve=A.get(zt),we=Ut,we.setIndex(Ve)),ot.isMesh)rt.wireframe===!0?(It.setLineWidth(rt.wireframeLinewidth*Ln()),we.setMode(q.LINES)):we.setMode(q.TRIANGLES);else if(ot.isLine){let rn=rt.linewidth;rn===void 0&&(rn=1),It.setLineWidth(rn*Ln()),ot.isLineSegments?we.setMode(q.LINES):ot.isLineLoop?we.setMode(q.LINE_LOOP):we.setMode(q.LINE_STRIP)}else ot.isPoints?we.setMode(q.POINTS):ot.isSprite&&we.setMode(q.TRIANGLES);if(ot.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))we.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const rn=ot._multiDrawStarts,Zt=ot._multiDrawCounts,bn=ot._multiDrawCount,Ce=zt?A.get(zt).bytesPerElement:1,_a=$t.get(rt).currentProgram.getUniforms();for(let oe=0;oe<bn;oe++)_a.setValue(q,"_gl_DrawID",oe),we.render(rn[oe]/Ce,Zt[oe])}else if(ot.isInstancedMesh)we.renderInstances(Pt,sn,ot.count);else if(ht.isInstancedBufferGeometry){const rn=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Zt=Math.min(ht.instanceCount,rn);we.renderInstances(Pt,sn,Zt)}else we.render(Pt,sn)};function Ns(w,V,ht,rt){J!==null&&w.isNodeMaterial&&J.setObject(rt,w),Fe===!0&&gt.setState(w,ht,!1),w.transparent===!0&&w.side===Fa&&w.forceSinglePass===!1?(w.side=oi,w.needsUpdate=!0,ka(w,V,rt),w.side=sr,w.needsUpdate=!0,ka(w,V,rt),w.side=Fa):ka(w,V,rt)}this.compile=function(w,V,ht=null){ht===null&&(ht=w),J!==null&&J.renderStart(w,V,ht),O=dt.get(ht),O.init(V),D.push(O),ht.traverseVisible(function(ot){ot.isLight&&ot.layers.test(V.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),w!==ht&&w.traverseVisible(function(ot){ot.isLight&&ot.layers.test(V.layers)&&(O.pushLight(ot),ot.castShadow&&O.pushShadow(ot))}),O.setupLights(),J!==null&&J.updateLights(O.state.lightsArray),Ne=this.localClippingEnabled,Fe=gt.init(this.clippingPlanes,Ne),Fe===!0&&gt.setGlobalState(this.clippingPlanes,V),J!==null&&Nt.render(O.state.shadowsArray,ht,V);const rt=new Set;return w.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const wt=ot.material;if(wt)if(Array.isArray(wt))for(let kt=0;kt<wt.length;kt++){const Ct=wt[kt];Ns(Ct,ht,V,ot),rt.add(Ct)}else Ns(wt,ht,V,ot),rt.add(wt)}),O=D.pop(),J!==null&&J.renderEnd(),rt},this.compileAsync=function(w,V,ht=null){const rt=this.compile(w,V,ht);return new Promise(ot=>{function wt(){if(rt.forEach(function(kt){const zt=$t.get(kt).currentProgram;(zt===void 0||zt.isReady())&&rt.delete(kt)}),rt.size===0){ot(w);return}setTimeout(wt,10)}Ge.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Fi=null;function ur(w){Fi&&Fi(w)}function Va(){ga.stop()}function wo(){ga.start()}const ga=new oM;ga.setAnimationLoop(ur),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(w){Fi=w,bt.setAnimationLoop(w),w===null?ga.stop():ga.start()},bt.addEventListener("sessionstart",Va),bt.addEventListener("sessionend",wo),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){Pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;J!==null&&J.renderStart(w,V);const ht=bt.enabled===!0&&bt.isPresenting===!0,rt=G!==null&&(at===null||ht)&&G.begin(H,at);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),w.isScene===!0&&w.onBeforeRender(H,w,V,at),O=dt.get(w,D.length),O.init(V),O.state.textureUnits=re.getTextureUnits(),D.push(O),ie.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?tn.setFromArrayCamera(V):_e.setFromProjectionMatrix(ie,Qi,V.reversedDepth),Ne=this.localClippingEnabled,Fe=gt.init(this.clippingPlanes,Ne),P=Ot.get(w,E.length),P.init(),E.push(P),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){const kt=H.xr.getDepthSensingMesh();kt!==null&&cr(kt,V,-1/0,H.sortObjects)}cr(w,V,0,H.sortObjects),P.finish(),J!==null&&J.updateLights(O.state.lightsArray),H.sortObjects===!0&&P.sort(Ht,ne),Un=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,Un&&B.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),Fe===!0&&gt.beginShadows();const ot=O.state.shadowsArray;if(Nt.render(ot,w,V),Fe===!0&&gt.endShadows(),(rt&&G.hasRenderPass())===!1){const kt=P.opaque,Ct=P.transmissive;if(O.setupLights(),V.isArrayCamera){const zt=V.cameras;if(Ct.length>0)for(let qt=0,ae=zt.length;qt<ae;qt++){const de=zt[qt];Xa(kt,Ct,w,de)}Un&&B.render(w);for(let qt=0,ae=zt.length;qt<ae;qt++){const de=zt[qt];fr(P,w,de,de.viewport)}}else Ct.length>0&&Xa(kt,Ct,w,V),Un&&B.render(w),fr(P,w,V)}at!==null&&k===0&&(re.updateMultisampleRenderTarget(at),re.updateRenderTargetMipmap(at)),rt&&G.end(H),w.isScene===!0&&w.onAfterRender(H,w,V),Lt.resetDefaultState(),nt=-1,ut=null,D.pop(),D.length>0?(O=D[D.length-1],re.setTextureUnits(O.state.textureUnits),Fe===!0&&gt.setGlobalState(H.clippingPlanes,O.state.camera)):O=null,E.pop(),E.length>0?P=E[E.length-1]:P=null,J!==null&&J.renderEnd()};function cr(w,V,ht,rt){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)ht=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)O.pushLight(w),w.castShadow&&O.pushShadow(w);else if(w.isSprite){const kt=V.isArrayCamera?tn:_e;if(!w.frustumCulled||w.intersectsFrustum(kt)){rt&&en.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);const Ct=At.update(w),zt=w.material;zt.visible&&P.push(w,Ct,zt,ht,en.z,null,V)}}else if(w.isMesh||w.isLine||w.isPoints){const kt=V.isArrayCamera?tn:_e;if(!w.frustumCulled||w.intersectsFrustum(kt)){const Ct=At.update(w),zt=w.material;if(rt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),en.copy(w.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),en.copy(Ct.boundingSphere.center)),en.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(zt)){const qt=Ct.groups;for(let ae=0,de=qt.length;ae<de;ae++){const Pt=qt[ae],xe=zt[Pt.materialIndex];xe&&xe.visible&&P.push(w,Ct,xe,ht,en.z,Pt,V)}}else zt.visible&&P.push(w,Ct,zt,ht,en.z,null,V)}}}const wt=w.children;for(let kt=0,Ct=wt.length;kt<Ct;kt++)cr(wt[kt],V,ht,rt)}function fr(w,V,ht,rt){const{opaque:ot,transmissive:wt,transparent:kt}=w;O.setupLightsView(ht),Fe===!0&&gt.setGlobalState(H.clippingPlanes,ht),rt&&It.viewport(xt.copy(rt)),ot.length>0&&hr(ot,V,ht),wt.length>0&&hr(wt,V,ht),kt.length>0&&hr(kt,V,ht),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Xa(w,V,ht,rt){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[rt.id]===void 0){const Pt=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[rt.id]=new ui(1,1,{generateMipmaps:!0,type:Pt?li:Mi,minFilter:bs,samples:Math.max(4,Ye.samples),stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}const wt=O.state.transmissionRenderTarget[rt.id],kt=rt.viewport||xt;wt.setSize(kt.z*H.transmissionResolutionScale,kt.w*H.transmissionResolutionScale);const Ct=H.getRenderTarget(),zt=H.getActiveCubeFace(),qt=H.getActiveMipmapLevel();H.setRenderTarget(wt),H.getClearColor(U),et=H.getClearAlpha(),et<1&&H.setClearColor(16777215,.5),H.clear(),Un&&B.render(ht);const ae=H.toneMapping;H.toneMapping=Ha;const de=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),O.setupLightsView(rt),Fe===!0&&gt.setGlobalState(H.clippingPlanes,rt),hr(w,ht,rt),re.updateMultisampleRenderTarget(wt),re.updateRenderTargetMipmap(wt),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let xe=0,sn=V.length;xe<sn;xe++){const Ve=V[xe],{object:we,geometry:rn,material:Zt,group:bn}=Ve;if(Zt.side===Fa&&we.layers.test(rt.layers)){const Ce=Zt.side;Zt.side=oi,Zt.needsUpdate=!0,Co(we,ht,rt,rn,Zt,bn),Zt.side=Ce,Zt.needsUpdate=!0,Pt=!0}}Pt===!0&&(re.updateMultisampleRenderTarget(wt),re.updateRenderTargetMipmap(wt))}H.setRenderTarget(Ct,zt,qt),H.setClearColor(U,et),de!==void 0&&(rt.viewport=de),H.toneMapping=ae}function hr(w,V,ht){const rt=V.isScene===!0?V.overrideMaterial:null;for(let ot=0,wt=w.length;ot<wt;ot++){const kt=w[ot],{object:Ct,geometry:zt,group:qt}=kt;let ae=kt.material;ae.allowOverride===!0&&rt!==null&&(ae=rt),Ct.layers.test(ht.layers)&&Co(Ct,V,ht,zt,ae,qt)}}function Co(w,V,ht,rt,ot,wt){J!==null&&ot.isNodeMaterial&&J.setObject(w,ot),w.onBeforeRender(H,V,ht,rt,ot,wt),w.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ot.onBeforeRender(H,V,ht,rt,w,wt),ot.transparent===!0&&ot.side===Fa&&ot.forceSinglePass===!1?(ot.side=oi,ot.needsUpdate=!0,H.renderBufferDirect(ht,V,rt,ot,w,wt),ot.side=sr,ot.needsUpdate=!0,H.renderBufferDirect(ht,V,rt,ot,w,wt),ot.side=Fa):H.renderBufferDirect(ht,V,rt,ot,w,wt),w.onAfterRender(H,V,ht,rt,ot,wt)}function Do(w){let V=0;for(const ht of w)ht.texture!==null&&V++;return V}function ka(w,V,ht){V.isScene!==!0&&(V=dn);const rt=$t.get(w),ot=O.state.lights,wt=O.state.shadowsArray,kt=ot.state.version,Ct=St.getParameters(w,ot.state,wt,V,ht,O.state.lightProbeGridArray),zt=St.getProgramCacheKey(Ct);let qt=rt.programs;rt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?V.environment:null,rt.fog=V.fog;const ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;rt.envMap=L.get(w.envMap||rt.environment,ae),rt.envMapRotation=rt.environment!==null&&w.envMap===null?V.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",Ue),qt=new Map,rt.programs=qt,rt.programVariants=new Map);let de=qt.get(zt);if(de!==void 0){if(rt.currentProgram===de&&rt.lightsStateVersion===kt)return Uo(w,Ct),de}else Ct.uniforms=St.getUniforms(w),J!==null&&w.isNodeMaterial&&J.build(w,ht,Ct),w.onBeforeCompile(Ct,H),de=St.acquireProgram(Ct,zt),qt.set(zt,de),rt.uniforms=Ct.uniforms;const Pt=rt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=gt.uniform),Uo(w,Ct),rt.needsLights=Sn(w),rt.lightsStateVersion=kt,rt.needsLights&&(Pt.ambientLightColor.value=ot.state.ambient,Pt.lightProbe.value=ot.state.probe,Pt.sunLights.value=ot.state.sun,Pt.sunLightShadows.value=ot.state.sunShadow,Pt.directionalLights.value=ot.state.directional,Pt.directionalLightShadows.value=ot.state.directionalShadow,Pt.spotLights.value=ot.state.spot,Pt.spotLightShadows.value=ot.state.spotShadow,Pt.rectAreaLights.value=ot.state.rectArea,Pt.ltc_1.value=ot.state.rectAreaLTC1,Pt.ltc_2.value=ot.state.rectAreaLTC2,Pt.pointLights.value=ot.state.point,Pt.pointLightShadows.value=ot.state.pointShadow,Pt.hemisphereLights.value=ot.state.hemi,Pt.sunShadowMatrix.value=ot.state.sunShadowMatrix,Pt.sunShadowCascade.value=ot.state.sunShadowCascade,Pt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Pt.spotLightMatrix.value=ot.state.spotLightMatrix,Pt.spotLightMap.value=ot.state.spotLightMap,Pt.pointShadowMatrix.value=ot.state.pointShadowMatrix),rt.numLightProbeGrids=Do(O.state.lightProbeGridArray),rt.currentProgram=de,rt.uniformsList=null,de}function No(w,V,ht,rt,ot){const wt=$t.get(w),kt=wt.currentProgram.id+","+rt+","+ot;let Ct=wt.programVariants.get(kt);return Ct===void 0?(Ct=ka(w,V,ht),wt.programVariants.set(kt,Ct)):(wt.currentProgram=Ct,wt.uniformsList=null,wt.outputColorSpace=rt,wt.toneMapping=ot),Ct}function dr(w){if(w.uniformsList===null){const V=w.currentProgram.getUniforms();w.uniformsList=Zc.seqWithValue(V.seq,w.uniforms)}return w.uniformsList}function Uo(w,V){const ht=$t.get(w);ht.outputColorSpace=V.outputColorSpace,ht.batching=V.batching,ht.batchingColor=V.batchingColor,ht.instancing=V.instancing,ht.instancingColor=V.instancingColor,ht.instancingMorph=V.instancingMorph,ht.skinning=V.skinning,ht.morphTargets=V.morphTargets,ht.morphNormals=V.morphNormals,ht.morphColors=V.morphColors,ht.morphTargetsCount=V.morphTargetsCount,ht.numClippingPlanes=V.numClippingPlanes,ht.numIntersection=V.numClipIntersection,ht.vertexAlphas=V.vertexAlphas,ht.vertexTangents=V.vertexTangents,ht.toneMapping=V.toneMapping}function ql(w,V,ht,rt,ot){V.isScene!==!0&&(V=dn),re.resetTextureUnits();const wt=V.fog,kt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial?V.environment:null,Ct=at===null?H.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Re.workingColorSpace,zt=rt.isMeshStandardMaterial||rt.isMeshLambertMaterial&&!rt.envMap||rt.isMeshPhongMaterial&&!rt.envMap,qt=L.get(rt.envMap||kt,zt),ae=rt.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,de=!!ht.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Pt=!!ht.morphAttributes.position,xe=!!ht.morphAttributes.normal,sn=!!ht.morphAttributes.color;let Ve=Ha;rt.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ve=H.toneMapping);const we=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,rn=we!==void 0?we.length:0,Zt=$t.get(rt),bn=O.state.lights;if(Fe===!0&&(Ne===!0||w!==ut)){const $e=w===ut&&rt.id===nt;gt.setState(rt,w,$e)}let Ce=!1,_a=!1;rt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==bn.state.version||ot.isBatchedMesh&&Zt.batching===!1||!ot.isBatchedMesh&&Zt.batching===!0||ot.isBatchedMesh&&Zt.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&Zt.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&Zt.instancing===!1||!ot.isInstancedMesh&&Zt.instancing===!0||ot.isSkinnedMesh&&Zt.skinning===!1||!ot.isSkinnedMesh&&Zt.skinning===!0||ot.isInstancedMesh&&Zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&Zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&Zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&Zt.instancingMorph===!1&&ot.morphTexture!==null||Zt.envMap!==qt||rt.fog===!0&&Zt.fog!==wt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==gt.numPlanes||Zt.numIntersection!==gt.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==de||Zt.morphTargets!==Pt||Zt.morphNormals!==xe||Zt.morphColors!==sn||Zt.morphTargetsCount!==rn||Zt.numLightProbeGrids!==Do(O.state.lightProbeGridArray)?Ce=!0:(Zt.outputColorSpace!==Ct||Zt.toneMapping!==Ve)&&(_a=!0):(Ce=!0,Zt.__version=rt.version);let oe=Zt.currentProgram;(Ce===!0||_a===!0)&&(oe=_a===!0?No(rt,V,ot,Ct,Ve):ka(rt,V,ot),J&&rt.isNodeMaterial&&J.onUpdateProgram(rt,oe,Zt));let Us=!1,fi=!1,Ei=!1;const pe=oe.getUniforms(),Le=Zt.uniforms;if(It.useProgram(oe.program)&&(Us=!0,fi=!0,Ei=!0),rt.id!==nt&&(nt=rt.id,fi=!0),Us||ut!==w){It.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pe.setValue(q,"projectionMatrix",w.projectionMatrix),pe.setValue(q,"viewMatrix",w.matrixWorldInverse);const un=pe.map.cameraPosition;un!==void 0&&un.setValue(q,hn.setFromMatrixPosition(w.matrixWorld)),Ye.logarithmicDepthBuffer&&pe.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&pe.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),ut!==w&&(ut=w,fi=!0,Ei=!0)}if(Zt.needsLights&&(bn.state.sunShadowMap.length>0&&pe.setValue(q,"sunShadowMap",bn.state.sunShadowMap,re),bn.state.directionalShadowMap.length>0&&pe.setValue(q,"directionalShadowMap",bn.state.directionalShadowMap,re),bn.state.spotShadowMap.length>0&&pe.setValue(q,"spotShadowMap",bn.state.spotShadowMap,re),bn.state.pointShadowMap.length>0&&pe.setValue(q,"pointShadowMap",bn.state.pointShadowMap,re)),ot.isSkinnedMesh){pe.setOptional(q,ot,"bindMatrix"),pe.setOptional(q,ot,"bindMatrixInverse");const $e=ot.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),pe.setValue(q,"boneTexture",$e.boneTexture,re))}ot.isBatchedMesh&&(pe.setOptional(q,ot,"batchingTexture"),pe.setValue(q,"batchingTexture",ot._matricesTexture,re),pe.setOptional(q,ot,"batchingIdTexture"),pe.setValue(q,"batchingIdTexture",ot._indirectTexture,re),pe.setOptional(q,ot,"batchingColorTexture"),ot._colorsTexture!==null&&pe.setValue(q,"batchingColorTexture",ot._colorsTexture,re));const $n=ht.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&mt.update(ot,ht,oe),(fi||Zt.receiveShadow!==ot.receiveShadow)&&(Zt.receiveShadow=ot.receiveShadow,pe.setValue(q,"receiveShadow",ot.receiveShadow)),(rt.isMeshStandardMaterial||rt.isMeshLambertMaterial||rt.isMeshPhongMaterial)&&rt.envMap===null&&V.environment!==null&&(Le.envMapIntensity.value=V.environmentIntensity),Le.dfgLUT!==void 0&&(Le.dfgLUT.value=i3()),fi){if(pe.setValue(q,"toneMappingExposure",H.toneMappingExposure),Zt.needsLights&&Bi(Le,Ei),wt&&rt.fog===!0&&Dt.refreshFogUniforms(Le,wt),Dt.refreshMaterialUniforms(Le,rt,Tt,Et,O.state.transmissionRenderTarget[w.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){const $e=N;let un=0;for(const Ti of O.state.lightProbeGridArray)Ti.texture!==null&&($e.textures[un]=Ti.texture,$e.min[un]=Ti.boundingBox.min,$e.max[un]=Ti.boundingBox.max,$e.resolution[un]=Ti.resolution,un++);for(const Ti in $e)$e[Ti].length=un;Le.probesSH.value=$e.textures,Le.probesMin.value=$e.min,Le.probesMax.value=$e.max,Le.probesResolution.value=$e.resolution}Zc.upload(q,dr(Zt),Le,re)}if(rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Zc.upload(q,dr(Zt),Le,re),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&pe.setValue(q,"center",ot.center),pe.setValue(q,"modelViewMatrix",ot.modelViewMatrix),pe.setValue(q,"normalMatrix",ot.normalMatrix),pe.setValue(q,"modelMatrix",ot.matrixWorld),rt.uniformsGroups!==void 0){const $e=rt.uniformsGroups;for(let un=0,Ti=$e.length;un<Ti;un++){const Zl=$e[un];Kt.update(Zl,oe),Kt.bind(Zl,oe)}}return oe}function Bi(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.sunLights.needsUpdate=V,w.sunLightShadows.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function Sn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(w,V,ht){const rt=$t.get(w);rt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),$t.get(w.texture).__webglTexture=V,$t.get(w.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:ht,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,V){const ht=$t.get(w);ht.__webglFramebuffer=V,ht.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,ht=0){at=w,Y=V,k=ht;let rt=null,ot=!1,wt=!1;if(w){const Ct=$t.get(w);if(Ct.__useDefaultFramebuffer!==void 0){It.bindFramebuffer(q.FRAMEBUFFER,Ct.__webglFramebuffer),xt.copy(w.viewport),Xt.copy(w.scissor),ee=w.scissorTest,It.viewport(xt),It.scissor(Xt),It.setScissorTest(ee),nt=-1;return}else if(Ct.__webglFramebuffer===void 0)re.setupRenderTarget(w);else if(Ct.__hasExternalTextures)re.rebindTextures(w,$t.get(w.texture).__webglTexture,$t.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const ae=w.depthTexture;if(Ct.__boundDepthTexture!==ae){if(ae!==null&&$t.has(ae)&&(w.width!==ae.image.width||w.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(w)}}const zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(wt=!0);const qt=$t.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?rt=qt[V][ht]:rt=qt[V],ot=!0):w.samples>0&&re.useMultisampledRTT(w)===!1?rt=$t.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?rt=qt[ht]:rt=qt,xt.copy(w.viewport),Xt.copy(w.scissor),ee=w.scissorTest}else xt.copy(yt).multiplyScalar(Tt).floor(),Xt.copy(Gt).multiplyScalar(Tt).floor(),ee=Me;if(ht!==0&&(rt=ft),It.bindFramebuffer(q.FRAMEBUFFER,rt)&&It.drawBuffers(w,rt),It.viewport(xt),It.scissor(Xt),It.setScissorTest(ee),ot){const Ct=$t.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,ht)}else if(wt){const Ct=V;for(let zt=0;zt<w.textures.length;zt++){const qt=$t.get(w.textures[zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+zt,qt.__webglTexture,ht,Ct)}}else if(w!==null&&ht!==0){const Ct=$t.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ct.__webglTexture,ht)}nt=-1};function On(w){const V=$t.get(w);return(V.__readFormat!==w.format||V.__readType!==w.type)&&(V.__readFormat=w.format,V.__readType=w.type,V.__formatReadable=Ye.textureFormatReadable(w.format),V.__typeReadable=Ye.textureTypeReadable(w.type)),V}this.readRenderTargetPixels=function(w,V,ht,rt,ot,wt,kt,Ct=0){if(!(w&&w.isWebGLRenderTarget)){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt){It.bindFramebuffer(q.FRAMEBUFFER,zt);try{const qt=w.textures[Ct],ae=qt.format,de=qt.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Pt=On(qt);if(Pt.__formatReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){Pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-rt&&ht>=0&&ht<=w.height-ot&&q.readPixels(V,ht,rt,ot,Rt.convert(ae),Rt.convert(de),wt)}finally{const qt=at!==null?$t.get(at).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(w,V,ht,rt,ot,wt,kt,Ct=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=$t.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&kt!==void 0&&(zt=zt[kt],Array.isArray(zt)&&(zt=zt[0])),zt)if(V>=0&&V<=w.width-rt&&ht>=0&&ht<=w.height-ot){It.bindFramebuffer(q.FRAMEBUFFER,zt);const qt=w.textures[Ct],ae=qt.format,de=qt.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ct);const Pt=On(qt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xe=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,xe),q.bufferData(q.PIXEL_PACK_BUFFER,wt.byteLength,q.STREAM_READ),q.readPixels(V,ht,rt,ot,Rt.convert(ae),Rt.convert(de),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const sn=at!==null?$t.get(at).__webglFramebuffer:null;It.bindFramebuffer(q.FRAMEBUFFER,sn);const Ve=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await _b(q,Ve,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,xe),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,wt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(xe),q.deleteSync(Ve),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,V=null,ht=0){const rt=Math.pow(2,-ht),ot=Math.floor(w.image.width*rt),wt=Math.floor(w.image.height*rt),kt=V!==null?V.x:0,Ct=V!==null?V.y:0;re.setTexture2D(w,0),q.copyTexSubImage2D(q.TEXTURE_2D,ht,0,0,kt,Ct,ot,wt),It.unbindTexture()},this.copyTextureToTexture=function(w,V,ht=null,rt=null,ot=0,wt=0){let kt,Ct,zt,qt,ae,de,Pt,xe,sn;const Ve=w.isCompressedTexture?w.mipmaps[wt]:w.image;if(ht!==null)kt=ht.max.x-ht.min.x,Ct=ht.max.y-ht.min.y,zt=ht.isBox3?ht.max.z-ht.min.z:1,qt=ht.min.x,ae=ht.min.y,de=ht.isBox3?ht.min.z:0;else{const pe=Math.pow(2,-ot);kt=Math.floor(Ve.width*pe),Ct=Math.floor(Ve.height*pe),w.isDataArrayTexture?zt=Ve.depth:w.isData3DTexture?zt=Math.floor(Ve.depth*pe):zt=1,qt=0,ae=0,de=0}rt!==null?(Pt=rt.x,xe=rt.y,sn=rt.z):(Pt=0,xe=0,sn=0);const we=Rt.convert(V.format),rn=Rt.convert(V.type);let Zt;V.isData3DTexture?(re.setTexture3D(V,0),Zt=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(re.setTexture2DArray(V,0),Zt=q.TEXTURE_2D_ARRAY):(re.setTexture2D(V,0),Zt=q.TEXTURE_2D),It.activeTexture(q.TEXTURE0),It.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),It.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),It.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);const bn=It.getParameter(q.UNPACK_ROW_LENGTH),Ce=It.getParameter(q.UNPACK_IMAGE_HEIGHT),_a=It.getParameter(q.UNPACK_SKIP_PIXELS),oe=It.getParameter(q.UNPACK_SKIP_ROWS),Us=It.getParameter(q.UNPACK_SKIP_IMAGES);It.pixelStorei(q.UNPACK_ROW_LENGTH,Ve.width),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ve.height),It.pixelStorei(q.UNPACK_SKIP_PIXELS,qt),It.pixelStorei(q.UNPACK_SKIP_ROWS,ae),It.pixelStorei(q.UNPACK_SKIP_IMAGES,de);const fi=w.isDataArrayTexture||w.isData3DTexture,Ei=V.isDataArrayTexture||V.isData3DTexture;if(w.isDepthTexture){const pe=$t.get(w),Le=$t.get(V),$n=$t.get(pe.__renderTarget),$e=$t.get(Le.__renderTarget);It.bindFramebuffer(q.READ_FRAMEBUFFER,$n.__webglFramebuffer),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let un=0;un<zt;un++)fi&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$t.get(w).__webglTexture,ot,de+un),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,wt,sn+un)),q.blitFramebuffer(qt,ae,qt+kt,ae+Ct,Pt,xe,Pt+kt,xe+Ct,q.DEPTH_BUFFER_BIT,q.NEAREST);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ot!==0||w.isRenderTargetTexture||$t.has(w)){const pe=$t.get(w),Le=$t.get(V);It.bindFramebuffer(q.READ_FRAMEBUFFER,F),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,tt);for(let $n=0;$n<zt;$n++)fi?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pe.__webglTexture,ot,de+$n):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pe.__webglTexture,ot),Ei?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Le.__webglTexture,wt,sn+$n):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,wt),ot!==0?q.blitFramebuffer(qt,ae,qt+kt,ae+Ct,Pt,xe,Pt+kt,xe+Ct,q.COLOR_BUFFER_BIT,q.NEAREST):Ei?q.copyTexSubImage3D(Zt,wt,Pt,xe,sn+$n,qt,ae,kt,Ct):q.copyTexSubImage2D(Zt,wt,Pt,xe,qt,ae,kt,Ct);It.bindFramebuffer(q.READ_FRAMEBUFFER,null),It.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ei?w.isDataTexture||w.isData3DTexture?q.texSubImage3D(Zt,wt,Pt,xe,sn,kt,Ct,zt,we,rn,Ve.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(Zt,wt,Pt,xe,sn,kt,Ct,zt,we,Ve.data):q.texSubImage3D(Zt,wt,Pt,xe,sn,kt,Ct,zt,we,rn,Ve):w.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,wt,Pt,xe,kt,Ct,we,rn,Ve.data):w.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,wt,Pt,xe,Ve.width,Ve.height,we,Ve.data):q.texSubImage2D(q.TEXTURE_2D,wt,Pt,xe,kt,Ct,we,rn,Ve);It.pixelStorei(q.UNPACK_ROW_LENGTH,bn),It.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ce),It.pixelStorei(q.UNPACK_SKIP_PIXELS,_a),It.pixelStorei(q.UNPACK_SKIP_ROWS,oe),It.pixelStorei(q.UNPACK_SKIP_IMAGES,Us),wt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(Zt),It.unbindTexture()},this.initRenderTarget=function(w){$t.get(w).__webglFramebuffer===void 0&&re.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?re.setTextureCube(w,0):w.isData3DTexture?re.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?re.setTexture2DArray(w,0):re.setTexture2D(w,0),It.unbindTexture()},this.resetState=function(){Y=0,k=0,at=null,It.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),i.unpackColorSpace=Re._getUnpackColorSpace()}}const jc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ro{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const s3=new rM(-1,1,1,-1,0,1);class r3 extends $i{constructor(){super(),this.setAttribute("position",new Nn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Nn([0,2,0,0,2,0],2))}}const o3=new r3;class Vm{constructor(t){this._mesh=new Jn(o3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,s3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class l3 extends Ro{constructor(t,i="tDiffuse"){super(),this.textureID=i,this.uniforms=null,this.material=null,t instanceof yi?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=kl.clone(t.uniforms),this.material=new yi({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Vm(this.material)}render(t,i,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class pS extends Ro{constructor(t,i){super(),this.scene=t,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,i,s){const l=t.getContext(),c=t.state;c.buffers.color.setMask(!1),c.buffers.depth.setMask(!1),c.buffers.color.setLocked(!0),c.buffers.depth.setLocked(!0);let h,d;this.inverse?(h=0,d=1):(h=1,d=0),c.buffers.stencil.setTest(!0),c.buffers.stencil.setOp(l.REPLACE,l.REPLACE,l.REPLACE),c.buffers.stencil.setFunc(l.ALWAYS,h,4294967295),c.buffers.stencil.setClear(d),c.buffers.stencil.setLocked(!0),t.setRenderTarget(s),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),c.buffers.color.setLocked(!1),c.buffers.depth.setLocked(!1),c.buffers.color.setMask(!0),c.buffers.depth.setMask(!0),c.buffers.stencil.setLocked(!1),c.buffers.stencil.setFunc(l.EQUAL,1,4294967295),c.buffers.stencil.setOp(l.KEEP,l.KEEP,l.KEEP),c.buffers.stencil.setLocked(!0)}}class u3 extends Ro{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class c3{constructor(t,i){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),i===void 0){const s=t.getSize(new Jt);this._width=s.width,this._height=s.height,i=new ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:li}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new l3(jc),this.copyPass.material.blending=ar,this.timer=new oA}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,i){this.passes.splice(i,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const i=this.passes.indexOf(t);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(t){for(let i=t+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const i=this.renderer.getRenderTarget();let s=!1;for(let l=0,c=this.passes.length;l<c;l++){const h=this.passes[l];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(l),h.render(this.renderer,this.writeBuffer,this.readBuffer,t,s),h.needsSwap){if(s){const d=this.renderer.getContext(),p=this.renderer.state.buffers.stencil;p.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),p.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}pS!==void 0&&(h instanceof pS?s=!0:h instanceof u3&&(s=!1))}}this.renderer.setRenderTarget(i)}reset(t){if(t===void 0){const i=this.renderer.getSize(new Jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,i){this._width=t,this._height=i;const s=this._width*this._pixelRatio,l=this._height*this._pixelRatio;this.renderTarget1.setSize(s,l),this.renderTarget2.setSize(s,l);for(let c=0;c<this.passes.length;c++)this.passes[c].setSize(s,l)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Fc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class f3 extends Ro{constructor(){super(),this.isOutputPass=!0,this.uniforms=kl.clone(Fc.uniforms),this.material=new aM({name:Fc.name,uniforms:this.uniforms,vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader}),this._fsQuad=new Vm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,i,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Re.getTransfer(this._outputColorSpace)===He&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mm?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ym?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Em?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Tm?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Am?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===bm&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class h3 extends Ro{constructor(t,i,s=null,l=null,c=null){super(),this.scene=t,this.camera=i,this.overrideMaterial=s,this.clearColor=l,this.clearAlpha=c,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new le}render(t,i,s){const l=t.autoClear;t.autoClear=!1;let c,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(c=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(c),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),t.autoClear=l}}const d3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class yo extends Ro{constructor(t,i=1,s,l){super(),this.strength=i,this.radius=s,this.threshold=l,this.resolution=t!==void 0?new Jt(t.x,t.y):new Jt(256,256),this.clearColor=new le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new ui(c,h,{type:li,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let _=0;_<this.nMips;_++){const g=new ui(c,h,{type:li,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+_,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);const x=new ui(c,h,{type:li,depthBuffer:!1});x.texture.name="UnrealBloomPass.v"+_,x.texture.generateMipmaps=!1,this.renderTargetsVertical.push(x),c=Math.round(c/2),h=Math.round(h/2)}const d=d3;this.highPassUniforms=kl.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=l,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yi({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const p=[6,10,14,18,22];c=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let _=0;_<this.nMips;_++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(p[_])),this.separableBlurMaterials[_].uniforms.invSize.value=new Jt(1/c,1/h),c=Math.round(c/2),h=Math.round(h/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=kl.clone(jc.uniforms),this.blendMaterial=new yi({uniforms:this.copyUniforms,vertexShader:jc.vertexShader,fragmentShader:jc.fragmentShader,premultipliedAlpha:!0,blending:tf,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new le,this._oldClearAlpha=1,this._basic=new za,this._fsQuad=new Vm(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let s=Math.round(t/2),l=Math.round(i/2);this.renderTargetBright.setSize(s,l);for(let c=0;c<this.nMips;c++)this.renderTargetsHorizontal[c].setSize(s,l),this.renderTargetsVertical[c].setSize(s,l),this.separableBlurMaterials[c].uniforms.invSize.value=new Jt(1/s,1/l),s=Math.round(s/2),l=Math.round(l/2)}render(t,i,s,l,c){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const h=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),c&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let d=this.renderTargetBright;for(let p=0;p<this.nMips;p++)this._fsQuad.material=this.separableBlurMaterials[p],this.separableBlurMaterials[p].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[p].uniforms.direction.value=yo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[p]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[p].uniforms.colorTexture.value=this.renderTargetsHorizontal[p].texture,this.separableBlurMaterials[p].uniforms.direction.value=yo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[p]),t.clear(),this._fsQuad.render(t),d=this.renderTargetsVertical[p];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,c&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(s),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=h}_getSeparableBlurMaterial(t){const i=[],s=t/3;for(let h=0;h<t;h++)i.push(.39894*Math.exp(-.5*h*h/(s*s))/s);const l=[],c=[];for(let h=1;h<t;h+=2){const d=i[h],p=h+1<t?i[h+1]:0,m=d+p;l.push((h*d+(h+1)*p)/m),c.push(m)}return new yi({defines:{KERNEL_PAIRS:l.length},uniforms:{colorTexture:{value:null},invSize:{value:new Jt(.5,.5)},direction:{value:new Jt(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:l},gaussianWeights:{value:c}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new yi({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}yo.BlurDirectionX=new Jt(1,0);yo.BlurDirectionY=new Jt(0,1);const vM=new lr(1,1,1),p3=new ze,m3=new Ji;class mS{boxes=[];add(t,i,s,l,c,h,d){this.boxes.push(t,i,s,c,h,d,l)}build(t){const i=this.boxes.length/7,s=new Vl(vM,t,i),l=new le;for(let c=0;c<i;c++){const[h,d,p,m,_,g,x]=this.boxes.slice(c*7,c*7+7);s.setMatrixAt(c,p3.compose(new $(m,_,g),m3,new $(h,d,p))),s.setColorAt(c,l.setHex(x))}return s.instanceMatrix.needsUpdate=!0,s}}const Kc=vM;function g3(){const t=document.createElement("canvas");t.width=t.height=128;const i=t.getContext("2d"),s=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return s.addColorStop(0,"rgba(255,255,255,0.55)"),s.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=s,i.fillRect(0,0,128,128),new jb(t)}const gS=5.8,Ul=13,_3=6,df=1.1,Qc=.6,_S=5;function v3(o){const t=o.order.length,i=Math.ceil(t/_3),s=Math.ceil(t/i),l=o.order.map((y,C)=>{const I=Math.min(o.floor.machines[y],Rp);return{x:C%s*gS,z:Math.floor(C/s)*Ul,machines:I,half:I*df/2+.95}}),c=Math.max(o.floor.jobs.length,1),h=Math.min(1,Math.max(.35,Math.sqrt(600/c))),d=Math.ceil(c/16),p=Math.max(6,Math.ceil(Math.sqrt(d*1.2))),m=Math.max(5,Math.ceil(d/p)),_=.66*h,g=l[l.length-1],x={x:g.x+3.9,z:g.z-(m-1)*_/2,pitch:_,nx:p,nz:m,scale:h},S=Array.from({length:i},(y,C)=>{const I=l.filter(P=>P.z===C*Ul),N=C===i-1;return{x0:-7.5,x1:I[I.length-1].x+(N?3:2.6),z:C*Ul}}),T=Math.max((s-1)*gS+3,x.x+p*_),b=T+7.5,M=(i-1)*Ul+8;return{bays:l,rows:S,pallet:x,center:[(T-7.5)/2,.4,(i-1)*Ul/2],width:b,depth:M}}function x3(o,t,i){return t>=$c?!1:(i[0]=o.x-1.75-t%_S*.78,i[1]=1.02+Math.floor(t/_S)*.62,i[2]=o.z,!0)}function S3(o,t,i){i[0]=o.x,i[1]=1.02,i[2]=o.z+(t%o.machines-(o.machines-1)/2)*df}function M3(o,t,i){const{x:s,z:l,pitch:c,nx:h,nz:d,scale:p}=o.pallet,m=Math.floor(t/(h*d)),_=t%(h*d);i[0]=s+_%h*c,i[1]=Qc*p/2+.01+m*c*.94,i[2]=l+Math.floor(_/h)*c}const xM=6219464,SM=16758087,ir=2372202,y3=6;function E3(o,t){const i=new Pl,s=new mS,l=new mS,c=g3(),h=new bo(7,7);for(const P of t.rows){const O=P.x1-P.x0,E=(P.x0+P.x1)/2;s.add(O,.3,1.7,1581642,E,.55,P.z),l.add(O,.06,.06,2780776,E,.73,P.z+.88),l.add(O,.06,.06,2780776,E,.73,P.z-.88)}const d=t.bays.reduce((P,O)=>P+O.machines,0),p=new Vl(Kc,new ff({color:3359882,roughness:.5,metalness:.5}),d),m=new Vl(Kc,new za,d),_=[];let g=0,x=0;const S=(P,O,E,D,G,H)=>{const W=new za,J=new Jn(Kc,W);return J.scale.set(P,O,E),J.position.set(D,G,H),i.add(J),W};t.bays.forEach((P,O)=>{const E=o.line.flow[O],D=new le(E.bottleneck?SM:xM),{x:G,z:H,half:W}=P,J=H-W-1;s.add(.4,3.3,.4,ir,G,1.65,H-W),s.add(.6,.4,W*2+.4,ir,G,3.4,H),s.add(.5,.5,.5,ir,G,3.05,H-W+.35),s.add(1.5,.3,Math.max(W*2-.5,1.7),1581642,G,.55,H),s.add(2.6,2.4,1.3,1779795,G,1.2,J),s.add(.35,.35,1.2,ir,G,3.2,J+.55),s.add(.35,1,.35,ir,G,2.9,J),s.add(.9,.6,.08,725552,G-.6,1.5,J+.66),l.add(.7,.4,.04,3030912,G-.6,1.5,J+.7);for(let ut=0;ut<P.machines;ut++){const xt=H+(ut-(P.machines-1)/2)*df;s.add(.06,1.5,.06,ir,G-.3,2.45,xt),s.add(.06,1.5,.06,ir,G+.3,2.45,xt)}const ft=[S(.62,.09,W*2+.42,G,3.18,H),S(2.62,.08,1.32,G,2,J),S(.26,.26,.26,G+.95,2.53,J)],F=new za({map:c,transparent:!0,depthWrite:!1,blending:tf}),tt=new Jn(h,F);tt.rotation.x=-Math.PI/2,tt.position.set(G,.03,H),i.add(tt);let Y=null;(E.bottleneck||x<y3-1)&&(x+=1,Y=new aA(D,140,16,.62,.7,1.6),Y.position.set(G,7.5,H+1.5),Y.target.position.set(G,0,H),i.add(Y,Y.target));const k=E.use*2*Math.PI,at=new Jn(new cf(.95,.035,8,72),new za({color:2766698})),nt=new Jn(new cf(.95,.075,10,72,Math.max(k,.001)),new za({color:D}));at.position.set(G,5,H),nt.position.set(G,5,H),i.add(at,nt),_.push({color:D,strips:ft,glow:F,spot:Y,rings:[at,nt],use:k,firstRam:g}),g+=P.machines}),i.add(s.build(new ff({roughness:.6,metalness:.35})),l.build(new za),p,m);const T=new ze,b=new Ji,M=new $,y=new $(.74,.5,.74),C=new $(.3,.3,.3),I=new le,N=[];return{group:i,update(P,O,E,D,G,H){t.bays.forEach((W,J)=>{const ft=_[J],F=P[J],tt=F.working&&G&&H?.85+.15*Math.sin(E/220):1,Y=F.closed?.05:F.working?tt:.45;for(const at of ft.strips)at.color.copy(ft.color).multiplyScalar(Y);ft.glow.color.copy(ft.color).multiplyScalar(F.closed?0:F.working?.5:.22),ft.spot&&(ft.spot.intensity=F.closed?0:140),ft.rings[0].quaternion.copy(D.quaternion),ft.rings[1].quaternion.copy(D.quaternion),ft.rings[1].rotateZ(Math.PI/2-ft.use),N.length=0;for(const at of O.work[J])N[O.lane[at]%W.machines]=!0;let k=F.inWork-O.work[J].length;for(let at=0;at<W.machines&&k>0;at++)N[at]!==!0&&(N[at]=!0,k-=1);for(let at=0;at<W.machines;at++){const nt=N[at]===!0&&!F.closed,ut=nt?G&&H?1.95+Math.abs(Math.sin(E/160+at*1.7))*.8:2.05:2.95,xt=W.z+(at-(W.machines-1)/2)*df;p.setMatrixAt(ft.firstRam+at,T.compose(M.set(W.x,ut,xt),b,y)),m.setMatrixAt(ft.firstRam+at,T.compose(M.set(W.x,ut-.38,xt),b,C)),m.setColorAt(ft.firstRam+at,I.copy(ft.color).multiplyScalar(nt?1:F.closed?.04:.18))}}),p.instanceMatrix.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0)}}}const vS={type:"change"},Xm={type:"start"},MM={type:"end"},Bc=new Fm,xS=new Ia,T3=Math.cos(70*Eb.DEG2RAD),yn=new $,si=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ep=1e-6;class b3 extends cA{constructor(t,i=null){super(t,i),this.state=Ie.NONE,this.target=new $,this.cursor=new $,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:go.ROTATE,MIDDLE:go.DOLLY,RIGHT:go.PAN},this.touches={ONE:mo.ROTATE,TWO:mo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new $,this._lastQuaternion=new Ji,this._lastTargetPosition=new $,this._quat=new Ji().setFromUnitVectors(t.up,new $(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wx,this._sphericalDelta=new Wx,this._scale=1,this._panOffset=new $,this._rotateStart=new Jt,this._rotateEnd=new Jt,this._rotateDelta=new Jt,this._panStart=new Jt,this._panEnd=new Jt,this._panDelta=new Jt,this._dollyStart=new Jt,this._dollyEnd=new Jt,this._dollyDelta=new Jt,this._dollyDirection=new $,this._mouse=new Jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=R3.bind(this),this._onPointerDown=A3.bind(this),this._onPointerUp=w3.bind(this),this._onContextMenu=P3.bind(this),this._onMouseWheel=N3.bind(this),this._onKeyDown=U3.bind(this),this._onTouchStart=L3.bind(this),this._onTouchMove=O3.bind(this),this._onMouseDown=C3.bind(this),this._onMouseMove=D3.bind(this),this._interceptControlDown=I3.bind(this),this._interceptControlUp=z3.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(vS),this.update(),this.state=Ie.NONE}pan(t,i){this._pan(t,i),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const i=this.object.position;yn.copy(i).sub(this.target),yn.applyQuaternion(this._quat),this._spherical.setFromVector3(yn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let s=this.minAzimuthAngle,l=this.maxAzimuthAngle;isFinite(s)&&isFinite(l)&&(s<-Math.PI?s+=si:s>Math.PI&&(s-=si),l<-Math.PI?l+=si:l>Math.PI&&(l-=si),s<=l?this._spherical.theta=Math.max(s,Math.min(l,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(s+l)/2?Math.max(s,this._spherical.theta):Math.min(l,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let c=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const h=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),c=h!=this._spherical.radius}if(yn.setFromSpherical(this._spherical),yn.applyQuaternion(this._quatInverse),i.copy(this.target).add(yn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let h=null;if(this.object.isPerspectiveCamera){const d=yn.length();h=this._clampDistance(d*this._scale);const p=d-h;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),c=!!p}else if(this.object.isOrthographicCamera){const d=new $(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),c=p!==this.object.zoom;const m=new $(this._mouse.x,this._mouse.y,0);m.unproject(this.object),this.object.position.sub(m).add(d),this.object.updateMatrixWorld(),h=yn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;h!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(h).add(this.object.position):(Bc.origin.copy(this.object.position),Bc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bc.direction))<T3?this.object.lookAt(this.target):(xS.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bc.intersectPlane(xS,this.target))))}else if(this.object.isOrthographicCamera){const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),h!==this.object.zoom&&(this.object.updateProjectionMatrix(),c=!0)}return this._scale=1,this._performCursorZoom=!1,c||this._lastPosition.distanceToSquared(this.object.position)>Ep||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ep||this._lastTargetPosition.distanceToSquared(this.target)>Ep?(this.dispatchEvent(vS),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?si/60*this.autoRotateSpeed*t:si/60/60*this.autoRotateSpeed}_getZoomScale(t){const i=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*i)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,i){yn.setFromMatrixColumn(i,0),yn.multiplyScalar(-t),this._panOffset.add(yn)}_panUp(t,i){this.screenSpacePanning===!0?yn.setFromMatrixColumn(i,1):(yn.setFromMatrixColumn(i,0),yn.crossVectors(this.object.up,yn)),yn.multiplyScalar(t),this._panOffset.add(yn)}_pan(t,i){const s=this.domElement;if(this.object.isPerspectiveCamera){const l=this.object.position;yn.copy(l).sub(this.target);let c=yn.length();c*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*c/s.clientHeight,this.object.matrix),this._panUp(2*i*c/s.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/s.clientWidth,this.object.matrix),this._panUp(i*(this.object.top-this.object.bottom)/this.object.zoom/s.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,i){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const s=this.domElement.getBoundingClientRect(),l=t-s.left,c=i-s.top,h=s.width,d=s.height;this._mouse.x=l/h*2-1,this._mouse.y=-(c/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let i=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),i=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),i=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),i=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-si*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),i=!0;break}i&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._rotateStart.set(s,l)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panStart.set(s,l)}}_handleTouchStartDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyStart.set(0,c)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const s=this._getSecondPointerPosition(t),l=.5*(t.pageX+s.x),c=.5*(t.pageY+s.y);this._rotateEnd.set(l,c)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const i=this.domElement;this._rotateLeft(si*this._rotateDelta.x/i.clientHeight),this._rotateUp(si*this._rotateDelta.y/i.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),l=.5*(t.pageY+i.y);this._panEnd.set(s,l)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const i=this._getSecondPointerPosition(t),s=t.pageX-i.x,l=t.pageY-i.y,c=Math.sqrt(s*s+l*l);this._dollyEnd.set(0,c),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const h=(t.pageX+i.x)*.5,d=(t.pageY+i.y)*.5;this._updateZoomParameters(h,d)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId){this._pointers.splice(i,1);return}}_isTrackingPointer(t){for(let i=0;i<this._pointers.length;i++)if(this._pointers[i]==t.pointerId)return!0;return!1}_trackPointer(t){let i=this._pointerPositions[t.pointerId];i===void 0&&(i=new Jt,this._pointerPositions[t.pointerId]=i),i.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const i=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[i]}_customWheelEvent(t){const i=t.deltaMode,s={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(i){case 1:s.deltaY*=16;break;case 2:s.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(s.deltaY*=10),s}}function A3(o){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(o.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(o)&&(this._addPointer(o),o.pointerType==="touch"?this._onTouchStart(o):this._onMouseDown(o),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function R3(o){this.enabled!==!1&&(o.pointerType==="touch"?this._onTouchMove(o):this._onMouseMove(o))}function w3(o){switch(this._removePointer(o),this._pointers.length){case 0:this.domElement.releasePointerCapture(o.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(MM),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],i=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:i.x,pageY:i.y});break}}function C3(o){let t;switch(o.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case go.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(o),this.state=Ie.DOLLY;break;case go.ROTATE:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ie.ROTATE}break;case go.PAN:if(o.ctrlKey||o.metaKey||o.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(o),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(o),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Xm)}function D3(o){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(o);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(o);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(o);break}}function N3(o){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(o.preventDefault(),this.dispatchEvent(Xm),this._handleMouseWheel(this._customWheelEvent(o)),this.dispatchEvent(MM))}function U3(o){this.enabled!==!1&&this._handleKeyDown(o)}function L3(o){switch(this._trackPointer(o),this._pointers.length){case 1:switch(this.touches.ONE){case mo.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(o),this.state=Ie.TOUCH_ROTATE;break;case mo.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(o),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case mo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(o),this.state=Ie.TOUCH_DOLLY_PAN;break;case mo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(o),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Xm)}function O3(o){switch(this._trackPointer(o),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(o),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(o),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(o),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(o),this.update();break;default:this.state=Ie.NONE}}function P3(o){this.enabled!==!1&&o.preventDefault()}function I3(o){o.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function z3(o){o.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const F3=4.2;function B3(o,t,i,s,l,c){const h=new Ii(40,1,.1,i*6+200),d=new $(...t.center),p=new b3(h,o);p.target.copy(d),p.maxPolarAngle=Math.PI/2-.06,p.minDistance=7,p.enableDamping=!0;const m=new $,_=new $,g=()=>{const y=o.clientWidth||1,C=o.clientHeight||1;c(y,C),h.aspect=y/C,h.updateProjectionMatrix();const I=y>1e3?(y-660)/y:1,N=2*Math.tan(h.fov*Math.PI/360),P=t.width*.97+t.depth*.26,O=t.depth*.36+8,E=Math.max(P/(N*h.aspect*I)*.8,O/(N*.55),16);p.maxDistance=E*2.2,_.set(-.24,.36,.9).normalize().multiplyScalar(E).add(d),m.set(-.02,.6,.8).normalize().multiplyScalar(E*1.9).add(d)};g();let x=l,S=0;h.position.copy(x?m:_),h.lookAt(d);const T=h.position.distanceTo(d),b=()=>{x=!1,s.wake()};o.addEventListener("pointerdown",b),o.addEventListener("wheel",b,{passive:!0}),p.addEventListener("change",s.wake);const M=new ResizeObserver(()=>{const y=!x&&h.position.distanceTo(_)<.01;g(),y&&h.position.copy(_),s.wake()});return M.observe(o),{camera:h,look:d,startDistance:T,flying:()=>x,step(y){if(x){S+=y;const I=Math.min(S/F3,1);h.position.lerpVectors(m,_,1-Math.pow(1-I,3)),x=I<1}const C=p.update();return x||C},dispose(){M.disconnect(),o.removeEventListener("pointerdown",b),o.removeEventListener("wheel",b),p.removeEventListener("change",s.wake),p.dispose()}}}const H3=new le(15330811),G3=new le(4165510);function V3(o,t,i){const s=o.floor.jobs.length,l=new Vl(new lr(Qc,Qc,Qc),new ff({roughness:.45,metalness:.1}),Math.max(s,1));l.count=s,l.frustumCulled=!1;const c=t.bays[0],h=new Float32Array(s*3),d=new Float32Array(s);for(let b=0;b<s;b++)h.set([c.x-9,1.02,c.z],b*3);const p=[0,0,0],m=new ze,_=new Ji,g=new $,x=new $,S=new Int32Array(s),T={inLine:t.bays.map(()=>0),inWork:t.bays.map(()=>0),onPallet:0};return{mesh:l,drawn:T,update(b,M){b.lines.forEach(C=>C.forEach((I,N)=>S[I]=N)),T.inLine.fill(0),T.inWork.fill(0),T.onPallet=0;let y=!1;for(let C=0;C<s;C++){const I=b.where[C],N=C*3;let P=1;I===bS?(p[0]=c.x-9,p[1]=1.02,p[2]=c.z,P=0):I===Ll?(x3(t.bays[b.bay[C]],S[C],p)?T.inLine[b.bay[C]]+=1:(P=0,p[0]=h[N],p[1]=h[N+1],p[2]=h[N+2]),l.setColorAt(C,H3)):I===AS?(S3(t.bays[b.bay[C]],b.lane[C],p),l.setColorAt(C,i[b.bay[C]]),T.inWork[b.bay[C]]+=1):I===RS&&(M3(t,o.rank[C],p),P=t.pallet.scale,l.setColorAt(C,G3),T.onPallet+=1),(Math.abs(p[0]-h[N])+Math.abs(p[1]-h[N+1])+Math.abs(p[2]-h[N+2])>.004||Math.abs(P-d[C])>.004)&&(h[N]+=(p[0]-h[N])*M,h[N+1]+=(p[1]-h[N+1])*M,h[N+2]+=(p[2]-h[N+2])*M,d[C]+=(P-d[C])*M,y=y||M<1);const E=Math.max(d[C],1e-4);l.setMatrixAt(C,m.compose(g.set(h[N],h[N+1],h[N+2]),_,x.set(E,E,E)))}return l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0),y}}}function ys(o,t,i){const s=document.createElement(t);return s.className=i,o.appendChild(s),s}const X3=170,k3=10,W3=96;function Y3(o,t,i){const s=new $,l=i.rows.length>1||o.clientWidth<700?" small":"",c=i.bays.map((x,S)=>{const T=ys(o,"div","tag3"+l);T.dataset.bay=String(S);const b=ys(T,"b","");return b.textContent=t.line.flow[S].station,{root:T,use:ys(T,"span","use"),waiting:ys(T,"em",""),hand:ys(T,"span","hand"),key:""}}),h=ys(o,"div","tag3"+l);h.dataset.bay="done";const d=ys(h,"b","");ys(h,"span","").textContent="finished";const p=(x,S,T,b,M,y,C=!0)=>{s.set(S,T,b).project(m);const I=(s.x+1)/2*M,N=(1-s.y)/2*y;return x.style.transform=`translate(-50%, ${C?"-100%":"0"}) translate(${I}px, ${N}px)`,x.style.display=s.z<1?"block":"none",[I,N]};let m=null;const _=i.bays.map(()=>[0,0]),g=x=>{x.forEach(([S,T],b)=>{let M=1/0;x.forEach(([C,I],N)=>{N!==b&&Math.abs(I-T)<80&&(M=Math.min(M,Math.abs(C-S)))});const y=Math.min(X3,M-k3);c[b].root.style.maxWidth=`${Math.max(y,0)}px`,c[b].root.classList.toggle("tight",y<W3)})};return{place(x,S,T,b,M){m=x,i.bays.forEach((E,D)=>{const G=c[D],H=DS(S[D]);H!==G.key&&(G.key=H,G.use.textContent=S[D].use,G.waiting.textContent=S[D].waiting,G.hand.textContent=S[D].hand,G.root.classList.toggle("closed",S[D].closed)),_[D]=p(G.root,E.x,6.25,E.z,b,M)}),g(_);const y=Cp(t,T);d.textContent!==y&&(d.textContent=y);const{x:C,z:I,pitch:N,nx:P,nz:O}=i.pallet;p(h,C+P*N/2,0,I+O*N+.8,b,M,!1)},dispose(){for(const x of c)x.root.remove();h.remove()}}}class yM extends Error{}const SS=395804,q3=2,Z3=1;function j3(o,t,i,s,l){const c=o.getContext("webgl2",{alpha:!0,depth:!0,stencil:!0,antialias:!0,premultipliedAlpha:!0});if(!c)throw new yM("WebGL is not available");const h=new a3({canvas:o,context:c,antialias:!0}),d=[()=>{Ts.geometries=h.info.memory.geometries,Ts.textures=Math.max(0,h.info.memory.textures-Z3),h.dispose(),h.forceContextLoss()}],p=()=>{for(;d.length;)d.pop()()};try{const m=K3(h,d,o,t,i,s,l);return Ts.made+=1,d.unshift(()=>Ts.released+=1),{probe:m,dispose:p}}catch(m){throw p(),m}}function K3(o,t,i,s,l,c,h){o.setPixelRatio(Math.min(window.devicePixelRatio,q3));const d=new zb;d.background=new le(SS);const p=v3(l),m=Math.max(p.width,p.depth*1.6);d.fog=new zm(SS,m*1.1+10,m*2.6+40),d.add(new sA(4872864,1.1),new eA(9412863,329487,.7));const _=new Jn(new bo(m*6+160,m*6+120),new ff({color:725552,roughness:.55,metalness:.5}));_.rotation.x=-Math.PI/2;const g=Math.ceil(m*2+120),x=new uA(g,g,2372460,1384005);x.position.set(Math.round(p.center[0]),.01,Math.round(p.center[2]));const S=p.rows.map(F=>Math.floor((F.x1-F.x0)/.5)),T=new Vl(Kc,new za({color:3030912}),S.reduce((F,tt)=>F+tt,0)),b=E3(l,p),M=V3(l,p,l.line.flow.map(F=>new le(F.bottleneck?SM:xM)));d.add(_,x,T,b.group,M.mesh);const y=new c3(o),C=new yo(new Jt(1,1),.55,.5,.8),I=new f3;t.push(()=>{d.traverse(F=>{const tt=F;tt.geometry?.dispose();for(const Y of[tt.material].flat())Y&&(Y.map?.dispose(),Y.dispose())}),C.dispose(),I.dispose(),y.dispose()});const N=B3(i,p,m,c,h.flyIn&&!h.reducedMotion,(F,tt)=>{o.setSize(F,tt,!1),y.setSize(F,tt)});t.push(N.dispose);const P=N.camera;y.addPass(new h3(d,P)),y.addPass(C),y.addPass(I);const O=F=>{F.preventDefault(),h.onLost()};i.addEventListener("webglcontextlost",O),t.push(()=>i.removeEventListener("webglcontextlost",O));const E=wS(l),D=[],G=Y3(s,l,p);t.push(G.dispose);const H=new ze;let W=0,J=!0;const ft=(F,tt)=>{const Y=N.step(F);Tp(l,c.t,E),p.bays.forEach((nt,ut)=>D[ut]=wp(l,ut,c.t,E));const k=M.update(E,J||h.reducedMotion?1:1-Math.exp(-F*9));J=!1,c.playing&&!h.reducedMotion&&(W+=F*.6);let at=0;return p.rows.forEach((nt,ut)=>{for(let xt=0;xt<S[ut];xt++){const Xt=nt.x0+(xt*.5+W)%(S[ut]*.5);T.setMatrixAt(at++,H.makeScale(.07,.02,1.3).setPosition(Xt,.71,nt.z))}}),T.instanceMatrix.needsUpdate=!0,b.update(D,E,tt,P,c.playing,!h.reducedMotion),G.place(P,D,c.t,i.clientWidth,i.clientHeight),y.render(),Y||k};return t.push(c.onFrame((F,tt)=>(OT(),ft(F,tt)))),PT({renderer:o,scene:d,camera:P,crates:M,backdrop:[_,x,T],bays:b.group,look:N.look,startDistance:N.startDistance,flying:N.flying,frame:()=>ft(0,performance.now())})}let MS=!1;function Q3({model:o,clock:t,reducedMotion:i,onFail:s}){const l=je.useRef(null),c=je.useRef(null);return je.useEffect(()=>{const h=document.createElement("canvas");h.className="floor3d",h.setAttribute("role","img"),h.setAttribute("aria-label",`The floor of ${o.line.name} in three dimensions. The panels and the tags give the same facts as text.`),l.current.appendChild(h);let d=null;try{d=j3(h,c.current,o,t,{reducedMotion:i,flyIn:!MS,onLost:()=>s("The 3D view lost its graphics context, so this is the flat view.")}),MS=!0,window.__floorProbe=d.probe,window.__floorStages=Ts}catch(p){p instanceof yM?s("WebGL is not available in this browser, so this is the flat view."):(console.error(p),s("The 3D view could not be built (the browser console has the error), so this is the flat view."))}return()=>{d?.dispose(),delete window.__floorProbe,h.remove()}},[o,t,i]),j.jsxs(j.Fragment,{children:[j.jsx("div",{ref:l,className:"floor3d-host"}),j.jsx("div",{ref:c,className:"tags"})]})}const J3=[["floor","Floor"],["line","The line as built"],["whatif","What if"],["data","Data"]],$3="You asked for the flat view.",yS=o=>`${o.name} (seed ${o.seed}, ${o.runs} runs, ${o.created_at.slice(0,16)})`;function t2(){const o=ST(),{runs:t,first:i,second:s}=o,[l,c]=je.useState("floor"),[h,d]=je.useState(""),p=MT(),m=rx(i),_=rx(s),g=yT(m.line,p);je.useEffect(()=>{window.__floor=g?.clock},[g]);const x=j.jsxs("div",{className:"pickbar",children:[j.jsxs("label",{children:["Beside it",j.jsxs("select",{className:"pick",value:s,onChange:S=>o.setSecond(S.target.value),children:[j.jsx("option",{value:"",children:"(nothing)"}),t.filter(S=>S.id!==i).map(S=>j.jsx("option",{value:S.id,children:yS(S)},S.id))]})]}),i&&s&&j.jsx("a",{className:"button",href:mT(i,s),target:"_blank",rel:"noreferrer",children:"Compare the numbers"})]});return j.jsxs("div",{className:`app tab-${l}`,children:[j.jsxs("header",{className:"top",children:[j.jsx("span",{className:"brand",children:"factory twin"}),j.jsxs("p",{className:"about","data-fig":"about",children:["A production line simulated from a week of its event logs (synthetic here): where it jams, and what a change would do. By ",j.jsx("a",{href:"https://tarangj.com/portfolio/",children:"Tarang Jammalamadaka"}),"."]}),j.jsxs("label",{className:"run-pick",children:[j.jsx("span",{className:"sr",children:"Run"}),j.jsx("select",{className:"pick",value:i,onChange:S=>o.setFirst(S.target.value),children:t.map(S=>j.jsx("option",{value:S.id,children:yS(S)},S.id))})]}),j.jsx("nav",{className:"tabs","aria-label":"Views",children:J3.map(([S,T])=>j.jsx("button",{type:"button",className:l===S?"on":"","aria-current":l===S?"page":void 0,onClick:()=>c(S),children:T},S))})]}),j.jsxs("div",{className:"notices",children:[o.error&&j.jsxs("p",{className:"warn",children:["The API could not be reached: ",o.error]}),!o.error&&t.length===0&&j.jsx("p",{className:"warn",children:"No stored factory run was found. Run a scenario first."}),m.error&&j.jsxs("p",{className:"warn",children:["This run cannot be drawn: ",m.error]}),_.error&&j.jsxs("p",{className:"warn",children:["The second run cannot be drawn: ",_.error]})]}),l==="floor"&&m.line&&g&&g.model.line===m.line&&j.jsxs("main",{className:"floor","data-run":m.line.run_id,children:[j.jsx("div",{className:"stage",children:h?j.jsx(AT,{model:g.model,clock:g.clock,why:h}):j.jsx(Q3,{model:g.model,clock:g.clock,reducedMotion:p,onFail:d},m.line.run_id)}),j.jsx(TT,{line:m.line}),j.jsx(cx,{runs:t,shown:i,nearby:o.nearby,onPick:o.setFirst}),j.jsxs("div",{className:"dock",children:[j.jsxs("p",{className:"hint",children:[h?"":"Drag to walk round the line. Scroll to come closer. ","Click or drag the strip to jump in time. Crates glide between spots so the eye can follow them; the logs record no travel time, and stops drawn at random in a run are not shown. One crate is one job, or one lot when a what-if splits jobs."," ",j.jsx("button",{type:"button",className:"link",onClick:()=>d(h?"":$3),children:h?"Show the 3D view":"Show the flat view"})]}),j.jsx(UT,{model:g.model,clock:g.clock})]})]}),l==="line"&&j.jsxs("main",{className:"sheet",children:[x,j.jsxs("div",{className:"runs",children:[m.line&&j.jsx(lx,{line:m.line},m.line.run_id),_.line&&j.jsx(lx,{line:_.line},_.line.run_id)]})]}),l==="whatif"&&j.jsxs("main",{className:"sheet",children:[j.jsx(cx,{runs:t,shown:i,nearby:o.nearby,onPick:o.setFirst}),j.jsx("h3",{children:"Two runs measure by measure"}),j.jsx("p",{className:"sub",children:'Pick a second run to open the stored comparison of every measure, or to read both in full under "The line as built".'}),x]}),l==="data"&&j.jsxs("main",{className:"sheet",children:[j.jsx("h2",{children:"Data"}),j.jsx("p",{className:"sub",children:`This copy shows synthetic example runs as the local API answered for them on ${fT}; each was redrawn from its stored scenario and checked against its stored numbers then. It holds no logs of anyone's, and there is nothing here to delete. Run factory twin on your own machine to load your logs.`}),m.line&&j.jsx("p",{children:j.jsx("a",{className:"button",href:TS(m.line),target:"_blank",rel:"noreferrer",children:"Open this run's report"})}),!1]})]})}cT.createRoot(document.getElementById("root")).render(j.jsx(je.StrictMode,{children:j.jsx(t2,{})}));
