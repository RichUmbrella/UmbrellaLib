"use strict";
try {
(()=>{var Lh=Object.create;var fu=Object.defineProperty;var Nh=Object.getOwnPropertyDescriptor;var Th=Object.getOwnPropertyNames;var Ph=Object.getPrototypeOf,Rh=Object.prototype.hasOwnProperty;var Nt=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var $h=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let l of Th(t))!Rh.call(e,l)&&l!==n&&fu(e,l,{get:()=>t[l],enumerable:!(r=Nh(t,l))||r.enumerable});return e};var On=(e,t,n)=>(n=e!=null?Lh(Ph(e)):{},$h(t||!e||!e.__esModule?fu(n,"default",{value:e,enumerable:!0}):n,e));var Su=Nt(X=>{"use strict";var Lr=Symbol.for("react.element"),zh=Symbol.for("react.portal"),_h=Symbol.for("react.fragment"),Ah=Symbol.for("react.strict_mode"),Fh=Symbol.for("react.profiler"),Ih=Symbol.for("react.provider"),Dh=Symbol.for("react.context"),Oh=Symbol.for("react.forward_ref"),Uh=Symbol.for("react.suspense"),Bh=Symbol.for("react.memo"),Hh=Symbol.for("react.lazy"),gu=Symbol.iterator;function jh(e){return e===null||typeof e!="object"?null:(e=gu&&e[gu]||e["@@iterator"],typeof e=="function"?e:null)}var mu={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},vu=Object.assign,yu={};function Un(e,t,n){this.props=e,this.context=t,this.refs=yu,this.updater=n||mu}Un.prototype.isReactComponent={};Un.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Un.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function bu(){}bu.prototype=Un.prototype;function Go(e,t,n){this.props=e,this.context=t,this.refs=yu,this.updater=n||mu}var Xo=Go.prototype=new bu;Xo.constructor=Go;vu(Xo,Un.prototype);Xo.isPureReactComponent=!0;var pu=Array.isArray,xu=Object.prototype.hasOwnProperty,qo={current:null},wu={key:!0,ref:!0,__self:!0,__source:!0};function ku(e,t,n){var r,l={},i=null,o=null;if(t!=null)for(r in t.ref!==void 0&&(o=t.ref),t.key!==void 0&&(i=""+t.key),t)xu.call(t,r)&&!wu.hasOwnProperty(r)&&(l[r]=t[r]);var a=arguments.length-2;if(a===1)l.children=n;else if(1<a){for(var s=Array(a),c=0;c<a;c++)s[c]=arguments[c+2];l.children=s}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)l[r]===void 0&&(l[r]=a[r]);return{$$typeof:Lr,type:e,key:i,ref:o,props:l,_owner:qo.current}}function Wh(e,t){return{$$typeof:Lr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Qo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Lr}function Vh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var hu=/\/+/g;function Vo(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Vh(""+e.key):t.toString(36)}function Hl(e,t,n,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Lr:case zh:o=!0}}if(o)return o=e,l=l(o),e=r===""?"."+Vo(o,0):r,pu(l)?(n="",e!=null&&(n=e.replace(hu,"$&/")+"/"),Hl(l,t,n,"",function(c){return c})):l!=null&&(Qo(l)&&(l=Wh(l,n+(!l.key||o&&o.key===l.key?"":(""+l.key).replace(hu,"$&/")+"/")+e)),t.push(l)),1;if(o=0,r=r===""?".":r+":",pu(e))for(var a=0;a<e.length;a++){i=e[a];var s=r+Vo(i,a);o+=Hl(i,t,n,s,l)}else if(s=jh(e),typeof s=="function")for(e=s.call(e),a=0;!(i=e.next()).done;)i=i.value,s=r+Vo(i,a++),o+=Hl(i,t,n,s,l);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return o}function Bl(e,t,n){if(e==null)return e;var r=[],l=0;return Hl(e,r,"","",function(i){return t.call(n,i,l++)}),r}function Gh(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Ie={current:null},jl={transition:null},Xh={ReactCurrentDispatcher:Ie,ReactCurrentBatchConfig:jl,ReactCurrentOwner:qo};function Eu(){throw Error("act(...) is not supported in production builds of React.")}X.Children={map:Bl,forEach:function(e,t,n){Bl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Bl(e,function(){t++}),t},toArray:function(e){return Bl(e,function(t){return t})||[]},only:function(e){if(!Qo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};X.Component=Un;X.Fragment=_h;X.Profiler=Fh;X.PureComponent=Go;X.StrictMode=Ah;X.Suspense=Uh;X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xh;X.act=Eu;X.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=vu({},e.props),l=e.key,i=e.ref,o=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,o=qo.current),t.key!==void 0&&(l=""+t.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(s in t)xu.call(t,s)&&!wu.hasOwnProperty(s)&&(r[s]=t[s]===void 0&&a!==void 0?a[s]:t[s])}var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){a=Array(s);for(var c=0;c<s;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Lr,type:e.type,key:l,ref:i,props:r,_owner:o}};X.createContext=function(e){return e={$$typeof:Dh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ih,_context:e},e.Consumer=e};X.createElement=ku;X.createFactory=function(e){var t=ku.bind(null,e);return t.type=e,t};X.createRef=function(){return{current:null}};X.forwardRef=function(e){return{$$typeof:Oh,render:e}};X.isValidElement=Qo;X.lazy=function(e){return{$$typeof:Hh,_payload:{_status:-1,_result:e},_init:Gh}};X.memo=function(e,t){return{$$typeof:Bh,type:e,compare:t===void 0?null:t}};X.startTransition=function(e){var t=jl.transition;jl.transition={};try{e()}finally{jl.transition=t}};X.unstable_act=Eu;X.useCallback=function(e,t){return Ie.current.useCallback(e,t)};X.useContext=function(e){return Ie.current.useContext(e)};X.useDebugValue=function(){};X.useDeferredValue=function(e){return Ie.current.useDeferredValue(e)};X.useEffect=function(e,t){return Ie.current.useEffect(e,t)};X.useId=function(){return Ie.current.useId()};X.useImperativeHandle=function(e,t,n){return Ie.current.useImperativeHandle(e,t,n)};X.useInsertionEffect=function(e,t){return Ie.current.useInsertionEffect(e,t)};X.useLayoutEffect=function(e,t){return Ie.current.useLayoutEffect(e,t)};X.useMemo=function(e,t){return Ie.current.useMemo(e,t)};X.useReducer=function(e,t,n){return Ie.current.useReducer(e,t,n)};X.useRef=function(e){return Ie.current.useRef(e)};X.useState=function(e){return Ie.current.useState(e)};X.useSyncExternalStore=function(e,t,n){return Ie.current.useSyncExternalStore(e,t,n)};X.useTransition=function(){return Ie.current.useTransition()};X.version="18.3.1"});var Nr=Nt(($y,Mu)=>{"use strict";Mu.exports=Su()});var Au=Nt(se=>{"use strict";function Jo(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,l=e[r];if(0<Wl(l,t))e[r]=t,e[n]=l,n=r;else break e}}function ut(e){return e.length===0?null:e[0]}function Gl(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,l=e.length,i=l>>>1;r<i;){var o=2*(r+1)-1,a=e[o],s=o+1,c=e[s];if(0>Wl(a,n))s<l&&0>Wl(c,a)?(e[r]=c,e[s]=n,r=s):(e[r]=a,e[o]=n,r=o);else if(s<l&&0>Wl(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Wl(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}typeof performance=="object"&&typeof performance.now=="function"?(Cu=performance,se.unstable_now=function(){return Cu.now()}):(Ko=Date,Lu=Ko.now(),se.unstable_now=function(){return Ko.now()-Lu});var Cu,Ko,Lu,xt=[],Ut=[],qh=1,tt=null,$e=3,Xl=!1,pn=!1,Pr=!1,Pu=typeof setTimeout=="function"?setTimeout:null,Ru=typeof clearTimeout=="function"?clearTimeout:null,Nu=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function ea(e){for(var t=ut(Ut);t!==null;){if(t.callback===null)Gl(Ut);else if(t.startTime<=e)Gl(Ut),t.sortIndex=t.expirationTime,Jo(xt,t);else break;t=ut(Ut)}}function ta(e){if(Pr=!1,ea(e),!pn)if(ut(xt)!==null)pn=!0,ra(na);else{var t=ut(Ut);t!==null&&la(ta,t.startTime-e)}}function na(e,t){pn=!1,Pr&&(Pr=!1,Ru(Rr),Rr=-1),Xl=!0;var n=$e;try{for(ea(t),tt=ut(xt);tt!==null&&(!(tt.expirationTime>t)||e&&!_u());){var r=tt.callback;if(typeof r=="function"){tt.callback=null,$e=tt.priorityLevel;var l=r(tt.expirationTime<=t);t=se.unstable_now(),typeof l=="function"?tt.callback=l:tt===ut(xt)&&Gl(xt),ea(t)}else Gl(xt);tt=ut(xt)}if(tt!==null)var i=!0;else{var o=ut(Ut);o!==null&&la(ta,o.startTime-t),i=!1}return i}finally{tt=null,$e=n,Xl=!1}}var ql=!1,Vl=null,Rr=-1,$u=5,zu=-1;function _u(){return!(se.unstable_now()-zu<$u)}function Yo(){if(Vl!==null){var e=se.unstable_now();zu=e;var t=!0;try{t=Vl(!0,e)}finally{t?Tr():(ql=!1,Vl=null)}}else ql=!1}var Tr;typeof Nu=="function"?Tr=function(){Nu(Yo)}:typeof MessageChannel<"u"?(Zo=new MessageChannel,Tu=Zo.port2,Zo.port1.onmessage=Yo,Tr=function(){Tu.postMessage(null)}):Tr=function(){Pu(Yo,0)};var Zo,Tu;function ra(e){Vl=e,ql||(ql=!0,Tr())}function la(e,t){Rr=Pu(function(){e(se.unstable_now())},t)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_continueExecution=function(){pn||Xl||(pn=!0,ra(na))};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$u=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return $e};se.unstable_getFirstCallbackNode=function(){return ut(xt)};se.unstable_next=function(e){switch($e){case 1:case 2:case 3:var t=3;break;default:t=$e}var n=$e;$e=t;try{return e()}finally{$e=n}};se.unstable_pauseExecution=function(){};se.unstable_requestPaint=function(){};se.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=$e;$e=e;try{return t()}finally{$e=n}};se.unstable_scheduleCallback=function(e,t,n){var r=se.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return l=n+l,e={id:qh++,callback:t,priorityLevel:e,startTime:n,expirationTime:l,sortIndex:-1},n>r?(e.sortIndex=n,Jo(Ut,e),ut(xt)===null&&e===ut(Ut)&&(Pr?(Ru(Rr),Rr=-1):Pr=!0,la(ta,n-r))):(e.sortIndex=l,Jo(xt,e),pn||Xl||(pn=!0,ra(na))),e};se.unstable_shouldYield=_u;se.unstable_wrapCallback=function(e){var t=$e;return function(){var n=$e;$e=t;try{return e.apply(this,arguments)}finally{$e=n}}}});var Iu=Nt((_y,Fu)=>{"use strict";Fu.exports=Au()});var Hg=Nt(Ze=>{"use strict";var Qh=Nr(),Ke=Iu();function $(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Wd=new Set,Jr={};function Ln(e,t){ar(e,t),ar(e+"Capture",t)}function ar(e,t){for(Jr[e]=t,e=0;e<t.length;e++)Wd.add(t[e])}var _t=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),La=Object.prototype.hasOwnProperty,Kh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Du={},Ou={};function Yh(e){return La.call(Ou,e)?!0:La.call(Du,e)?!1:Kh.test(e)?Ou[e]=!0:(Du[e]=!0,!1)}function Zh(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Jh(e,t,n,r){if(t===null||typeof t>"u"||Zh(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Ue(e,t,n,r,l,i,o){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=o}var Te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Te[e]=new Ue(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Te[t]=new Ue(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Te[e]=new Ue(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Te[e]=new Ue(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Te[e]=new Ue(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Te[e]=new Ue(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Te[e]=new Ue(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Te[e]=new Ue(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Te[e]=new Ue(e,5,!1,e.toLowerCase(),null,!1,!1)});var bs=/[\-:]([a-z])/g;function xs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(bs,xs);Te[t]=new Ue(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(bs,xs);Te[t]=new Ue(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(bs,xs);Te[t]=new Ue(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Te[e]=new Ue(e,1,!1,e.toLowerCase(),null,!1,!1)});Te.xlinkHref=new Ue("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Te[e]=new Ue(e,1,!1,e.toLowerCase(),null,!0,!0)});function ws(e,t,n,r){var l=Te.hasOwnProperty(t)?Te[t]:null;(l!==null?l.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Jh(t,n,l,r)&&(n=null),r||l===null?Yh(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):l.mustUseProperty?e[l.propertyName]=n===null?l.type===3?!1:"":n:(t=l.attributeName,r=l.attributeNamespace,n===null?e.removeAttribute(t):(l=l.type,n=l===3||l===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Dt=Qh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ql=Symbol.for("react.element"),jn=Symbol.for("react.portal"),Wn=Symbol.for("react.fragment"),ks=Symbol.for("react.strict_mode"),Na=Symbol.for("react.profiler"),Vd=Symbol.for("react.provider"),Gd=Symbol.for("react.context"),Es=Symbol.for("react.forward_ref"),Ta=Symbol.for("react.suspense"),Pa=Symbol.for("react.suspense_list"),Ss=Symbol.for("react.memo"),Ht=Symbol.for("react.lazy"),Xd=Symbol.for("react.offscreen"),Uu=Symbol.iterator;function $r(e){return e===null||typeof e!="object"?null:(e=Uu&&e[Uu]||e["@@iterator"],typeof e=="function"?e:null)}var me=Object.assign,ia;function Ur(e){if(ia===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ia=t&&t[1]||""}return`
`+ia+e}var oa=!1;function aa(e,t){if(!e||oa)return"";oa=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),i=r.stack.split(`
`),o=l.length-1,a=i.length-1;1<=o&&0<=a&&l[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(l[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||l[o]!==i[a]){var s=`
`+l[o].replace(" at new "," at ");return e.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",e.displayName)),s}while(1<=o&&0<=a);break}}}finally{oa=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Ur(e):""}function e0(e){switch(e.tag){case 5:return Ur(e.type);case 16:return Ur("Lazy");case 13:return Ur("Suspense");case 19:return Ur("SuspenseList");case 0:case 2:case 15:return e=aa(e.type,!1),e;case 11:return e=aa(e.type.render,!1),e;case 1:return e=aa(e.type,!0),e;default:return""}}function Ra(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wn:return"Fragment";case jn:return"Portal";case Na:return"Profiler";case ks:return"StrictMode";case Ta:return"Suspense";case Pa:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Gd:return(e.displayName||"Context")+".Consumer";case Vd:return(e._context.displayName||"Context")+".Provider";case Es:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ss:return t=e.displayName||null,t!==null?t:Ra(e.type)||"Memo";case Ht:t=e._payload,e=e._init;try{return Ra(e(t))}catch{}}return null}function t0(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ra(t);case 8:return t===ks?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function nn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function qd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function n0(e){var t=qd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Kl(e){e._valueTracker||(e._valueTracker=n0(e))}function Qd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=qd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function Si(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $a(e,t){var n=t.checked;return me({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Bu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=nn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Kd(e,t){t=t.checked,t!=null&&ws(e,"checked",t,!1)}function za(e,t){Kd(e,t);var n=nn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?_a(e,t.type,n):t.hasOwnProperty("defaultValue")&&_a(e,t.type,nn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Hu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function _a(e,t,n){(t!=="number"||Si(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Br=Array.isArray;function tr(e,t,n,r){if(e=e.options,t){t={};for(var l=0;l<n.length;l++)t["$"+n[l]]=!0;for(n=0;n<e.length;n++)l=t.hasOwnProperty("$"+e[n].value),e[n].selected!==l&&(e[n].selected=l),l&&r&&(e[n].defaultSelected=!0)}else{for(n=""+nn(n),t=null,l=0;l<e.length;l++){if(e[l].value===n){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Aa(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error($(91));return me({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ju(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error($(92));if(Br(n)){if(1<n.length)throw Error($(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:nn(n)}}function Yd(e,t){var n=nn(t.value),r=nn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Wu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Zd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fa(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Zd(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Yl,Jd=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,l){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,l)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Yl=Yl||document.createElement("div"),Yl.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Yl.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function el(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Wr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},r0=["Webkit","ms","Moz","O"];Object.keys(Wr).forEach(function(e){r0.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Wr[t]=Wr[e]})});function ef(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Wr.hasOwnProperty(e)&&Wr[e]?(""+t).trim():t+"px"}function tf(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,l=ef(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,l):e[n]=l}}var l0=me({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ia(e,t){if(t){if(l0[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error($(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error($(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error($(61))}if(t.style!=null&&typeof t.style!="object")throw Error($(62))}}function Da(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oa=null;function Ms(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ua=null,nr=null,rr=null;function Vu(e){if(e=yl(e)){if(typeof Ua!="function")throw Error($(280));var t=e.stateNode;t&&(t=Zi(t),Ua(e.stateNode,e.type,t))}}function nf(e){nr?rr?rr.push(e):rr=[e]:nr=e}function rf(){if(nr){var e=nr,t=rr;if(rr=nr=null,Vu(e),t)for(e=0;e<t.length;e++)Vu(t[e])}}function lf(e,t){return e(t)}function of(){}var sa=!1;function af(e,t,n){if(sa)return e(t,n);sa=!0;try{return lf(e,t,n)}finally{sa=!1,(nr!==null||rr!==null)&&(of(),rf())}}function tl(e,t){var n=e.stateNode;if(n===null)return null;var r=Zi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error($(231,t,typeof n));return n}var Ba=!1;if(_t)try{Bn={},Object.defineProperty(Bn,"passive",{get:function(){Ba=!0}}),window.addEventListener("test",Bn,Bn),window.removeEventListener("test",Bn,Bn)}catch{Ba=!1}var Bn;function i0(e,t,n,r,l,i,o,a,s){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(f){this.onError(f)}}var Vr=!1,Mi=null,Ci=!1,Ha=null,o0={onError:function(e){Vr=!0,Mi=e}};function a0(e,t,n,r,l,i,o,a,s){Vr=!1,Mi=null,i0.apply(o0,arguments)}function s0(e,t,n,r,l,i,o,a,s){if(a0.apply(this,arguments),Vr){if(Vr){var c=Mi;Vr=!1,Mi=null}else throw Error($(198));Ci||(Ci=!0,Ha=c)}}function Nn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function sf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Gu(e){if(Nn(e)!==e)throw Error($(188))}function c0(e){var t=e.alternate;if(!t){if(t=Nn(e),t===null)throw Error($(188));return t!==e?null:e}for(var n=e,r=t;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){n=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Gu(l),e;if(i===r)return Gu(l),t;i=i.sibling}throw Error($(188))}if(n.return!==r.return)n=l,r=i;else{for(var o=!1,a=l.child;a;){if(a===n){o=!0,n=l,r=i;break}if(a===r){o=!0,r=l,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=l;break}if(a===r){o=!0,r=i,n=l;break}a=a.sibling}if(!o)throw Error($(189))}}if(n.alternate!==r)throw Error($(190))}if(n.tag!==3)throw Error($(188));return n.stateNode.current===n?e:t}function cf(e){return e=c0(e),e!==null?uf(e):null}function uf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=uf(e);if(t!==null)return t;e=e.sibling}return null}var df=Ke.unstable_scheduleCallback,Xu=Ke.unstable_cancelCallback,u0=Ke.unstable_shouldYield,d0=Ke.unstable_requestPaint,be=Ke.unstable_now,f0=Ke.unstable_getCurrentPriorityLevel,Cs=Ke.unstable_ImmediatePriority,ff=Ke.unstable_UserBlockingPriority,Li=Ke.unstable_NormalPriority,g0=Ke.unstable_LowPriority,gf=Ke.unstable_IdlePriority,qi=null,St=null;function p0(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(qi,e,void 0,(e.current.flags&128)===128)}catch{}}var ht=Math.clz32?Math.clz32:v0,h0=Math.log,m0=Math.LN2;function v0(e){return e>>>=0,e===0?32:31-(h0(e)/m0|0)|0}var Zl=64,Jl=4194304;function Hr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Ni(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,o=n&268435455;if(o!==0){var a=o&~l;a!==0?r=Hr(a):(i&=o,i!==0&&(r=Hr(i)))}else o=n&~l,o!==0?r=Hr(o):i!==0&&(r=Hr(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&l)===0&&(l=r&-r,i=t&-t,l>=i||l===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ht(t),l=1<<n,r|=e[n],t&=~l;return r}function y0(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function b0(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var o=31-ht(i),a=1<<o,s=l[o];s===-1?((a&n)===0||(a&r)!==0)&&(l[o]=y0(a,t)):s<=t&&(e.expiredLanes|=a),i&=~a}}function ja(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function pf(){var e=Zl;return Zl<<=1,(Zl&4194240)===0&&(Zl=64),e}function ca(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ml(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ht(t),e[t]=n}function x0(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var l=31-ht(n),i=1<<l;t[l]=0,r[l]=-1,e[l]=-1,n&=~i}}function Ls(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ht(n),l=1<<r;l&t|e[r]&t&&(e[r]|=t),n&=~l}}var re=0;function hf(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var mf,Ns,vf,yf,bf,Wa=!1,ei=[],qt=null,Qt=null,Kt=null,nl=new Map,rl=new Map,Wt=[],w0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qu(e,t){switch(e){case"focusin":case"focusout":qt=null;break;case"dragenter":case"dragleave":Qt=null;break;case"mouseover":case"mouseout":Kt=null;break;case"pointerover":case"pointerout":nl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rl.delete(t.pointerId)}}function zr(e,t,n,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},t!==null&&(t=yl(t),t!==null&&Ns(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function k0(e,t,n,r,l){switch(t){case"focusin":return qt=zr(qt,e,t,n,r,l),!0;case"dragenter":return Qt=zr(Qt,e,t,n,r,l),!0;case"mouseover":return Kt=zr(Kt,e,t,n,r,l),!0;case"pointerover":var i=l.pointerId;return nl.set(i,zr(nl.get(i)||null,e,t,n,r,l)),!0;case"gotpointercapture":return i=l.pointerId,rl.set(i,zr(rl.get(i)||null,e,t,n,r,l)),!0}return!1}function xf(e){var t=vn(e.target);if(t!==null){var n=Nn(t);if(n!==null){if(t=n.tag,t===13){if(t=sf(n),t!==null){e.blockedOn=t,bf(e.priority,function(){vf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pi(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Va(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Oa=r,n.target.dispatchEvent(r),Oa=null}else return t=yl(n),t!==null&&Ns(t),e.blockedOn=n,!1;t.shift()}return!0}function Qu(e,t,n){pi(e)&&n.delete(t)}function E0(){Wa=!1,qt!==null&&pi(qt)&&(qt=null),Qt!==null&&pi(Qt)&&(Qt=null),Kt!==null&&pi(Kt)&&(Kt=null),nl.forEach(Qu),rl.forEach(Qu)}function _r(e,t){e.blockedOn===t&&(e.blockedOn=null,Wa||(Wa=!0,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,E0)))}function ll(e){function t(l){return _r(l,e)}if(0<ei.length){_r(ei[0],e);for(var n=1;n<ei.length;n++){var r=ei[n];r.blockedOn===e&&(r.blockedOn=null)}}for(qt!==null&&_r(qt,e),Qt!==null&&_r(Qt,e),Kt!==null&&_r(Kt,e),nl.forEach(t),rl.forEach(t),n=0;n<Wt.length;n++)r=Wt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Wt.length&&(n=Wt[0],n.blockedOn===null);)xf(n),n.blockedOn===null&&Wt.shift()}var lr=Dt.ReactCurrentBatchConfig,Ti=!0;function S0(e,t,n,r){var l=re,i=lr.transition;lr.transition=null;try{re=1,Ts(e,t,n,r)}finally{re=l,lr.transition=i}}function M0(e,t,n,r){var l=re,i=lr.transition;lr.transition=null;try{re=4,Ts(e,t,n,r)}finally{re=l,lr.transition=i}}function Ts(e,t,n,r){if(Ti){var l=Va(e,t,n,r);if(l===null)ma(e,t,r,Pi,n),qu(e,r);else if(k0(l,e,t,n,r))r.stopPropagation();else if(qu(e,r),t&4&&-1<w0.indexOf(e)){for(;l!==null;){var i=yl(l);if(i!==null&&mf(i),i=Va(e,t,n,r),i===null&&ma(e,t,r,Pi,n),i===l)break;l=i}l!==null&&r.stopPropagation()}else ma(e,t,r,null,n)}}var Pi=null;function Va(e,t,n,r){if(Pi=null,e=Ms(r),e=vn(e),e!==null)if(t=Nn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=sf(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Pi=e,null}function wf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(f0()){case Cs:return 1;case ff:return 4;case Li:case g0:return 16;case gf:return 536870912;default:return 16}default:return 16}}var Gt=null,Ps=null,hi=null;function kf(){if(hi)return hi;var e,t=Ps,n=t.length,r,l="value"in Gt?Gt.value:Gt.textContent,i=l.length;for(e=0;e<n&&t[e]===l[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===l[i-r];r++);return hi=l.slice(e,1<r?1-r:void 0)}function mi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ti(){return!0}function Ku(){return!1}function Ye(e){function t(n,r,l,i,o){this._reactName=n,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(n=e[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?ti:Ku,this.isPropagationStopped=Ku,this}return me(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ti)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ti)},persist:function(){},isPersistent:ti}),t}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rs=Ye(pr),vl=me({},pr,{view:0,detail:0}),C0=Ye(vl),ua,da,Ar,Qi=me({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$s,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ar&&(Ar&&e.type==="mousemove"?(ua=e.screenX-Ar.screenX,da=e.screenY-Ar.screenY):da=ua=0,Ar=e),ua)},movementY:function(e){return"movementY"in e?e.movementY:da}}),Yu=Ye(Qi),L0=me({},Qi,{dataTransfer:0}),N0=Ye(L0),T0=me({},vl,{relatedTarget:0}),fa=Ye(T0),P0=me({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),R0=Ye(P0),$0=me({},pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),z0=Ye($0),_0=me({},pr,{data:0}),Zu=Ye(_0),A0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},F0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},I0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function D0(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=I0[e])?!!t[e]:!1}function $s(){return D0}var O0=me({},vl,{key:function(e){if(e.key){var t=A0[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=mi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?F0[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$s,charCode:function(e){return e.type==="keypress"?mi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?mi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),U0=Ye(O0),B0=me({},Qi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ju=Ye(B0),H0=me({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$s}),j0=Ye(H0),W0=me({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),V0=Ye(W0),G0=me({},Qi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),X0=Ye(G0),q0=[9,13,27,32],zs=_t&&"CompositionEvent"in window,Gr=null;_t&&"documentMode"in document&&(Gr=document.documentMode);var Q0=_t&&"TextEvent"in window&&!Gr,Ef=_t&&(!zs||Gr&&8<Gr&&11>=Gr),ed=" ",td=!1;function Sf(e,t){switch(e){case"keyup":return q0.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Mf(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Vn=!1;function K0(e,t){switch(e){case"compositionend":return Mf(t);case"keypress":return t.which!==32?null:(td=!0,ed);case"textInput":return e=t.data,e===ed&&td?null:e;default:return null}}function Y0(e,t){if(Vn)return e==="compositionend"||!zs&&Sf(e,t)?(e=kf(),hi=Ps=Gt=null,Vn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ef&&t.locale!=="ko"?null:t.data;default:return null}}var Z0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nd(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Z0[e.type]:t==="textarea"}function Cf(e,t,n,r){nf(r),t=Ri(t,"onChange"),0<t.length&&(n=new Rs("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Xr=null,il=null;function J0(e){If(e,0)}function Ki(e){var t=qn(e);if(Qd(t))return e}function em(e,t){if(e==="change")return t}var Lf=!1;_t&&(_t?(ri="oninput"in document,ri||(ga=document.createElement("div"),ga.setAttribute("oninput","return;"),ri=typeof ga.oninput=="function"),ni=ri):ni=!1,Lf=ni&&(!document.documentMode||9<document.documentMode));var ni,ri,ga;function rd(){Xr&&(Xr.detachEvent("onpropertychange",Nf),il=Xr=null)}function Nf(e){if(e.propertyName==="value"&&Ki(il)){var t=[];Cf(t,il,e,Ms(e)),af(J0,t)}}function tm(e,t,n){e==="focusin"?(rd(),Xr=t,il=n,Xr.attachEvent("onpropertychange",Nf)):e==="focusout"&&rd()}function nm(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ki(il)}function rm(e,t){if(e==="click")return Ki(t)}function lm(e,t){if(e==="input"||e==="change")return Ki(t)}function im(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var vt=typeof Object.is=="function"?Object.is:im;function ol(e,t){if(vt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var l=n[r];if(!La.call(t,l)||!vt(e[l],t[l]))return!1}return!0}function ld(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function id(e,t){var n=ld(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ld(n)}}function Tf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Tf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Pf(){for(var e=window,t=Si();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Si(e.document)}return t}function _s(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function om(e){var t=Pf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Tf(n.ownerDocument.documentElement,n)){if(r!==null&&_s(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var l=n.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=id(n,i);var o=id(n,r);l&&o&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==o.node||e.focusOffset!==o.offset)&&(t=t.createRange(),t.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(o.node,o.offset)):(t.setEnd(o.node,o.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var am=_t&&"documentMode"in document&&11>=document.documentMode,Gn=null,Ga=null,qr=null,Xa=!1;function od(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Xa||Gn==null||Gn!==Si(r)||(r=Gn,"selectionStart"in r&&_s(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),qr&&ol(qr,r)||(qr=r,r=Ri(Ga,"onSelect"),0<r.length&&(t=new Rs("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Gn)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Xn={animationend:li("Animation","AnimationEnd"),animationiteration:li("Animation","AnimationIteration"),animationstart:li("Animation","AnimationStart"),transitionend:li("Transition","TransitionEnd")},pa={},Rf={};_t&&(Rf=document.createElement("div").style,"AnimationEvent"in window||(delete Xn.animationend.animation,delete Xn.animationiteration.animation,delete Xn.animationstart.animation),"TransitionEvent"in window||delete Xn.transitionend.transition);function Yi(e){if(pa[e])return pa[e];if(!Xn[e])return e;var t=Xn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Rf)return pa[e]=t[n];return e}var $f=Yi("animationend"),zf=Yi("animationiteration"),_f=Yi("animationstart"),Af=Yi("transitionend"),Ff=new Map,ad="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ln(e,t){Ff.set(e,t),Ln(t,[e])}for(ii=0;ii<ad.length;ii++)oi=ad[ii],sd=oi.toLowerCase(),cd=oi[0].toUpperCase()+oi.slice(1),ln(sd,"on"+cd);var oi,sd,cd,ii;ln($f,"onAnimationEnd");ln(zf,"onAnimationIteration");ln(_f,"onAnimationStart");ln("dblclick","onDoubleClick");ln("focusin","onFocus");ln("focusout","onBlur");ln(Af,"onTransitionEnd");ar("onMouseEnter",["mouseout","mouseover"]);ar("onMouseLeave",["mouseout","mouseover"]);ar("onPointerEnter",["pointerout","pointerover"]);ar("onPointerLeave",["pointerout","pointerover"]);Ln("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ln("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ln("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ln("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ln("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ln("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sm=new Set("cancel close invalid load scroll toggle".split(" ").concat(jr));function ud(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,s0(r,t,void 0,e),e.currentTarget=null}function If(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],l=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var o=r.length-1;0<=o;o--){var a=r[o],s=a.instance,c=a.currentTarget;if(a=a.listener,s!==i&&l.isPropagationStopped())break e;ud(l,a,c),i=s}else for(o=0;o<r.length;o++){if(a=r[o],s=a.instance,c=a.currentTarget,a=a.listener,s!==i&&l.isPropagationStopped())break e;ud(l,a,c),i=s}}}if(Ci)throw e=Ha,Ci=!1,Ha=null,e}function ue(e,t){var n=t[Za];n===void 0&&(n=t[Za]=new Set);var r=e+"__bubble";n.has(r)||(Df(t,e,2,!1),n.add(r))}function ha(e,t,n){var r=0;t&&(r|=4),Df(n,e,r,t)}var ai="_reactListening"+Math.random().toString(36).slice(2);function al(e){if(!e[ai]){e[ai]=!0,Wd.forEach(function(n){n!=="selectionchange"&&(sm.has(n)||ha(n,!1,e),ha(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ai]||(t[ai]=!0,ha("selectionchange",!1,t))}}function Df(e,t,n,r){switch(wf(t)){case 1:var l=S0;break;case 4:l=M0;break;default:l=Ts}n=l.bind(null,t,n,e),l=void 0,!Ba||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(t,n,{capture:!0,passive:l}):e.addEventListener(t,n,!0):l!==void 0?e.addEventListener(t,n,{passive:l}):e.addEventListener(t,n,!1)}function ma(e,t,n,r,l){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(o===4)for(o=r.return;o!==null;){var s=o.tag;if((s===3||s===4)&&(s=o.stateNode.containerInfo,s===l||s.nodeType===8&&s.parentNode===l))return;o=o.return}for(;a!==null;){if(o=vn(a),o===null)return;if(s=o.tag,s===5||s===6){r=i=o;continue e}a=a.parentNode}}r=r.return}af(function(){var c=i,f=Ms(n),u=[];e:{var d=Ff.get(e);if(d!==void 0){var g=Rs,v=e;switch(e){case"keypress":if(mi(n)===0)break e;case"keydown":case"keyup":g=U0;break;case"focusin":v="focus",g=fa;break;case"focusout":v="blur",g=fa;break;case"beforeblur":case"afterblur":g=fa;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Yu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=N0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=j0;break;case $f:case zf:case _f:g=R0;break;case Af:g=V0;break;case"scroll":g=C0;break;case"wheel":g=X0;break;case"copy":case"cut":case"paste":g=z0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Ju}var w=(t&4)!==0,S=!w&&e==="scroll",p=w?d!==null?d+"Capture":null:d;w=[];for(var h=c,m;h!==null;){m=h;var y=m.stateNode;if(m.tag===5&&y!==null&&(m=y,p!==null&&(y=tl(h,p),y!=null&&w.push(sl(h,y,m)))),S)break;h=h.return}0<w.length&&(d=new g(d,v,null,n,f),u.push({event:d,listeners:w}))}}if((t&7)===0){e:{if(d=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",d&&n!==Oa&&(v=n.relatedTarget||n.fromElement)&&(vn(v)||v[At]))break e;if((g||d)&&(d=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,g?(v=n.relatedTarget||n.toElement,g=c,v=v?vn(v):null,v!==null&&(S=Nn(v),v!==S||v.tag!==5&&v.tag!==6)&&(v=null)):(g=null,v=c),g!==v)){if(w=Yu,y="onMouseLeave",p="onMouseEnter",h="mouse",(e==="pointerout"||e==="pointerover")&&(w=Ju,y="onPointerLeave",p="onPointerEnter",h="pointer"),S=g==null?d:qn(g),m=v==null?d:qn(v),d=new w(y,h+"leave",g,n,f),d.target=S,d.relatedTarget=m,y=null,vn(f)===c&&(w=new w(p,h+"enter",v,n,f),w.target=m,w.relatedTarget=S,y=w),S=y,g&&v)t:{for(w=g,p=v,h=0,m=w;m;m=Hn(m))h++;for(m=0,y=p;y;y=Hn(y))m++;for(;0<h-m;)w=Hn(w),h--;for(;0<m-h;)p=Hn(p),m--;for(;h--;){if(w===p||p!==null&&w===p.alternate)break t;w=Hn(w),p=Hn(p)}w=null}else w=null;g!==null&&dd(u,d,g,w,!1),v!==null&&S!==null&&dd(u,S,v,w,!0)}}e:{if(d=c?qn(c):window,g=d.nodeName&&d.nodeName.toLowerCase(),g==="select"||g==="input"&&d.type==="file")var k=em;else if(nd(d))if(Lf)k=lm;else{k=nm;var x=tm}else(g=d.nodeName)&&g.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(k=rm);if(k&&(k=k(e,c))){Cf(u,k,n,f);break e}x&&x(e,d,c),e==="focusout"&&(x=d._wrapperState)&&x.controlled&&d.type==="number"&&_a(d,"number",d.value)}switch(x=c?qn(c):window,e){case"focusin":(nd(x)||x.contentEditable==="true")&&(Gn=x,Ga=c,qr=null);break;case"focusout":qr=Ga=Gn=null;break;case"mousedown":Xa=!0;break;case"contextmenu":case"mouseup":case"dragend":Xa=!1,od(u,n,f);break;case"selectionchange":if(am)break;case"keydown":case"keyup":od(u,n,f)}var b;if(zs)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Vn?Sf(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Ef&&n.locale!=="ko"&&(Vn||E!=="onCompositionStart"?E==="onCompositionEnd"&&Vn&&(b=kf()):(Gt=f,Ps="value"in Gt?Gt.value:Gt.textContent,Vn=!0)),x=Ri(c,E),0<x.length&&(E=new Zu(E,e,null,n,f),u.push({event:E,listeners:x}),b?E.data=b:(b=Mf(n),b!==null&&(E.data=b)))),(b=Q0?K0(e,n):Y0(e,n))&&(c=Ri(c,"onBeforeInput"),0<c.length&&(f=new Zu("onBeforeInput","beforeinput",null,n,f),u.push({event:f,listeners:c}),f.data=b))}If(u,t)})}function sl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ri(e,t){for(var n=t+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=tl(e,n),i!=null&&r.unshift(sl(e,i,l)),i=tl(e,t),i!=null&&r.push(sl(e,i,l))),e=e.return}return r}function Hn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function dd(e,t,n,r,l){for(var i=t._reactName,o=[];n!==null&&n!==r;){var a=n,s=a.alternate,c=a.stateNode;if(s!==null&&s===r)break;a.tag===5&&c!==null&&(a=c,l?(s=tl(n,i),s!=null&&o.unshift(sl(n,s,a))):l||(s=tl(n,i),s!=null&&o.push(sl(n,s,a)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var cm=/\r\n?/g,um=/\u0000|\uFFFD/g;function fd(e){return(typeof e=="string"?e:""+e).replace(cm,`
`).replace(um,"")}function si(e,t,n){if(t=fd(t),fd(e)!==t&&n)throw Error($(425))}function $i(){}var qa=null,Qa=null;function Ka(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ya=typeof setTimeout=="function"?setTimeout:void 0,dm=typeof clearTimeout=="function"?clearTimeout:void 0,gd=typeof Promise=="function"?Promise:void 0,fm=typeof queueMicrotask=="function"?queueMicrotask:typeof gd<"u"?function(e){return gd.resolve(null).then(e).catch(gm)}:Ya;function gm(e){setTimeout(function(){throw e})}function va(e,t){var n=t,r=0;do{var l=n.nextSibling;if(e.removeChild(n),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(r===0){e.removeChild(l),ll(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=l}while(n);ll(t)}function Yt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function pd(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var hr=Math.random().toString(36).slice(2),Et="__reactFiber$"+hr,cl="__reactProps$"+hr,At="__reactContainer$"+hr,Za="__reactEvents$"+hr,pm="__reactListeners$"+hr,hm="__reactHandles$"+hr;function vn(e){var t=e[Et];if(t)return t;for(var n=e.parentNode;n;){if(t=n[At]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pd(e);e!==null;){if(n=e[Et])return n;e=pd(e)}return t}e=n,n=e.parentNode}return null}function yl(e){return e=e[Et]||e[At],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function qn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error($(33))}function Zi(e){return e[cl]||null}var Ja=[],Qn=-1;function on(e){return{current:e}}function de(e){0>Qn||(e.current=Ja[Qn],Ja[Qn]=null,Qn--)}function ce(e,t){Qn++,Ja[Qn]=e.current,e.current=t}var rn={},Fe=on(rn),je=on(!1),kn=rn;function sr(e,t){var n=e.type.contextTypes;if(!n)return rn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in n)l[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=l),l}function We(e){return e=e.childContextTypes,e!=null}function zi(){de(je),de(Fe)}function hd(e,t,n){if(Fe.current!==rn)throw Error($(168));ce(Fe,t),ce(je,n)}function Of(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var l in r)if(!(l in t))throw Error($(108,t0(e)||"Unknown",l));return me({},n,r)}function _i(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||rn,kn=Fe.current,ce(Fe,e),ce(je,je.current),!0}function md(e,t,n){var r=e.stateNode;if(!r)throw Error($(169));n?(e=Of(e,t,kn),r.__reactInternalMemoizedMergedChildContext=e,de(je),de(Fe),ce(Fe,e)):de(je),ce(je,n)}var Pt=null,Ji=!1,ya=!1;function Uf(e){Pt===null?Pt=[e]:Pt.push(e)}function mm(e){Ji=!0,Uf(e)}function an(){if(!ya&&Pt!==null){ya=!0;var e=0,t=re;try{var n=Pt;for(re=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}Pt=null,Ji=!1}catch(l){throw Pt!==null&&(Pt=Pt.slice(e+1)),df(Cs,an),l}finally{re=t,ya=!1}}return null}var Kn=[],Yn=0,Ai=null,Fi=0,nt=[],rt=0,En=null,Rt=1,$t="";function hn(e,t){Kn[Yn++]=Fi,Kn[Yn++]=Ai,Ai=e,Fi=t}function Bf(e,t,n){nt[rt++]=Rt,nt[rt++]=$t,nt[rt++]=En,En=e;var r=Rt;e=$t;var l=32-ht(r)-1;r&=~(1<<l),n+=1;var i=32-ht(t)+l;if(30<i){var o=l-l%5;i=(r&(1<<o)-1).toString(32),r>>=o,l-=o,Rt=1<<32-ht(t)+l|n<<l|r,$t=i+e}else Rt=1<<i|n<<l|r,$t=e}function As(e){e.return!==null&&(hn(e,1),Bf(e,1,0))}function Fs(e){for(;e===Ai;)Ai=Kn[--Yn],Kn[Yn]=null,Fi=Kn[--Yn],Kn[Yn]=null;for(;e===En;)En=nt[--rt],nt[rt]=null,$t=nt[--rt],nt[rt]=null,Rt=nt[--rt],nt[rt]=null}var Qe=null,qe=null,ge=!1,pt=null;function Hf(e,t){var n=lt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function vd(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Qe=e,qe=Yt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Qe=e,qe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=En!==null?{id:Rt,overflow:$t}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=lt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Qe=e,qe=null,!0):!1;default:return!1}}function es(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ts(e){if(ge){var t=qe;if(t){var n=t;if(!vd(e,t)){if(es(e))throw Error($(418));t=Yt(n.nextSibling);var r=Qe;t&&vd(e,t)?Hf(r,n):(e.flags=e.flags&-4097|2,ge=!1,Qe=e)}}else{if(es(e))throw Error($(418));e.flags=e.flags&-4097|2,ge=!1,Qe=e}}}function yd(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Qe=e}function ci(e){if(e!==Qe)return!1;if(!ge)return yd(e),ge=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ka(e.type,e.memoizedProps)),t&&(t=qe)){if(es(e))throw jf(),Error($(418));for(;t;)Hf(e,t),t=Yt(t.nextSibling)}if(yd(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){qe=Yt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}qe=null}}else qe=Qe?Yt(e.stateNode.nextSibling):null;return!0}function jf(){for(var e=qe;e;)e=Yt(e.nextSibling)}function cr(){qe=Qe=null,ge=!1}function Is(e){pt===null?pt=[e]:pt.push(e)}var vm=Dt.ReactCurrentBatchConfig;function Fr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error($(309));var r=n.stateNode}if(!r)throw Error($(147,e));var l=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(o){var a=l.refs;o===null?delete a[i]:a[i]=o},t._stringRef=i,t)}if(typeof e!="string")throw Error($(284));if(!n._owner)throw Error($(290,e))}return e}function ui(e,t){throw e=Object.prototype.toString.call(t),Error($(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function bd(e){var t=e._init;return t(e._payload)}function Wf(e){function t(p,h){if(e){var m=p.deletions;m===null?(p.deletions=[h],p.flags|=16):m.push(h)}}function n(p,h){if(!e)return null;for(;h!==null;)t(p,h),h=h.sibling;return null}function r(p,h){for(p=new Map;h!==null;)h.key!==null?p.set(h.key,h):p.set(h.index,h),h=h.sibling;return p}function l(p,h){return p=tn(p,h),p.index=0,p.sibling=null,p}function i(p,h,m){return p.index=m,e?(m=p.alternate,m!==null?(m=m.index,m<h?(p.flags|=2,h):m):(p.flags|=2,h)):(p.flags|=1048576,h)}function o(p){return e&&p.alternate===null&&(p.flags|=2),p}function a(p,h,m,y){return h===null||h.tag!==6?(h=Ma(m,p.mode,y),h.return=p,h):(h=l(h,m),h.return=p,h)}function s(p,h,m,y){var k=m.type;return k===Wn?f(p,h,m.props.children,y,m.key):h!==null&&(h.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ht&&bd(k)===h.type)?(y=l(h,m.props),y.ref=Fr(p,h,m),y.return=p,y):(y=Ei(m.type,m.key,m.props,null,p.mode,y),y.ref=Fr(p,h,m),y.return=p,y)}function c(p,h,m,y){return h===null||h.tag!==4||h.stateNode.containerInfo!==m.containerInfo||h.stateNode.implementation!==m.implementation?(h=Ca(m,p.mode,y),h.return=p,h):(h=l(h,m.children||[]),h.return=p,h)}function f(p,h,m,y,k){return h===null||h.tag!==7?(h=wn(m,p.mode,y,k),h.return=p,h):(h=l(h,m),h.return=p,h)}function u(p,h,m){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Ma(""+h,p.mode,m),h.return=p,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ql:return m=Ei(h.type,h.key,h.props,null,p.mode,m),m.ref=Fr(p,null,h),m.return=p,m;case jn:return h=Ca(h,p.mode,m),h.return=p,h;case Ht:var y=h._init;return u(p,y(h._payload),m)}if(Br(h)||$r(h))return h=wn(h,p.mode,m,null),h.return=p,h;ui(p,h)}return null}function d(p,h,m,y){var k=h!==null?h.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return k!==null?null:a(p,h,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ql:return m.key===k?s(p,h,m,y):null;case jn:return m.key===k?c(p,h,m,y):null;case Ht:return k=m._init,d(p,h,k(m._payload),y)}if(Br(m)||$r(m))return k!==null?null:f(p,h,m,y,null);ui(p,m)}return null}function g(p,h,m,y,k){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(m)||null,a(h,p,""+y,k);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ql:return p=p.get(y.key===null?m:y.key)||null,s(h,p,y,k);case jn:return p=p.get(y.key===null?m:y.key)||null,c(h,p,y,k);case Ht:var x=y._init;return g(p,h,m,x(y._payload),k)}if(Br(y)||$r(y))return p=p.get(m)||null,f(h,p,y,k,null);ui(h,y)}return null}function v(p,h,m,y){for(var k=null,x=null,b=h,E=h=0,T=null;b!==null&&E<m.length;E++){b.index>E?(T=b,b=null):T=b.sibling;var C=d(p,b,m[E],y);if(C===null){b===null&&(b=T);break}e&&b&&C.alternate===null&&t(p,b),h=i(C,h,E),x===null?k=C:x.sibling=C,x=C,b=T}if(E===m.length)return n(p,b),ge&&hn(p,E),k;if(b===null){for(;E<m.length;E++)b=u(p,m[E],y),b!==null&&(h=i(b,h,E),x===null?k=b:x.sibling=b,x=b);return ge&&hn(p,E),k}for(b=r(p,b);E<m.length;E++)T=g(b,p,E,m[E],y),T!==null&&(e&&T.alternate!==null&&b.delete(T.key===null?E:T.key),h=i(T,h,E),x===null?k=T:x.sibling=T,x=T);return e&&b.forEach(function(A){return t(p,A)}),ge&&hn(p,E),k}function w(p,h,m,y){var k=$r(m);if(typeof k!="function")throw Error($(150));if(m=k.call(m),m==null)throw Error($(151));for(var x=k=null,b=h,E=h=0,T=null,C=m.next();b!==null&&!C.done;E++,C=m.next()){b.index>E?(T=b,b=null):T=b.sibling;var A=d(p,b,C.value,y);if(A===null){b===null&&(b=T);break}e&&b&&A.alternate===null&&t(p,b),h=i(A,h,E),x===null?k=A:x.sibling=A,x=A,b=T}if(C.done)return n(p,b),ge&&hn(p,E),k;if(b===null){for(;!C.done;E++,C=m.next())C=u(p,C.value,y),C!==null&&(h=i(C,h,E),x===null?k=C:x.sibling=C,x=C);return ge&&hn(p,E),k}for(b=r(p,b);!C.done;E++,C=m.next())C=g(b,p,E,C.value,y),C!==null&&(e&&C.alternate!==null&&b.delete(C.key===null?E:C.key),h=i(C,h,E),x===null?k=C:x.sibling=C,x=C);return e&&b.forEach(function(z){return t(p,z)}),ge&&hn(p,E),k}function S(p,h,m,y){if(typeof m=="object"&&m!==null&&m.type===Wn&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Ql:e:{for(var k=m.key,x=h;x!==null;){if(x.key===k){if(k=m.type,k===Wn){if(x.tag===7){n(p,x.sibling),h=l(x,m.props.children),h.return=p,p=h;break e}}else if(x.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Ht&&bd(k)===x.type){n(p,x.sibling),h=l(x,m.props),h.ref=Fr(p,x,m),h.return=p,p=h;break e}n(p,x);break}else t(p,x);x=x.sibling}m.type===Wn?(h=wn(m.props.children,p.mode,y,m.key),h.return=p,p=h):(y=Ei(m.type,m.key,m.props,null,p.mode,y),y.ref=Fr(p,h,m),y.return=p,p=y)}return o(p);case jn:e:{for(x=m.key;h!==null;){if(h.key===x)if(h.tag===4&&h.stateNode.containerInfo===m.containerInfo&&h.stateNode.implementation===m.implementation){n(p,h.sibling),h=l(h,m.children||[]),h.return=p,p=h;break e}else{n(p,h);break}else t(p,h);h=h.sibling}h=Ca(m,p.mode,y),h.return=p,p=h}return o(p);case Ht:return x=m._init,S(p,h,x(m._payload),y)}if(Br(m))return v(p,h,m,y);if($r(m))return w(p,h,m,y);ui(p,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,h!==null&&h.tag===6?(n(p,h.sibling),h=l(h,m),h.return=p,p=h):(n(p,h),h=Ma(m,p.mode,y),h.return=p,p=h),o(p)):n(p,h)}return S}var ur=Wf(!0),Vf=Wf(!1),Ii=on(null),Di=null,Zn=null,Ds=null;function Os(){Ds=Zn=Di=null}function Us(e){var t=Ii.current;de(Ii),e._currentValue=t}function ns(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function ir(e,t){Di=e,Ds=Zn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(He=!0),e.firstContext=null)}function ot(e){var t=e._currentValue;if(Ds!==e)if(e={context:e,memoizedValue:t,next:null},Zn===null){if(Di===null)throw Error($(308));Zn=e,Di.dependencies={lanes:0,firstContext:e}}else Zn=Zn.next=e;return t}var yn=null;function Bs(e){yn===null?yn=[e]:yn.push(e)}function Gf(e,t,n,r){var l=t.interleaved;return l===null?(n.next=n,Bs(t)):(n.next=l.next,l.next=n),t.interleaved=n,Ft(e,r)}function Ft(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var jt=!1;function Hs(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function zt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Zt(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Z&2)!==0){var l=r.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),r.pending=t,Ft(e,n)}return l=r.interleaved,l===null?(t.next=t,Bs(r)):(t.next=l.next,l.next=t),r.interleaved=t,Ft(e,n)}function vi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ls(e,n)}}function xd(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?l=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?l=i=t:i=i.next=t}else l=i=t;n={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Oi(e,t,n,r){var l=e.updateQueue;jt=!1;var i=l.firstBaseUpdate,o=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var s=a,c=s.next;s.next=null,o===null?i=c:o.next=c,o=s;var f=e.alternate;f!==null&&(f=f.updateQueue,a=f.lastBaseUpdate,a!==o&&(a===null?f.firstBaseUpdate=c:a.next=c,f.lastBaseUpdate=s))}if(i!==null){var u=l.baseState;o=0,f=c=s=null,a=i;do{var d=a.lane,g=a.eventTime;if((r&d)===d){f!==null&&(f=f.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=e,w=a;switch(d=t,g=n,w.tag){case 1:if(v=w.payload,typeof v=="function"){u=v.call(g,u,d);break e}u=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=w.payload,d=typeof v=="function"?v.call(g,u,d):v,d==null)break e;u=me({},u,d);break e;case 2:jt=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,d=l.effects,d===null?l.effects=[a]:d.push(a))}else g={eventTime:g,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},f===null?(c=f=g,s=u):f=f.next=g,o|=d;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;d=a,a=d.next,d.next=null,l.lastBaseUpdate=d,l.shared.pending=null}}while(!0);if(f===null&&(s=u),l.baseState=s,l.firstBaseUpdate=c,l.lastBaseUpdate=f,t=l.shared.interleaved,t!==null){l=t;do o|=l.lane,l=l.next;while(l!==t)}else i===null&&(l.shared.lanes=0);Mn|=o,e.lanes=o,e.memoizedState=u}}function wd(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],l=r.callback;if(l!==null){if(r.callback=null,r=n,typeof l!="function")throw Error($(191,l));l.call(r)}}}var bl={},Mt=on(bl),ul=on(bl),dl=on(bl);function bn(e){if(e===bl)throw Error($(174));return e}function js(e,t){switch(ce(dl,t),ce(ul,e),ce(Mt,bl),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Fa(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Fa(t,e)}de(Mt),ce(Mt,t)}function dr(){de(Mt),de(ul),de(dl)}function qf(e){bn(dl.current);var t=bn(Mt.current),n=Fa(t,e.type);t!==n&&(ce(ul,e),ce(Mt,n))}function Ws(e){ul.current===e&&(de(Mt),de(ul))}var pe=on(0);function Ui(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ba=[];function Vs(){for(var e=0;e<ba.length;e++)ba[e]._workInProgressVersionPrimary=null;ba.length=0}var yi=Dt.ReactCurrentDispatcher,xa=Dt.ReactCurrentBatchConfig,Sn=0,he=null,ke=null,Se=null,Bi=!1,Qr=!1,fl=0,ym=0;function ze(){throw Error($(321))}function Gs(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!vt(e[n],t[n]))return!1;return!0}function Xs(e,t,n,r,l,i){if(Sn=i,he=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,yi.current=e===null||e.memoizedState===null?km:Em,e=n(r,l),Qr){i=0;do{if(Qr=!1,fl=0,25<=i)throw Error($(301));i+=1,Se=ke=null,t.updateQueue=null,yi.current=Sm,e=n(r,l)}while(Qr)}if(yi.current=Hi,t=ke!==null&&ke.next!==null,Sn=0,Se=ke=he=null,Bi=!1,t)throw Error($(300));return e}function qs(){var e=fl!==0;return fl=0,e}function kt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Se===null?he.memoizedState=Se=e:Se=Se.next=e,Se}function at(){if(ke===null){var e=he.alternate;e=e!==null?e.memoizedState:null}else e=ke.next;var t=Se===null?he.memoizedState:Se.next;if(t!==null)Se=t,ke=e;else{if(e===null)throw Error($(310));ke=e,e={memoizedState:ke.memoizedState,baseState:ke.baseState,baseQueue:ke.baseQueue,queue:ke.queue,next:null},Se===null?he.memoizedState=Se=e:Se=Se.next=e}return Se}function gl(e,t){return typeof t=="function"?t(e):t}function wa(e){var t=at(),n=t.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var r=ke,l=r.baseQueue,i=n.pending;if(i!==null){if(l!==null){var o=l.next;l.next=i.next,i.next=o}r.baseQueue=l=i,n.pending=null}if(l!==null){i=l.next,r=r.baseState;var a=o=null,s=null,c=i;do{var f=c.lane;if((Sn&f)===f)s!==null&&(s=s.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var u={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};s===null?(a=s=u,o=r):s=s.next=u,he.lanes|=f,Mn|=f}c=c.next}while(c!==null&&c!==i);s===null?o=r:s.next=a,vt(r,t.memoizedState)||(He=!0),t.memoizedState=r,t.baseState=o,t.baseQueue=s,n.lastRenderedState=r}if(e=n.interleaved,e!==null){l=e;do i=l.lane,he.lanes|=i,Mn|=i,l=l.next;while(l!==e)}else l===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function ka(e){var t=at(),n=t.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var r=n.dispatch,l=n.pending,i=t.memoizedState;if(l!==null){n.pending=null;var o=l=l.next;do i=e(i,o.action),o=o.next;while(o!==l);vt(i,t.memoizedState)||(He=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Qf(){}function Kf(e,t){var n=he,r=at(),l=t(),i=!vt(r.memoizedState,l);if(i&&(r.memoizedState=l,He=!0),r=r.queue,Qs(Jf.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||Se!==null&&Se.memoizedState.tag&1){if(n.flags|=2048,pl(9,Zf.bind(null,n,r,l,t),void 0,null),Me===null)throw Error($(349));(Sn&30)!==0||Yf(n,t,l)}return l}function Yf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Zf(e,t,n,r){t.value=n,t.getSnapshot=r,eg(t)&&tg(e)}function Jf(e,t,n){return n(function(){eg(t)&&tg(e)})}function eg(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!vt(e,n)}catch{return!0}}function tg(e){var t=Ft(e,1);t!==null&&mt(t,e,1,-1)}function kd(e){var t=kt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:gl,lastRenderedState:e},t.queue=e,e=e.dispatch=wm.bind(null,he,e),[t.memoizedState,e]}function pl(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=he.updateQueue,t===null?(t={lastEffect:null,stores:null},he.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ng(){return at().memoizedState}function bi(e,t,n,r){var l=kt();he.flags|=e,l.memoizedState=pl(1|t,n,void 0,r===void 0?null:r)}function eo(e,t,n,r){var l=at();r=r===void 0?null:r;var i=void 0;if(ke!==null){var o=ke.memoizedState;if(i=o.destroy,r!==null&&Gs(r,o.deps)){l.memoizedState=pl(t,n,i,r);return}}he.flags|=e,l.memoizedState=pl(1|t,n,i,r)}function Ed(e,t){return bi(8390656,8,e,t)}function Qs(e,t){return eo(2048,8,e,t)}function rg(e,t){return eo(4,2,e,t)}function lg(e,t){return eo(4,4,e,t)}function ig(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function og(e,t,n){return n=n!=null?n.concat([e]):null,eo(4,4,ig.bind(null,t,e),n)}function Ks(){}function ag(e,t){var n=at();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Gs(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function sg(e,t){var n=at();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Gs(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function cg(e,t,n){return(Sn&21)===0?(e.baseState&&(e.baseState=!1,He=!0),e.memoizedState=n):(vt(n,t)||(n=pf(),he.lanes|=n,Mn|=n,e.baseState=!0),t)}function bm(e,t){var n=re;re=n!==0&&4>n?n:4,e(!0);var r=xa.transition;xa.transition={};try{e(!1),t()}finally{re=n,xa.transition=r}}function ug(){return at().memoizedState}function xm(e,t,n){var r=en(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},dg(e))fg(t,n);else if(n=Gf(e,t,n,r),n!==null){var l=Oe();mt(n,e,r,l),gg(n,t,r)}}function wm(e,t,n){var r=en(e),l={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(dg(e))fg(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var o=t.lastRenderedState,a=i(o,n);if(l.hasEagerState=!0,l.eagerState=a,vt(a,o)){var s=t.interleaved;s===null?(l.next=l,Bs(t)):(l.next=s.next,s.next=l),t.interleaved=l;return}}catch{}n=Gf(e,t,l,r),n!==null&&(l=Oe(),mt(n,e,r,l),gg(n,t,r))}}function dg(e){var t=e.alternate;return e===he||t!==null&&t===he}function fg(e,t){Qr=Bi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gg(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Ls(e,n)}}var Hi={readContext:ot,useCallback:ze,useContext:ze,useEffect:ze,useImperativeHandle:ze,useInsertionEffect:ze,useLayoutEffect:ze,useMemo:ze,useReducer:ze,useRef:ze,useState:ze,useDebugValue:ze,useDeferredValue:ze,useTransition:ze,useMutableSource:ze,useSyncExternalStore:ze,useId:ze,unstable_isNewReconciler:!1},km={readContext:ot,useCallback:function(e,t){return kt().memoizedState=[e,t===void 0?null:t],e},useContext:ot,useEffect:Ed,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,bi(4194308,4,ig.bind(null,t,e),n)},useLayoutEffect:function(e,t){return bi(4194308,4,e,t)},useInsertionEffect:function(e,t){return bi(4,2,e,t)},useMemo:function(e,t){var n=kt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=kt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=xm.bind(null,he,e),[r.memoizedState,e]},useRef:function(e){var t=kt();return e={current:e},t.memoizedState=e},useState:kd,useDebugValue:Ks,useDeferredValue:function(e){return kt().memoizedState=e},useTransition:function(){var e=kd(!1),t=e[0];return e=bm.bind(null,e[1]),kt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=he,l=kt();if(ge){if(n===void 0)throw Error($(407));n=n()}else{if(n=t(),Me===null)throw Error($(349));(Sn&30)!==0||Yf(r,t,n)}l.memoizedState=n;var i={value:n,getSnapshot:t};return l.queue=i,Ed(Jf.bind(null,r,i,e),[e]),r.flags|=2048,pl(9,Zf.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=kt(),t=Me.identifierPrefix;if(ge){var n=$t,r=Rt;n=(r&~(1<<32-ht(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=fl++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ym++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Em={readContext:ot,useCallback:ag,useContext:ot,useEffect:Qs,useImperativeHandle:og,useInsertionEffect:rg,useLayoutEffect:lg,useMemo:sg,useReducer:wa,useRef:ng,useState:function(){return wa(gl)},useDebugValue:Ks,useDeferredValue:function(e){var t=at();return cg(t,ke.memoizedState,e)},useTransition:function(){var e=wa(gl)[0],t=at().memoizedState;return[e,t]},useMutableSource:Qf,useSyncExternalStore:Kf,useId:ug,unstable_isNewReconciler:!1},Sm={readContext:ot,useCallback:ag,useContext:ot,useEffect:Qs,useImperativeHandle:og,useInsertionEffect:rg,useLayoutEffect:lg,useMemo:sg,useReducer:ka,useRef:ng,useState:function(){return ka(gl)},useDebugValue:Ks,useDeferredValue:function(e){var t=at();return ke===null?t.memoizedState=e:cg(t,ke.memoizedState,e)},useTransition:function(){var e=ka(gl)[0],t=at().memoizedState;return[e,t]},useMutableSource:Qf,useSyncExternalStore:Kf,useId:ug,unstable_isNewReconciler:!1};function ft(e,t){if(e&&e.defaultProps){t=me({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function rs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:me({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var to={isMounted:function(e){return(e=e._reactInternals)?Nn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Oe(),l=en(e),i=zt(r,l);i.payload=t,n!=null&&(i.callback=n),t=Zt(e,i,l),t!==null&&(mt(t,e,l,r),vi(t,e,l))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Oe(),l=en(e),i=zt(r,l);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Zt(e,i,l),t!==null&&(mt(t,e,l,r),vi(t,e,l))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Oe(),r=en(e),l=zt(n,r);l.tag=2,t!=null&&(l.callback=t),t=Zt(e,l,r),t!==null&&(mt(t,e,r,n),vi(t,e,r))}};function Sd(e,t,n,r,l,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,o):t.prototype&&t.prototype.isPureReactComponent?!ol(n,r)||!ol(l,i):!0}function pg(e,t,n){var r=!1,l=rn,i=t.contextType;return typeof i=="object"&&i!==null?i=ot(i):(l=We(t)?kn:Fe.current,r=t.contextTypes,i=(r=r!=null)?sr(e,l):rn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=to,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),t}function Md(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&to.enqueueReplaceState(t,t.state,null)}function ls(e,t,n,r){var l=e.stateNode;l.props=n,l.state=e.memoizedState,l.refs={},Hs(e);var i=t.contextType;typeof i=="object"&&i!==null?l.context=ot(i):(i=We(t)?kn:Fe.current,l.context=sr(e,i)),l.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(rs(e,t,i,n),l.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(t=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),t!==l.state&&to.enqueueReplaceState(l,l.state,null),Oi(e,n,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function fr(e,t){try{var n="",r=t;do n+=e0(r),r=r.return;while(r);var l=n}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:l,digest:null}}function Ea(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function is(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var Mm=typeof WeakMap=="function"?WeakMap:Map;function hg(e,t,n){n=zt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){Wi||(Wi=!0,hs=r),is(e,t)},n}function mg(e,t,n){n=zt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=t.value;n.payload=function(){return r(l)},n.callback=function(){is(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){is(e,t),typeof r!="function"&&(Jt===null?Jt=new Set([this]):Jt.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})}),n}function Cd(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Mm;var l=new Set;r.set(t,l)}else l=r.get(t),l===void 0&&(l=new Set,r.set(t,l));l.has(n)||(l.add(n),e=Om.bind(null,e,t,n),t.then(e,e))}function Ld(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Nd(e,t,n,r,l){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=zt(-1,1),t.tag=2,Zt(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=l,e)}var Cm=Dt.ReactCurrentOwner,He=!1;function De(e,t,n,r){t.child=e===null?Vf(t,null,n,r):ur(t,e.child,n,r)}function Td(e,t,n,r,l){n=n.render;var i=t.ref;return ir(t,l),r=Xs(e,t,n,r,i,l),n=qs(),e!==null&&!He?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,It(e,t,l)):(ge&&n&&As(t),t.flags|=1,De(e,t,r,l),t.child)}function Pd(e,t,n,r,l){if(e===null){var i=n.type;return typeof i=="function"&&!lc(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,vg(e,t,i,r,l)):(e=Ei(n.type,null,r,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&l)===0){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:ol,n(o,r)&&e.ref===t.ref)return It(e,t,l)}return t.flags|=1,e=tn(i,r),e.ref=t.ref,e.return=t,t.child=e}function vg(e,t,n,r,l){if(e!==null){var i=e.memoizedProps;if(ol(i,r)&&e.ref===t.ref)if(He=!1,t.pendingProps=r=i,(e.lanes&l)!==0)(e.flags&131072)!==0&&(He=!0);else return t.lanes=e.lanes,It(e,t,l)}return os(e,t,n,r,l)}function yg(e,t,n){var r=t.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ce(er,Xe),Xe|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ce(er,Xe),Xe|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ce(er,Xe),Xe|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ce(er,Xe),Xe|=r;return De(e,t,l,n),t.child}function bg(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function os(e,t,n,r,l){var i=We(n)?kn:Fe.current;return i=sr(t,i),ir(t,l),n=Xs(e,t,n,r,i,l),r=qs(),e!==null&&!He?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~l,It(e,t,l)):(ge&&r&&As(t),t.flags|=1,De(e,t,n,l),t.child)}function Rd(e,t,n,r,l){if(We(n)){var i=!0;_i(t)}else i=!1;if(ir(t,l),t.stateNode===null)xi(e,t),pg(t,n,r),ls(t,n,r,l),r=!0;else if(e===null){var o=t.stateNode,a=t.memoizedProps;o.props=a;var s=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=ot(c):(c=We(n)?kn:Fe.current,c=sr(t,c));var f=n.getDerivedStateFromProps,u=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function";u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||s!==c)&&Md(t,o,r,c),jt=!1;var d=t.memoizedState;o.state=d,Oi(t,r,o,l),s=t.memoizedState,a!==r||d!==s||je.current||jt?(typeof f=="function"&&(rs(t,n,f,r),s=t.memoizedState),(a=jt||Sd(t,n,a,r,d,s,c))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=s),o.props=r,o.state=s,o.context=c,r=a):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Xf(e,t),a=t.memoizedProps,c=t.type===t.elementType?a:ft(t.type,a),o.props=c,u=t.pendingProps,d=o.context,s=n.contextType,typeof s=="object"&&s!==null?s=ot(s):(s=We(n)?kn:Fe.current,s=sr(t,s));var g=n.getDerivedStateFromProps;(f=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==u||d!==s)&&Md(t,o,r,s),jt=!1,d=t.memoizedState,o.state=d,Oi(t,r,o,l);var v=t.memoizedState;a!==u||d!==v||je.current||jt?(typeof g=="function"&&(rs(t,n,g,r),v=t.memoizedState),(c=jt||Sd(t,n,c,r,d,v,s)||!1)?(f||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,v,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,v,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=v),o.props=r,o.state=v,o.context=s,r=c):(typeof o.componentDidUpdate!="function"||a===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),r=!1)}return as(e,t,n,r,i,l)}function as(e,t,n,r,l,i){bg(e,t);var o=(t.flags&128)!==0;if(!r&&!o)return l&&md(t,n,!1),It(e,t,i);r=t.stateNode,Cm.current=t;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&o?(t.child=ur(t,e.child,null,i),t.child=ur(t,null,a,i)):De(e,t,a,i),t.memoizedState=r.state,l&&md(t,n,!0),t.child}function xg(e){var t=e.stateNode;t.pendingContext?hd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&hd(e,t.context,!1),js(e,t.containerInfo)}function $d(e,t,n,r,l){return cr(),Is(l),t.flags|=256,De(e,t,n,r),t.child}var ss={dehydrated:null,treeContext:null,retryLane:0};function cs(e){return{baseLanes:e,cachePool:null,transitions:null}}function wg(e,t,n){var r=t.pendingProps,l=pe.current,i=!1,o=(t.flags&128)!==0,a;if((a=o)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),ce(pe,l&1),e===null)return ts(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(o=r.children,e=r.fallback,i?(r=t.mode,i=t.child,o={mode:"hidden",children:o},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=o):i=lo(o,r,0,null),e=wn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=cs(n),t.memoizedState=ss,e):Ys(t,o));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return Lm(e,t,o,r,a,l,n);if(i){i=r.fallback,o=t.mode,l=e.child,a=l.sibling;var s={mode:"hidden",children:r.children};return(o&1)===0&&t.child!==l?(r=t.child,r.childLanes=0,r.pendingProps=s,t.deletions=null):(r=tn(l,s),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?i=tn(a,i):(i=wn(i,o,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,o=e.child.memoizedState,o=o===null?cs(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=e.childLanes&~n,t.memoizedState=ss,r}return i=e.child,e=i.sibling,r=tn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ys(e,t){return t=lo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function di(e,t,n,r){return r!==null&&Is(r),ur(t,e.child,null,n),e=Ys(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Lm(e,t,n,r,l,i,o){if(n)return t.flags&256?(t.flags&=-257,r=Ea(Error($(422))),di(e,t,o,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,l=t.mode,r=lo({mode:"visible",children:r.children},l,0,null),i=wn(i,l,o,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&ur(t,e.child,null,o),t.child.memoizedState=cs(o),t.memoizedState=ss,i);if((t.mode&1)===0)return di(e,t,o,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error($(419)),r=Ea(i,r,void 0),di(e,t,o,r)}if(a=(o&e.childLanes)!==0,He||a){if(r=Me,r!==null){switch(o&-o){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=(l&(r.suspendedLanes|o))!==0?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,Ft(e,l),mt(r,e,l,-1))}return rc(),r=Ea(Error($(421))),di(e,t,o,r)}return l.data==="$?"?(t.flags|=128,t.child=e.child,t=Um.bind(null,e),l._reactRetry=t,null):(e=i.treeContext,qe=Yt(l.nextSibling),Qe=t,ge=!0,pt=null,e!==null&&(nt[rt++]=Rt,nt[rt++]=$t,nt[rt++]=En,Rt=e.id,$t=e.overflow,En=t),t=Ys(t,r.children),t.flags|=4096,t)}function zd(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ns(e.return,t,n)}function Sa(e,t,n,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=l)}function kg(e,t,n){var r=t.pendingProps,l=r.revealOrder,i=r.tail;if(De(e,t,r.children,n),r=pe.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&zd(e,n,t);else if(e.tag===19)zd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ce(pe,r),(t.mode&1)===0)t.memoizedState=null;else switch(l){case"forwards":for(n=t.child,l=null;n!==null;)e=n.alternate,e!==null&&Ui(e)===null&&(l=n),n=n.sibling;n=l,n===null?(l=t.child,t.child=null):(l=n.sibling,n.sibling=null),Sa(t,!1,l,n,i);break;case"backwards":for(n=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&Ui(e)===null){t.child=l;break}e=l.sibling,l.sibling=n,n=l,l=e}Sa(t,!0,n,null,i);break;case"together":Sa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function xi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function It(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Mn|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error($(153));if(t.child!==null){for(e=t.child,n=tn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=tn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nm(e,t,n){switch(t.tag){case 3:xg(t),cr();break;case 5:qf(t);break;case 1:We(t.type)&&_i(t);break;case 4:js(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,l=t.memoizedProps.value;ce(Ii,r._currentValue),r._currentValue=l;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ce(pe,pe.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?wg(e,t,n):(ce(pe,pe.current&1),e=It(e,t,n),e!==null?e.sibling:null);ce(pe,pe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return kg(e,t,n);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),ce(pe,pe.current),r)break;return null;case 22:case 23:return t.lanes=0,yg(e,t,n)}return It(e,t,n)}var Eg,us,Sg,Mg;Eg=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};us=function(){};Sg=function(e,t,n,r){var l=e.memoizedProps;if(l!==r){e=t.stateNode,bn(Mt.current);var i=null;switch(n){case"input":l=$a(e,l),r=$a(e,r),i=[];break;case"select":l=me({},l,{value:void 0}),r=me({},r,{value:void 0}),i=[];break;case"textarea":l=Aa(e,l),r=Aa(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=$i)}Ia(n,r);var o;n=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var a=l[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Jr.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var s=r[c];if(a=l?.[c],r.hasOwnProperty(c)&&s!==a&&(s!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||s&&s.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in s)s.hasOwnProperty(o)&&a[o]!==s[o]&&(n||(n={}),n[o]=s[o])}else n||(i||(i=[]),i.push(c,n)),n=s;else c==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,a=a?a.__html:void 0,s!=null&&a!==s&&(i=i||[]).push(c,s)):c==="children"?typeof s!="string"&&typeof s!="number"||(i=i||[]).push(c,""+s):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Jr.hasOwnProperty(c)?(s!=null&&c==="onScroll"&&ue("scroll",e),i||a===s||(i=[])):(i=i||[]).push(c,s))}n&&(i=i||[]).push("style",n);var c=i;(t.updateQueue=c)&&(t.flags|=4)}};Mg=function(e,t,n,r){n!==r&&(t.flags|=4)};function Ir(e,t){if(!ge)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function _e(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)n|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Tm(e,t,n){var r=t.pendingProps;switch(Fs(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _e(t),null;case 1:return We(t.type)&&zi(),_e(t),null;case 3:return r=t.stateNode,dr(),de(je),de(Fe),Vs(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(ci(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,pt!==null&&(ys(pt),pt=null))),us(e,t),_e(t),null;case 5:Ws(t);var l=bn(dl.current);if(n=t.type,e!==null&&t.stateNode!=null)Sg(e,t,n,r,l),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error($(166));return _e(t),null}if(e=bn(Mt.current),ci(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[Et]=t,r[cl]=i,e=(t.mode&1)!==0,n){case"dialog":ue("cancel",r),ue("close",r);break;case"iframe":case"object":case"embed":ue("load",r);break;case"video":case"audio":for(l=0;l<jr.length;l++)ue(jr[l],r);break;case"source":ue("error",r);break;case"img":case"image":case"link":ue("error",r),ue("load",r);break;case"details":ue("toggle",r);break;case"input":Bu(r,i),ue("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},ue("invalid",r);break;case"textarea":ju(r,i),ue("invalid",r)}Ia(n,i),l=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&si(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&si(r.textContent,a,e),l=["children",""+a]):Jr.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ue("scroll",r)}switch(n){case"input":Kl(r),Hu(r,i,!0);break;case"textarea":Kl(r),Wu(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=$i)}r=l,t.updateQueue=r,r!==null&&(t.flags|=4)}else{o=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Zd(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=o.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=o.createElement(n,{is:r.is}):(e=o.createElement(n),n==="select"&&(o=e,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):e=o.createElementNS(e,n),e[Et]=t,e[cl]=r,Eg(e,t,!1,!1),t.stateNode=e;e:{switch(o=Da(n,r),n){case"dialog":ue("cancel",e),ue("close",e),l=r;break;case"iframe":case"object":case"embed":ue("load",e),l=r;break;case"video":case"audio":for(l=0;l<jr.length;l++)ue(jr[l],e);l=r;break;case"source":ue("error",e),l=r;break;case"img":case"image":case"link":ue("error",e),ue("load",e),l=r;break;case"details":ue("toggle",e),l=r;break;case"input":Bu(e,r),l=$a(e,r),ue("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=me({},r,{value:void 0}),ue("invalid",e);break;case"textarea":ju(e,r),l=Aa(e,r),ue("invalid",e);break;default:l=r}Ia(n,l),a=l;for(i in a)if(a.hasOwnProperty(i)){var s=a[i];i==="style"?tf(e,s):i==="dangerouslySetInnerHTML"?(s=s?s.__html:void 0,s!=null&&Jd(e,s)):i==="children"?typeof s=="string"?(n!=="textarea"||s!=="")&&el(e,s):typeof s=="number"&&el(e,""+s):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Jr.hasOwnProperty(i)?s!=null&&i==="onScroll"&&ue("scroll",e):s!=null&&ws(e,i,s,o))}switch(n){case"input":Kl(e),Hu(e,r,!1);break;case"textarea":Kl(e),Wu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+nn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?tr(e,!!r.multiple,i,!1):r.defaultValue!=null&&tr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=$i)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return _e(t),null;case 6:if(e&&t.stateNode!=null)Mg(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error($(166));if(n=bn(dl.current),bn(Mt.current),ci(t)){if(r=t.stateNode,n=t.memoizedProps,r[Et]=t,(i=r.nodeValue!==n)&&(e=Qe,e!==null))switch(e.tag){case 3:si(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&si(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Et]=t,t.stateNode=r}return _e(t),null;case 13:if(de(pe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ge&&qe!==null&&(t.mode&1)!==0&&(t.flags&128)===0)jf(),cr(),t.flags|=98560,i=!1;else if(i=ci(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error($(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error($(317));i[Et]=t}else cr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_e(t),i=!1}else pt!==null&&(ys(pt),pt=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(pe.current&1)!==0?Ee===0&&(Ee=3):rc())),t.updateQueue!==null&&(t.flags|=4),_e(t),null);case 4:return dr(),us(e,t),e===null&&al(t.stateNode.containerInfo),_e(t),null;case 10:return Us(t.type._context),_e(t),null;case 17:return We(t.type)&&zi(),_e(t),null;case 19:if(de(pe),i=t.memoizedState,i===null)return _e(t),null;if(r=(t.flags&128)!==0,o=i.rendering,o===null)if(r)Ir(i,!1);else{if(Ee!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Ui(e),o!==null){for(t.flags|=128,Ir(i,!1),r=o.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,e=o.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ce(pe,pe.current&1|2),t.child}e=e.sibling}i.tail!==null&&be()>gr&&(t.flags|=128,r=!0,Ir(i,!1),t.lanes=4194304)}else{if(!r)if(e=Ui(o),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),Ir(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!ge)return _e(t),null}else 2*be()-i.renderingStartTime>gr&&n!==1073741824&&(t.flags|=128,r=!0,Ir(i,!1),t.lanes=4194304);i.isBackwards?(o.sibling=t.child,t.child=o):(n=i.last,n!==null?n.sibling=o:t.child=o,i.last=o)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=be(),t.sibling=null,n=pe.current,ce(pe,r?n&1|2:n&1),t):(_e(t),null);case 22:case 23:return nc(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(Xe&1073741824)!==0&&(_e(t),t.subtreeFlags&6&&(t.flags|=8192)):_e(t),null;case 24:return null;case 25:return null}throw Error($(156,t.tag))}function Pm(e,t){switch(Fs(t),t.tag){case 1:return We(t.type)&&zi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return dr(),de(je),de(Fe),Vs(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Ws(t),null;case 13:if(de(pe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error($(340));cr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return de(pe),null;case 4:return dr(),null;case 10:return Us(t.type._context),null;case 22:case 23:return nc(),null;case 24:return null;default:return null}}var fi=!1,Ae=!1,Rm=typeof WeakSet=="function"?WeakSet:Set,F=null;function Jn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ye(e,t,r)}else n.current=null}function ds(e,t,n){try{n()}catch(r){ye(e,t,r)}}var _d=!1;function $m(e,t){if(qa=Ti,e=Pf(),_s(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,s=-1,c=0,f=0,u=e,d=null;t:for(;;){for(var g;u!==n||l!==0&&u.nodeType!==3||(a=o+l),u!==i||r!==0&&u.nodeType!==3||(s=o+r),u.nodeType===3&&(o+=u.nodeValue.length),(g=u.firstChild)!==null;)d=u,u=g;for(;;){if(u===e)break t;if(d===n&&++c===l&&(a=o),d===i&&++f===r&&(s=o),(g=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=g}n=a===-1||s===-1?null:{start:a,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Qa={focusedElem:e,selectionRange:n},Ti=!1,F=t;F!==null;)if(t=F,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,F=e;else for(;F!==null;){t=F;try{var v=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var w=v.memoizedProps,S=v.memoizedState,p=t.stateNode,h=p.getSnapshotBeforeUpdate(t.elementType===t.type?w:ft(t.type,w),S);p.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var m=t.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error($(163))}}catch(y){ye(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,F=e;break}F=t.return}return v=_d,_d=!1,v}function Kr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&ds(t,n,i)}l=l.next}while(l!==r)}}function no(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function fs(e){var t=e.ref;if(t!==null){var n=e.stateNode;e.tag,e=n,typeof t=="function"?t(e):t.current=e}}function Cg(e){var t=e.alternate;t!==null&&(e.alternate=null,Cg(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Et],delete t[cl],delete t[Za],delete t[pm],delete t[hm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Lg(e){return e.tag===5||e.tag===3||e.tag===4}function Ad(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Lg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$i));else if(r!==4&&(e=e.child,e!==null))for(gs(e,t,n),e=e.sibling;e!==null;)gs(e,t,n),e=e.sibling}function ps(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ps(e,t,n),e=e.sibling;e!==null;)ps(e,t,n),e=e.sibling}var Le=null,gt=!1;function Bt(e,t,n){for(n=n.child;n!==null;)Ng(e,t,n),n=n.sibling}function Ng(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(qi,n)}catch{}switch(n.tag){case 5:Ae||Jn(n,t);case 6:var r=Le,l=gt;Le=null,Bt(e,t,n),Le=r,gt=l,Le!==null&&(gt?(e=Le,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Le.removeChild(n.stateNode));break;case 18:Le!==null&&(gt?(e=Le,n=n.stateNode,e.nodeType===8?va(e.parentNode,n):e.nodeType===1&&va(e,n),ll(e)):va(Le,n.stateNode));break;case 4:r=Le,l=gt,Le=n.stateNode.containerInfo,gt=!0,Bt(e,t,n),Le=r,gt=l;break;case 0:case 11:case 14:case 15:if(!Ae&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,o=i.destroy;i=i.tag,o!==void 0&&((i&2)!==0||(i&4)!==0)&&ds(n,t,o),l=l.next}while(l!==r)}Bt(e,t,n);break;case 1:if(!Ae&&(Jn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ye(n,t,a)}Bt(e,t,n);break;case 21:Bt(e,t,n);break;case 22:n.mode&1?(Ae=(r=Ae)||n.memoizedState!==null,Bt(e,t,n),Ae=r):Bt(e,t,n);break;default:Bt(e,t,n)}}function Fd(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Rm),t.forEach(function(r){var l=Bm.bind(null,e,r);n.has(r)||(n.add(r),r.then(l,l))})}}function dt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var l=n[r];try{var i=e,o=t,a=o;e:for(;a!==null;){switch(a.tag){case 5:Le=a.stateNode,gt=!1;break e;case 3:Le=a.stateNode.containerInfo,gt=!0;break e;case 4:Le=a.stateNode.containerInfo,gt=!0;break e}a=a.return}if(Le===null)throw Error($(160));Ng(i,o,l),Le=null,gt=!1;var s=l.alternate;s!==null&&(s.return=null),l.return=null}catch(c){ye(l,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Tg(t,e),t=t.sibling}function Tg(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(dt(t,e),wt(e),r&4){try{Kr(3,e,e.return),no(3,e)}catch(w){ye(e,e.return,w)}try{Kr(5,e,e.return)}catch(w){ye(e,e.return,w)}}break;case 1:dt(t,e),wt(e),r&512&&n!==null&&Jn(n,n.return);break;case 5:if(dt(t,e),wt(e),r&512&&n!==null&&Jn(n,n.return),e.flags&32){var l=e.stateNode;try{el(l,"")}catch(w){ye(e,e.return,w)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,o=n!==null?n.memoizedProps:i,a=e.type,s=e.updateQueue;if(e.updateQueue=null,s!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&Kd(l,i),Da(a,o);var c=Da(a,i);for(o=0;o<s.length;o+=2){var f=s[o],u=s[o+1];f==="style"?tf(l,u):f==="dangerouslySetInnerHTML"?Jd(l,u):f==="children"?el(l,u):ws(l,f,u,c)}switch(a){case"input":za(l,i);break;case"textarea":Yd(l,i);break;case"select":var d=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var g=i.value;g!=null?tr(l,!!i.multiple,g,!1):d!==!!i.multiple&&(i.defaultValue!=null?tr(l,!!i.multiple,i.defaultValue,!0):tr(l,!!i.multiple,i.multiple?[]:"",!1))}l[cl]=i}catch(w){ye(e,e.return,w)}}break;case 6:if(dt(t,e),wt(e),r&4){if(e.stateNode===null)throw Error($(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(w){ye(e,e.return,w)}}break;case 3:if(dt(t,e),wt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ll(t.containerInfo)}catch(w){ye(e,e.return,w)}break;case 4:dt(t,e),wt(e);break;case 13:dt(t,e),wt(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(ec=be())),r&4&&Fd(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(Ae=(c=Ae)||f,dt(t,e),Ae=c):dt(t,e),wt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!f&&(e.mode&1)!==0)for(F=e,f=e.child;f!==null;){for(u=F=f;F!==null;){switch(d=F,g=d.child,d.tag){case 0:case 11:case 14:case 15:Kr(4,d,d.return);break;case 1:Jn(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){r=d,n=d.return;try{t=r,v.props=t.memoizedProps,v.state=t.memoizedState,v.componentWillUnmount()}catch(w){ye(r,n,w)}}break;case 5:Jn(d,d.return);break;case 22:if(d.memoizedState!==null){Dd(u);continue}}g!==null?(g.return=d,F=g):Dd(u)}f=f.sibling}e:for(f=null,u=e;;){if(u.tag===5){if(f===null){f=u;try{l=u.stateNode,c?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=u.stateNode,s=u.memoizedProps.style,o=s!=null&&s.hasOwnProperty("display")?s.display:null,a.style.display=ef("display",o))}catch(w){ye(e,e.return,w)}}}else if(u.tag===6){if(f===null)try{u.stateNode.nodeValue=c?"":u.memoizedProps}catch(w){ye(e,e.return,w)}}else if((u.tag!==22&&u.tag!==23||u.memoizedState===null||u===e)&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===e)break e;for(;u.sibling===null;){if(u.return===null||u.return===e)break e;f===u&&(f=null),u=u.return}f===u&&(f=null),u.sibling.return=u.return,u=u.sibling}}break;case 19:dt(t,e),wt(e),r&4&&Fd(e);break;case 21:break;default:dt(t,e),wt(e)}}function wt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Lg(n)){var r=n;break e}n=n.return}throw Error($(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(el(l,""),r.flags&=-33);var i=Ad(e);ps(e,i,l);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ad(e);gs(e,a,o);break;default:throw Error($(161))}}catch(s){ye(e,e.return,s)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function zm(e,t,n){F=e,Pg(e,t,n)}function Pg(e,t,n){for(var r=(e.mode&1)!==0;F!==null;){var l=F,i=l.child;if(l.tag===22&&r){var o=l.memoizedState!==null||fi;if(!o){var a=l.alternate,s=a!==null&&a.memoizedState!==null||Ae;a=fi;var c=Ae;if(fi=o,(Ae=s)&&!c)for(F=l;F!==null;)o=F,s=o.child,o.tag===22&&o.memoizedState!==null?Od(l):s!==null?(s.return=o,F=s):Od(l);for(;i!==null;)F=i,Pg(i,t,n),i=i.sibling;F=l,fi=a,Ae=c}Id(e,t,n)}else(l.subtreeFlags&8772)!==0&&i!==null?(i.return=l,F=i):Id(e,t,n)}}function Id(e){for(;F!==null;){var t=F;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:Ae||no(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ae)if(n===null)r.componentDidMount();else{var l=t.elementType===t.type?n.memoizedProps:ft(t.type,n.memoizedProps);r.componentDidUpdate(l,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&wd(t,i,r);break;case 3:var o=t.updateQueue;if(o!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}wd(t,o,n)}break;case 5:var a=t.stateNode;if(n===null&&t.flags&4){n=a;var s=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":s.autoFocus&&n.focus();break;case"img":s.src&&(n.src=s.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var u=f.dehydrated;u!==null&&ll(u)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error($(163))}Ae||t.flags&512&&fs(t)}catch(d){ye(t,t.return,d)}}if(t===e){F=null;break}if(n=t.sibling,n!==null){n.return=t.return,F=n;break}F=t.return}}function Dd(e){for(;F!==null;){var t=F;if(t===e){F=null;break}var n=t.sibling;if(n!==null){n.return=t.return,F=n;break}F=t.return}}function Od(e){for(;F!==null;){var t=F;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{no(4,t)}catch(s){ye(t,n,s)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var l=t.return;try{r.componentDidMount()}catch(s){ye(t,l,s)}}var i=t.return;try{fs(t)}catch(s){ye(t,i,s)}break;case 5:var o=t.return;try{fs(t)}catch(s){ye(t,o,s)}}}catch(s){ye(t,t.return,s)}if(t===e){F=null;break}var a=t.sibling;if(a!==null){a.return=t.return,F=a;break}F=t.return}}var _m=Math.ceil,ji=Dt.ReactCurrentDispatcher,Zs=Dt.ReactCurrentOwner,it=Dt.ReactCurrentBatchConfig,Z=0,Me=null,xe=null,Ne=0,Xe=0,er=on(0),Ee=0,hl=null,Mn=0,ro=0,Js=0,Yr=null,Be=null,ec=0,gr=1/0,Tt=null,Wi=!1,hs=null,Jt=null,gi=!1,Xt=null,Vi=0,Zr=0,ms=null,wi=-1,ki=0;function Oe(){return(Z&6)!==0?be():wi!==-1?wi:wi=be()}function en(e){return(e.mode&1)===0?1:(Z&2)!==0&&Ne!==0?Ne&-Ne:vm.transition!==null?(ki===0&&(ki=pf()),ki):(e=re,e!==0||(e=window.event,e=e===void 0?16:wf(e.type)),e)}function mt(e,t,n,r){if(50<Zr)throw Zr=0,ms=null,Error($(185));ml(e,n,r),((Z&2)===0||e!==Me)&&(e===Me&&((Z&2)===0&&(ro|=n),Ee===4&&Vt(e,Ne)),Ve(e,r),n===1&&Z===0&&(t.mode&1)===0&&(gr=be()+500,Ji&&an()))}function Ve(e,t){var n=e.callbackNode;b0(e,t);var r=Ni(e,e===Me?Ne:0);if(r===0)n!==null&&Xu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Xu(n),t===1)e.tag===0?mm(Ud.bind(null,e)):Uf(Ud.bind(null,e)),fm(function(){(Z&6)===0&&an()}),n=null;else{switch(hf(r)){case 1:n=Cs;break;case 4:n=ff;break;case 16:n=Li;break;case 536870912:n=gf;break;default:n=Li}n=Dg(n,Rg.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Rg(e,t){if(wi=-1,ki=0,(Z&6)!==0)throw Error($(327));var n=e.callbackNode;if(or()&&e.callbackNode!==n)return null;var r=Ni(e,e===Me?Ne:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=Gi(e,r);else{t=r;var l=Z;Z|=2;var i=zg();(Me!==e||Ne!==t)&&(Tt=null,gr=be()+500,xn(e,t));do try{Im();break}catch(a){$g(e,a)}while(!0);Os(),ji.current=i,Z=l,xe!==null?t=0:(Me=null,Ne=0,t=Ee)}if(t!==0){if(t===2&&(l=ja(e),l!==0&&(r=l,t=vs(e,l))),t===1)throw n=hl,xn(e,0),Vt(e,r),Ve(e,be()),n;if(t===6)Vt(e,r);else{if(l=e.current.alternate,(r&30)===0&&!Am(l)&&(t=Gi(e,r),t===2&&(i=ja(e),i!==0&&(r=i,t=vs(e,i))),t===1))throw n=hl,xn(e,0),Vt(e,r),Ve(e,be()),n;switch(e.finishedWork=l,e.finishedLanes=r,t){case 0:case 1:throw Error($(345));case 2:mn(e,Be,Tt);break;case 3:if(Vt(e,r),(r&130023424)===r&&(t=ec+500-be(),10<t)){if(Ni(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Oe(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Ya(mn.bind(null,e,Be,Tt),t);break}mn(e,Be,Tt);break;case 4:if(Vt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,l=-1;0<r;){var o=31-ht(r);i=1<<o,o=t[o],o>l&&(l=o),r&=~i}if(r=l,r=be()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*_m(r/1960))-r,10<r){e.timeoutHandle=Ya(mn.bind(null,e,Be,Tt),r);break}mn(e,Be,Tt);break;case 5:mn(e,Be,Tt);break;default:throw Error($(329))}}}return Ve(e,be()),e.callbackNode===n?Rg.bind(null,e):null}function vs(e,t){var n=Yr;return e.current.memoizedState.isDehydrated&&(xn(e,t).flags|=256),e=Gi(e,t),e!==2&&(t=Be,Be=n,t!==null&&ys(t)),e}function ys(e){Be===null?Be=e:Be.push.apply(Be,e)}function Am(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var l=n[r],i=l.getSnapshot;l=l.value;try{if(!vt(i(),l))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Vt(e,t){for(t&=~Js,t&=~ro,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ht(t),r=1<<n;e[n]=-1,t&=~r}}function Ud(e){if((Z&6)!==0)throw Error($(327));or();var t=Ni(e,0);if((t&1)===0)return Ve(e,be()),null;var n=Gi(e,t);if(e.tag!==0&&n===2){var r=ja(e);r!==0&&(t=r,n=vs(e,r))}if(n===1)throw n=hl,xn(e,0),Vt(e,t),Ve(e,be()),n;if(n===6)throw Error($(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,mn(e,Be,Tt),Ve(e,be()),null}function tc(e,t){var n=Z;Z|=1;try{return e(t)}finally{Z=n,Z===0&&(gr=be()+500,Ji&&an())}}function Cn(e){Xt!==null&&Xt.tag===0&&(Z&6)===0&&or();var t=Z;Z|=1;var n=it.transition,r=re;try{if(it.transition=null,re=1,e)return e()}finally{re=r,it.transition=n,Z=t,(Z&6)===0&&an()}}function nc(){Xe=er.current,de(er)}function xn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,dm(n)),xe!==null)for(n=xe.return;n!==null;){var r=n;switch(Fs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&zi();break;case 3:dr(),de(je),de(Fe),Vs();break;case 5:Ws(r);break;case 4:dr();break;case 13:de(pe);break;case 19:de(pe);break;case 10:Us(r.type._context);break;case 22:case 23:nc()}n=n.return}if(Me=e,xe=e=tn(e.current,null),Ne=Xe=t,Ee=0,hl=null,Js=ro=Mn=0,Be=Yr=null,yn!==null){for(t=0;t<yn.length;t++)if(n=yn[t],r=n.interleaved,r!==null){n.interleaved=null;var l=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=l,r.next=o}n.pending=r}yn=null}return e}function $g(e,t){do{var n=xe;try{if(Os(),yi.current=Hi,Bi){for(var r=he.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Bi=!1}if(Sn=0,Se=ke=he=null,Qr=!1,fl=0,Zs.current=null,n===null||n.return===null){Ee=1,hl=t,xe=null;break}e:{var i=e,o=n.return,a=n,s=t;if(t=Ne,a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){var c=s,f=a,u=f.tag;if((f.mode&1)===0&&(u===0||u===11||u===15)){var d=f.alternate;d?(f.updateQueue=d.updateQueue,f.memoizedState=d.memoizedState,f.lanes=d.lanes):(f.updateQueue=null,f.memoizedState=null)}var g=Ld(o);if(g!==null){g.flags&=-257,Nd(g,o,a,i,t),g.mode&1&&Cd(i,c,t),t=g,s=c;var v=t.updateQueue;if(v===null){var w=new Set;w.add(s),t.updateQueue=w}else v.add(s);break e}else{if((t&1)===0){Cd(i,c,t),rc();break e}s=Error($(426))}}else if(ge&&a.mode&1){var S=Ld(o);if(S!==null){(S.flags&65536)===0&&(S.flags|=256),Nd(S,o,a,i,t),Is(fr(s,a));break e}}i=s=fr(s,a),Ee!==4&&(Ee=2),Yr===null?Yr=[i]:Yr.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=hg(i,s,t);xd(i,p);break e;case 1:a=s;var h=i.type,m=i.stateNode;if((i.flags&128)===0&&(typeof h.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Jt===null||!Jt.has(m)))){i.flags|=65536,t&=-t,i.lanes|=t;var y=mg(i,a,t);xd(i,y);break e}}i=i.return}while(i!==null)}Ag(n)}catch(k){t=k,xe===n&&n!==null&&(xe=n=n.return);continue}break}while(!0)}function zg(){var e=ji.current;return ji.current=Hi,e===null?Hi:e}function rc(){(Ee===0||Ee===3||Ee===2)&&(Ee=4),Me===null||(Mn&268435455)===0&&(ro&268435455)===0||Vt(Me,Ne)}function Gi(e,t){var n=Z;Z|=2;var r=zg();(Me!==e||Ne!==t)&&(Tt=null,xn(e,t));do try{Fm();break}catch(l){$g(e,l)}while(!0);if(Os(),Z=n,ji.current=r,xe!==null)throw Error($(261));return Me=null,Ne=0,Ee}function Fm(){for(;xe!==null;)_g(xe)}function Im(){for(;xe!==null&&!u0();)_g(xe)}function _g(e){var t=Ig(e.alternate,e,Xe);e.memoizedProps=e.pendingProps,t===null?Ag(e):xe=t,Zs.current=null}function Ag(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=Tm(n,t,Xe),n!==null){xe=n;return}}else{if(n=Pm(n,t),n!==null){n.flags&=32767,xe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{Ee=6,xe=null;return}}if(t=t.sibling,t!==null){xe=t;return}xe=t=e}while(t!==null);Ee===0&&(Ee=5)}function mn(e,t,n){var r=re,l=it.transition;try{it.transition=null,re=1,Dm(e,t,n,r)}finally{it.transition=l,re=r}return null}function Dm(e,t,n,r){do or();while(Xt!==null);if((Z&6)!==0)throw Error($(327));n=e.finishedWork;var l=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error($(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(x0(e,i),e===Me&&(xe=Me=null,Ne=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||gi||(gi=!0,Dg(Li,function(){return or(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=it.transition,it.transition=null;var o=re;re=1;var a=Z;Z|=4,Zs.current=null,$m(e,n),Tg(n,e),om(Qa),Ti=!!qa,Qa=qa=null,e.current=n,zm(n,e,l),d0(),Z=a,re=o,it.transition=i}else e.current=n;if(gi&&(gi=!1,Xt=e,Vi=l),i=e.pendingLanes,i===0&&(Jt=null),p0(n.stateNode,r),Ve(e,be()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)l=t[n],r(l.value,{componentStack:l.stack,digest:l.digest});if(Wi)throw Wi=!1,e=hs,hs=null,e;return(Vi&1)!==0&&e.tag!==0&&or(),i=e.pendingLanes,(i&1)!==0?e===ms?Zr++:(Zr=0,ms=e):Zr=0,an(),null}function or(){if(Xt!==null){var e=hf(Vi),t=it.transition,n=re;try{if(it.transition=null,re=16>e?16:e,Xt===null)var r=!1;else{if(e=Xt,Xt=null,Vi=0,(Z&6)!==0)throw Error($(331));var l=Z;for(Z|=4,F=e.current;F!==null;){var i=F,o=i.child;if((F.flags&16)!==0){var a=i.deletions;if(a!==null){for(var s=0;s<a.length;s++){var c=a[s];for(F=c;F!==null;){var f=F;switch(f.tag){case 0:case 11:case 15:Kr(8,f,i)}var u=f.child;if(u!==null)u.return=f,F=u;else for(;F!==null;){f=F;var d=f.sibling,g=f.return;if(Cg(f),f===c){F=null;break}if(d!==null){d.return=g,F=d;break}F=g}}}var v=i.alternate;if(v!==null){var w=v.child;if(w!==null){v.child=null;do{var S=w.sibling;w.sibling=null,w=S}while(w!==null)}}F=i}}if((i.subtreeFlags&2064)!==0&&o!==null)o.return=i,F=o;else e:for(;F!==null;){if(i=F,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Kr(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,F=p;break e}F=i.return}}var h=e.current;for(F=h;F!==null;){o=F;var m=o.child;if((o.subtreeFlags&2064)!==0&&m!==null)m.return=o,F=m;else e:for(o=h;F!==null;){if(a=F,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:no(9,a)}}catch(k){ye(a,a.return,k)}if(a===o){F=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,F=y;break e}F=a.return}}if(Z=l,an(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(qi,e)}catch{}r=!0}return r}finally{re=n,it.transition=t}}return!1}function Bd(e,t,n){t=fr(n,t),t=hg(e,t,1),e=Zt(e,t,1),t=Oe(),e!==null&&(ml(e,1,t),Ve(e,t))}function ye(e,t,n){if(e.tag===3)Bd(e,e,n);else for(;t!==null;){if(t.tag===3){Bd(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Jt===null||!Jt.has(r))){e=fr(n,e),e=mg(t,e,1),t=Zt(t,e,1),e=Oe(),t!==null&&(ml(t,1,e),Ve(t,e));break}}t=t.return}}function Om(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Oe(),e.pingedLanes|=e.suspendedLanes&n,Me===e&&(Ne&n)===n&&(Ee===4||Ee===3&&(Ne&130023424)===Ne&&500>be()-ec?xn(e,0):Js|=n),Ve(e,t)}function Fg(e,t){t===0&&((e.mode&1)===0?t=1:(t=Jl,Jl<<=1,(Jl&130023424)===0&&(Jl=4194304)));var n=Oe();e=Ft(e,t),e!==null&&(ml(e,t,n),Ve(e,n))}function Um(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Fg(e,n)}function Bm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(n=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error($(314))}r!==null&&r.delete(t),Fg(e,n)}var Ig;Ig=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||je.current)He=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return He=!1,Nm(e,t,n);He=(e.flags&131072)!==0}else He=!1,ge&&(t.flags&1048576)!==0&&Bf(t,Fi,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;xi(e,t),e=t.pendingProps;var l=sr(t,Fe.current);ir(t,n),l=Xs(null,t,r,e,l,n);var i=qs();return t.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,We(r)?(i=!0,_i(t)):i=!1,t.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Hs(t),l.updater=to,t.stateNode=l,l._reactInternals=t,ls(t,r,e,n),t=as(null,t,r,!0,i,n)):(t.tag=0,ge&&i&&As(t),De(null,t,l,n),t=t.child),t;case 16:r=t.elementType;e:{switch(xi(e,t),e=t.pendingProps,l=r._init,r=l(r._payload),t.type=r,l=t.tag=jm(r),e=ft(r,e),l){case 0:t=os(null,t,r,e,n);break e;case 1:t=Rd(null,t,r,e,n);break e;case 11:t=Td(null,t,r,e,n);break e;case 14:t=Pd(null,t,r,ft(r.type,e),n);break e}throw Error($(306,r,""))}return t;case 0:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ft(r,l),os(e,t,r,l,n);case 1:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ft(r,l),Rd(e,t,r,l,n);case 3:e:{if(xg(t),e===null)throw Error($(387));r=t.pendingProps,i=t.memoizedState,l=i.element,Xf(e,t),Oi(t,r,null,n);var o=t.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){l=fr(Error($(423)),t),t=$d(e,t,r,n,l);break e}else if(r!==l){l=fr(Error($(424)),t),t=$d(e,t,r,n,l);break e}else for(qe=Yt(t.stateNode.containerInfo.firstChild),Qe=t,ge=!0,pt=null,n=Vf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(cr(),r===l){t=It(e,t,n);break e}De(e,t,r,n)}t=t.child}return t;case 5:return qf(t),e===null&&ts(t),r=t.type,l=t.pendingProps,i=e!==null?e.memoizedProps:null,o=l.children,Ka(r,l)?o=null:i!==null&&Ka(r,i)&&(t.flags|=32),bg(e,t),De(e,t,o,n),t.child;case 6:return e===null&&ts(t),null;case 13:return wg(e,t,n);case 4:return js(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ur(t,null,r,n):De(e,t,r,n),t.child;case 11:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ft(r,l),Td(e,t,r,l,n);case 7:return De(e,t,t.pendingProps,n),t.child;case 8:return De(e,t,t.pendingProps.children,n),t.child;case 12:return De(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,l=t.pendingProps,i=t.memoizedProps,o=l.value,ce(Ii,r._currentValue),r._currentValue=o,i!==null)if(vt(i.value,o)){if(i.children===l.children&&!je.current){t=It(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var s=a.firstContext;s!==null;){if(s.context===r){if(i.tag===1){s=zt(-1,n&-n),s.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?s.next=s:(s.next=f.next,f.next=s),c.pending=s}}i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),ns(i.return,n,t),a.lanes|=n;break}s=s.next}}else if(i.tag===10)o=i.type===t.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error($(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ns(o,n,t),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===t){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}De(e,t,l.children,n),t=t.child}return t;case 9:return l=t.type,r=t.pendingProps.children,ir(t,n),l=ot(l),r=r(l),t.flags|=1,De(e,t,r,n),t.child;case 14:return r=t.type,l=ft(r,t.pendingProps),l=ft(r.type,l),Pd(e,t,r,l,n);case 15:return vg(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,l=t.pendingProps,l=t.elementType===r?l:ft(r,l),xi(e,t),t.tag=1,We(r)?(e=!0,_i(t)):e=!1,ir(t,n),pg(t,r,l),ls(t,r,l,n),as(null,t,r,!0,e,n);case 19:return kg(e,t,n);case 22:return yg(e,t,n)}throw Error($(156,t.tag))};function Dg(e,t){return df(e,t)}function Hm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lt(e,t,n,r){return new Hm(e,t,n,r)}function lc(e){return e=e.prototype,!(!e||!e.isReactComponent)}function jm(e){if(typeof e=="function")return lc(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Es)return 11;if(e===Ss)return 14}return 2}function tn(e,t){var n=e.alternate;return n===null?(n=lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ei(e,t,n,r,l,i){var o=2;if(r=e,typeof e=="function")lc(e)&&(o=1);else if(typeof e=="string")o=5;else e:switch(e){case Wn:return wn(n.children,l,i,t);case ks:o=8,l|=8;break;case Na:return e=lt(12,n,t,l|2),e.elementType=Na,e.lanes=i,e;case Ta:return e=lt(13,n,t,l),e.elementType=Ta,e.lanes=i,e;case Pa:return e=lt(19,n,t,l),e.elementType=Pa,e.lanes=i,e;case Xd:return lo(n,l,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Vd:o=10;break e;case Gd:o=9;break e;case Es:o=11;break e;case Ss:o=14;break e;case Ht:o=16,r=null;break e}throw Error($(130,e==null?e:typeof e,""))}return t=lt(o,n,t,l),t.elementType=e,t.type=r,t.lanes=i,t}function wn(e,t,n,r){return e=lt(7,e,r,t),e.lanes=n,e}function lo(e,t,n,r){return e=lt(22,e,r,t),e.elementType=Xd,e.lanes=n,e.stateNode={isHidden:!1},e}function Ma(e,t,n){return e=lt(6,e,null,t),e.lanes=n,e}function Ca(e,t,n){return t=lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Wm(e,t,n,r,l){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ca(0),this.expirationTimes=ca(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ca(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function ic(e,t,n,r,l,i,o,a,s){return e=new Wm(e,t,n,a,s),t===1?(t=1,i===!0&&(t|=8)):t=0,i=lt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hs(i),e}function Vm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:jn,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Og(e){if(!e)return rn;e=e._reactInternals;e:{if(Nn(e)!==e||e.tag!==1)throw Error($(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(We(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error($(171))}if(e.tag===1){var n=e.type;if(We(n))return Of(e,n,t)}return t}function Ug(e,t,n,r,l,i,o,a,s){return e=ic(n,r,!0,e,l,i,o,a,s),e.context=Og(null),n=e.current,r=Oe(),l=en(n),i=zt(r,l),i.callback=t??null,Zt(n,i,l),e.current.lanes=l,ml(e,l,r),Ve(e,r),e}function io(e,t,n,r){var l=t.current,i=Oe(),o=en(l);return n=Og(n),t.context===null?t.context=n:t.pendingContext=n,t=zt(i,o),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=Zt(l,t,o),e!==null&&(mt(e,l,o,i),vi(e,l,o)),o}function Xi(e){return e=e.current,e.child?(e.child.tag===5,e.child.stateNode):null}function Hd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function oc(e,t){Hd(e,t),(e=e.alternate)&&Hd(e,t)}function Gm(){return null}var Bg=typeof reportError=="function"?reportError:function(e){console.error(e)};function ac(e){this._internalRoot=e}oo.prototype.render=ac.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error($(409));io(e,t,null,null)};oo.prototype.unmount=ac.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Cn(function(){io(null,e,null,null)}),t[At]=null}};function oo(e){this._internalRoot=e}oo.prototype.unstable_scheduleHydration=function(e){if(e){var t=yf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Wt.length&&t!==0&&t<Wt[n].priority;n++);Wt.splice(n,0,e),n===0&&xf(e)}};function sc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ao(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function jd(){}function Xm(e,t,n,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var c=Xi(o);i.call(c)}}var o=Ug(t,r,e,0,null,!1,!1,"",jd);return e._reactRootContainer=o,e[At]=o.current,al(e.nodeType===8?e.parentNode:e),Cn(),o}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var c=Xi(s);a.call(c)}}var s=ic(e,0,!1,null,null,!1,!1,"",jd);return e._reactRootContainer=s,e[At]=s.current,al(e.nodeType===8?e.parentNode:e),Cn(function(){io(t,s,n,r)}),s}function so(e,t,n,r,l){var i=n._reactRootContainer;if(i){var o=i;if(typeof l=="function"){var a=l;l=function(){var s=Xi(o);a.call(s)}}io(t,o,e,l)}else o=Xm(n,t,e,l,r);return Xi(o)}mf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Hr(t.pendingLanes);n!==0&&(Ls(t,n|1),Ve(t,be()),(Z&6)===0&&(gr=be()+500,an()))}break;case 13:Cn(function(){var r=Ft(e,1);if(r!==null){var l=Oe();mt(r,e,1,l)}}),oc(e,1)}};Ns=function(e){if(e.tag===13){var t=Ft(e,134217728);if(t!==null){var n=Oe();mt(t,e,134217728,n)}oc(e,134217728)}};vf=function(e){if(e.tag===13){var t=en(e),n=Ft(e,t);if(n!==null){var r=Oe();mt(n,e,t,r)}oc(e,t)}};yf=function(){return re};bf=function(e,t){var n=re;try{return re=e,t()}finally{re=n}};Ua=function(e,t,n){switch(t){case"input":if(za(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var l=Zi(r);if(!l)throw Error($(90));Qd(r),za(r,l)}}}break;case"textarea":Yd(e,n);break;case"select":t=n.value,t!=null&&tr(e,!!n.multiple,t,!1)}};lf=tc;of=Cn;var qm={usingClientEntryPoint:!1,Events:[yl,qn,Zi,nf,rf,tc]},Dr={findFiberByHostInstance:vn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Qm={bundleType:Dr.bundleType,version:Dr.version,rendererPackageName:Dr.rendererPackageName,rendererConfig:Dr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Dt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=cf(e),e===null?null:e.stateNode},findFiberByHostInstance:Dr.findFiberByHostInstance||Gm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Or=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Or.isDisabled&&Or.supportsFiber))try{qi=Or.inject(Qm),St=Or}catch{}var Or;Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qm;Ze.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sc(t))throw Error($(200));return Vm(e,t,null,n)};Ze.createRoot=function(e,t){if(!sc(e))throw Error($(299));var n=!1,r="",l=Bg;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=ic(e,1,!1,null,null,n,!1,r,l),e[At]=t.current,al(e.nodeType===8?e.parentNode:e),new ac(t)};Ze.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error($(188)):(e=Object.keys(e).join(","),Error($(268,e)));return e=cf(t),e=e===null?null:e.stateNode,e};Ze.flushSync=function(e){return Cn(e)};Ze.hydrate=function(e,t,n){if(!ao(t))throw Error($(200));return so(null,e,t,!0,n)};Ze.hydrateRoot=function(e,t,n){if(!sc(e))throw Error($(405));var r=n!=null&&n.hydratedSources||null,l=!1,i="",o=Bg;if(n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),t=Ug(t,null,e,1,n??null,l,!1,i,o),e[At]=t.current,al(e),r)for(e=0;e<r.length;e++)n=r[e],l=n._getVersion,l=l(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,l]:t.mutableSourceEagerHydrationData.push(n,l);return new oo(t)};Ze.render=function(e,t,n){if(!ao(t))throw Error($(200));return so(null,e,t,!1,n)};Ze.unmountComponentAtNode=function(e){if(!ao(e))throw Error($(40));return e._reactRootContainer?(Cn(function(){so(null,null,e,!1,function(){e._reactRootContainer=null,e[At]=null})}),!0):!1};Ze.unstable_batchedUpdates=tc;Ze.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!ao(n))throw Error($(200));if(e==null||e._reactInternals===void 0)throw Error($(38));return so(e,t,n,!1,r)};Ze.version="18.3.1-next-f1338f8080-20240426"});var co=Nt((Fy,Wg)=>{"use strict";function jg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jg)}catch(e){console.error(e)}}jg(),Wg.exports=Hg()});var Gg=Nt(cc=>{"use strict";var Vg=co();cc.createRoot=Vg.createRoot,cc.hydrateRoot=Vg.hydrateRoot;var Iy});var qg=Nt(uo=>{"use strict";var Km=Nr(),Ym=Symbol.for("react.element"),Zm=Symbol.for("react.fragment"),Jm=Object.prototype.hasOwnProperty,ev=Km.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,tv={key:!0,ref:!0,__self:!0,__source:!0};function Xg(e,t,n){var r,l={},i=null,o=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(o=t.ref);for(r in t)Jm.call(t,r)&&!tv.hasOwnProperty(r)&&(l[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)l[r]===void 0&&(l[r]=t[r]);return{$$typeof:Ym,type:e,key:i,ref:o,props:l,_owner:ev.current}}uo.Fragment=Zm;uo.jsx=Xg;uo.jsxs=Xg});var Kg=Nt((Uy,Qg)=>{"use strict";Qg.exports=qg()});var fe=On(Nr(),1),su=On(co(),1),Ho=On(Gg(),1);var M=On(Nr(),1),P=On(Kg(),1),jc=On(co(),1),Yg="glisse-styles";function nv(e){if(typeof document>"u"||document.getElementById(Yg))return;let t=document.createElement("style");t.id=Yg,t.textContent=e,document.head.prepend(t)}var rv=`:where(:root,[data-theme=light]){--lg-foreground:#000000e0;--lg-muted:#3c3c4399;--lg-glass:#fff9;--lg-sidebar-glass:#e3e2e199;--lg-glass-active:#ececf0d9;--lg-glass-clear:#ffffff24;--lg-glass-clear-active:#ffffff47;--lg-edge:#00000014;--lg-drop:#0000000f;--lg-selection:#0000001a;--lg-tab-selection:var(--lg-selection);--lg-tab-well:transparent;--lg-tab-vivid:#000 8%;--lg-lens:#00000008;--lg-lens-drop:#0000001c;--lg-segment-track:#7676801f;--lg-segment-thumb:#fff;--lg-segment-label:#000;--lg-segment-lens:#00000008;--lg-surface:#fafafcdb;--lg-surface-edge:#00000014;--lg-shadow:#1919231f;--lg-highlight:#3c3c4317;--lg-hover:#0000000d;--lg-separator:#3c3c4326;--lg-destructive:#ff383c;--lg-track:#3b3b424d;--lg-rail:#0000001a;--lg-within:#0000000f;--lg-within-active:#0000001c;--lg-dialog-action:#0000001a;--lg-dialog-action-active:#0000002b;--lg-on:#34c759;--lg-fill:#08f;--lg-ring:#0006;--lg-lens-shine:-1.5;--lg-rim-shine:.3;--lg-ease:cubic-bezier(.25, .1, .25, 1);--lg-field-glass:#fcfcfc80;--lg-field-glass-active:#ececf0cc;--lg-field-saturate:1.95;--lg-field-gain:1;--lg-field-shine:.5;--lg-field-outline:#0000000f;--lg-field-shade:#00000012;--lg-field-inner:#00000005;--lg-placeholder:#00000080;--lg-input-clear:#00000080;--lg-vibrant:gray;--lg-vibrant-blend:difference;--lg-vibrant-icon:.75}@supports (mix-blend-mode:plus-darker){:where(:root,[data-theme=light]){--lg-vibrant-blend:plus-darker}}:where([data-theme=dark]){--lg-foreground:#fff;--lg-field-glass:#6e6e6e59;--lg-field-glass-active:#96969666;--lg-field-saturate:1.7;--lg-field-gain:1.1;--lg-field-shine:.27;--lg-field-outline:#0003;--lg-field-shade:#0003;--lg-field-inner:transparent;--lg-placeholder:#ffffffa8;--lg-input-clear:#ffffff8c;--lg-vibrant:#7c7c7c;--lg-vibrant-blend:plus-lighter;--lg-vibrant-icon:.65;--lg-muted:#ebebf599;--lg-glass:#2828289e;--lg-sidebar-glass:#1313139e;--lg-glass-active:#4646469e;--lg-glass-clear:#ffffff1f;--lg-glass-clear-active:#ffffff3d;--lg-edge:#ffffff14;--lg-drop:transparent;--lg-selection:#ffffff25;--lg-tab-selection:transparent;--lg-tab-well:#00000040;--lg-tab-vivid:#fff 18%;--lg-lens:#ffffff0e;--lg-lens-drop:transparent;--lg-segment-track:transparent;--lg-segment-thumb:#ebebf54d;--lg-segment-label:#fff;--lg-segment-lens:transparent;--lg-surface:#1c1c1fdb;--lg-surface-edge:#ffffff21;--lg-shadow:#00000061;--lg-highlight:#ebebf521;--lg-hover:#ffffff1a;--lg-separator:#ebebf529;--lg-destructive:#ff4245;--lg-track:#ebebf54d;--lg-rail:#ffffff1a;--lg-within:#ffffff17;--lg-within-active:#ffffff2b;--lg-dialog-action:#ffffff26;--lg-dialog-action-active:#ffffff3d;--lg-on:#30d158;--lg-fill:#0091ff;--lg-ring:#ffffff80;--lg-lens-shine:1;--lg-rim-shine:.13}@media (prefers-color-scheme:dark){:where(:root:not([data-theme=light])){--lg-foreground:#fff;--lg-field-glass:#6e6e6e59;--lg-field-glass-active:#96969666;--lg-field-saturate:1.7;--lg-field-gain:1.1;--lg-field-shine:.27;--lg-field-outline:#0003;--lg-field-shade:#0003;--lg-field-inner:transparent;--lg-placeholder:#ffffffa8;--lg-input-clear:#ffffff8c;--lg-vibrant:#7c7c7c;--lg-vibrant-blend:plus-lighter;--lg-vibrant-icon:.65;--lg-muted:#ebebf599;--lg-glass:#2828289e;--lg-sidebar-glass:#1313139e;--lg-glass-active:#4646469e;--lg-glass-clear:#ffffff1f;--lg-glass-clear-active:#ffffff3d;--lg-edge:#ffffff14;--lg-drop:transparent;--lg-selection:#ffffff25;--lg-tab-selection:transparent;--lg-tab-well:#00000040;--lg-tab-vivid:#fff 18%;--lg-lens:#ffffff0e;--lg-lens-drop:transparent;--lg-segment-track:transparent;--lg-segment-thumb:#ebebf54d;--lg-segment-label:#fff;--lg-segment-lens:transparent;--lg-surface:#1c1c1fdb;--lg-surface-edge:#ffffff21;--lg-shadow:#00000061;--lg-highlight:#ebebf521;--lg-hover:#ffffff1a;--lg-separator:#ebebf529;--lg-destructive:#ff4245;--lg-track:#ebebf54d;--lg-rail:#ffffff1a;--lg-within:#ffffff17;--lg-within-active:#ffffff2b;--lg-dialog-action:#ffffff26;--lg-dialog-action-active:#ffffff3d;--lg-on:#30d158;--lg-fill:#0091ff;--lg-ring:#ffffff80;--lg-lens-shine:1;--lg-rim-shine:.13}}:where([class^=lg-],[class*=\\ lg-],.lg-input-trailing kbd,.lg-radio input,.lg-stepper button,.lg-select select,.lg-spinner>span),:where([class^=lg-],[class*=\\ lg-]):before,:where([class^=lg-],[class*=\\ lg-]):after{corner-shape:var(--lg-corner-shape,round)}.lg-glass{background-color:var(--lg-glass);background-image:var(--lg-rim,none);--lg-finish:brightness(var(--lg-gain,1)) saturate(var(--lg-saturate,1.5));-webkit-backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 1px 3px var(--lg-drop);background-size:100% 100%;position:relative}.lg-glass[data-rim]{box-shadow:0 1px 3px var(--lg-drop)}.lg-glass[data-drawn]{isolation:isolate}.lg-glass[data-drawn=whole]{-webkit-backdrop-filter:none;backdrop-filter:none}.lg-drawn{z-index:-1;border-radius:inherit;pointer-events:none;position:absolute;inset:0;overflow:hidden}.lg-drawn>canvas{width:100%;height:100%;display:block;position:absolute;inset:0}.lg-drawn:after{content:"";background:var(--lg-rim,none) 0 0 / 100% 100%;position:absolute;inset:0}.lg-glass:after{content:"";border-radius:inherit;pointer-events:none;background:radial-gradient(circle 240px at var(--lg-x,50%) var(--lg-y,50%), #ffffff09, #ffffff06 50%, transparent);opacity:0;transition:opacity .22s ease-in-out;position:absolute;inset:0}.lg-glass[data-pressed]:after{opacity:1;transition-duration:0s}.lg-glass[data-variant=regular]{--lg-blur:16px}.lg-glass[data-variant=clear]{--lg-blur:.5px;background-color:var(--lg-glass-clear)}.lg-glass[data-tint]{background-color:color-mix(in srgb, var(--lg-tint) 86%, transparent)}.lg-glass[data-tint][data-variant=clear]{background-color:color-mix(in srgb, var(--lg-tint) 70%, transparent)}.lg-glass[data-interactive]{cursor:default;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;transition:background-color .2s}.lg-glass[data-interactive]:after{background:radial-gradient(circle 180px at var(--lg-x,50%) var(--lg-y,50%), #fff3, #ffffff12 55%, transparent)}.lg-glass[data-interactive][data-pressed]:not([data-tint]){background-color:var(--lg-glass-active);transition-duration:0s}.lg-glass[data-interactive][data-pressed][data-variant=clear]:not([data-tint]){background-color:var(--lg-glass-clear-active)}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=sm]{--lg-control-size:28px;--lg-control-pad:12px;--lg-control-font:13px}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=md]{--lg-control-size:32px;--lg-control-pad:14px;--lg-control-font:13px}:is(.lg-button,.lg-input,.lg-select,.lg-stepper,.lg-segmented,.lg-dialog)[data-size=lg]{--lg-control-size:40px;--lg-control-pad:16px;--lg-control-font:14px}.lg-button{height:var(--lg-control-size,40px);padding:0 var(--lg-control-pad,16px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);font:inherit;font-size:var(--lg-control-font,14px);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;--lg-glass:var(--lg-field-glass);--lg-glass-active:var(--lg-field-glass-active);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;border:0;justify-content:center;align-items:center;gap:8px;transition:background-color .2s;display:inline-flex}.lg-button.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-button[data-icon]{padding-left:calc(var(--lg-control-pad,16px) - 4px)}.lg-button[data-icon=only]{width:var(--lg-control-size,40px);padding:0}.lg-button>svg{flex:none;width:20px;height:20px}.lg-button[data-tint]{background-color:var(--lg-glass)}.lg-button:is(:active,[data-pressed]){background-color:var(--lg-glass-active);transition-duration:0s}@media (hover:hover) and (pointer:fine){.lg-button:hover{background-color:var(--lg-glass-active)}}.lg-button:disabled{background-color:var(--lg-glass);opacity:.35;cursor:default}.lg-button[data-destructive]:not([data-tint]){--lg-tint:var(--lg-destructive)}.lg-button:is([data-tint],[data-destructive]){color:var(--lg-tint)}.lg-button[data-variant=filled]{--lg-button-fill:var(--lg-tint,var(--lg-fill));color:#fff}.lg-button[data-destructive]:not([data-variant=filled]){--lg-button-fill:color-mix(in srgb, var(--lg-tint) 86%, transparent);color:#fff}.lg-button:is([data-variant=filled],[data-destructive]),.lg-button:is([data-variant=filled],[data-destructive]):disabled{background-color:var(--lg-button-fill)}.lg-button:is([data-variant=filled],[data-destructive]):is(:active,[data-pressed]){background-color:color-mix(in srgb, var(--lg-button-fill) 85%, #000)}@media (hover:hover) and (pointer:fine){.lg-button:is([data-variant=filled],[data-destructive]):hover{background-color:color-mix(in srgb, var(--lg-button-fill) 88%, #fff)}.lg-button:is([data-variant=filled],[data-destructive]):hover:is(:active,[data-pressed]){background-color:color-mix(in srgb, var(--lg-button-fill) 85%, #000)}}.lg-button[data-morphing]{white-space:nowrap;justify-content:flex-start;overflow:clip}.lg-button-spinner{opacity:var(--lg-spin,1);scale:calc(.5 + .5 * var(--lg-spin,1))}.lg-button-spinner[data-slide]{margin-inline-end:calc((var(--lg-spin,1) - 1) * 20px)}.lg-button.lg-button[data-loading]{cursor:default}.lg-button.lg-button[data-loading]:not([data-variant=filled],[data-destructive]){background-color:var(--lg-glass)}.lg-button.lg-button[data-loading]:is([data-variant=filled],[data-destructive]){background-color:var(--lg-button-fill)}.lg-button:focus-visible,.lg-tab:focus-visible,.lg-switch:focus-visible,.lg-menu-item:focus-visible{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-tab-bar{--lg-tab-width:84px;--lg-tab-height:32px;--lg-tab-inset:4px;--lg-thumb-inset:0px;--lg-lens-grow-x:27px;--lg-lens-grow-y:20px;padding:var(--lg-tab-inset);border-radius:calc(var(--lg-tab-height) / 2 + var(--lg-tab-inset));touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;display:inline-flex;position:relative}.lg-tab-bar-glass{border-radius:inherit;pointer-events:none;position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)>.lg-tab-bar-glass{--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along}:is(.lg-tab-bar,.lg-segmented)>.lg-tab-bar-glass.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-tab-bar-glass:before{content:"";border-radius:inherit;background:radial-gradient(circle 260px at var(--lg-x,20%) 50%, #ffffff17, #ffffff0b 60%, transparent);opacity:0;transition:opacity .16s;position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)[data-lifted] .lg-tab-bar-glass:before{opacity:1;transition-duration:.12s}.lg-tab-labels{--lg-room-x:calc(var(--lg-lens-grow-x) / 2 + 4px);--lg-room-y:calc(var(--lg-lens-grow-y) / 2 + 4px);z-index:1;margin:calc(var(--lg-room-y) * -1) calc(var(--lg-room-x) * -1);padding:var(--lg-room-y) var(--lg-room-x);pointer-events:none;will-change:transform;display:flex;position:relative}.lg-tab-lensed{top:var(--lg-tab-inset);left:var(--lg-tab-inset);color:var(--lg-tab-selected,var(--lg-foreground));visibility:hidden;position:absolute}:is(.lg-tab-bar,.lg-segmented)[data-lensing] .lg-tab-tint{visibility:hidden}.lg-tab,.lg-tab-copy{width:var(--lg-tab-width);height:var(--lg-tab-height);font:inherit;flex:none;justify-content:center;align-items:center;font-size:14px;display:flex}.lg-tab{z-index:1;border-radius:calc(var(--lg-tab-height) / 2);color:var(--lg-muted);cursor:pointer;pointer-events:auto;-webkit-touch-callout:none;background:0 0;border:0;padding:0;text-decoration:none;transition:color .2s;position:relative}.lg-tab:focus-visible{outline-offset:-2px}.lg-tab-face{display:contents}.lg-tab-bar:not([data-away]) .lg-tab[data-selected]>.lg-tab-face{color:#0000}.lg-tab-text{text-box:trim-both cap alphabetic;display:block}.lg-tab-bar[data-icons]{--lg-tab-width:72px;--lg-tab-height:52px;--lg-lens-grow-x:24px;--lg-lens-grow-y:16px;--lg-tab-selected:color-mix(in srgb, var(--lg-fill), var(--lg-tab-vivid))}.lg-tab-bar[data-icons] :is(.lg-tab,.lg-tab-copy){flex-direction:column;gap:1px;font-size:10px;font-weight:500}.lg-tab-bar[data-icons] .lg-tab{color:var(--lg-foreground)}.lg-tab-icon{display:flex}.lg-tab-icon>svg{width:26px;height:26px}@media (hover:hover) and (pointer:fine){.lg-tab:hover{color:var(--lg-foreground)}}.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb{top:calc(var(--lg-tab-inset) + var(--lg-thumb-inset));left:calc(var(--lg-tab-inset) + var(--lg-thumb-inset));width:calc(var(--lg-tab-width) - 2 * var(--lg-thumb-inset));height:calc(var(--lg-tab-height) - 2 * var(--lg-thumb-inset));border-radius:calc(var(--lg-tab-height) / 2 - var(--lg-thumb-inset));pointer-events:none;transform:translateX(calc(var(--lg-tab-width) * var(--lg-index,0)));will-change:transform;transition:opacity .14s;position:absolute}.lg-tab-tint{z-index:1;color:var(--lg-tab-selected,var(--lg-foreground));overflow:hidden}.lg-tab-row{height:var(--lg-tab-height);margin:calc(var(--lg-thumb-inset) * -1) 0 0 calc(var(--lg-thumb-inset) * -1);transform:translateX(calc(var(--lg-tab-width) * var(--lg-index,0) * -1));transform-origin:0 0;will-change:transform;display:flex}.lg-tab-lens.lg-glass{z-index:2;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:0 calc(7px / var(--lg-lift-y,1)) calc(11px / var(--lg-lift-y,1)) color-mix(in srgb, var(--lg-lens-drop) calc(var(--lg-lift,0) * 100%), transparent);background-color:#0000;background-image:none;transition:opacity .14s,background-color .14s}.lg-tab-bar[data-lifted] .lg-tab-lens.lg-glass{background-color:var(--lg-lens);transition-duration:.1s}.lg-tab-lens:before{content:"";border-radius:inherit;background:var(--lg-selection);transition:opacity .14s;position:absolute;inset:0}.lg-tab-bar .lg-tab-lens:before{background:var(--lg-tab-selection)}.lg-tab-bar .lg-tab-tint{background-color:var(--lg-tab-well);transition:opacity .14s,background-color .14s}.lg-tab-bar[data-lifted] .lg-tab-tint{background-color:#0000;transition-duration:.1s}.lg-tab-bar[data-lensing] .lg-tab-tint{visibility:visible}.lg-tab-bar[data-lensing] .lg-tab-row{visibility:hidden}.lg-tab-bar .lg-tab-lensed{z-index:2}.lg-tab-lens[data-pressed]:after{opacity:.2}.lg-tab-bar[data-lifted] .lg-tab-lens:before{opacity:0;transition-duration:.1s}.lg-tab-rim{border-radius:inherit;opacity:var(--lg-lift,0);position:absolute;inset:0}:is(.lg-tab-bar,.lg-segmented)[data-refracting] .lg-tab-rim{background:var(--lg-rim,none) 0 0 / 100% 100%}:is(.lg-tab-bar,.lg-segmented)[data-refracting][data-light] .lg-tab-rim{background-image:var(--lg-rim-bright,var(--lg-rim,none))}.lg-segmented[data-refracting][data-light] .lg-tab-lens.lg-glass,.lg-tab-bar[data-under][data-light] .lg-tab-lens.lg-glass{z-index:0}.lg-tab-bar[data-under][data-light] .lg-tab-lens.lg-glass,.lg-segmented[data-refracting][data-light] .lg-tab-rim{-webkit-backdrop-filter:var(--lg-filter,none);backdrop-filter:var(--lg-filter,none)}.lg-tab-bar[data-light] .lg-tab-lens:before{opacity:var(--lg-rest,1);transition:none}.lg-tab-bar[data-light] .lg-tab-lens.lg-glass{background-color:color-mix(in srgb, var(--lg-lens) calc(var(--lg-under,0) * 100%), transparent);transition:opacity .14s}:is(.lg-tab-bar,.lg-segmented)[data-hidden] :is(.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb),:is(.lg-tab-bar,.lg-segmented):not([data-ready]):not(:has([data-selected])) :is(.lg-tab-lens,.lg-tab-tint,.lg-segmented-thumb){opacity:0}.lg-segmented{--lg-tab-width:84px;--lg-tab-height:var(--lg-control-size,32px);--lg-tab-inset:0px;--lg-thumb-inset:2px;--lg-lens-grow-x:24px;--lg-lens-grow-y:16px;--lg-tab-selected:var(--lg-segment-label);border-radius:calc(var(--lg-tab-height) / 2);touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;display:inline-flex;position:relative}.lg-segmented>.lg-tab-bar-glass{background-image:var(--lg-rim,none), linear-gradient(var(--lg-segment-track) 0 0)}.lg-segmented :is(.lg-tab,.lg-tab-copy){font-size:13px}.lg-segmented .lg-tab,.lg-segmented .lg-tab:hover{color:var(--lg-segment-label)}.lg-segmented :is(.lg-tab,.lg-tab-copy)[data-selected]{font-weight:500}.lg-segmented .lg-tab-tint{display:none}.lg-segmented-thumb{background:var(--lg-segment-thumb)}.lg-segmented[data-lifted] .lg-segmented-thumb{opacity:0;transition-duration:.1s}.lg-segmented .lg-tab-lens:before{content:none}.lg-segmented[data-lifted] .lg-tab-lens.lg-glass{background-color:var(--lg-segment-lens);transition-duration:.1s}.lg-input{box-sizing:border-box;width:100%;max-width:360px;height:var(--lg-control-size,40px);padding:0 var(--lg-control-pad,14px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;align-items:center;gap:10px;display:flex}.lg-input.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-input input{min-width:0;height:100%;color:inherit;font:inherit;font-size:var(--lg-control-font,14px);background:0 0;border:0;outline:0;flex:1;padding:0}.lg-input input::placeholder{color:var(--lg-placeholder)}.lg-input input::-webkit-search-cancel-button{display:none}.lg-input-icon{width:16px;height:16px;color:var(--lg-placeholder);opacity:var(--lg-vibrant-icon);flex:none;place-items:center;display:grid}.lg-input-icon>svg{width:100%;height:100%}.lg-input[data-drawn] input:placeholder-shown,.lg-input[data-drawn] .lg-input-icon{mix-blend-mode:var(--lg-vibrant-blend)}.lg-input[data-drawn] input:placeholder-shown{caret-color:var(--lg-vibrant)}.lg-input[data-drawn] input::placeholder,.lg-input[data-drawn] .lg-input-icon{color:var(--lg-vibrant)}.lg-input[data-focus-ring]{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-input-trailing{color:var(--lg-placeholder);flex:none;align-items:center;gap:6px;font-size:12px;display:flex}.lg-input-trailing kbd{box-sizing:border-box;min-width:20px;height:20px;color:var(--lg-muted);background:var(--lg-within);box-shadow:inset 0 0 0 .5px color-mix(in srgb, currentColor 30%, transparent);border-radius:6px;place-items:center;padding:0 5px;font:500 12px/1 ui-monospace,SFMono-Regular,Menlo,monospace;display:grid}.lg-input-trailing:has(>kbd:only-child){margin-inline-end:-4px}.lg-input-clear{width:32px;height:min(32px,100%);color:var(--lg-input-clear);cursor:pointer;background:0 0;border:0;border-radius:50%;flex:none;place-items:center;margin-inline-end:-10px;padding:0;display:grid}.lg-input-clear svg{width:14px;height:14px}.lg-input-clear:active{color:var(--lg-foreground)}.lg-input:has(input:disabled){color:var(--lg-placeholder)}.lg-input input:disabled{-webkit-text-fill-color:currentColor;opacity:1}.lg-input:has(input:disabled) .lg-input-icon,.lg-input input:disabled::placeholder{opacity:.5}.lg-switch-thumb,.lg-slider-thumb{--lg-settled:calc(1 - var(--lg-lift,0));--lg-thumb-blur:calc(2px * var(--lg-settled) + var(--lg-thumb-frost,.5px) * var(--lg-lift,0));pointer-events:none;-webkit-backdrop-filter:blur(var(--lg-thumb-blur)) brightness(calc(1 + .15 * var(--lg-settled))) saturate(1.5);backdrop-filter:blur(var(--lg-thumb-blur)) brightness(calc(1 + .15 * var(--lg-settled))) saturate(1.5);border-radius:999px;position:absolute}.lg-ahead-thumb{-webkit-backdrop-filter:blur(2px)brightness(1.15)saturate(1.5);backdrop-filter:blur(2px)brightness(1.15)saturate(1.5)}.lg-switch-thumb,.lg-slider-thumb,.lg-ahead-thumb{box-shadow:0 6px 24px #0003,inset 0 0 0 1.5px #ffffff80,inset 0 2px 1px #ffffff73,inset 2px 7px 24px #00000017,inset -2px -7px 24px #ffffff29}.lg-ahead-thumb{border-radius:999px;width:55px;height:34px;position:absolute;top:40px;left:40px}.lg-thumb-face{border-radius:inherit;background:#fff;position:absolute;inset:0}.lg-switch{--lg-scale:calc(26 / 67);width:calc(160px * var(--lg-scale));height:calc(67px * var(--lg-scale));height:round(calc(67px * var(--lg-scale)), 2px);cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:999px;flex:none;padding:0;position:relative}.lg-switch:before{content:"";inset:min(0px, calc((67px * var(--lg-scale) - 44px) / 2)) -8px;position:absolute}.lg-switch-bed{pointer-events:none;position:absolute;inset:-6px -12px}.lg-switch-track,.lg-switch-fill{border-radius:999px;position:absolute}.lg-switch-track{background:var(--lg-off,var(--lg-track));inset:6px 12px}.lg-switch-fill{background:var(--lg-on);opacity:0;inset:0}.lg-switch-inset{visibility:hidden}.lg-switch-inset .lg-switch-track{width:calc((100% - 24px) * (.85 + .1 * var(--lg-lift,0)));height:calc((100% - 12px) * .75 * (.525 + .45 * var(--lg-lift,0)));margin:auto;inset:0}.lg-switch-thumb{top:50%;left:calc(-21.95px * var(--lg-scale));width:calc(146px * var(--lg-scale));height:calc(92px * var(--lg-scale));transform:translateY(-50%)scale(.65)}.lg-switch[aria-checked=true] .lg-switch-fill{opacity:1}.lg-switch[aria-checked=true] .lg-switch-thumb{transform:translate(calc(57.9px * var(--lg-scale)), -50%) scale(.65)}.lg-switch:disabled{opacity:.35;cursor:default}.lg-slider{width:100%;height:40px;position:relative}.lg-slider-bed{pointer-events:none;position:absolute;inset:-4px -16px}.lg-slider-track{background:var(--lg-rail);border-radius:3px;height:6px;position:absolute;inset:21px 16px auto}.lg-slider-fill{width:calc((100% - 36px) * var(--lg-progress) + 18px);border-radius:inherit;background:var(--lg-fill);height:100%;display:block}.lg-slider-magnified{visibility:hidden}.lg-slider-magnified .lg-slider-track{height:calc(var(--lg-slider-line,8px) * (.6 + .4 * var(--lg-lift,0)));border-radius:999px;margin:auto 0;inset:0 16px}.lg-slider-magnified .lg-slider-fill{--lg-travel:calc((100% - 36px) * var(--lg-progress));width:calc(var(--lg-travel) + min(18px, var(--lg-travel) * 4) + max(0px, 18px - (100% - 36px - var(--lg-travel)) * 4))}.lg-slider-thumb{top:0;left:calc((100% - 36px) * var(--lg-progress) - 12px);width:60px;height:40px;scale:.6}.lg-slider input{z-index:1;cursor:pointer;appearance:none;touch-action:pan-y;-webkit-tap-highlight-color:transparent;background:0 0;outline:none;width:100%;height:40px;margin:0;display:block;position:relative}.lg-slider input::-webkit-slider-runnable-track{background:0 0;height:6px}.lg-slider input::-webkit-slider-thumb{width:36px;height:40px;box-shadow:none;opacity:0;touch-action:none;appearance:none;background:0 0;border:0;margin-top:-17px}.lg-slider input::-moz-range-track{background:0 0;height:6px}.lg-slider input::-moz-range-thumb{width:36px;height:40px;box-shadow:none;opacity:0;background:0 0;border:0}.lg-slider:has(input:focus-visible) .lg-slider-thumb{outline:2px solid var(--lg-ring);outline-offset:3px}.lg-slider:has(input:disabled){opacity:.35}.lg-slider input:disabled{cursor:default}.lg-menu{display:inline-flex;position:relative}.lg-menu-card{z-index:10;box-sizing:border-box;width:200px;color:var(--lg-foreground);transform-origin:calc(100% - 20px) 20px;touch-action:none;-webkit-user-select:none;user-select:none;border-radius:20px;font-size:14px;position:absolute;top:0;right:0}.lg-menu-card[data-held=start]{transform-origin:20px 20px;left:0;right:auto}.lg-menu-card[data-side=top]{top:auto;bottom:0}.lg-menu-card[data-phase=leaving]{pointer-events:none}.lg-menu-card[data-phase=ahead]{opacity:.01;pointer-events:none;position:fixed;top:0;left:0}.lg-menu-card[data-phase=ahead] .lg-menu-surface{left:0;right:auto}.lg-menu-surface.lg-glass{--lg-blur:12px;border-radius:inherit;width:100%;height:100%;box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 12px 40px var(--lg-shadow);pointer-events:none;position:absolute;top:0;right:0}.lg-menu-surface.lg-glass[data-rim]{box-shadow:0 12px 40px var(--lg-shadow)}.lg-menu-card[data-held=start] .lg-menu-surface{left:0;right:auto}.lg-menu-card[data-morphing] .lg-menu-surface.lg-glass{--lg-drop-edge:calc(1 - var(--lg-landed,0));box-shadow:inset 0 0 0 .5px color-mix(in srgb, var(--lg-edge) calc(var(--lg-drop-edge) * 100%), transparent), inset 0 1px 1px rgb(255 255 255/calc(.22 * var(--lg-drop-edge))), inset 0 -1px 1px rgb(255 255 255/calc(.08 * var(--lg-drop-edge))), inset 0 0 10px rgb(255 255 255/calc(.12 * var(--lg-drop-edge))), 0 12px 40px var(--lg-shadow);background-image:none}.lg-menu-card[data-morphing] .lg-menu-surface.lg-glass:not([data-drawn]):before{content:"";border-radius:inherit;background:var(--lg-rim,none) 0 0 / 100% 100%;opacity:var(--lg-landed,0);position:absolute;inset:0}.lg-menu-glyph{pointer-events:none;place-items:center;width:40px;height:40px;display:grid;position:absolute;top:0;right:0}.lg-menu-card[data-held=start] .lg-menu-glyph{left:0;right:auto}.lg-menu-glyph>svg{width:20px;height:20px}.lg-menu-content{flex-direction:column;padding:6px;display:flex;position:relative}.lg-menu-card:after{content:"";border-radius:inherit;pointer-events:none;opacity:0;background:linear-gradient(135deg,#ffffff1c,#ffffff06);transition:opacity .12s ease-out;position:absolute;inset:0}.lg-menu-card[data-pressed]:after{opacity:1}.lg-menu-plate{background:var(--lg-highlight);opacity:0;pointer-events:none;border-radius:14px;transition:transform .1s cubic-bezier(.2,.8,.2,1),opacity 80ms ease-out;position:absolute;top:0;left:0}.lg-menu-item{z-index:1;min-height:32px;color:inherit;font:inherit;text-align:left;cursor:pointer;background:0 0;border:0;border-radius:14px;align-items:center;gap:10px;padding:6px 12px;display:flex;position:relative}.lg-menu-icon{flex:none;justify-content:center;align-items:center;width:20px;height:20px;display:flex}.lg-menu-icon>svg{width:18px;height:18px}.lg-menu-item:focus-visible{outline-offset:-2px;background:var(--lg-highlight)}@media (hover:hover) and (pointer:fine){.lg-menu-item:hover:not(:disabled){background:var(--lg-highlight)}}.lg-menu-card[data-scrubbing] .lg-menu-item{background:0 0;outline:none}.lg-menu-item[data-destructive]{color:var(--lg-destructive)}.lg-menu-item:disabled{opacity:.38;cursor:default}.lg-menu-separator{border-top:.5px solid var(--lg-separator);flex:none;margin:7px 11px}@media (pointer:coarse){.lg-context-menu{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}}.lg-menu-card.lg-context-menu-card{z-index:20;background:0 0;border:0;outline:none;width:max-content;min-width:200px;max-width:min(320px,100vw - 16px);margin:0;padding:0;position:fixed;inset:auto;overflow:visible}.lg-context-menu-card .lg-menu-surface{left:0;right:auto}.lg-context-menu-card[data-x=end] .lg-menu-surface{left:auto;right:0}.lg-context-menu-card[data-y=end] .lg-menu-surface{top:auto;bottom:0}.lg-context-menu-card .lg-menu-content{transform-origin:0 0}.lg-context-menu-card[data-x=end] .lg-menu-content{transform-origin:100% 0}.lg-context-menu-card[data-y=end] .lg-menu-content{transform-origin:0 100%}.lg-context-menu-card[data-x=end][data-y=end] .lg-menu-content{transform-origin:100% 100%}.lg-context-menu-card[data-phase=ahead]{top:0;left:0}.lg-combobox{width:100%;max-width:360px;display:flex;position:relative}.lg-combobox-field.lg-input{max-width:none;padding-inline-end:40px}.lg-combobox-toggle{top:50%;width:28px;height:28px;color:var(--lg-foreground);opacity:.6;cursor:pointer;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:50%;place-items:center;margin-top:-14px;padding:0;display:grid;position:absolute;inset-inline-end:6px}.lg-combobox-toggle>svg{transition:transform .2s cubic-bezier(.2,.8,.2,1)}.lg-combobox-toggle[aria-expanded=true]>svg{transform:rotate(180deg)}.lg-combobox[data-disabled] .lg-combobox-toggle{opacity:.3;cursor:default}.lg-combobox-card{z-index:20;box-sizing:border-box;color:var(--lg-foreground);background:0 0;border:0;border-radius:20px;margin:0;padding:0;font-size:14px;position:fixed;inset:auto;overflow:visible}.lg-combobox-card>.lg-menu-surface{transform-origin:50% 0}.lg-combobox-card[data-side=top]>.lg-menu-surface,.lg-combobox-card[data-side=top]>.lg-combobox-list{transform-origin:50% 100%}.lg-combobox-card[data-phase=leaving]{pointer-events:none}.lg-combobox-card[data-phase=ahead]{opacity:.01;pointer-events:none}.lg-combobox-list{box-sizing:border-box;max-height:min(var(--lg-combobox-height,264px), var(--lg-combobox-room,264px));border-radius:inherit;overscroll-behavior:contain;transform-origin:50% 0;flex-direction:column;padding:6px;scroll-padding-block:6px;display:flex;position:relative;overflow-y:auto}.lg-combobox-list>.lg-menu-plate{width:calc(100% - 12px);left:6px}.lg-combobox-option{box-sizing:border-box;cursor:pointer;-webkit-user-select:none;user-select:none;border-radius:14px;flex:none;justify-content:space-between;align-items:center;gap:10px;min-height:32px;padding:6px 12px;display:flex;position:relative}.lg-combobox-option>span{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.lg-combobox-option>svg{flex:none}.lg-combobox-option[aria-disabled=true]{opacity:.38;cursor:default}.lg-combobox-empty{opacity:.6;padding:8px 12px}@media (prefers-reduced-motion:reduce){.lg-menu-plate{transition:opacity 80ms ease-out}.lg-menu-card,.lg-combobox-card{animation:.1s ease-out lg-menu-fade}}@keyframes lg-menu-fade{0%{opacity:0}}@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){.lg-glass{background-color:canvas;background-image:linear-gradient(var(--lg-glass), var(--lg-glass));-webkit-backdrop-filter:none;backdrop-filter:none}.lg-switch-thumb,.lg-slider-thumb{-webkit-backdrop-filter:none;backdrop-filter:none}.lg-thumb-face{opacity:1!important}.lg-drawn{display:none}.lg-input[data-drawn] :is(input,.lg-input-icon){mix-blend-mode:normal;caret-color:auto}.lg-input[data-drawn] input::placeholder,.lg-input[data-drawn] .lg-input-icon{color:var(--lg-placeholder)}}@media (prefers-contrast:more){.lg-glass{outline:1px solid color-mix(in srgb, currentColor 55%, transparent);outline-offset:-1px}}.lg-sheet,.lg-dialog{width:100%;max-width:none;height:100%;max-height:none;color:var(--lg-foreground);background:0 0;border:0;margin:0;padding:0;position:fixed;inset:0;overflow:clip}.lg-sheet:not([open]),.lg-dialog:not([open]){display:none}:is(.lg-sheet,.lg-dialog)[data-ahead]:not([open]){opacity:.01;pointer-events:none;display:block}.lg-dialog[data-ahead]:not([open]){place-items:center;display:grid}[data-ahead]>.lg-sheet-panel{min-height:320px}[data-ahead]>.lg-dialog-card{min-height:150px}[data-ahead]>.lg-modal-card{min-height:320px}.lg-sheet::backdrop,.lg-dialog::backdrop{background:0 0}.lg-sheet-scrim,.lg-dialog-scrim{background:var(--lg-scrim,#0003);opacity:0;position:absolute;inset:0}.lg-sheet-panel.lg-glass{--lg-blur:16px;--lg-sheet-gap:8px;right:0;bottom:max(var(--lg-sheet-inset,var(--lg-sheet-gap)), env(safe-area-inset-bottom,0px));box-sizing:border-box;width:min(100% - 2 * var(--lg-sheet-inset,var(--lg-sheet-gap)), var(--lg-sheet-width,580px));max-height:calc(100% - 2 * var(--lg-sheet-inset,var(--lg-sheet-gap)) - 18px);border-radius:var(--lg-sheet-radius,36px);box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 12px 40px var(--lg-shadow);touch-action:none;will-change:transform;flex-direction:column;margin:0 auto;display:flex;position:absolute;left:0}@media (min-width:700px){.lg-sheet-panel.lg-glass{--lg-sheet-gap:20px}}.lg-sheet-panel.lg-glass[data-full-width]{--lg-sheet-tail:96px;bottom:calc(-1 * var(--lg-sheet-tail));width:auto;max-height:calc(100% - 24px + var(--lg-sheet-tail));padding-bottom:calc(var(--lg-sheet-tail) + env(safe-area-inset-bottom,0px));border-radius:var(--lg-sheet-radius,28px);margin:0}.lg-sheet-panel.lg-glass[data-rim]{box-shadow:0 12px 40px var(--lg-shadow)}.lg-sheet-panel[data-dragging]{cursor:grabbing;-webkit-user-select:none;user-select:none}.lg-sheet-handle{z-index:1;background:var(--lg-track);border-radius:2.5px;flex:none;order:-2;width:36px;height:5px;margin:6px auto 0;position:relative}.lg-sheet-bar{z-index:1;box-sizing:border-box;flex:none;order:-1;grid-template-columns:minmax(max-content,1fr) minmax(0,auto) minmax(max-content,1fr);align-items:center;column-gap:10px;min-height:52px;padding:6px 10px 0;display:grid;position:relative}.lg-sheet-bar>*{grid-row:1}.lg-sheet-handle+.lg-sheet-bar,.lg-sheet-scroll+.lg-sheet-bar{margin-top:-5px}.lg-sheet-bar .lg-sheet-title{color:inherit;letter-spacing:normal;text-align:center;text-overflow:ellipsis;text-transform:none;white-space:nowrap;border:0;grid-column:2;margin:0;padding:0;font-family:inherit;font-size:17px;font-style:normal;font-weight:600;line-height:22px;text-decoration:none;overflow:hidden}.lg-sheet-bar .lg-sheet-title:has(>:is(.lg-glass,.lg-segmented)){font-size:inherit;font-weight:400;line-height:inherit;overflow:visible}.lg-sheet-close,.lg-sheet-action{grid-column:3;justify-self:end}.lg-sheet-close[data-side=near],.lg-sheet-bar:has(>.lg-sheet-action)>.lg-sheet-close{grid-column:1;justify-self:start}button.lg-sheet-handle{z-index:2;cursor:grab;-webkit-tap-highlight-color:transparent;border:0;padding:0;position:relative}button.lg-sheet-handle:after{content:"";position:absolute;inset:-8px -40px -10px}button.lg-sheet-handle:focus-visible{outline:2px solid var(--lg-ring);outline-offset:3px}.lg-sheet-panel:has(>.lg-sheet-handle){--lg-sheet-over:11px}.lg-sheet-panel:has(>.lg-sheet-bar){--lg-sheet-over:52px}.lg-sheet-panel:has(>.lg-sheet-handle):has(>.lg-sheet-bar){--lg-sheet-over:58px}.lg-sheet-scroll.lg-scroll{--lg-edge-top-size:calc(var(--lg-sheet-over,0px) + 16px);margin-top:calc(-1 * var(--lg-sheet-over,0px));flex:1}.lg-sheet-panel:has(>.lg-sheet-bar)>.lg-sheet-scroll.lg-scroll{--lg-edge-top-size:var(--lg-sheet-over)}.lg-sheet-body{box-sizing:border-box;width:100%;max-width:var(--lg-sheet-width,580px);min-height:0;padding:calc(16px + var(--lg-sheet-over,0px)) 20px 20px;scroll-padding-top:var(--lg-sheet-over,0px);overscroll-behavior:contain;flex:1;margin:0 auto;overflow:hidden}.lg-sheet-panel[data-top] .lg-sheet-body{touch-action:pan-y;overflow-y:auto}.lg-dialog[open]{place-items:center;display:grid}.lg-dialog-card.lg-glass{--lg-blur:16px;box-sizing:border-box;width:min(100% - 32px, var(--lg-dialog-width,300px));border-radius:var(--lg-dialog-radius,26px);max-height:calc(100% - 32px);box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 16px 48px var(--lg-shadow);will-change:transform, opacity;flex-direction:column;padding:20px 16px 16px;font-size:13px;line-height:1.3;display:flex;overflow:auto}.lg-dialog-card.lg-glass[data-rim]{box-shadow:0 16px 48px var(--lg-shadow)}.lg-dialog[data-over]>.lg-dialog-card.lg-glass{--lg-glass:var(--lg-surface);--lg-blur:30px}.lg-dialog[data-over]>.lg-dialog-scrim{background:var(--lg-scrim-over,#0000005c)}.lg-dialog-card .lg-dialog-title{letter-spacing:0;border:0;margin:0 4px;padding:0;font-size:13px;font-weight:700;line-height:1.3}.lg-dialog-card .lg-dialog-description{color:var(--lg-foreground);margin:8px 4px 0;padding:0;font-size:13px;line-height:1.3}.lg-dialog-actions{gap:8px;margin-top:16px;display:flex}.lg-dialog-actions>*{flex:1;justify-content:center}.lg-dialog-actions>.lg-button.lg-glass[data-within]:not([data-variant=filled]){--lg-glass:var(--lg-dialog-action);--lg-glass-active:var(--lg-dialog-action-active)}.lg-dialog-actions:has(>:nth-child(3)){flex-direction:column}.lg-dialog-actions:has(>:nth-child(3))>*{flex:none}.lg-modal-card.lg-dialog-card.lg-glass{width:min(100% - 32px, var(--lg-modal-width,520px));max-height:min(100% - 64px, var(--lg-modal-height,100%));--lg-glass:var(--lg-surface);--lg-blur:30px;border-radius:var(--lg-modal-radius,16px);padding:0;font-size:15px;line-height:1.4;overflow:hidden}.lg-modal-scroll{flex:1}.lg-modal-body{overscroll-behavior:contain;flex:1;min-height:0;padding:20px;overflow:auto}.lg-modal-bar.lg-sheet-bar{z-index:1;min-height:48px;padding:0 10px;position:absolute;inset:0 0 auto}.lg-modal-bar.lg-sheet-bar:not(:has(>.lg-sheet-title>:is(.lg-glass,.lg-segmented))){grid-template-columns:auto minmax(0,1fr) auto}.lg-modal-bar .lg-sheet-title:not(:has(>:is(.lg-glass,.lg-segmented))){text-align:start;font-size:13px;font-weight:700;line-height:16px}.lg-modal-card:has(>.lg-modal-bar) .lg-modal-scroll{--lg-edge-top-size:48px}.lg-modal-card:has(>.lg-modal-bar) .lg-modal-body{padding-top:68px;scroll-padding-top:68px}.lg-modal-footer{flex-wrap:wrap;flex:none;justify-content:flex-end;gap:8px;padding:0 20px 20px;display:flex}.lg-scroll{--lg-edge-top:0;--lg-edge-top-size:24px;--lg-edge-bottom:0;--lg-edge-bottom-size:0px;flex-direction:column;min-height:0;display:flex;position:relative}.lg-scroll[data-soften=filter]{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=filter][data-foot]{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size), #000 calc(100% - var(--lg-edge-bottom-size)), #000c calc(100% - .85 * var(--lg-edge-bottom-size)), #00000080 calc(100% - .6 * var(--lg-edge-bottom-size)), #0006 100%)}.lg-scroll{--lg-scroll-around:var(--lg-glass)}@supports (color:rgb(from red r g b / calc(alpha * 2))){.lg-scroll[data-soften=filter]>:not(.lg-scroll-edge){--lg-glass:rgb(from var(--lg-scroll-around) r g b / calc(alpha * (2 - alpha)))}}.lg-scroll-edge{height:var(--lg-edge-top-size);pointer-events:none;display:none;position:absolute;inset:0 0 auto}.lg-scroll[data-soften=backdrop][data-under]>.lg-scroll-edge:not([data-foot]),.lg-scroll[data-soften=backdrop][data-over]>.lg-scroll-edge[data-foot]{display:block}.lg-scroll-edge[data-foot]{height:var(--lg-edge-bottom-size);inset:auto 0 0}.lg-sheet-scroll{border-radius:inherit}.lg-sheet-scroll>.lg-scroll-edge{border-start-start-radius:inherit;border-start-end-radius:inherit;overflow:hidden}.lg-scroll-edge>i{--lg-edge-blur:2px;--lg-edge-end:100%;--lg-edge-mask:linear-gradient(to bottom, #000 calc(var(--lg-edge-end) - 40%), transparent var(--lg-edge-end));opacity:var(--lg-edge-top);-webkit-backdrop-filter:blur(var(--lg-edge-blur));backdrop-filter:blur(var(--lg-edge-blur));-webkit-mask-image:var(--lg-edge-mask);-webkit-mask-image:var(--lg-edge-mask);mask-image:var(--lg-edge-mask);position:absolute;inset:0}.lg-scroll-edge[data-foot]>i{--lg-edge-mask:linear-gradient(to top, #000 calc(var(--lg-edge-end) - 40%), transparent var(--lg-edge-end));opacity:var(--lg-edge-bottom)}.lg-scroll-edge:not([data-bar],[data-foot]):after{content:"";opacity:calc(.7 * var(--lg-edge-top));background:linear-gradient(to bottom, var(--lg-scroll-around), transparent 90%);position:absolute;inset:0}.lg-scroll-edge>i:nth-child(2){--lg-edge-blur:4px;--lg-edge-end:92%}.lg-scroll-edge>i:nth-child(3){--lg-edge-blur:6px;--lg-edge-end:82%}.lg-scroll-edge>i:nth-child(4){--lg-edge-blur:10px;--lg-edge-end:70%}.lg-scroll[data-soften=backdrop]:has(>.lg-scroll-edge[data-bar])>:first-child{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=backdrop][data-foot]>:first-child{--lg-edge-fade:linear-gradient(to top, #0006 0, #00000080 calc(.6 * var(--lg-edge-bottom-size)), #000c calc(.85 * var(--lg-edge-bottom-size)), #000 var(--lg-edge-bottom-size));-webkit-mask-image:var(--lg-edge-fade);-webkit-mask-image:var(--lg-edge-fade);mask-image:var(--lg-edge-fade)}.lg-scroll[data-soften=backdrop][data-foot]:has(>.lg-scroll-edge[data-bar])>:first-child{--lg-edge-fade:linear-gradient(to bottom, #0006 0, #00000080 calc(.6 * var(--lg-edge-top-size)), #000c calc(.85 * var(--lg-edge-top-size)), #000 var(--lg-edge-top-size), #000 calc(100% - var(--lg-edge-bottom-size)), #000c calc(100% - .85 * var(--lg-edge-bottom-size)), #00000080 calc(100% - .6 * var(--lg-edge-bottom-size)), #0006 100%)}.lg-scroll[data-soften]>:first-child{scrollbar-width:none}.lg-scroll[data-soften]>:first-child::-webkit-scrollbar{display:none}.lg-scroller{inset-block:var(--lg-edge-top-size) var(--lg-edge-bottom-size);overscroll-behavior:contain;outline:none;min-width:16px;display:none;position:absolute;inset-inline-end:0;overflow:hidden scroll}.lg-scroll[data-soften]>.lg-scroller{display:block}.lg-scroller>i{width:1px;display:block}.lg-scroll[data-soften]>:first-child{margin-inline-end:var(--lg-scroll-gutter,0px)}.lg-scroll-area{flex:1}.lg-scroll-view{flex:1;min-height:0;overflow:hidden auto}.lg-scroll-area[data-bar]>.lg-scroll-view{padding-top:var(--lg-edge-top-size);scroll-padding-top:var(--lg-edge-top-size)}.lg-scroll-area[data-foot]>.lg-scroll-view{padding-bottom:var(--lg-edge-bottom-size);scroll-padding-bottom:var(--lg-edge-bottom-size)}.lg-sidebar-wrapper{--lg-sidebar-inset:8px;box-sizing:border-box;width:100%;min-height:100svh;display:flex;position:relative}.lg-sidebar-inset{flex-direction:column;flex:1;min-width:0;display:flex;position:relative}@property --lg-sidebar-trigger-room{syntax:"<length>";inherits:true;initial-value:0}.lg-sidebar-wrapper,.lg-sidebar{--lg-sidebar-open:.45s cubic-bezier(.25, .8, .3, 1);--lg-sidebar-close:.33s cubic-bezier(.15, .75, .25, 1);--lg-sidebar-ease:var(--lg-sidebar-open);--lg-sidebar-room:calc(var(--lg-sidebar-width,240px) + var(--lg-sidebar-inset,0px))}.lg-sidebar{box-sizing:border-box;width:calc(var(--lg-sidebar-room) + 4px);padding:var(--lg-sidebar-inset,0px);transition:width var(--lg-sidebar-ease), padding var(--lg-sidebar-ease);flex:none;justify-content:flex-end;margin-inline-end:-4px;padding-inline-end:4px;display:flex;overflow:clip}@supports (transition-timing-function:linear(0, 1)){.lg-sidebar-wrapper,.lg-sidebar{--lg-sidebar-open:.45s linear(0, .066, .203, .356, .497, .617, .714, .789, .847, .89, .922, .945, .962, .974, .982, .988, .992, .995, .998, .999, 1);--lg-sidebar-close:.33s linear(0, .148, .267, .385, .481, .578, .652, .726, .778, .83, .867, .896, .919, .941, .956, .967, .978, .985, .993, 1)}}.lg-sidebar[data-state=collapsed]{--lg-sidebar-ease:var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=icon]),.lg-sidebar[data-state=collapsed][data-collapsible=icon]{--lg-sidebar-room:calc(var(--lg-sidebar-width-icon,50px) + var(--lg-sidebar-inset,0px))}.lg-sidebar[data-side=end]{padding-inline:4px var(--lg-sidebar-inset,0px);justify-content:flex-start;margin-inline:-4px 0}.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]{width:0;margin-inline:0;padding-inline:0}.lg-sidebar[data-state=collapsed][data-collapsible=icon]{width:calc(var(--lg-sidebar-width-icon,50px) + var(--lg-sidebar-inset,0px) + 4px)}.lg-sidebar-wrapper>.lg-sidebar:not([data-mobile]){z-index:10;width:calc(var(--lg-sidebar-width,240px) + var(--lg-sidebar-inset,0px) + 24px);padding:var(--lg-sidebar-inset,0px);pointer-events:none;justify-content:flex-start;margin:0;padding-inline-end:24px;transition:none;position:absolute;inset-block:0;inset-inline-start:0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end]:not([data-mobile]){padding-inline:24px var(--lg-sidebar-inset,0px);justify-content:flex-end;inset-inline:auto 0}.lg-sidebar-wrapper>.lg-sidebar:not([data-mobile])>.lg-sidebar-panel{pointer-events:auto}.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])>.lg-sidebar-panel,.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):dir(rtl)>.lg-sidebar-panel{translate:calc(100% + var(--lg-sidebar-inset,0px) + 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):dir(rtl)>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}@supports not selector(:dir(rtl)){.lg-sidebar-wrapper>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):is([dir=rtl],[dir=rtl] *)>.lg-sidebar-panel{translate:calc(100% + var(--lg-sidebar-inset,0px) + 1px) 0}.lg-sidebar-wrapper>.lg-sidebar[data-side=end][data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]):is([dir=rtl],[dir=rtl] *)>.lg-sidebar-panel{translate:calc(-100% - var(--lg-sidebar-inset,0px) - 1px) 0}}@property --lg-sidebar-gone{syntax:"<number>";inherits:false;initial-value:0}.lg-sidebar-bar{--lg-sidebar-gone:0;--lg-sidebar-span:var(--lg-sidebar-width,240px);--lg-sidebar-slide:calc(var(--lg-sidebar-span) + var(--lg-sidebar-inset,0px) + 1px);--lg-sidebar-trigger-at:max(var(--lg-sidebar-trigger-offset,calc(var(--lg-sidebar-inset,0px) + 8px)), calc(var(--lg-sidebar-inset,0px) + var(--lg-sidebar-span) - 44px - var(--lg-sidebar-gone) * var(--lg-sidebar-slide)));z-index:1;inset-block:calc(var(--lg-sidebar-inset,0px) + 8px);pointer-events:none;transition:--lg-sidebar-gone var(--lg-sidebar-ease);align-items:flex-start;display:flex;position:absolute;inset-inline-start:var(--lg-sidebar-trigger-at)}.lg-sidebar[data-side=end]>.lg-sidebar-bar{inset-inline:auto var(--lg-sidebar-trigger-at)}.lg-sidebar[data-mobile]>.lg-sidebar-bar{--lg-sidebar-span:min(var(--lg-sidebar-width-mobile,280px), 100% - 2 * var(--lg-sidebar-inset,0px));--lg-sidebar-slide:calc(var(--lg-sidebar-span) + var(--lg-sidebar-inset,0px))}.lg-sidebar[data-state=collapsed]:is([data-collapsible=offcanvas],[data-mobile])>.lg-sidebar-bar{--lg-sidebar-gone:1}.lg-sidebar[data-collapsible=icon]:not([data-mobile])>.lg-sidebar-bar{transition:inset var(--lg-sidebar-ease)}.lg-sidebar[data-state=collapsed][data-collapsible=icon]:not([data-mobile])>.lg-sidebar-bar{inset-inline-start:calc(var(--lg-sidebar-inset,0px) + (var(--lg-sidebar-width-icon,50px) - 36px) / 2)}.lg-sidebar[data-state=collapsed][data-collapsible=icon][data-side=end]:not([data-mobile])>.lg-sidebar-bar{inset-inline:auto calc(var(--lg-sidebar-inset,0px) + (var(--lg-sidebar-width-icon,50px) - 36px) / 2)}.lg-sidebar-bar>.lg-sidebar-trigger{top:calc(var(--lg-sidebar-inset,0px) + 8px);pointer-events:auto;width:36px;height:36px;position:sticky}.lg-sidebar-trigger.lg-button{transition:none}.lg-sidebar-trigger.lg-button:is(:active,[data-pressed]){background-color:var(--lg-glass);background-image:linear-gradient(var(--lg-selection), var(--lg-selection)), var(--lg-rim,none)}@media (hover:hover) and (pointer:fine){.lg-sidebar-trigger.lg-button:hover:not(:active,[data-pressed]){background-color:var(--lg-glass);background-image:linear-gradient(var(--lg-hover), var(--lg-hover)), var(--lg-rim,none)}}.lg-sidebar-trigger-slot{flex:none;align-self:flex-end;width:34px;height:34px}@property --lg-sidebar-away{syntax:"<number>";inherits:false;initial-value:0}@property --lg-sidebar-edge{syntax:"<length>";inherits:false;initial-value:0}.lg-sidebar-wrapper{--lg-sidebar-away:0;--lg-sidebar-trigger-room:0px;transition:--lg-sidebar-away var(--lg-sidebar-open)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-away:1;transition:--lg-sidebar-away var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-trigger-room:max(0px, 44px - var(--lg-sidebar-room) * (1 - var(--lg-sidebar-away)))}@supports (width:round(down, 1.5px, 1px)){.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-pixel:1px;--lg-sidebar-edge:calc(var(--lg-sidebar-room) * (1 - var(--lg-sidebar-away)));--lg-sidebar-trigger-room:max(0px, 44px - max(round(down, var(--lg-sidebar-edge), var(--lg-sidebar-pixel)), min(var(--lg-sidebar-pixel), var(--lg-sidebar-edge) * 1000)))}@media (-webkit-min-device-pixel-ratio:2),(min-resolution:2x){.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-collapsible=offcanvas]:not([data-mobile])){--lg-sidebar-pixel:.5px}}}.lg-sidebar-wrapper:has(>.lg-sidebar[data-trigger][data-mobile]){--lg-sidebar-trigger-room:44px}.lg-sidebar-wrapper>.lg-sidebar-inset{transition:border-width var(--lg-sidebar-ease);border:0 solid #0000}.lg-sidebar-wrapper[data-resizing],.lg-sidebar-wrapper[data-resizing]>.lg-sidebar,.lg-sidebar-wrapper[data-resizing]>.lg-sidebar>*,.lg-sidebar-wrapper[data-resizing]>.lg-sidebar-inset,.lg-sidebar-wrapper[data-resizing] .lg-sidebar-trigger>svg{transition:none!important;animation:none!important}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed])>.lg-sidebar-inset{--lg-sidebar-ease:var(--lg-sidebar-close)}.lg-sidebar-wrapper:has(>.lg-sidebar:not([data-mobile],[data-side=end]))>.lg-sidebar-inset{border-inline-start-width:var(--lg-sidebar-room)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-side=end]:not([data-mobile]))>.lg-sidebar-inset{border-inline-end-width:var(--lg-sidebar-room)}.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile]))>.lg-sidebar-inset{border-inline-width:0}.lg-sidebar-panel.lg-glass{--lg-blur:16px;background-color:var(--lg-sidebar-glass);top:var(--lg-sidebar-inset,0px);box-sizing:border-box;width:var(--lg-sidebar-width,240px);max-height:calc(100svh - 2 * var(--lg-sidebar-inset,0px));border-radius:var(--lg-sidebar-radius,16px);color:var(--lg-foreground);transition:width var(--lg-sidebar-ease), translate var(--lg-sidebar-ease), visibility 0s;outline:none;flex-direction:column;flex:none;font-size:13px;line-height:1.25;display:flex;position:sticky}.lg-sidebar-wrapper>.lg-sidebar>.lg-sidebar-panel.lg-glass{align-self:flex-start;height:100%}.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas] .lg-sidebar-panel{visibility:hidden;transition-delay:0s,0s,.33s}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-panel{width:var(--lg-sidebar-width-icon,50px)}.lg-sidebar[data-mobile],.lg-sidebar[data-mobile][data-state=collapsed][data-collapsible]{z-index:20;width:auto;padding:var(--lg-sidebar-inset,0px);pointer-events:none;justify-content:flex-start;margin:0;transition:none;position:absolute;inset:0}.lg-sidebar[data-mobile][data-side=end],.lg-sidebar[data-mobile][data-state=collapsed][data-collapsible][data-side=end]{justify-content:flex-end}.lg-sidebar[data-mobile] .lg-sidebar-panel.lg-glass{width:min(var(--lg-sidebar-width-mobile,280px), 100%);pointer-events:auto;transition:translate var(--lg-sidebar-ease), visibility 0s}.lg-sidebar[data-mobile][data-state=collapsed] .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0;transition-delay:0s,.35s}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end] .lg-sidebar-panel.lg-glass,.lg-sidebar[data-mobile][data-state=collapsed]:dir(rtl) .lg-sidebar-panel.lg-glass{translate:calc(100% + var(--lg-sidebar-inset,0px)) 0}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end]:dir(rtl) .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0}@supports not selector(:dir(rtl)){.lg-sidebar[data-mobile][data-state=collapsed]:is([dir=rtl],[dir=rtl] *) .lg-sidebar-panel.lg-glass{translate:calc(100% + var(--lg-sidebar-inset,0px)) 0}.lg-sidebar[data-mobile][data-state=collapsed][data-side=end]:is([dir=rtl],[dir=rtl] *) .lg-sidebar-panel.lg-glass{translate:calc(-100% - var(--lg-sidebar-inset,0px)) 0}}.lg-sidebar-scrim{pointer-events:auto;transition:opacity .3s var(--lg-ease);background:#0003;position:absolute;inset:0}.lg-sidebar[data-state=collapsed] .lg-sidebar-scrim{opacity:0;pointer-events:none}.lg-sidebar-header,.lg-sidebar-footer{flex-direction:column;flex:none;gap:8px;padding:10px;display:flex}.lg-sidebar-content{overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:color-mix(in srgb, currentColor 30%, transparent) transparent;flex-direction:column;flex:1;gap:14px;min-height:0;padding:10px;display:flex;overflow:hidden auto}.lg-sidebar-header+.lg-sidebar-content{padding-top:0}.lg-sidebar-panel:has(>.lg-scroll-area[data-bar])>.lg-sidebar-header{z-index:1;position:absolute;inset:0 0 auto}.lg-sidebar-panel:has(>.lg-scroll-area[data-foot])>.lg-sidebar-footer{z-index:1;position:absolute;inset:auto 0 0}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-view>.lg-sidebar-content{flex:none;overflow:visible}.lg-sidebar-panel>.lg-scroll-area[data-bar]>.lg-scroll-view>.lg-sidebar-content{padding-top:0}.lg-sidebar-panel>.lg-scroll-area{border-radius:inherit}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-edge{border-start-start-radius:inherit;border-start-end-radius:inherit;overflow:hidden}.lg-sidebar-panel>.lg-scroll-area>.lg-scroll-edge[data-foot]{border-start-start-radius:0;border-start-end-radius:0;border-end-end-radius:inherit;border-end-start-radius:inherit}.lg-sidebar-panel.lg-glass:has(>.lg-scroll-area[data-soften=backdrop]){-webkit-backdrop-filter:none;backdrop-filter:none;background-color:#0000;background-image:none}.lg-sidebar-panel.lg-glass:has(>.lg-scroll-area[data-soften=backdrop]):before{content:"";z-index:-1;border-radius:inherit;background-color:var(--lg-sidebar-glass);background-image:var(--lg-rim,none);-webkit-backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));backdrop-filter:blur(var(--lg-blur,3px)) var(--lg-filter,var(--lg-finish));pointer-events:none;background-size:100% 100%;position:absolute;inset:0}.lg-sidebar-panel>.lg-scroll-area>.lg-scroller{scrollbar-width:thin;scrollbar-color:color-mix(in srgb, currentColor 30%, transparent) transparent}.lg-sidebar[data-collapsible=icon] :is(.lg-sidebar-header,.lg-sidebar-footer,.lg-sidebar-content){transition:padding var(--lg-sidebar-ease)}.lg-sidebar-separator{background:var(--lg-separator);border:0;flex:none;height:1px;margin:0 10px}.lg-sidebar-group{flex-direction:column;flex:none;min-width:0;display:flex;position:relative}.lg-sidebar-group-label{box-sizing:border-box;width:100%;height:24px;color:var(--lg-muted);font:inherit;text-align:start;white-space:nowrap;cursor:default;-webkit-tap-highlight-color:transparent;transition:height var(--lg-sidebar-ease), opacity .2s var(--lg-ease);background:0 0;border:0;border-radius:6px;flex:none;align-items:center;gap:4px;margin:0;padding:0 8px;font-size:11px;font-weight:600;display:flex}.lg-sidebar-group-label>span{text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}.lg-sidebar-chevron{transition:rotate .25s cubic-bezier(.32, .72, 0, 1), opacity .15s var(--lg-ease);flex:none}.lg-sidebar-chevron:dir(rtl){scale:-1 1}@supports not selector(:dir(rtl)){.lg-sidebar-chevron:is([dir=rtl],[dir=rtl] *){scale:-1 1}}[aria-expanded=true]>.lg-sidebar-chevron{rotate:90deg}[aria-expanded=true]>.lg-sidebar-chevron:dir(rtl){rotate:-90deg}@supports not selector(:dir(rtl)){[aria-expanded=true]>.lg-sidebar-chevron:is([dir=rtl],[dir=rtl] *){rotate:-90deg}}@media (hover:hover) and (pointer:fine){.lg-sidebar-group-label[aria-expanded=true]:not(:hover,:focus-visible)>.lg-sidebar-chevron{opacity:0}}.lg-sidebar-group-action,.lg-sidebar-menu-action,.lg-sidebar-menu-disclosure{width:22px;height:22px;color:var(--lg-muted);font:inherit;cursor:default;-webkit-tap-highlight-color:transparent;background:0 0;border:0;border-radius:6px;place-items:center;margin:0;padding:0;display:grid;position:absolute;inset-inline-end:4px}.lg-sidebar-group-action{top:1px}.lg-sidebar-menu-action,.lg-sidebar-menu-disclosure{top:4px}.lg-sidebar-group:has(>.lg-sidebar-group-action)>.lg-sidebar-group-label{padding-inline-end:30px}.lg-sidebar-group-action>svg,.lg-sidebar-menu-action>svg{width:14px;height:14px}@media (hover:hover) and (pointer:fine){.lg-sidebar-group-action:hover,.lg-sidebar-menu-action:hover,.lg-sidebar-menu-disclosure:hover,button.lg-sidebar-group-label:hover{color:var(--lg-foreground)}.lg-sidebar-group-action:hover,.lg-sidebar-menu-action:hover,.lg-sidebar-menu-disclosure:hover{background:var(--lg-highlight)}.lg-sidebar-menu-action[data-hover]{opacity:0}.lg-sidebar-menu-item:hover>.lg-sidebar-menu-action[data-hover],.lg-sidebar-menu-item:focus-within>.lg-sidebar-menu-action[data-hover],.lg-sidebar-menu-action[data-hover][aria-expanded=true]{opacity:1}}.lg-sidebar-collapse{transition:grid-template-rows .35s cubic-bezier(.32, .72, 0, 1), opacity .25s var(--lg-ease), visibility 0s;grid-template-rows:1fr;display:grid}.lg-sidebar-collapse>*{min-height:0;overflow:hidden}.lg-sidebar-collapse[data-lg-collapsed]{opacity:0;visibility:hidden;grid-template-rows:0fr;transition-delay:0s,0s,.35s}.lg-sidebar-panel .lg-sidebar-menu,.lg-sidebar-panel .lg-sidebar-menu-sub{flex-direction:column;gap:2px;min-width:0;margin:0;padding:0;list-style:none;display:flex}.lg-sidebar-panel .lg-sidebar-menu-item,.lg-sidebar-panel .lg-sidebar-menu-sub-item{margin:0;padding:0;list-style:none;position:relative}.lg-sidebar-panel .lg-sidebar-menu-sub{padding:2px 0 0;padding-inline-start:26px}.lg-sidebar-menu-button,.lg-sidebar-menu-sub-button{box-sizing:border-box;width:100%;min-height:30px;color:inherit;font:inherit;text-align:start;cursor:default;-webkit-tap-highlight-color:transparent;transition:width var(--lg-sidebar-ease), padding var(--lg-sidebar-ease);background:0 0;border:0;border-radius:8px;align-items:center;gap:8px;margin:0;padding:4px 8px;font-weight:500;text-decoration:none;display:flex;overflow:hidden}.lg-sidebar-menu-button[data-size=sm],.lg-sidebar-menu-sub-button{min-height:24px;padding-block:2px;font-size:12px}.lg-sidebar-menu-button[data-size=lg]{border-radius:10px;gap:10px;min-height:46px;padding:6px 8px}.lg-sidebar-menu-button>svg,.lg-sidebar-menu-button>img,.lg-sidebar-menu-sub-button>svg,.lg-sidebar-menu-sub-button>img{flex:none}.lg-sidebar-menu-button>svg,.lg-sidebar-menu-sub-button>svg{width:18px;height:18px;color:var(--lg-sidebar-icon,var(--lg-fill))}.lg-sidebar-menu-button>span:last-child,.lg-sidebar-menu-sub-button>span:last-child{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-button{padding-inline-end:30px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-badge)>.lg-sidebar-menu-button{padding-inline-end:38px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-badge):has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-button{padding-inline-end:62px}.lg-sidebar-menu-item:has(>.lg-sidebar-menu-action,>.lg-sidebar-menu-disclosure)>.lg-sidebar-menu-badge{inset-inline-end:32px}.lg-sidebar-menu-badge{top:0;height:30px;color:var(--lg-muted);font-variant-numeric:tabular-nums;pointer-events:none;align-items:center;font-size:12px;display:flex;position:absolute;inset-inline-end:10px}@media (hover:hover) and (pointer:fine){.lg-sidebar-menu-button:hover,.lg-sidebar-menu-sub-button:hover{background:var(--lg-highlight)}}.lg-sidebar-menu-button[data-active],.lg-sidebar-menu-sub-button[data-active]{background:var(--lg-sidebar-selection,var(--lg-selection));color:var(--lg-sidebar-selection-foreground,inherit)}.lg-sidebar-menu-button[data-active]>svg,.lg-sidebar-menu-sub-button[data-active]>svg{color:var(--lg-sidebar-selection-foreground,var(--lg-sidebar-icon,var(--lg-fill)))}.lg-sidebar-menu-button[data-active]~.lg-sidebar-menu-badge,.lg-sidebar-menu-button[data-active]~.lg-sidebar-menu-disclosure{color:var(--lg-sidebar-selection-foreground,var(--lg-muted))}.lg-sidebar-menu-button:focus-visible,.lg-sidebar-menu-sub-button:focus-visible,.lg-sidebar-group-label:focus-visible,.lg-sidebar-group-action:focus-visible,.lg-sidebar-menu-action:focus-visible,.lg-sidebar-menu-disclosure:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] :is(.lg-sidebar-header,.lg-sidebar-footer,.lg-sidebar-content){padding-inline:8px;overflow-x:hidden}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-menu-button{width:34px;padding-inline:8px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-menu-button[data-size=lg]{padding-inline:1px}.lg-sidebar[data-state=collapsed][data-collapsible=icon] .lg-sidebar-group-label{opacity:0;pointer-events:none}.lg-sidebar[data-state=collapsed][data-collapsible=icon] :is(.lg-sidebar-group-action,.lg-sidebar-menu-action,.lg-sidebar-menu-badge,.lg-sidebar-menu-disclosure,.lg-sidebar-menu-sub){display:none}.lg-sidebar-tooltip.lg-glass{--lg-blur:12px;z-index:60;color:var(--lg-foreground);white-space:nowrap;pointer-events:none;animation:lg-sidebar-tip .15s var(--lg-ease);border-radius:9px;padding:5px 10px;font-size:12px;font-weight:500;line-height:1.3;position:fixed;translate:0 -50%}@keyframes lg-sidebar-tip{0%{opacity:0}}@media (prefers-reduced-motion:reduce){.lg-sidebar,.lg-sidebar-wrapper>.lg-sidebar-inset,.lg-sidebar-bar,.lg-sidebar-panel.lg-glass,.lg-sidebar[data-mobile] .lg-sidebar-panel.lg-glass,.lg-sidebar-collapse,.lg-sidebar-group-label,.lg-sidebar-menu-button,.lg-sidebar-chevron{transition-duration:0s;transition-delay:0s}.lg-sidebar-wrapper,.lg-sidebar-wrapper:has(>.lg-sidebar[data-state=collapsed][data-collapsible=offcanvas]:not([data-mobile])){transition-duration:0s}}.lg-toolbar{min-width:0;color:var(--lg-foreground);align-items:center;gap:8px;font-size:13px;display:flex}.lg-toolbar-spacer{flex:1}.lg-toolbar-slot{align-items:center;min-width:0;display:flex}.lg-toolbar-slot:has(>.lg-toolbar-title){flex:0 auto}.lg-toolbar-title{flex-direction:column;min-width:0;padding-inline:4px;line-height:1.2;display:flex}.lg-toolbar-title-text,.lg-toolbar-subtitle{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.lg-toolbar-title-text{font-size:15px;font-weight:600}.lg-toolbar-subtitle{color:var(--lg-muted);font-size:11px;font-weight:400}.lg-toolbar-group.lg-glass{height:36px;box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 2px 8px var(--lg-drop);touch-action:manipulation;will-change:scale, translate;--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;border-radius:18px;flex:none;align-items:center;gap:4px;padding:0 4px;display:flex}.lg-toolbar-group.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-toolbar .lg-input{border-radius:18px;height:36px}.lg-toolbar .lg-input-clear{margin-inline-end:-12px}.lg-toolbar-item{box-sizing:border-box;min-width:36px;height:28px;color:inherit;font:inherit;cursor:default;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;background:0 0;border:0;border-radius:14px;place-items:center;margin:0;padding:0 8px;font-weight:500;text-decoration:none;display:grid}.lg-toolbar-item>svg{width:18px;height:18px}.lg-toolbar-item:only-child{border-radius:18px;height:36px;margin-inline:-4px}.lg-toolbar-item:only-child:not([aria-label]){padding-inline:14px}.lg-toolbar-item[aria-pressed=true],.lg-toolbar-item:is(:active,[data-pressed]):not(:disabled){background-color:var(--lg-selection)}@media (hover:hover) and (pointer:fine){.lg-toolbar-item:hover:not(:disabled){background-image:linear-gradient(var(--lg-hover), var(--lg-hover))}}.lg-toolbar-item:disabled{opacity:.35}.lg-toolbar-item:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-checkbox,.lg-radio input{box-sizing:border-box;background:var(--lg-rail) center / 100% no-repeat;width:20px;height:20px;-webkit-backdrop-filter:blur(8px) saturate(var(--lg-field-saturate));backdrop-filter:blur(8px) saturate(var(--lg-field-saturate));box-shadow:inset 0 0 0 .5px var(--lg-edge), 0 0 0 .5px var(--lg-field-outline);vertical-align:middle;appearance:none;-webkit-tap-highlight-color:transparent;border:0;flex:none;margin:0;transition:background-color .12s,scale .12s}.lg-glass :is(.lg-checkbox,.lg-radio input){-webkit-backdrop-filter:none;backdrop-filter:none}.lg-checkbox{border-radius:6px}.lg-radio input{border-radius:50%}.lg-checkbox:active:not(:disabled),.lg-radio input:active:not(:disabled){scale:.92}.lg-checkbox:is(:checked,:indeterminate),.lg-radio input:checked{background-color:var(--lg-fill);box-shadow:none}.lg-checkbox:checked{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5.5 10.5 3 3 6-7'/%3E%3C/svg%3E")}.lg-checkbox:indeterminate{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='white' stroke-width='2.2' stroke-linecap='round'%3E%3Cpath d='M5.5 10h9'/%3E%3C/svg%3E")}.lg-radio input:checked{background-image:radial-gradient(circle,#fff 0 3.5px,#0000 4px)}.lg-checkbox:disabled,.lg-radio[data-disabled]{opacity:.4}.lg-checkbox:focus-visible,.lg-radio input:focus-visible{outline:2px solid var(--lg-ring);outline-offset:2px}.lg-radio-group{color:var(--lg-foreground);flex-direction:column;gap:10px;font-size:14px;display:flex}.lg-radio-group[data-orientation=horizontal]{flex-direction:row;gap:16px}.lg-radio{align-items:center;gap:8px;display:inline-flex}.lg-stepper.lg-glass{height:var(--lg-control-size,32px);border-radius:calc(var(--lg-control-size,32px) / 2);color:var(--lg-foreground);align-items:center;display:inline-flex}.lg-stepper button{width:calc(var(--lg-control-size,32px) + 12px);border-radius:inherit;height:100%;color:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:0 0;border:0;place-items:center;margin:0;padding:0;display:grid}.lg-stepper button+button{background:linear-gradient(var(--lg-separator), var(--lg-separator)) left center / 1px 16px no-repeat}.lg-stepper button:is(:active,[data-pressed]):not(:disabled,[aria-disabled=true]){background-color:var(--lg-highlight)}.lg-stepper button:is(:disabled,[aria-disabled=true]){color:var(--lg-muted);cursor:default}.lg-stepper-value{clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}.lg-stepper button:focus-visible{outline:2px solid var(--lg-ring);outline-offset:-2px}.lg-stepper svg,.lg-select svg{fill:none;stroke:currentColor;stroke-width:1.8px;stroke-linecap:round;stroke-linejoin:round;width:16px;height:16px}.lg-select.lg-glass{height:var(--lg-control-size,40px);border-radius:calc(var(--lg-control-size,40px) / 2);color:var(--lg-foreground);--lg-glass:var(--lg-field-glass);--lg-saturate:var(--lg-field-saturate);--lg-gain:var(--lg-field-gain);--lg-rim-shine:var(--lg-field-shine);--lg-rim-lit:along;align-items:center;transition:background-color .2s;display:inline-flex;position:relative}.lg-select.lg-glass[data-rim]{box-shadow:inset 0 4px 10px var(--lg-field-inner), 0 0 0 .5px var(--lg-field-outline), 1.5px 0 0 -.5px var(--lg-field-shade), -1.5px 0 0 -.5px var(--lg-field-shade), 0 1px 3px var(--lg-drop)}.lg-select select{height:100%;padding:0 36px 0 var(--lg-control-pad,16px);border-radius:inherit;color:inherit;font:inherit;font-size:var(--lg-control-font,14px);cursor:pointer;appearance:none;background:0 0;border:0;outline:0;margin:0}.lg-select svg{color:var(--lg-muted);pointer-events:none;position:absolute;right:12px}@supports (-webkit-touch-callout:none){.lg-input input,.lg-select select{font-size:max(16px, var(--lg-control-font,14px))}}.lg-select:has(select:focus-visible){outline:2px solid var(--lg-ring);outline-offset:2px}.lg-select[data-disabled]{opacity:.4}.lg-progress{background:var(--lg-rail);border-radius:3px;width:100%;max-width:360px;height:6px;overflow:hidden}.lg-progress-fill{border-radius:inherit;background:var(--lg-fill);width:100%;height:100%;transform:translateX(calc((var(--lg-progress,0) - 1) * 100%));transition:transform .2s var(--lg-ease);display:block}.lg-progress:dir(rtl) .lg-progress-fill{transform:translateX(calc((1 - var(--lg-progress,0)) * 100%))}@supports not selector(:dir(rtl)){.lg-progress:is([dir=rtl],[dir=rtl] *) .lg-progress-fill{transform:translateX(calc((1 - var(--lg-progress,0)) * 100%))}}.lg-progress[data-indeterminate] .lg-progress-fill{width:40%;animation:1.4s ease-in-out infinite lg-progress;transform:none}@keyframes lg-progress{0%{translate:-100%}to{translate:250%}}@media (prefers-reduced-motion:reduce){.lg-progress[data-indeterminate] .lg-progress-fill{width:100%;animation:2s ease-in-out infinite alternate lg-progress-pulse}}@keyframes lg-progress-pulse{0%{opacity:.35}to{opacity:1}}.lg-spinner{width:var(--lg-spinner-size,20px);height:var(--lg-spinner-size,20px);vertical-align:middle;flex:none;display:inline-block;position:relative}.lg-spinner[data-size=sm]{--lg-spinner-size:16px}.lg-spinner[data-size=md]{--lg-spinner-size:20px}.lg-spinner[data-size=lg]{--lg-spinner-size:32px}.lg-spinner>span{opacity:.05;transform-origin:50% 166.667%;background:currentColor;border-radius:999px;width:12.5%;height:30%;animation:.8s linear infinite lg-spinner;position:absolute;top:0;left:43.75%}.lg-spinner>span:first-child{animation-delay:-.8s}.lg-spinner>span:nth-child(2){animation-delay:-.7s;transform:rotate(45deg)}.lg-spinner>span:nth-child(3){animation-delay:-.6s;transform:rotate(90deg)}.lg-spinner>span:nth-child(4){animation-delay:-.5s;transform:rotate(135deg)}.lg-spinner>span:nth-child(5){animation-delay:-.4s;transform:rotate(180deg)}.lg-spinner>span:nth-child(6){animation-delay:-.3s;transform:rotate(225deg)}.lg-spinner>span:nth-child(7){animation-delay:-.2s;transform:rotate(270deg)}.lg-spinner>span:nth-child(8){animation-delay:-.1s;transform:rotate(315deg)}@keyframes lg-spinner{0%{opacity:.05}12.5%{opacity:.6}to{opacity:.05}}@media (forced-colors:active){.lg-checkbox,.lg-radio input{appearance:auto;box-shadow:none;background:0 0}.lg-progress{forced-color-adjust:none;background:canvas;border:1px solid canvastext}.lg-combobox-card{background:canvas;border:1px solid canvastext}.lg-combobox-option[data-active]{forced-color-adjust:none;color:highlighttext;background:highlight}.lg-progress-fill{background:highlight}.lg-switch,.lg-slider,.lg-segmented,.lg-tab-bar{forced-color-adjust:none}.lg-switch,.lg-segmented,.lg-tab-bar{outline:1px solid buttontext}.lg-switch:focus-visible{outline:2px solid highlight}.lg-tab:focus-visible,.lg-slider:has(input:focus-visible) .lg-slider-thumb{outline-color:highlight}}.lg-glass.lg-glass[data-within]{--lg-glass:var(--lg-within);--lg-glass-active:var(--lg-within-active);-webkit-backdrop-filter:none;backdrop-filter:none}.lg-segmented>.lg-tab-bar-glass[data-within]{background-image:var(--lg-rim,none)}`;function Pe(...e){return e.filter(Boolean).join(" ")}var _l=typeof document>"u"?M.useEffect:M.useLayoutEffect,zn=new Set,Wc=-1/0,lv=()=>zn.size>0&&Lc(Wc,250);function Lc(e,t){let n=Date.now()-e;return n>=0&&n<t}var To=0,Nc=0;function iv(e,t){let n=e.value-e.target,r=e.velocity,l=e.damping/2,i=l*l-e.stiffness;if(Math.abs(i)<1e-4){let o=Math.exp(-l*t),a=r+l*n;e.value=e.target+o*(n+a*t),e.velocity=o*(r-l*a*t)}else if(i>0){let o=Math.sqrt(i),a=-l+o,s=-l-o,c=(r-s*n)/(a-s),f=n-c;e.value=e.target+c*Math.exp(a*t)+f*Math.exp(s*t),e.velocity=c*a*Math.exp(a*t)+f*s*Math.exp(s*t)}else{let o=Math.sqrt(-i),a=Math.exp(-l*t),s=Math.cos(o*t),c=Math.sin(o*t);e.value=e.target+a*(n*s+(r+l*n)/o*c),e.velocity=a*(r*s-(l*r+e.stiffness*n)/o*c)}}function Ip(e){To=0,Wc=Date.now();let t=Math.min(.1,Math.max(0,(e-Nc)/1e3));Nc=e;for(let n of zn)iv(n,t),Math.abs(n.value-n.target)<1e-4&&Math.abs(n.velocity)<.001&&(n.value=n.target,n.velocity=0,zn.delete(n)),n.paint(n.value);zn.size&&(To=requestAnimationFrame(Ip))}function ov(){return matchMedia("(prefers-reduced-motion: reduce)").matches}function et(e,t,n,r){let l={value:e,target:e,velocity:0,stiffness:t,damping:n,paint:r};return{paint:()=>r(l.value),set(i,o=!1,a){if(l.target=i,a!==void 0&&(l.velocity=a),o||document.hidden||ov()){l.value=i,l.velocity=0,zn.delete(l),r(i);return}zn.add(l),Wc=Date.now(),To||(Nc=Number(document.timeline?.currentTime??performance.now()),To=requestAnimationFrame(Ip))},tune(i,o){l.stiffness=i,l.damping=o},stop:()=>{zn.delete(l)}}}var av="http://www.w3.org/2000/svg",xl;function V(e,t){let n=document.createElementNS(av,e);for(let[r,l]of Object.entries(t))n.setAttribute(r,String(l));return n}function Fl(){if(xl?.isConnected)return xl;let e=V("svg",{width:0,height:0,"aria-hidden":"true"});return e.style.cssText="position:absolute;pointer-events:none",xl=V("defs",{}),e.append(xl),document.body.append(e),xl}var sv={angle:45,glow:.4,spread:.5,glowPower:1.5,edge:.5,edgeWidth:2,edgePower:1.5},cv={angle:30,glow:.4,spread:.5,glowPower:2,edge:.5,edgeWidth:1.5,edgePower:1},Je=(e,t,n)=>Math.min(n,Math.max(t,e)),uv=e=>Math.tanh(1.7724538509*e);function dv(e,t,n,r,l){let i=Math.max(e,t),o=e/i,a=t/i,s=i*(o**r+a**r)**(1/r),c=o**(r-1),f=a**(r-1),u=Math.hypot(c,f),d=u/(s/i)**(r-1),g=n-s,v=g>0?d+(1-d)*g/n:d;l.distance=-Math.min(n,g/v),l.x=c/u,l.y=f/u}function Ao(e,t,n,r,l,i,o){let a=Math.abs(e)-n+l,s=Math.abs(t)-r+l;if(a>0&&s>0)if(i===2||l<=0){let c=Math.hypot(a,s);o.distance=c-l,o.x=a/c,o.y=s/c}else dv(a,s,l,i,o);else a>s?(o.distance=a-l,o.x=1,o.y=0):(o.distance=s-l,o.x=0,o.y=1)}var Zg={distance:0,x:0,y:0};function uc(e,t,n,r,l,i=2){if(i!==2)return Ao(e,t,n,r,l,i,Zg),Zg.distance;let o=Math.abs(e)-n+l,a=Math.abs(t)-r+l;return Math.hypot(Math.max(o,0),Math.max(a,0))+Math.min(Math.max(o,a),0)-l}function fv({width:e,height:t,radius:n,exponent:r=2}){let l="";return[[e-n,n,1,-1],[e-n,t-n,1,1],[n,t-n,-1,1],[n,n,-1,-1]].forEach(([i,o,a,s],c)=>{for(let f=0;f<=32;f++){let u=(c%2?f:32-f)/32*(Math.PI/2),[d,g]=[Math.cos(u)**(2/r),Math.sin(u)**(2/r)];l+=`${l?"L":"M"}${(i+a*n*d).toFixed(2)} ${(o+s*n*g).toFixed(2)}`}}),`${l}Z`}function Jg(e,t){let n=(t*t+e*e)/(2*e),r=0;for(let i=0;i<=200;i++){let o=i/200*t,a=o/Math.sqrt(n*n-o*o);r+=i===0||i===200?a/2:a}let l=r/200;return{radius:n,scale:l>0?.5/l:1}}var ep=(e,{radius:t,scale:n})=>{let r=Math.min(e,.999*t);return r/Math.sqrt(t*t-r*r)*n},fo=(()=>{let e=new Float32Array(256),t=0;for(let n=0;n<e.length;n++){let r=Math.max(.004,n/(e.length-1)),l=(1-(1-r)**4)**.25,i=Math.atan((1-r)**3/l**3),o=Math.asin(Math.sin(i)/1.5);e[n]=Math.tan(i-o)*(.6+l),t=Math.max(t,e[n])}return e.map(n=>n/t)})();function gv(e){let t=Je(e,0,1)*(fo.length-1),n=Math.floor(t),r=fo[n];return r+(fo[Math.min(n+1,fo.length-1)]-r)*(t-n)}function Fo({width:e,height:t},n){let r=n.depth*(n.relative?Math.min(e,t):1);return n.maxDepth===void 0?r:Math.min(r,n.maxDepth)}function Dp(e,t){let n=e.width/2,r=e.height/2,l=Je(e.radius,0,Math.min(n,r)),i=e.exponent??2,o=Fo(e,t);if(t.bezel){let p=Je(Math.max(l,o),0,Math.min(n,r));return(h,m,y)=>{if(y.edge=uc(h,m,n,r,l,i),y.x=y.y=y.amount=0,y.edge>=0||o<=0||-y.edge>=o)return;let k=Math.abs(h)-n+p,x=Math.abs(m)-r+p;if(k>0&&x>0){let b=Math.max(k,x),E=i===2?k:(k/b)**(i-1),T=i===2?x:(x/b)**(i-1),C=Math.hypot(E,T);y.x=Math.sign(h)*E/C,y.y=Math.sign(m)*T/C}else k>x?y.x=Math.sign(h):y.y=Math.sign(m);y.amount=gv(-y.edge/o)}}let a=t.dome*(t.relative?Math.min(e.width,e.height):1),{splay:s}=t,c=Math.max(0,n-o),f=Math.max(0,r-o),u=Je(l,0,Math.min(c,f)),d=o>0?1/(o*Math.SQRT2):1e6,g=Math.max(.01,Math.min(a,Math.min(n,r)-1)),v=a>0?Jg(g,n):null,w=a>0?Jg(g,r):null,S=.5*Math.min(n,r);return(p,h,m)=>{if(m.edge=uc(p,h,n,r,l,i),m.x=m.y=m.amount=0,m.edge>=0)return;let y=Math.abs(p),k=Math.abs(h),x=v?Math.sign(p)*ep(y,v):Je(p/n,-1,1),b=w?Math.sign(h)*ep(k,w):Je(h/r,-1,1);if(s<1&&S>0){let E=Math.max(0,1-(r-k)/S)*(1-s),T=Math.max(0,1-(n-y)/S)*(1-s);if(E>.001||T>.001){let C=Math.hypot(x,b);x*=1-E,b*=1-T;let A=Math.hypot(x,b);A>.001&&(x*=C/A,b*=C/A)}}m.x=x,m.y=b,m.amount=.5*(1+uv(uc(p,h,c,f,u,i)*d))}}var Op=({edge:e,amount:t})=>Math.min(1,t*20,-e);function pv(e,t,n,r){let{width:l,height:i}=e,o=l/2,a=i/2,s=Math.max(1,Math.round(l*r)),c=Math.max(1,Math.round(i*r)),f=new Uint8ClampedArray(s*c*4),u=new Uint8ClampedArray(s*c*4),d=new Uint8ClampedArray(s*c*4),g=new Uint8ClampedArray(s*c*4),v=(k,x,b,E=255)=>{k[x]=k[x+1]=k[x+2]=b,k[x+3]=E},w=Dp(e,t),S={edge:0,x:0,y:0,amount:0},p=Math.cos(n.angle*Math.PI/180),h=Math.sin(n.angle*Math.PI/180),m=(1-n.spread)*Math.SQRT2,y=n.spread*Math.SQRT2;for(let k=0;k<c;k++)for(let x=0;x<s;x++){let b=(k*s+x)*4,E=(x+.5)/s*l-o,T=(k+.5)/c*i-a;w(E,T,S);let{edge:C,amount:A}=S,z=Math.round(255*Je(-C,0,1));if(C>=0){v(g,b,0,z),v(f,b,128),v(u,b,128),v(d,b,128,0);continue}v(g,b,Math.round(255*A),z),v(f,b,Math.round((.5-.5*S.x*A)*255)),v(u,b,Math.round((.5-.5*S.y*A)*255));let D=Math.abs(Je(E/o,-1,1)*p+Je(T/a,-1,1)*h),j=y>.001?n.glow*Je((D-m)/y,0,1)**n.glowPower*A:0,I=n.edge*Math.max(0,1+C/n.edgeWidth)*D**n.edgePower,K=Math.min(1,j+I);v(d,b,Math.round(127*K+128),Math.round(255*Op(S)))}return{columns:s,rows:c,across:f,down:u,light:d,shape:g}}function hv(e,t,n){let{width:r,height:l}=e,i=Math.max(1,Math.round(r*n)),o=Math.max(1,Math.round(l*n)),a=new Float32Array(i*o*4),s=Dp(e,t),c={edge:0,x:0,y:0,amount:0};for(let f=0;f<o;f++)for(let u=0;u<i;u++){if(s((u+.5)/i*r-r/2,(f+.5)/o*l-l/2,c),c.edge>=0)continue;let d=(f*i+u)*4;a[d]=c.x*c.amount,a[d+1]=c.y*c.amount,a[d+2]=Math.max(0,Op(c)),a[d+3]=Je(-c.edge,0,1)}return{columns:i,rows:o,data:a}}var tp=new Map;function mv(e,t){let n=tp.get(e);if(n)return n;let r=t(),l=document.createElement("canvas");l.width=r.columns,l.height=r.rows;let i=l.getContext("2d",{willReadFrequently:!0});if(!i)return null;let o=i.createImageData(r.columns,r.rows),a=c=>(o.data.set(c),i.putImageData(o,0,0),l.toDataURL()),s={across:a(r.across),down:a(r.down),light:a(r.light),shape:a(r.shape)};return tp.set(e,s),s}var Io=()=>/AppleWebKit\//.test(navigator.userAgent)&&!/Chrom(?:e|ium)\//.test(navigator.userAgent),Po=["1 0 0 0 0  0 0 0 0 0  0 0 0 0 0","0 0 0 0 0  0 1 0 0 0  0 0 0 0 0","0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"],yr=(e,t,n)=>V("feColorMatrix",{in:e,type:"matrix",values:t,result:n}),Ro=(e,t,n,r,l)=>V("feComposite",{in:e,in2:t,operator:"arithmetic",k2:n,k3:r,result:l});function vv(e){return[...Po.map((t,n)=>yr(`ray-${e}-${n}`,`${t}  0 0 0 0.3333 0`,`light-${e}-${n}`)),Ro(`light-${e}-0`,`light-${e}-1`,1,1,`light-${e}-01`),Ro(`light-${e}-01`,`light-${e}-2`,1,1,`spread-${e}`),yr(`spread-${e}`,"3 0 0 0 0  0 3 0 0 0  0 0 3 0 0  0 0 0 1 0",`bent-${e}`)]}function yv(e,t){let n=t==="light"?1:0,r=[],l=a=>[0,1,2].map(s=>s===a?`${[0,1,2].map(c=>c===a?n?-1:1:0).join(" ")} 0 ${n}`:"0 0 0 0 0").join("  ")+"  0 0 0 1 0";Po.forEach((a,s)=>{let c=`ray-${e}-${s}`;r.push(yr(c,"0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 0 1",`cover-${e}-${s}`),yr(c,"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",`covers-${e}-${s}`),yr(c,l(s),`inks-${e}-${s}`))}),r.push(V("feBlend",{in:`cover-${e}-0`,in2:`cover-${e}-1`,mode:"lighten",result:`most-${e}-01`}),V("feBlend",{in:`most-${e}-01`,in2:`cover-${e}-2`,mode:"lighten",result:`most-${e}`}),yr(`most-${e}`,`0 0 0 0 ${n}  0 0 0 0 ${n}  0 0 0 0 ${n}  1 0 0 0 0`,`inked-${e}`));let i=`inked-${e}`;Po.forEach((a,s)=>{let[c,f]=n?[`covers-${e}-${s}`,`inks-${e}-${s}`]:[`inks-${e}-${s}`,`covers-${e}-${s}`];r.push(Ro(i,c,s===0?.5:1,.5,`inked-${e}-${s}a`),Ro(`inked-${e}-${s}a`,f,1,-.5,`inked-${e}-${s}b`)),i=`inked-${e}-${s}b`});let o=V("feComponentTransfer",{in:i,result:`bent-${e}`});return o.append(V("feFuncA",{type:"linear",slope:2,intercept:0})),r.push(o),r}function Vc(e,t,n){let r=t?"objectBoundingBox":"userSpaceOnUse",l=V("filter",{filterUnits:r,primitiveUnits:r,"color-interpolation-filters":"sRGB"});if(t)for(let[a,s]of Object.entries({x:0,y:0,width:1,height:1}))l.setAttribute(a,String(s));let i=e.length===1,o=e.map(({maps:a,shine:s,blur:c,ink:f},u)=>{let d=y=>i?y:`${y}-${u}`,g=(y,k)=>V("feImage",{href:y,preserveAspectRatio:"none",result:k}),v=[g(a.across,`across-${u}`),g(a.down,`down-${u}`),g(a.light,d("raw")),V("feFlood",{"flood-color":"rgb(128, 128, 128)",result:`neutral-${u}`})];n&&v.push(g(a.shape,d("shape"))),l.append(...v);for(let y of["across","down"]){let k=V("feComponentTransfer",{in:`${y}-grey-${u}`,result:`${y}-pull-${u}`});k.append(V("feFuncA",{type:"linear",slope:0,intercept:.5})),l.append(V("feComposite",{in:`${y}-${u}`,in2:`neutral-${u}`,operator:"over",result:`${y}-grey-${u}`}),k)}let w=Po.map((y,k)=>{let x=V("feDisplacementMap",{in:"SourceGraphic",in2:`across-pull-${u}`,xChannelSelector:"R",yChannelSelector:"A",result:`across-${u}-${k}`}),b=V("feDisplacementMap",{in:`across-${u}-${k}`,in2:`down-pull-${u}`,xChannelSelector:"A",yChannelSelector:"R",result:`ray-${u}-${k}`});return v.push(x),l.append(x,b),[x,b]});l.append(...f?yv(u,f):vv(u));let S;if(c){S=V("feGaussianBlur",{in:`bent-${u}`,result:`soft-${u}`});let y=g(a.shape,`weight-${u}`);v.push(y),l.append(y,V("feColorMatrix",{in:`weight-${u}`,type:"matrix",values:"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0",result:`bends-${u}`}),S,V("feComposite",{in:`soft-${u}`,in2:`bends-${u}`,operator:"in",result:`soft-in-${u}`}),V("feComposite",{in:`bent-${u}`,in2:`bends-${u}`,operator:"out",result:`sharp-${u}`}),V("feComposite",{in:`soft-in-${u}`,in2:`sharp-${u}`,operator:"arithmetic",k2:1,k3:1,result:`softened-${u}`}))}let p=c?`softened-${u}`:`bent-${u}`,h=p,m;if(s>0){let y=`0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 1 0 ${-.5019607843137255}`,k=V("feComposite",{in:`glint-${u}`,in2:p,operator:"arithmetic",k2:s,k3:1,result:`lit-${u}`});l.append(V("feColorMatrix",{in:d("raw"),type:"matrix",values:y,result:`glint-${u}`}),k),m=x=>k.setAttribute("k2",String(s*x)),h=`lit-${u}`}else if(s<0){let y=x=>{let b=`0 0 ${x} 0 ${1-128*x/255}`;return`${b}  ${b}  ${b}  0 0 0 0 1`},k=V("feColorMatrix",{in:d("raw"),type:"matrix",values:y(s),result:`shade-${u}`});l.append(k,V("feComposite",{in:`shade-${u}`,in2:p,operator:"arithmetic",k1:1,result:`lit-${u}`})),m=x=>k.setAttribute("values",y(s*x)),h=`lit-${u}`}return l.append(V("feComposite",{in:h,in2:d("raw"),operator:"in",result:d("inside")})),{boxed:v,rays:w,soften:S,light:m}});if(!i)for(let a of["raw","inside",...n?["shape"]:[]]){let s=V("feMerge",{result:a});e.forEach((c,f)=>s.append(V("feMergeNode",{in:`${a}-${f}`}))),l.append(s)}return l.append(V("feComposite",{in:"SourceGraphic",in2:"raw",operator:"out",result:"outside"}),V("feComposite",{in:"inside",in2:"outside",operator:"arithmetic",k2:1,k3:1,result:"seen"})),n&&l.append(V("feComposite",{in:"seen",in2:"shape",operator:"in"})),{filter:l,parts:o}}function Gc(e,t,n,r,l){if(!l)for(let[i,o]of Object.entries({x:0,y:0,width:n,height:r}))e.filter.setAttribute(i,String(o));t.forEach((i,o)=>{let a=e.parts[o],s=[1+.2*i.dispersion,1+.1*i.dispersion,1];a.rays.forEach(([u,d],g)=>{u.setAttribute("scale",String((l?i.reach/n:i.reach)*s[g])),d.setAttribute("scale",String((l?i.reach/r:i.reach)*s[g]))});let c=Math.max(i.blur,.01);a.soften?.setAttribute("stdDeviation",l?`${c/n} ${c/r}`:String(c)),a.light?.(i.light??1);let f=l?{x:i.x/n,y:i.y/r,width:i.width/n,height:i.height/r}:{x:i.x,y:i.y,width:i.width,height:i.height};for(let u of a.boxed)for(let[d,g]of Object.entries(f))u.setAttribute(d,String(g))})}var bv=new Map([["round",1],["squircle",2],["square",1/0],["bevel",0],["scoop",-1],["notch",-1/0]]);function xv(e){let t=e.getPropertyValue("corner-top-left-shape").trim(),n=bv.get(t);if(n!==void 0)return n;let r=/^superellipse\(\s*(.+?)\s*\)$/.exec(t)?.[1];if(!r)return 1;if(r.endsWith("infinity"))return r.startsWith("-")?-1/0:1/0;let l=parseFloat(r);return Number.isFinite(l)?l:1}var wv=10;function _n(e,t=getComputedStyle(e)){let n=e.offsetWidth,r=e.offsetHeight;if(!n||!r)return null;let l=t.borderTopLeftRadius,i=xv(t),o=i>=wv?0:Math.min(n/2,r/2,l.endsWith("%")?Math.min(n,r)*parseFloat(l)/100:parseFloat(l)||0);return i>1&&o>0?{width:n,height:r,radius:o,exponent:2**i}:{width:n,height:r,radius:o}}var Tc="data-glisse-refraction",Ct=e=>e.closest(`[${Tc}]`)?.getAttribute(Tc)==="off";function Xc(e,t,n){let r=parseFloat(e.getPropertyValue("--lg-lens-shine"))||0,l=n.strengthProperty?parseFloat(e.getPropertyValue(n.strengthProperty)):NaN,i=r>0?n.darkStrength??n.strength:n.strength,o=Number.isFinite(l)?l:i,a=n.dispersionProperty?parseFloat(e.getPropertyValue(n.dispersionProperty)):NaN,s=Number.isFinite(a)?Math.max(0,a):n.dispersion;return{reach:o*(n.bezel?Fo(t,n):Math.min(t.width,t.height)),dispersion:s,page:r}}function qc(e,t,n=e){let r=getComputedStyle(e),l=n===e?_n(e,r):_n(n);if(!l)return null;let{width:i,height:o,radius:a}=l,{reach:s,dispersion:c,page:f}=Xc(r,l,t),u=!Ct(e),d=u?s:0,g=t.paintsLight?0:t.shine===void 0?f:Math.sign(f)*t.shine,v=Math.min(devicePixelRatio||1,2),w=f<0&&!t.paintsLight?cv:sv,S=t.edgeWidth===void 0?w:{...w,edgeWidth:t.edgeWidth},p=[i,o,a,l.exponent??2,v,JSON.stringify(S),JSON.stringify(t)].join("|"),h=mv(p,()=>pv(l,t,S,v)),m=u?t.blur??0:0,y=t.ink?f<0?"light":"dark":void 0;return h?{maps:h,key:`${p}|${g}|${y}`,shine:g,ink:y,blur:m,reach:d,dispersion:c,width:i,height:o}:null}var dc=new Map,Up=0;function fc(e){let{content:t}=e,n=t.getBoundingClientRect(),r=t.offsetWidth??(t.clientWidth||n.width),l=t.offsetHeight??(t.clientHeight||n.height),i=[];if(r&&l){let u=n.width/r||1;for(let d of e.members){let g=d.glass.getBoundingClientRect();if(!d.fit||!g.width||!g.height)continue;let v=g.width/u,w=g.height/u,S=d.fit.reach*(Math.min(v,w)/Math.min(d.fit.width,d.fit.height))*d.amount,{dispersion:p}=d.fit,h=d.fit.blur*d.amount,m=d.options.lightLifts?d.amount:1;d.placed={x:(g.left-n.left)/u,y:(g.top-n.top)/u,width:v,height:w,reach:S,dispersion:p,blur:h,light:m},i.push(d)}}if(!i.length){e.placed="",t.style.removeProperty("filter"),e.standIn&&t.style.removeProperty("visibility"),e.standIn=!1;return}let o=Io(),a=i.some(u=>u.replaces);e.standIn=a;let s=i.map(u=>u.fit.key).join(`
`)+(a?`
stand-in`:"");(s!==e.built||!e.graph)&&(e.graph?.filter.remove(),e.graph=Vc(i.map(u=>u.fit),o,a),Fl().append(e.graph.filter),e.built=s,e.placed="");let c=i.map(u=>u.placed),f=[r,l,...c.flatMap(({x:u,y:d,width:g,height:v,reach:w,dispersion:S,blur:p,light:h=1})=>[u,d,g,v,w,S,p,h])].map(u=>u.toFixed(2)).join(" ");if(f!==e.placed){e.placed=f,Gc(e.graph,c,r,l,o),e.graph.filter.id=`${e.name}-${++e.version}`,t.style.filter=`url("#${e.graph.filter.id}")`;for(let u of i){if(!u.replaces)continue;t.style.visibility="visible";let{x:d,y:g,width:v,height:w}=u.placed,S=u.replaces.getBoundingClientRect(),p=n.width/r||1;Tl(u.replaces,{image:`url("${u.fit.maps.shape}"), linear-gradient(#000, #000)`,position:`${d+(n.left-S.left)/p}px ${g+(n.top-S.top)/p}px, 0 0`,size:`${v}px ${w}px, 100% 100%`})}}}function Al(e){if("requestIdleCallback"in window){let n=requestIdleCallback(e,{timeout:500});return()=>cancelIdleCallback(n)}let t=setTimeout(e,50);return()=>clearTimeout(t)}var Bp=-1/0,Cl=!1,np=!1,Pc=new Set,Eo=new Set,rp=()=>{Bp=Date.now()},Hp=()=>{if(np)return;np=!0;let e={capture:!0,passive:!0};for(let n of["pointerdown","pointerup","keydown"])window.addEventListener(n,rp,e);window.addEventListener("pointerdown",()=>{Cl=!0;for(let n of[...Pc])n()},e);let t=()=>{if(Cl){Cl=!1;for(let n of[...Eo])n()}};for(let n of["pointerup","pointercancel","blur"])window.addEventListener(n,t,e);window.addEventListener("pointermove",n=>{n.buttons?(Cl=!0,rp()):t()},e)};function kv(e){return Hp(),Pc.add(e),()=>{Pc.delete(e)}}var Ev=600,Sv=4e3;function Mv(e){Hp();let t=Date.now(),n=()=>{},r=0,l=()=>{if(Cl){let i=()=>{Eo.delete(i),t=Date.now(),l()};Eo.add(i),n=()=>{Eo.delete(i)};return}if((Lc(Bp,Ev)||lv())&&Lc(t,Sv)){r=window.setTimeout(l,100);return}n=Al(e)};return l(),()=>{clearTimeout(r),n()}}function Cv(e){let t=()=>{},n=()=>{document.hidden||(document.removeEventListener("visibilitychange",n),t=Al(e))};return document.addEventListener("visibilitychange",n),n(),()=>{document.removeEventListener("visibilitychange",n),t()}}var Sr=()=>document.hidden||matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more), (prefers-reduced-motion: reduce)").matches,An=e=>!e.getClientRects().length,Lv=e=>{let t=getComputedStyle(e),n=r=>parseFloat(t[`border${r}Width`])||0;return`position:absolute;inset:${-n("Top")}px auto auto ${-n("Left")}px;box-sizing:border-box;width:calc(100% + ${n("Left")+n("Right")}px);height:calc(100% + ${n("Top")+n("Bottom")}px);margin:0;opacity:0.01;pointer-events:none`},Nv=["data-testid","data-test-id","data-test","data-cy","data-qa"];function Qc(e){let t=e.cloneNode(!0);for(let n of[t,...t.querySelectorAll("*")])for(let r of["id","role","name",...Nv])n.removeAttribute(r);return t.inert=!0,t.setAttribute("aria-hidden","true"),t.style.cssText+=`;${Lv(e)}`,e.append(t),t}function Tv(e,t){let n=0,r=Cv(()=>{if(t()||Sr())return;n=4,e(.02);let l=()=>{if(n){if(--n)return void requestAnimationFrame(l);t()||e(0)}};requestAnimationFrame(l)});return()=>{r(),n=0}}var lp=["image","position","size","repeat","composite"];function Tl(e,t){for(let r of lp)e.style.removeProperty(`-webkit-mask-${r}`),e.style.removeProperty(`mask-${r}`);if(!t)return;let n={...t,repeat:"no-repeat",composite:"exclude"};for(let r of lp)e.style.setProperty(`-webkit-mask-${r}`,r==="composite"?"xor":n[r]),e.style.setProperty(`mask-${r}`,n[r])}function Do(e,t,n,r){let l=dc.get(t);l||(l={content:t,lenses:0,members:[],name:`glisse-lens-${Up++}`,standIn:!1,built:"",placed:"",version:0},dc.set(t,l));let i=l;i.lenses++;let o={glass:e,options:n,replaces:r,amount:1},a=!1,s=()=>{o.fit=qc(e,n)??void 0},c={setActive(f){f!==a&&(a=f,a?(i.members.push(o),s()):(i.members.splice(i.members.indexOf(o),1),r&&Tl(r)),fc(i))},update(f){f!==void 0&&(o.amount=Je(f,0,1)),a&&fc(i)},refit(){a&&(s(),fc(i))},destroy(){c.setActive(!1),!(--i.lenses>0)&&(i.graph?.filter.remove(),dc.delete(t))}};return c}function Pv(e,t){let n=`glisse-bend-${Up++}`,r=null,l=null,i="",o=0,a=0,s=()=>{if(!r||!l)return;let{width:c,height:f,dispersion:u,blur:d}=r,g=r.reach*o;Gc(l,[{x:0,y:0,width:c,height:f,reach:g,dispersion:u,blur:d*o}],c,f,!1),l.filter.id=`${n}-${++a}`,e.style.setProperty("--lg-filter",`url("#${l.filter.id}")`)};return{update(c){c=Math.round(Je(c,0,1)*20)/20,c!==o&&(o=c,s())},refit(){r=qc(e,t),r&&(r.key!==i&&(l?.filter.remove(),l=Vc([{maps:r.maps,shine:0,blur:r.blur}],!1,!1),Fl().append(l.filter),i=r.key),s())},destroy(){l?.filter.remove(),l=null,e.style.removeProperty("--lg-filter")}}}var gc=new Map;function Rv(e,t,n=e){let r=qc(e,t,n);if(!r)return;let{maps:l,key:i,shine:o,reach:a,dispersion:s,width:c,height:f}=r,u=`${i}|${a}|${s}`,d=gc.get(u);if(!d){let g=Vc([{maps:l,shine:o}],!1,!1);Gc(g,[{x:0,y:0,width:c,height:f,reach:a,dispersion:s,blur:0}],c,f,!1),d=`glisse-backdrop-${gc.size}`,g.filter.id=d,Fl().append(g.filter),gc.set(u,d)}e.style.setProperty("--lg-filter",`url("#${d}") var(--lg-finish, saturate(1.5))`)}var $v=/^(IMG|VIDEO|CANVAS)$/,zv=`#version 300 es
out vec2 st;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  st = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`,_v=`#version 300 es
precision highp float;
uniform sampler2D under;
uniform vec2 size;
uniform float radius;
uniform float curve;
uniform float turn;
uniform float depth;
uniform float bend;
uniform float split;
uniform float zoom;
uniform float soft;
uniform float finest;
uniform vec2 origin;
uniform vec2 span;
uniform float saturation;
uniform float gain;
uniform vec3 light;
uniform vec4 tint;
uniform float backed;
uniform int count;
uniform vec4 boxes[4];
uniform float rounds[4];
uniform float curves[4];
uniform vec4 paints[4];
in vec2 st;
out vec4 colour;

// A coarse level read once shows its texels as blocks. Nine readings a texel
// apart, weighted as a Gaussian, one level finer, are as soft and smooth.
vec3 media(vec2 point, float level) {
  vec2 uv = (origin + point) / span;
  if (level < 0.5) return textureLod(under, uv, level).rgb;
  float finer = max(level - 1.0, 0.0);
  vec2 step_ = exp2(finer) / vec2(textureSize(under, 0));
  vec3 sum = textureLod(under, uv, finer).rgb * 4.0;
  sum += (textureLod(under, uv + vec2(step_.x, 0.0), finer).rgb + textureLod(under, uv - vec2(step_.x, 0.0), finer).rgb +
          textureLod(under, uv + vec2(0.0, step_.y), finer).rgb + textureLod(under, uv - vec2(0.0, step_.y), finer).rgb) * 2.0;
  sum += textureLod(under, uv + step_, finer).rgb + textureLod(under, uv - step_, finer).rgb +
         textureLod(under, uv + vec2(step_.x, -step_.y), finer).rgb + textureLod(under, uv + vec2(-step_.x, step_.y), finer).rgb;
  return sum / 16.0;
}

// The way a corner's curve faces where it passes through a point, the curve
// being x^e + y^e = 1: e is 2 for a circle's and more for a squarer one, as
// CSS's corner-shape has it (see lens.ts). The larger of the two is brought
// to 1 first, as a high power of a small number is nothing at all.
vec2 facing(vec2 at, float e) {
  return normalize(pow(at / max(at.x, at.y), vec2(e - 1.0)));
}

// The point of that curve in line with a point, from the corner's centre.
vec2 onto(vec2 at, float e) {
  float most = max(at.x, at.y);
  return at / (most * pow(pow(at.x / most, e) + pow(at.y / most, e), 1.0 / e));
}

// How far outside a rounded box's edge a point is, given how far past the
// centre of its nearest corner it is, the corner being r across. In a corner
// squarer than a circle's there's no formula for it: from the point of the
// curve it's in line with, it's a few steps along the curve to the nearest.
float outside(vec2 corner, float r, float e) {
  if (e == 2.0 || r <= 0.0 || corner.x <= 0.0 || corner.y <= 0.0)
    return length(max(corner, 0.0)) + min(max(corner.x, corner.y), 0.0) - r;
  vec2 at = corner / r;
  vec2 near = onto(at, e);
  for (int i = 0; i < 6; i++) {
    vec2 along = facing(near, e).yx * vec2(-1.0, 1.0);
    near = onto(max(near + along * dot(at - near, along), 1e-6), e);
  }
  return sign(dot(at - near, facing(near, e))) * distance(at, near) * r;
}

// What's under the glass at a point: the media, if there is any, then each
// layer over it, a rounded box of one colour, softened as far as the frost.
vec4 seen(vec2 point, float level) {
  vec4 shown = backed > 0.5 ? vec4(media(point, level), 1.0) : vec4(0.0);
  float feather = max(1.0, exp2(soft) * 0.5);
  for (int i = 0; i < 4; i++) {
    if (i >= count) break;
    float away = outside(abs(point - boxes[i].xy) - boxes[i].zw + rounds[i], rounds[i], curves[i]);
    float cover = clamp(0.5 - away / feather, 0.0, 1.0) * paints[i].a;
    shown = shown * (1.0 - cover) + vec4(paints[i].rgb * cover, cover);
  }
  return shown;
}

void main() {
  vec2 point = st * size;
  vec2 from = point - size * 0.5;
  float edge = outside(abs(from) - size * 0.5 + radius, radius, curve);

  // The way in from the rim, turned smoothly round each corner.
  vec2 round = abs(from) - size * 0.5 + turn;
  vec2 out_ = round.x > 0.0 && round.y > 0.0
    ? sign(from) * (curve == 2.0 ? normalize(round) : facing(round, curve))
    : round.x > round.y ? vec2(sign(from.x), 0.0) : vec2(0.0, sign(from.y));

  float x = clamp(-edge / max(depth, 0.001), 0.0, 1.0);
  float pull = bend * (1.0 - sqrt((2.0 - x) * x));
  vec2 base = size * 0.5 + from / zoom - out_ * pull;
  vec2 spread = out_ * pull * split;
  // What's bent is also squeezed, so it's read a little softer.
  float level = max(0.0, finest + soft);

  vec4 shown;
  if (dot(spread, spread) < 0.04) {
    shown = seen(base, level);
  } else {
    // Read as softly as the readings are apart, so the colours run into each other and don't band.
    float wide = max(level, finest + log2(max(length(spread) / 3.0, 1.0)));
    vec4 a = seen(base + spread, wide);
    vec4 b = seen(base + spread * 0.6667, wide);
    vec4 c = seen(base + spread * 0.3333, wide);
    vec4 d = seen(base, wide);
    vec4 e = seen(base - spread * 0.3333, wide);
    vec4 f = seen(base - spread * 0.6667, wide);
    vec4 g = seen(base - spread, wide);
    shown = vec4(
      (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
      (b.g * 0.3333 + c.g * 0.6667 + d.g + e.g * 0.6667 + f.g * 0.3333) / 3.0,
      (e.b * 0.3333 + f.b * 0.6667 + g.b) * 0.5,
      (a.a + b.a + c.a + d.a + e.a + f.a + g.a) / 7.0
    );
  }

  // Colours are held times their alpha.
  shown.rgb = min(shown.rgb * gain, shown.a);
  float grey = dot(shown.rgb, vec3(0.2126, 0.7152, 0.0722));
  shown.rgb = clamp(mix(vec3(grey), shown.rgb, saturation), 0.0, shown.a);
  shown = shown * (1.0 - tint.a) + vec4(tint.rgb * tint.a, tint.a);

  // The rim catches the light as the system's key and fill highlights do: a
  // fine line along the edge and a soft glow inside it, brightest where they
  // face the light from the upper left and, less, its echo from the lower right.
  if (light.y > 0.0) {
    float line = clamp(1.0 + edge / light.x, 0.0, 1.0);
    float glow = clamp(1.0 + edge / light.z, 0.0, 1.0);
    float key = clamp(dot(out_, vec2(-0.7071, -0.7071)), 0.0, 1.0);
    float fill = clamp(dot(out_, vec2(0.7071, 0.7071)), 0.0, 1.0);
    float lit = light.y * (0.3 + 0.7 * max(key, 0.6 * fill)) * max(line * line, 0.45 * glow * glow);
    shown = shown * (1.0 - lit) + vec4(lit);
  }
  colour = shown * clamp(0.5 - edge, 0.0, 1.0);
}`,Av=["size","radius","curve","turn","depth","bend","split","zoom","soft","finest","origin","span","saturation","gain","light","tint","backed","count","boxes","rounds","curves","paints"],cn,pc=0,ip=0;function un(){if(cn!==void 0)return cn;if(cn=null,typeof document>"u")return null;try{cn=Fv()}catch{}return cn}function Fv(){let e=document.createElement("canvas"),t=e.getContext?.("webgl2",{antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0}),n=document.createElement("canvas").getContext?.("2d",{willReadFrequently:!0});if(!t||!n)return null;let r=t.createProgram();for(let[i,o]of[[t.VERTEX_SHADER,zv],[t.FRAGMENT_SHADER,_v]]){let a=t.createShader(i);t.shaderSource(a,o),t.compileShader(a),t.attachShader(r,a)}if(t.linkProgram(r),!t.getProgramParameter(r,t.LINK_STATUS))return null;t.useProgram(r),t.uniform1i(t.getUniformLocation(r,"under"),0),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),t.enable(t.SCISSOR_TEST),e.addEventListener("webglcontextlost",()=>{document.visibilityState!=="hidden"&&(pc=performance.now()-ip>1e4?1:pc+1),cn=pc>3?null:void 0;for(let i of Ll.values())i.texture=null},{once:!0}),ip=performance.now();let l=t.createTexture();return t.bindTexture(t.TEXTURE_2D,l),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,new Uint8Array(4)),t.viewport(0,0,1,1),t.scissor(0,0,1,1),t.drawArrays(t.TRIANGLES,0,3),n.drawImage(e,0,0),t.deleteTexture(l),{canvas:e,gl:t,at:Object.fromEntries(Av.map(i=>[i,t.getUniformLocation(r,i)])),largest:Math.min(Number(t.getParameter(t.MAX_TEXTURE_SIZE))||4096,8192),pen:n}}var Iv=3e4,Ll=new Map;function jp(e){let[t,n]=e instanceof HTMLImageElement?[e.naturalWidth,e.naturalHeight]:e instanceof HTMLVideoElement?[e.videoWidth,e.videoHeight]:[e.width,e.height];return!t||!n||e instanceof HTMLImageElement&&!e.complete||e instanceof HTMLVideoElement&&e.readyState<2?null:[t,n]}var Dv=({media:e,shot:t},n)=>e instanceof HTMLImageElement?Ov(e):e instanceof HTMLVideoElement?t??e.currentTime:n,op=new WeakMap;function Ov(e){let t=e.currentSrc||e.src;if(typeof e.decode!="function")return t;let n=op.get(e);if(n?.of!==t){let r={of:t,done:!1};op.set(e,n=r);let l=()=>{r.done=!0};e.decode().then(l,l)}return n.done?t:`${t} `}function Uv(e){let t=e.media;if(t instanceof HTMLCanvasElement)return;let n=()=>{if(!e.barred)return;e.barred=!1;let i=[...e.again];e.again.clear();for(let o of i)o()},r=t instanceof HTMLVideoElement?"loadeddata":"load";if(t.addEventListener(r,n),e.unwatch=()=>t.removeEventListener(r,n),!(t instanceof HTMLVideoElement)||!t.requestVideoFrameCallback)return;e.shot=0;let l=()=>{e.held&&(e.shot++,t.requestVideoFrameCallback(l))};t.requestVideoFrameCallback(l)}function ap(e,t,n){if(t.barred)return!1;if(t.frame===n)return!!t.texture;t.frame=n;let{media:r}=t;if(!r.isConnected)return!!t.texture;r instanceof HTMLCanvasElement&&(Rc=!0);let l=jp(r);if(!l)return!!t.texture;let i=Dv(t,n);if(t.texture&&i===t.shows)return!0;let{gl:o}=e;t.texture?o.bindTexture(o.TEXTURE_2D,t.texture):(t.texture=o.createTexture(),o.bindTexture(o.TEXTURE_2D,t.texture),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE));try{let a=Math.min(1,e.largest/l[0],e.largest/l[1]);if(a<1){let s=e.pen.canvas;s.width=Math.floor(l[0]*a),s.height=Math.floor(l[1]*a),e.pen.drawImage(r,0,0,s.width,s.height),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,s),[t.width,t.height]=[s.width,s.height]}else o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,r),[t.width,t.height]=l}catch{t.barred=!0,o.deleteTexture(t.texture),t.texture=null;for(let a of t.lenses)a.bar();return!1}return o.generateMipmap(o.TEXTURE_2D),t.shows=i,t.version++,!0}function sp(e,t){let[,n,r]=new RegExp(`${t}\\(\\s*([\\d.]+)(%?)\\s*\\)`).exec(e)??[];return n?parseFloat(n)/(r?100:1):1}function Wp(e){let t=e.getPropertyValue("--lg-filter");if(t.trim())return{gain:sp(t,"brightness"),saturation:sp(t,"saturate")};let n=parseFloat(e.getPropertyValue("--lg-gain")),r=parseFloat(e.getPropertyValue("--lg-saturate"));return{gain:Number.isFinite(n)?n:1,saturation:Number.isFinite(r)?r:1.5}}function Bv(e,t,n){let r=e.getBoundingClientRect(),l=n.objectFit;if(l==="fill"||!l)return r;let i=r.width/t[0],o=r.height/t[1],a=l==="cover"?Math.max(i,o):l==="contain"?Math.min(i,o):1;if(l==="none"||l==="scale-down"){let g=e.offsetWidth?r.width/e.offsetWidth:1;a=l==="none"?g:Math.min(g,i,o)}let s=t[0]*a,c=t[1]*a,[f="50%",u="50%"]=n.objectPosition.split(" "),d=(g,v,w)=>g.endsWith("%")?v*parseFloat(g)/100:(parseFloat(g)||0)*w;return new DOMRect(r.x+d(f,r.width-s,e.offsetWidth?r.width/e.offsetWidth:1),r.y+d(u,r.height-c,e.offsetHeight?r.height/e.offsetHeight:1),s,c)}var fn=new Set,wr=0,$o=0,Rc=!1,cp=-1,go;function Hv(){go||(go=new MessageChannel,go.port1.onmessage=()=>{wr===cp&&(wr=fn.size?requestAnimationFrame(Kc):0)}),wr=cp,go.port2.postMessage(0)}function Kc(){$o++,Rc=!1;let e=un();if(e)for(let t of fn)t.draw(e,$o);else{for(let t of[...fn])t.bar(!0);fn.clear()}fn.size?Rc&&typeof MessageChannel<"u"?Hv():wr=requestAnimationFrame(Kc):wr=0}var po=new Map,hc;function up(e){let t=po.get(e);if(t)return t;if(hc===void 0){let a=document.createElement("canvas");a.width=a.height=1,hc=a.getContext("2d",{willReadFrequently:!0})}let n=hc;if(!n)return[0,0,0,0];n.clearRect(0,0,1,1),n.fillStyle="#0000",n.fillStyle=e,n.fillRect(0,0,1,1);let[r=0,l=0,i=0,o=0]=n.getImageData(0,0,1,1).data;return t=[r/255,l/255,i/255,o/255],po.size>64&&po.clear(),po.set(e,t),t}var jv=e=>$v.test(e.tagName)&&!!un(),Wv=()=>!!un();function Vv(e,t,n){let r=parseFloat(e.getPropertyValue("--lg-glass-depth"));return Number.isFinite(r)?Math.max(0,Math.min(1,r))*Math.min(t.width,t.height)/2:Fo(t,n)}var Gv=e=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${e.width} ${e.height}' preserveAspectRatio='none'>${e.exponent?`<path d='${fv(e)}'/>`:`<rect width='${e.width}' height='${e.height}' rx='${e.radius}'/>`}</svg>`)}")`;function Vp(e,t,n,r={}){let{layers:l,replaces:i,tune:o,instead:a}=r,s=null,c=document.createElement("i");c.className="lg-drawn",c.setAttribute("aria-hidden","true");let f=document.createElement("canvas"),u=f.getContext("2d");c.append(f);let d=t?Ll.get(t):void 0;t&&!d&&(d={media:t,texture:null,width:0,height:0,shows:void 0,frame:-1,version:0,barred:!1,lenses:new Set,held:0,again:new Set},Ll.set(t,d)),d&&!d.held++&&(clearTimeout(d.spare),d.unwatch?.(),Uv(d));let g=d??null,v=Al(()=>{if(y||matchMedia("(prefers-reduced-transparency: reduce), (prefers-contrast: more)").matches)return;let B=un();B&&g&&!g.texture&&t instanceof HTMLImageElement&&ap(B,g,$o)}),w=new Float32Array(16),S=new Float32Array(4),p=new Float32Array(4),h=new Float32Array(16),m=!1,y=!1,k=null,x=0,b=0,E=0,T=0,C=1.5,A=1,z=1,D="",j="",I="",K="",R=null,G=null,N=()=>{if(R=getComputedStyle(e),G=t?getComputedStyle(t):null,k=_n(e,R),!k)return;if(o){x=o.depth*Math.min(k.width,k.height)/2;let le=!Ct(e);b=le?o.bend*x:0,{dispersion:E,blur:T}=o,C=o.saturate??1.5,A=1,z=le?o.zoom??1:1}else{x=Vv(R,k,n);let le=Xc(R,k,n);b=le.reach/Math.max(Fo(k,n),.001)*x*.5,E=le.dispersion;let O=parseFloat(R.getPropertyValue("--lg-blur"));T=Number.isFinite(O)?O:3,{gain:A,saturation:C}=Wp(R);let W=parseFloat(R.getPropertyValue("--lg-glass-zoom"));z=Number.isFinite(W)?Math.max(.25,Math.min(8,W)):1}I=i?Gv(k):"";let B=[k.width,k.height,k.radius,k.exponent??2,x,b,E,T,C,A,z].join("|");B!==j&&(j=B,D="",K="")},q=B=>{B?c.parentNode!==e&&e.prepend(c):(c.remove(),e.removeAttribute("data-drawn"))},ie=()=>{y||!s||(s.setActive(!1),s.destroy(),s=null,m&&(m=!1,we.setActive(!0)))},te={bar(B){l&&!B||(q(!1),i&&Tl(i),K="",g?.lenses.delete(te),fn.delete(te),!(s||!a)&&(s=a(),B||g?.again.add(ie),m&&s.setActive(!0)))},draw(B,le){if(!u||!k||!R||(e.offsetWidth!==k.width||e.offsetHeight!==k.height)&&(N(),!k))return;let O=e.getBoundingClientRect();if(!O.width||!O.height||O.bottom<0||O.right<0||O.top>innerHeight||O.left>innerWidth||c.checkVisibility?.()===!1)return;let W=Math.min(devicePixelRatio||1,2),J=O,oe=g&&!(g.barred&&l)?g:null;if(oe&&t&&G){if(!ap(B,oe,le))return;let Y=jp(t);if(!Y||(J=Bv(t,Y,G),!J.width||!J.height))return}if(c.parentNode!==e&&q(!0),i&&!oe){let Y=i.getBoundingClientRect(),Q=i.offsetWidth?Y.width/i.offsetWidth:1,Re=`${((O.x-Y.x)/Q).toFixed(2)}px ${((O.y-Y.y)/Q).toFixed(2)}px, 0 0`,Ge=`${(O.width/Q).toFixed(2)}px ${(O.height/Q).toFixed(2)}px, 100% 100%`;Re+Ge!==K&&(K=Re+Ge,Tl(i,{image:`${I}, linear-gradient(#000, #000)`,position:Re,size:Ge}))}let ne=0;for(let Y of l?.()??[]){if(ne===4)break;let Q=Y.getBoundingClientRect();if(!Q.width||!Q.height)continue;let Re=getComputedStyle(Y),[Ge,Lt,Dl,Ol]=up(Re.backgroundColor),gn=Ol*(parseFloat(Re.opacity)||0);if(gn<=0)continue;let Ul=Y.offsetWidth?Q.width/Y.offsetWidth:1;w.set([(Q.x+Q.width/2-O.x)*W,(Q.y+Q.height/2-O.y)*W,Q.width/2*W,Q.height/2*W],ne*4);let Cr=_n(Y,Re);S[ne]=(Cr?.radius??0)*Ul*W,p[ne]=Cr?.exponent??2,h.set([Ge,Lt,Dl,gn],ne*4),ne++}let H=R.backgroundColor,ee=[(O.x-J.x).toFixed(2),(O.y-J.y).toFixed(2),O.width.toFixed(2),O.height.toFixed(2),J.width.toFixed(2),J.height.toFixed(2),W,x,b,E,T,H,oe?.version,ne,ne?w.subarray(0,ne*4).join()+S.subarray(0,ne).join()+p.subarray(0,ne).join()+h.subarray(0,ne*4).join():""].join("|");if(ee===D)return;D=ee;let ae=Math.round(O.width*W),L=Math.round(O.height*W),{gl:_,at:U}=B,ve=Y=>Math.ceil(Y*1.25/64)*64;B.canvas.width<ae&&(B.canvas.width=ve(ae)),B.canvas.height<L&&(B.canvas.height=ve(L));let Ce=Math.min(O.width,O.height)/Math.min(k.width,k.height)*W,bt=Math.min(Math.max(k.radius,x),Math.min(k.width,k.height)/2);_.viewport(0,0,ae,L),_.scissor(0,0,ae,L),_.clearColor(0,0,0,0),_.clear(_.COLOR_BUFFER_BIT),_.activeTexture(_.TEXTURE0),_.bindTexture(_.TEXTURE_2D,oe?.texture??null),_.uniform1f(U.backed,oe?1:0),_.uniform1i(U.count,ne),ne&&(_.uniform4fv(U.boxes,w),_.uniform1fv(U.rounds,S),_.uniform1fv(U.curves,p),_.uniform4fv(U.paints,h)),_.uniform2f(U.size,ae,L),_.uniform1f(U.radius,k.radius*Ce),_.uniform1f(U.curve,k.exponent??2),_.uniform1f(U.turn,bt*Ce),_.uniform1f(U.depth,x*Ce),_.uniform1f(U.bend,b*Ce),_.uniform1f(U.split,.2*E),_.uniform1f(U.zoom,z),_.uniform2f(U.origin,(O.x-J.x)*W,(O.y-J.y)*W),_.uniform2f(U.span,J.width*W,J.height*W);let ct=g?Math.max(g.width/(J.width*W),g.height/(J.height*W)):1;_.uniform1f(U.finest,Math.log2(Math.max(ct,.001))),_.uniform1f(U.soft,Math.log2(Math.max(1,2.5*T*Ce))),_.uniform1f(U.saturation,C),_.uniform1f(U.gain,A),_.uniform3f(U.light,1.5*W,o?.rim??0,Math.max(1.5*W,.07*Math.min(ae,L))),_.uniform4f(U.tint,...up(H)),_.drawArrays(_.TRIANGLES,0,3),f.width!==ae||f.height!==L?(f.width=ae,f.height=L):u.clearRect(0,0,ae,L),u.drawImage(B.canvas,0,B.canvas.height-L,ae,L,0,0,ae,L),e.hasAttribute("data-drawn")||e.setAttribute("data-drawn","whole")}},we={setActive(B){if(B!==m){if(m=B,a&&!s&&(l?!un():g?.barred)&&(s=a(),un()&&g?.again.add(ie)),s)return s.setActive(B);if(m){if(g?.barred&&!l||!un())return;N(),q(!0),g?.lenses.add(te),fn.add(te),te.draw(un(),$o),wr||=requestAnimationFrame(Kc)}else q(!1),i&&Tl(i),K="",g?.lenses.delete(te),fn.delete(te)}},update(B){s?.update(B)},refit(){s?s.refit():m&&N()},destroy(){y||(y=!0,v(),we.setActive(!1),s?.destroy(),g?.again.delete(ie),!(!g||!t||--g.held>0)&&(g.spare=setTimeout(()=>{g.held||(g.unwatch?.(),g.texture&&cn&&cn.gl.deleteTexture(g.texture),g.texture=null,Ll.get(t)===g&&Ll.delete(t))},Iv)))}};return we}var dp=()=>Io()&&!!Gp(),Xv=(e,t,n)=>Math.min(n,Math.max(t,e)),qv=`#version 300 es
out vec2 uv;
out vec2 st;
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  uv = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  st = (corner + 1.0) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`,Qv=`#version 300 es
precision highp float;
uniform sampler2D under;
uniform sampler2D field;
uniform vec2 size;
uniform vec2 window;
uniform vec2 origin;
uniform float scale;
uniform float reach;
uniform float split;
in vec2 st;
out vec4 colour;

vec4 at(vec2 point) {
  vec2 from = (origin + point * scale) / window;
  if (any(lessThan(from, vec2(0.0))) || any(greaterThan(from, vec2(1.0)))) return vec4(0.0);
  return texture(under, from);
}

void main() {
  vec2 point = st * size;
  vec2 pull = texture(field, st).rg * reach;
  vec4 red = at(point - pull * (1.0 + 0.2 * split));
  vec4 green = at(point - pull * (1.0 + 0.1 * split));
  vec4 blue = at(point - pull);
  colour = vec4(red.r, green.g, blue.b, (red.a + green.a + blue.a) / 3.0);
}`,Kv=`#version 300 es
precision highp float;
uniform sampler2D under;
uniform vec2 stride;
in vec2 st;
out vec4 colour;
void main() {
  vec4 sum = vec4(0.0);
  float total = 0.0;
  for (int i = -8; i <= 8; i++) {
    float x = float(i) * 0.375;
    float weight = exp(-0.5 * x * x);
    sum += texture(under, st + stride * x) * weight;
    total += weight;
  }
  colour = sum / total;
}`,Yv=`#version 300 es
precision highp float;
uniform sampler2D under;
uniform sampler2D field;
uniform float saturation;
uniform float gain;
uniform vec4 tint;
in vec2 uv;
out vec4 colour;
void main() {
  vec4 lens = texture(field, uv);
  vec4 seen = texture(under, uv);
  seen.rgb = min(seen.rgb * gain, seen.a);
  float grey = dot(seen.rgb, vec3(0.2126, 0.7152, 0.0722));
  seen.rgb = clamp(mix(vec3(grey), seen.rgb, saturation), 0.0, seen.a);
  seen.rgb = seen.rgb * (1.0 - tint.a) + tint.rgb * tint.a * seen.a;
  colour = seen * min(lens.b, lens.a);
}`,dn;function Gp(){if(dn!==void 0)return dn;if(dn=null,typeof document>"u")return null;try{dn=Zv()}catch{}return dn}function Zv(){let e=document.createElement("canvas"),t=document.createElement("canvas"),n=e.getContext?.("webgl2",{antialias:!1,depth:!1,stencil:!1}),r=t.getContext?.("2d");if(!n||!r)return null;let l=(f,...u)=>{let d=n.createProgram();for(let[g,v]of[[n.VERTEX_SHADER,qv],[n.FRAGMENT_SHADER,f]]){let w=n.createShader(g);n.shaderSource(w,v),n.compileShader(w),n.attachShader(d,w)}return n.linkProgram(d),n.getProgramParameter(d,n.LINK_STATUS)?(n.useProgram(d),n.uniform1i(n.getUniformLocation(d,"under"),0),n.uniform1i(n.getUniformLocation(d,"field"),1),{program:d,at:Object.fromEntries(u.map(g=>[g,n.getUniformLocation(d,g)]))}):null},i=l(Qv,"size","window","origin","scale","reach","split"),o=l(Kv,"stride"),a=l(Yv,"saturation","gain","tint");if(!i||!o||!a)return null;n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),n.enable(n.SCISSOR_TEST);let s=br(n),c=n.createFramebuffer();return e.addEventListener("webglcontextlost",()=>{dn=void 0}),{canvas:e,gl:n,bend:i,soften:o,finish:a,under:s,largest:Number(n.getParameter(n.MAX_TEXTURE_SIZE))||4096,drawn:new Map,frame:c,paper:t,pen:r}}function br(e){let t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t}var fp=(e,t)=>e?.endsWith("%")?parseFloat(e)/100:e==="left"||e==="top"?0:e==="right"||e==="bottom"?1:t;function $c(e,t,n){e.beginPath(),n>0&&e.roundRect?e.roundRect(t.x,t.y,t.width,t.height,Math.min(n,t.width/2,t.height/2)):e.rect(t.x,t.y,t.width,t.height)}function ho(e,t,n,r,l,i,o,a){if(!n||!r||!l.width||!l.height)return;let s=l.width,c=l.height,f=Math.max(l.width/n,l.height/r),u=Math.min(l.width/n,l.height/r),d=i==="cover"?f:i==="contain"?u:i==="scale-down"?Math.min(1,u):i==="none"?1:0;d&&(s=n*d,c=r*d);let[g,v]=o.split(" ");e.save(),$c(e,l,a),e.clip(),e.drawImage(t,l.x+(l.width-s)*fp(g,.5),l.y+(l.height-c)*fp(v,.5),s,c),e.restore()}function Xp(e){let t=[],n=0,r=0;for(let l=0;l<e.length;l++)e[l]==="("?n++:e[l]===")"?n--:e[l]===","&&!n&&(t.push(e.slice(r,l).trim()),r=l+1);return t.push(e.slice(r).trim()),t}var Jv={top:0,right:90,bottom:180,left:270};function e1(e,t,n){let r=/^linear-gradient\((.*)\)$/s.exec(t)?.[1];if(!r)return null;let l=Xp(r),i=180,o=l[0];if(/^-?[\d.]+deg$/.test(o))i=parseFloat(o),l.shift();else if(o.startsWith("to ")){let[w,S]=o.slice(3).split(" ");if(S===void 0)i=Jv[w]??180;else{let p=w==="left"||S==="left"?-1:1,h=w==="top"||S==="top"?1:-1;i=Math.atan2(p*n.height,h*n.width)*180/Math.PI}l.shift()}let a=i*Math.PI/180,s=Math.sin(a),c=-Math.cos(a),f=(Math.abs(n.width*s)+Math.abs(n.height*c))/2,u=n.x+n.width/2,d=n.y+n.height/2,g=e.createLinearGradient(u-s*f,d-c*f,u+s*f,d+c*f),v=l.map(w=>{let S=/^(.*?)\s+(-?[\d.]+)(%|px)$/.exec(w);return S?{colour:S[1],at:S[3]==="%"?parseFloat(S[2])/100:parseFloat(S[2])/(2*f)}:{colour:w,at:NaN}});if(v.length<2)return null;Number.isNaN(v[0].at)&&(v[0].at=0),Number.isNaN(v.at(-1).at)&&(v.at(-1).at=1);for(let w=1;w<v.length;w++){if(!Number.isNaN(v[w].at))continue;let S=w;for(;Number.isNaN(v[S].at);)S++;for(let p=w;p<S;p++)v[p].at=v[w-1].at+(v[S].at-v[w-1].at)*(p-w+1)/(S-w+1)}try{let w=0;for(let S of v)g.addColorStop(w=Xv(Math.max(S.at,w),0,1),S.colour)}catch{return null}return g}var gp=new Map;function pp(e,t){let n=gp.get(e);return n||(n=new Image,n.crossOrigin="anonymous",n.src=e,gp.set(e,n)),n.complete||n.addEventListener("load",t,{once:!0}),n}var t1=["fill","stroke","stroke-width","stroke-linecap","stroke-linejoin","stroke-dasharray","opacity","fill-opacity","stroke-opacity"];function n1(e,t){let n=e.cloneNode(!0),r=[e,...e.querySelectorAll("*")],l=[n,...n.querySelectorAll("*")];r.forEach((o,a)=>{let s=o===e?t:getComputedStyle(o);for(let c of t1)l[a].style.setProperty(c,s.getPropertyValue(c))});let i=e.getBoundingClientRect();n.setAttribute("xmlns","http://www.w3.org/2000/svg"),n.setAttribute("width",String(i.width||1)),n.setAttribute("height",String(i.height||1));for(let o of["width","height","transform","translate","rotate","scale"])n.style.removeProperty(o);return n.style.color=t.color,`data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(n))}`}var qp=e=>e==="transparent"||/,\s*0\)$|\/\s*0\)$/.test(e);function r1(e,t,n,r,l){let i=parseFloat(t.borderTopLeftRadius)||0,o=t.backgroundColor,a=Xp(t.backgroundImage).at(-1),s=/^url\(["']?(.*?)["']?\)$/.exec(a)?.[1],c=s?pp(s,r):null,f=!qp(o);if(f||a!=="none"){let g=t.backgroundSize.split(",").at(-1).trim(),v=t.backgroundPosition.split(",").at(-1).trim();l.push({element:e,alpha:n,media:c??void 0,paint(w,S){if(f&&(w.fillStyle=o,$c(w,S,i),w.fill()),c){if(!this.barred&&c.complete&&c.naturalWidth){let h=g==="cover"||g==="contain"?g:g==="auto"?"none":"fill";ho(w,c,c.naturalWidth,c.naturalHeight,S,h,v,i)}return}let p=e1(w,a,S);p&&(w.fillStyle=p,$c(w,S,i),w.fill())}})}let u=t.objectFit,d=t.objectPosition;if(e instanceof HTMLImageElement)e.complete||e.addEventListener("load",r,{once:!0}),l.push({element:e,alpha:n,media:e,paint(g,v){!this.barred&&e.complete&&e.naturalWidth&&ho(g,e,e.naturalWidth,e.naturalHeight,v,u,d,i)}});else if(e instanceof HTMLVideoElement)l.push({element:e,alpha:n,media:e,live:()=>`${e.currentTime}|${e.readyState}`,paint(g,v){!this.barred&&e.readyState>=2&&ho(g,e,e.videoWidth,e.videoHeight,v,u,d,i)}});else if(e instanceof SVGSVGElement){let g=pp(n1(e,t),r);l.push({element:e,alpha:n,paint(v,w){g.complete&&g.naturalWidth&&v.drawImage(g,w.x,w.y,w.width,w.height)}})}else if(e instanceof HTMLCanvasElement){let g=0;l.push({element:e,alpha:n,media:e,live:()=>g++,paint(v,w){!this.barred&&e.width&&e.height&&ho(v,e,e.width,e.height,w,"fill",d,i)}})}}function l1(e,t,n,r){let l=[],i=document.createRange(),o=n.measureText("x"),a=o.fontBoundingBoxAscent??o.actualBoundingBoxAscent,s=o.fontBoundingBoxDescent??o.actualBoundingBoxDescent,c=t.textTransform==="uppercase",f=t.textTransform==="lowercase",u=null,d=0,g=0,v=0;for(let w of e.data){i.setStart(e,v),i.setEnd(e,v+=w.length);let S=i.getClientRects()[0];if(!S||!S.width||!w.trim()){u=null;continue}if(u&&(Math.abs(S.top-g)>S.height/2||S.left<d-1)&&(u=null),!u){let p=S.top+(S.height-a-s)/2+a;l.push(u={text:"",x:S.left-r.left,y:p-r.top}),g=S.top}u.text+=c?w.toUpperCase():f?w.toLowerCase():w,d=S.right}return l}function i1(e,t,n,r,l,i){if(!e.data.trim())return;let o=t.getBoundingClientRect(),a=t instanceof HTMLElement&&t.offsetHeight?o.height/t.offsetHeight:1,s=`${n.fontStyle} ${n.fontWeight} ${parseFloat(n.fontSize)*a}px ${n.fontFamily}`,c=n.letterSpacing==="normal"?"0px":`${parseFloat(n.letterSpacing)*a}px`,f=n.webkitTextFillColor||n.color;l.font=s;let u=l1(e,n,l,o);!u.length||qp(f)||i.push({element:t,alpha:r,paint(d,g){d.font=s,d.fillStyle=f,d.textBaseline="alphabetic","letterSpacing"in d&&(d.letterSpacing=c);for(let v of u)d.fillText(v.text,g.x+v.x,g.y+v.y);"letterSpacing"in d&&(d.letterSpacing="0px")}})}var zc=new Map;function o1(e){let t=zc.get(e);if(t)return t;let n={source:e,lenses:new Set,pieces:[],stale:!0,version:0,measured:-1,from:new DOMRect,boxes:[],key:"",whole:null,stop(){}},r=()=>{n.stale=!0},l=new MutationObserver(s=>{s.some(c=>!(c.target instanceof Element)||!c.target.closest(".lg-drawn"))&&r()});l.observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0});let i=new ResizeObserver(r);i.observe(e),window.addEventListener("resize",r),e.addEventListener("load",r,!0),document.fonts?.addEventListener?.("loadingdone",r);let o=new MutationObserver(r);o.observe(document.documentElement,{attributes:!0});let a=matchMedia("(prefers-color-scheme: dark)");return a.addEventListener?.("change",r),n.stop=()=>{o.disconnect(),a.removeEventListener?.("change",r),l.disconnect(),i.disconnect(),window.removeEventListener("resize",r),e.removeEventListener("load",r,!0),document.fonts?.removeEventListener?.("loadingdone",r);let{whole:s}=n;s&&s.of===dn&&s.of.gl.deleteTexture(s.texture),n.whole=null},zc.set(e,n),n}function a1(e,t){e.stale=!1,e.version++;let n=e.pieces=[],r=()=>{e.version++},l=(i,o)=>{let a=getComputedStyle(i);if(a.display==="none"||i.classList.contains("lg-drawn")||(o*=parseFloat(a.opacity)||0,o<=0))return;let s=a.visibility!=="hidden";if(s&&r1(i,a,o,r,n),!(i instanceof SVGSVGElement))for(let c of i.childNodes)c instanceof Element?l(c,o):s&&c instanceof Text&&i1(c,i,a,o,t,n)};l(e.source,1)}function s1(e,t,n){if(e.measured===t)return;e.measured=t,e.stale&&a1(e,n);let r=e.from=e.source.getBoundingClientRect(),l=`${e.version}`;e.boxes=e.pieces.map(i=>{let o=i.element.getBoundingClientRect();return l+=`|${(o.x-r.x).toFixed(2)},${(o.y-r.y).toFixed(2)},${o.width.toFixed(2)},${o.height.toFixed(2)}`,i.live&&(l+=`,${i.live()}`),o}),e.key=l}function c1(e){let t=document.createElement("canvas");t.width=t.height=1;let n=t.getContext("2d");try{return n.drawImage(e,0,0,1,1),n.getImageData(0,0,1,1),!0}catch{return!1}}function Qp(e,t,n,r,l,i,o,a,s){let{gl:c,pen:f,paper:u}=e,d=t.from;(u.width!==o||u.height!==a)&&(u.width=o,u.height=a);let g=()=>{f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,o,a),f.setTransform(i,0,0,i,-r*i,-l*i),f.save(),f.beginPath(),f.rect(d.x,d.y,d.width,d.height),f.clip(),t.pieces.forEach((w,S)=>{let p=t.boxes[S];s&&(p.right<s.left||p.left>s.right||p.bottom<s.top||p.top>s.bottom)||(f.globalAlpha=w.alpha,w.paint(f,p))}),f.restore()},v=()=>{c.activeTexture(c.TEXTURE0),c.bindTexture(c.TEXTURE_2D,n),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,u)};g();try{return v(),!0}catch{for(let w of t.pieces)w.media&&!w.barred&&(w.barred=!c1(w.media));u.width=o,g();try{return v(),!0}catch{return!1}}}var u1=1<<23;function d1(e,t,n){let{width:r,height:l}=t.from;if(!r||!l||t.pieces.some(s=>s.live))return null;let i=Math.min(n,e.largest/Math.max(r,l),Math.sqrt(u1/(r*l)));if(i<Math.min(n,2))return null;let o=`${t.key}|${i}`,a=t.whole;return a?.of===e&&a.key===o?a:(a?.of!==e&&(a=t.whole={texture:br(e.gl),of:e,key:"",density:0,across:0,down:0}),a.key="",a.density=i,a.across=Math.ceil(r*i),a.down=Math.ceil(l*i),Qp(e,t,a.texture,t.from.x,t.from.y,i,a.across,a.down,null)?(e.paper.width=e.paper.height=0,a.key=o,a):null)}var zo=new Set,Kp=0,_c=0;function Yp(){_c++;for(let e of zo)e.draw(_c);Kp=zo.size?requestAnimationFrame(Yp):0}var mo=new Map;function f1(e,t){e.fillStyle="#0000",e.fillStyle=t;let n=String(e.fillStyle);if(n.startsWith("#")){let[a,s,c]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16)/255);return[a,s,c,1]}let[r=0,l=0,i=0,o=1]=(n.match(/[\d.]+/g)??[]).map(Number);return[r/255,l/255,i/255,o]}function g1(e,t,n){let r=o1(t),l=document.createElement("i");l.className="lg-drawn",l.setAttribute("aria-hidden","true");let i=document.createElement("canvas"),o=i.getContext("2d");l.append(i);let a=!1,s=null,c=0,f=0,u=0,d="",g=null,v=null,w="",S="",p=()=>{let k=getComputedStyle(e);if(s=_n(e,k),!s)return;({reach:c,dispersion:f}=Xc(k,s,n));let x=parseFloat(k.getPropertyValue("--lg-blur"));u=Number.isFinite(x)?x:3;let b=Math.min(devicePixelRatio||1,2),E=[s.width,s.height,s.radius,s.exponent??2,b,JSON.stringify(n)].join("|");E!==d&&(g=null),d=E;let T=[E,c,f,u].join("|");T!==S&&(S=T,w="")},h=k=>{if(g&&v===k)return g;let x=mo.get(d);if(!x){mo.size>32&&mo.clear();let E=Math.min(devicePixelRatio||1,2);mo.set(d,x=hv(s,n,E))}let{gl:b}=k;return b.activeTexture(b.TEXTURE1),g=br(b),v=k,b.texImage2D(b.TEXTURE_2D,0,b.RGBA16F,x.columns,x.rows,0,b.RGBA,b.FLOAT,x.data),g},m={draw(k){let x=Gp();if(!x||!o||!s)return;l.parentNode!==e&&e.prepend(l);let b=e.getBoundingClientRect();if(!b.width||!b.height||b.bottom<0||b.right<0||b.top>innerHeight||b.left>innerWidth)return;s1(r,k,x.pen);let E=Math.min(devicePixelRatio||1,3),T=Math.min(b.width,b.height)/Math.min(s.width,s.height),C=c*T/2,A=u*T,z=Math.ceil(C*(1+.2*f))+1,D=getComputedStyle(e),j=D.backgroundColor,{gain:I,saturation:K}=Wp(D),R=r.from,G=[(b.x-R.x).toFixed(2),(b.y-R.y).toFixed(2),b.width.toFixed(2),b.height.toFixed(2),E,C,f,A,j,I,K,d,r.key].join("|");if(G===w)return;w=G;let{gl:N,pen:q}=x,ie,te,we,B=1,le=d1(x,r,E);if(le)ie=le.texture,te=[le.across,le.down],we=[(b.x-R.x)*le.density,(b.y-R.y)*le.density],B=le.density/E;else{let L=Math.ceil((b.width+2*z)*E),_=Math.ceil((b.height+2*z)*E),U=new DOMRect(b.x-z,b.y-z,b.width+2*z,b.height+2*z);if(!Qp(x,r,x.under,U.x,U.y,E,L,_,U))return;ie=x.under,te=[L,_],we=[z*E,z*E]}let O=Math.round(b.width*E),W=Math.round(b.height*E);(x.canvas.width<O||x.canvas.height<W)&&(x.canvas.width=Math.max(x.canvas.width,O),x.canvas.height=Math.max(x.canvas.height,W));let J=`${O}|${W}`,oe=x.drawn.get(J);if(!oe){if(x.drawn.size>=16){for(let L of x.drawn.values())for(let _ of L)N.deleteTexture(_);x.drawn.clear()}oe=[br(N),br(N),br(N)];for(let L of oe)N.bindTexture(N.TEXTURE_2D,L),N.texImage2D(N.TEXTURE_2D,0,N.RGBA,O,W,0,N.RGBA,N.UNSIGNED_BYTE,null);x.drawn.set(J,oe)}N.activeTexture(N.TEXTURE1),N.bindTexture(N.TEXTURE_2D,h(x)),N.activeTexture(N.TEXTURE0),N.viewport(0,0,O,W),N.scissor(0,0,O,W),N.bindFramebuffer(N.FRAMEBUFFER,x.frame);let ne=ie,H=(L,_)=>(N.useProgram(L.program),N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_,0),N.bindTexture(N.TEXTURE_2D,ne),ne=_,L.at),ee=H(x.bend,oe[0]);N.uniform2f(ee.size,O,W),N.uniform2f(ee.window,...te),N.uniform2f(ee.origin,...we),N.uniform1f(ee.scale,B),N.uniform1f(ee.reach,C*E),N.uniform1f(ee.split,f),N.drawArrays(N.TRIANGLES,0,3);let ae=A*E;ae>=.2&&(N.uniform2f(H(x.soften,oe[1]).stride,ae/O,0),N.drawArrays(N.TRIANGLES,0,3),N.uniform2f(H(x.soften,oe[2]).stride,0,ae/W),N.drawArrays(N.TRIANGLES,0,3)),N.bindFramebuffer(N.FRAMEBUFFER,null),N.clearColor(0,0,0,0),N.clear(N.COLOR_BUFFER_BIT),N.useProgram(x.finish.program),N.bindTexture(N.TEXTURE_2D,ne),N.uniform1f(x.finish.at.saturation,K),N.uniform1f(x.finish.at.gain,I),N.uniform4f(x.finish.at.tint,...f1(q,j)),N.drawArrays(N.TRIANGLES,0,3),i.width!==O||i.height!==W?(i.width=O,i.height=W):o.clearRect(0,0,O,W),o.drawImage(x.canvas,0,x.canvas.height-W,O,W,0,0,O,W)}},y={setActive(k){k!==a&&(a=k,a?(p(),e.prepend(l),e.setAttribute("data-drawn",""),r.lenses.add(m),zo.add(m),m.draw(_c),Kp||=requestAnimationFrame(Yp)):(l.remove(),e.removeAttribute("data-drawn"),r.lenses.delete(m),zo.delete(m)))},update(){},refit(){a&&p()},destroy(){y.setActive(!1),g&&v&&v===dn&&v.gl.deleteTexture(g),g=null,!r.lenses.size&&(r.stop(),zc.delete(t))}};return y}var So={strength:2,strengthProperty:"--lg-glass-bend",dispersion:.6,dispersionProperty:"--lg-glass-dispersion",depth:.3,maxDepth:36,dome:0,splay:1,relative:!0,bezel:!0,paintsLight:!0},yt=(e,t,n)=>Math.min(n,Math.max(t,e)),Mo=1.22,p1=.5;function h1({width:e,height:t,radius:n,exponent:r=2},l,i,o=[0,0,0,0]){let a=Math.max(1,Math.round(e*i)),s=Math.max(1,Math.round(t*i)),c=new Uint8ClampedArray(a*s*4),f=e/2,u=t/2,d=yt(n,0,Math.min(f,u)),g=.5/i,v={distance:0,x:0,y:0},w=2*Mo+2/i;for(let S=0;S<s;S++){let p=(S+.5)/s*t-u,h=u-Math.abs(p),m=h>w?f-Math.max(w,h<d?d:0):0,y=m>0?Math.ceil((f-m)/e*a):a,k=a-y;for(let x=0;x<a;x++){x===y&&k>y&&(x=k);let b=(x+.5)/a*e-f;Ao(b,p,f,u,d,r,v);let E=-v.distance;if(E<-g||E>2*Mo)continue;let T=Math.sign(b)*v.x,C=Math.sign(p)*v.y,A=Math.abs(T+C),z=Math.max(0,E)/(Mo*Math.sqrt(Math.max(1,A))),D=yt((E+g)*i,0,1),j=yt((Math.min(p1,E+g)-Math.max(0,E-g))*i,0,1),I=z<1?l*Math.min(1,A)**1.5*(1-z**1.5)*D:0,K=o[3]*j*(1-I),R=I+K;if(R<=0)continue;let G=(S*a+x)*4;for(let N=0;N<3;N++)c[G+N]=Math.round((255*I+o[N]*K)/R);c[G+3]=Math.round(255*R)}}return{columns:a,rows:s,data:c}}function m1(e,t){e.fillStyle="#0000",e.fillStyle=t;let n=String(e.fillStyle);if(n.startsWith("#")){let[a,s,c]=[1,3,5].map(f=>parseInt(n.slice(f,f+2),16));return[a,s,c,1]}let[r=0,l=0,i=0,o=1]=(n.match(/[\d.]+/g)??[]).map(Number);return[r,l,i,o]}var v1=.31,y1=2.1,Co=7;function b1({width:e,height:t,radius:n,exponent:r=2},l,i){let o=Math.max(1,Math.round(e*i)),a=Math.max(1,Math.round(t*i)),s=new Uint8ClampedArray(o*a*4),c=e/2,f=t/2,u=yt(n,0,Math.min(c,f)),d=.5/i,g={distance:0,x:0,y:0},v=Co+2/i;for(let w=0;w<a;w++){let S=(w+.5)/a*t-f;if(!(f-Math.abs(S)>v))for(let p=0;p<o;p++){Ao((p+.5)/o*e-c,S,c,f,u,r,g);let h=-g.distance;if(h<-d||h>Co)continue;let m=g.y;if(m<=0)continue;let y=Math.max(0,h),k=y/Mo,x=k<1?1-k**1.5:0,b=v1*Math.exp(-y/y1)*(1-y/Co),E=l*m**3*Math.max(x,b)*yt((h+d)*i,0,1);if(E<=0)continue;let T=(w*o+p)*4;s[T]=s[T+1]=s[T+2]=255,s[T+3]=Math.round(255*E)}}return{columns:o,rows:a,data:s}}var hp=new Map,mc;function Ac(e,t,n,r){let l=[e.width,e.height,e.radius,e.exponent??2,t,n??"along",r].join("|"),i=hp.get(l);if(!i){let{columns:o,rows:a,data:s}=n?h1(e,t,r,n):b1(e,t,r),c=document.createElement("canvas");c.width=o,c.height=a;let f=c.getContext("2d",{willReadFrequently:!0});if(!f)return;let u=f.createImageData(o,a);u.data.set(s),f.putImageData(u,0,0),i=c.toDataURL(),hp.set(l,i)}return i}var x1=3,vc=2;function w1(e,t,n,r){let l=yt(e.radius,0,Math.min(e.width,e.height)/2),i=2*(l+(n?x1:Co))+vc,o=e.width>i,a=e.height>i;if(!o&&!a)return Ac(e,t,n,r);let s={...e,width:o?Math.ceil(i):e.width,height:a?Math.ceil(i):e.height,radius:l},c=Ac(s,t,n,r);if(!c)return;let f=(d,g,v)=>{let w=v?(g-vc)/2:d/2,S=[[0,w,0,w],[d-w,w,g-w,w]];return v&&S.push([w,d-2*w,w,vc]),S},u="";for(let[d,g,v,w]of f(e.width,s.width,o))for(let[S,p,h,m]of f(e.height,s.height,a))u+=`<svg x='${d}' y='${S}' width='${g}' height='${p}' viewBox='${v} ${h} ${w} ${m}' preserveAspectRatio='none'><use href='#tile'/></svg>`;return"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${e.width}' height='${e.height}'><defs><image id='tile' width='${s.width}' height='${s.height}' preserveAspectRatio='none' href='${c}'/></defs>${u}</svg>`)}var mr=new Map,Lo=new WeakMap,k1=96;function E1(e,t){let n=()=>{Lo.get(e)===t&&(Lo.delete(e),e.hasAttribute("data-rim")&&e.style.setProperty("--lg-rim",`url("${t}")`))};if(Lo.set(e,t),e.style.getPropertyValue("--lg-rim")===`url("${t}")`)return n();let r=mr.get(t);if(mr.delete(t),mr.set(t,r??=Object.assign(new Image,{src:t})),mr.size>k1&&mr.delete(mr.keys().next().value),r.complete)return n();(r.decode?.()??Promise.reject()).then(n,n)}function Ot(e,t=!1,n=!1){let r=getComputedStyle(e),l=_n(e,r);if(mc??=document.createElement("canvas").getContext("2d"),!l||!mc)return;let i=parseFloat(r.getPropertyValue("--lg-rim-shine")),o=Number.isFinite(i)?yt(i,0,1):.13,a=r.getPropertyValue("--lg-rim-lit").trim()==="along"?null:m1(mc,r.getPropertyValue("--lg-edge").trim()||"transparent"),s=(t?w1:Ac)(l,o,a,Math.min(devicePixelRatio||1,3));if(s){if(n&&e.hasAttribute("data-rim")&&!kr())return E1(e,s);Lo.delete(e),e.style.setProperty("--lg-rim",`url("${s}")`),e.setAttribute("data-rim","")}}function Zp(e){e.hasAttribute("data-rim")||Ot(e)}var S1=/color$|^fill$|^stroke$|shadow$/,M1='[class^="lg-"], [class*=" lg-"]';function C1(){for(let e of document.getAnimations?.()??[]){let t=e.transitionProperty;!t||!S1.test(t)||e.effect?.target?.closest(M1)&&e.finish()}}var vo=new Set,yo;function Jp(e){if(vo.add(e),!yo){let t=()=>{C1(),vo.forEach(l=>l())},n=new MutationObserver(t);n.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"],subtree:!0});let r=matchMedia("(prefers-color-scheme: dark)");r.addEventListener?.("change",t),yo=()=>{n.disconnect(),r.removeEventListener?.("change",t)}}return()=>{vo.delete(e),!vo.size&&(yo?.(),yo=void 0)}}var L1=100,N1=1e3,eh=120,mp=-1/0,yc=0,T1=e=>!!e.closest("dialog, [popover], .lg-menu-card, .lg-combobox-card");function P1(e){let t=e.getBoundingClientRect();return!(!t.width||!t.height||t.bottom<=0||t.right<=0||t.top>=innerHeight||t.left>=innerWidth)}function Yc(e,t,n,r,l,i=!1,o=!1){let a,s=!1,c=!1,f=()=>{s=!0,t()},u=g=>{let v=setTimeout(()=>{a=Al(g)},eh);a=()=>clearTimeout(v)},d=new ResizeObserver(()=>{if(r?.(),!s&&c&&!i)return;if(a?.(),s&&l)return l(),u(t);let g=performance.now();g-mp>N1&&(mp=g,yc=0);let v=!s&&T1(e);if(!s&&(o||!v&&yc<L1)&&P1(e)){a=void 0,s=!0,t(),yc+=performance.now()-g;return}if(!s&&i&&(c||v))return u(f);c=!0,a=Al(f)});return d.observe(e),{refit:()=>{s&&t()},stop:()=>{a?.(),d.disconnect();for(let g of n)e.style.removeProperty(g)}}}var vp={refit(){},stop(){}},kr=()=>/Chrom(?:e|ium)\//.test(navigator.userAgent),Er="data-glisse-backdrop",_o=null;function Fc(e,t){let n=[],r=0,l=0;for(let i=0;i<=e.length;i++){let o=e[i]??"";if(o==="(")r++;else if(o===")")r--;else{if(i<e.length&&(r||!t.test(o)))continue;i>l&&n.push(e.slice(l,i)),l=i+1}}return n}function st(e="",t){let n=Fc(e,/\s/);if(n.length>1){let a=0,s=1;for(let c of n)c==="+"||c==="-"?s=c==="-"?-1:1:a+=s*st(c,t);return a}let[,r,l]=/^(calc|min|max|clamp|)\((.*)\)$/.exec(e)??[];if(l===void 0){let[,a,s]=/^(-?[\d.]+(?:e[+-]?\d+)?)(px|%)$/.exec(e)??[];return s?+a*(s==="%"?t/100:1):NaN}if(!r||r==="calc")return st(l,t);let[i=NaN,...o]=Fc(l,/,/).map(a=>st(a.trim(),t));return r==="clamp"?Math.max(i,Math.min(o[0]??NaN,o[1]??NaN)):Math[r](i,...o)}var wl=e=>Fc(e,/[\s,]/);function R1(e,t,n){let[,r,l=""]=/^(inset|circle|ellipse|polygon)\((.*)\)/.exec(e)??[],i=[];if(r==="inset"){let[o="0px",a=o,s=o,c=a]=wl(l.split(/\s+round\s/)[0]);i=[st(o,n),st(a,t),st(s,n),st(c,t)]}else if(r==="polygon"){let o=wl(l.replace(/^(?:nonzero|evenodd),/,"")),a=o.filter((c,f)=>f%2===0).map(c=>st(c,t)),s=o.filter((c,f)=>f%2).map(c=>st(c,n));i=[Math.min(...s),t-Math.max(...a),n-Math.max(...s),Math.min(...a)]}else if(r){let[o="",a="50% 50%"]=l.split(/\s*\bat\s+/),[s=NaN,c=NaN]=wl(a).map((d,g)=>st(d,g?n:t)),[f=NaN,u=f]=r==="circle"?[st(wl(o)[0],Math.hypot(t,n)/Math.SQRT2)]:wl(o).map((d,g)=>st(d,g?n:t));i=[c-u,t-s-f,n-c-u,s-f]}return[0,1,2,3].map(o=>Math.max(0,i[o])||0)}function $1(e){let[t,n,r,l]=[1,0,0,1];for(;e;e=e.parentElement){let{transform:i="",rotate:o="",scale:a=""}=getComputedStyle(e),s=i.slice(i.indexOf("(")+1).split(",").map(parseFloat),[c=1,f=0,u=0,d=1]=i.startsWith("matrix3d")?[s[0],s[1],s[4],s[5]]:i.startsWith("matrix")?s:[],[g=1,v=g]=a.split(" ").map(parseFloat).filter(isFinite);[c,f,u,d]=[c*g,f*v,u*g,d*v];let[,w,S]=/^(?:z |0 0 1 )?(-?[\d.]+(?:e[+-]?\d+)?)(deg|grad|rad|turn)$/.exec(o)??[];if(!S&&/\d*[1-9]/.test(o))return!1;let p=+(w??0)*Math.PI/{deg:180,grad:200,rad:Math.PI,turn:.5}[S??"deg"],[h,m]=[Math.cos(p),Math.sin(p)];[c,f,u,d]=[h*c-m*f,m*c+h*f,h*u-m*d,m*u+h*d],[t,n,r,l]=[c*t+u*n,f*t+d*n,c*r+u*l,f*r+d*l]}return t>Math.abs(n)&&l>Math.abs(r)}var z1=/^(img|video|canvas|svg)$/i;function th(e){let t=_o?.get(e);if(t)return t;let{left:n,top:r,right:l,bottom:i}=e.getBoundingClientRect();for(let a=e;a&&a!==document.documentElement;a=a.parentElement){let s=getComputedStyle(a),c=s.clipPath&&s.clipPath!=="none"?s.clipPath:"",f=a===e?"":`${s.overflow} ${s.overflowX} ${s.overflowY} ${s.contain} ${s.contentVisibility}`,u=s.contentVisibility==="hidden"&&(a!==e||z1.test(a.tagName));if(!c&&!u&&!/hidden|clip|auto|scroll|paint|strict|content/.test(f))continue;u&&(l=n);let d=a.getBoundingClientRect(),g=a.offsetWidth||d.width,v=a.offsetHeight||d.height,w=R1(c,g,v);w.some(Boolean)&&!$1(a)&&(w=[0,0,0,0]);let[S,p,h,m]=w.map((y,k)=>y*((k%2?d.width/g:d.height/v)||1));n=Math.max(n,d.left+m),r=Math.max(r,d.top+S),l=Math.min(l,d.right-p),i=Math.min(i,d.bottom-h)}let o=new DOMRect(n,r,Math.max(0,l-n),Math.max(0,i-r));return _o?.set(e,o),o}function Ic(e,t){let n=th(t);return n.left<e.right&&n.right>e.left&&n.top<e.bottom&&n.bottom>e.top&&n.left<=e.left+1&&n.right>=e.right-1&&n.top<=e.top+1&&n.bottom>=e.bottom-1}var nh=e=>{let t=e.parentElement;return t?.hasAttribute("data-lg-extent")?t:null};function Dc(e,t=e.getBoundingClientRect()){let n=nh(e);if(!n)return t;let r=n.getBoundingClientRect(),l=Math.min(t.left,r.left),i=Math.min(t.top,r.top);return new DOMRect(l,i,Math.max(t.right,r.right)-l,Math.max(t.bottom,r.bottom)-i)}function rh(e){let t=Dc(e),n=r=>!r.contains(e)&&!e.contains(r)&&!(r instanceof SVGElement&&r.ownerSVGElement)&&Ic(t,r);for(let r=e.parentElement;r&&r!==document.documentElement;r=r.parentElement){let l=[...r.querySelectorAll(`[${Er}]`)].find(n);if(l)return l}return null}var Pl=new Set,Rl=0;function lh(){_o=new Map;for(let e of[...Pl])e();_o=null,cancelAnimationFrame(Rl),Rl=Pl.size?requestAnimationFrame(lh):0}function _1(e){return Pl.add(e),Rl||=requestAnimationFrame(lh),()=>{Pl.delete(e),!Pl.size&&(cancelAnimationFrame(Rl),Rl=0)}}var No=new Set,kl,$l,$n=new Map,El=0,bc,yp=e=>[...e].some(t=>t instanceof Element&&(t.hasAttribute(Er)||!!t.querySelector(`[${Er}]`))),ih=e=>{if(e.offsetWidth!==void 0)return`${e.offsetWidth} ${e.offsetHeight}`;let{width:t,height:n}=e.getBoundingClientRect();return`${t} ${n}`},bp=()=>{for(let e of[...No])e()};function xp(){for(let e of[...$n.keys()])e.isConnected&&e.hasAttribute(Er)||($l.unobserve(e),$n.delete(e));for(let e of document.querySelectorAll(`[${Er}]`))$n.has(e)||e instanceof SVGElement&&e.ownerSVGElement||($n.set(e,ih(e)),$l.observe(e))}function Zc(e){return kl||(kl=new MutationObserver(t=>{El||!t.some(n=>n.type==="attributes"||yp(n.addedNodes)||yp(n.removedNodes))||(El=requestAnimationFrame(()=>{El=0,xp(),bp()}))}),kl.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[Er,Tc]}),$l=new ResizeObserver(()=>{let t=!1;for(let[n,r]of $n){let l=ih(n);l!==r&&($n.set(n,l),t=!0)}t&&(clearTimeout(bc),bc=setTimeout(bp,eh))}),xp()),No.add(e),()=>{No.delete(e),!No.size&&(kl?.disconnect(),kl=void 0,$l?.disconnect(),$l=void 0,$n.clear(),cancelAnimationFrame(El),clearTimeout(bc),El=0)}}var xr=new Map,oh=0;function ah(){for(let e of xr.values())e.values().next().value?.update();oh=xr.size?requestAnimationFrame(ah):0}function A1(e,t){let n=jv(t);n||dp();let r=()=>{let s=Do(e,t,So),c=xr.get(t);return c||xr.set(t,c=new Set),c.add(s),oh||=requestAnimationFrame(ah),{setActive:s.setActive,update:s.update,refit:s.refit,destroy(){let f=xr.get(t);f?.delete(s),f&&!f.size&&xr.delete(t),s.destroy()}}},l=()=>dp()?g1(e,t,So):r(),i=n?Vp(e,t,So,{instead:l}):l(),o=!1;n&&e.offsetWidth&&(o=!0,i.setActive(!0));let a=Yc(e,()=>{if(Ot(e),o)return i.refit();o=!0,i.setActive(!0)},["--lg-rim"],()=>Zp(e),()=>Ot(e,!0));return{refit:a.refit,stop:()=>{a.stop(),i.destroy()}}}var F1=8e4;function I1(e){for(let t=e.parentElement;t;t=t.parentElement){if(t.classList.contains("lg-glass"))return t;if(t.hasAttribute("popover")||t.matches("dialog, .lg-menu-card, .lg-combobox-card, .lg-context-menu-card"))return null}return null}function Fn(e,t=!1,n=!0){let r=(0,M.useRef)(null);_l(()=>{let l=e.current;l&&(t?Oc(l,n&&kr()):(l.toggleAttribute("data-within",!!I1(l)),Ot(l)))},[e,t,n]),_l(()=>{let l=e.current;if(!l)return;if(t){let C=sh(l,n);return r.current=()=>Oc(l,n&&kr()),()=>{r.current=null,C()}}let i=0,o=0,a=nh(l)??l,s=C=>C?A1(l,C):Yc(l,()=>{Ot(l),n&&!Ct(l)&&kr()&&a.offsetWidth*a.offsetHeight<=F1?(Rv(l,So,a),i=a.offsetWidth,o=a.offsetHeight):(l.style.removeProperty("--lg-filter"),i=o=0)},["--lg-filter","--lg-rim"],()=>Zp(l),()=>{Ot(l,!0),i&&(l.offsetWidth>i+1||l.offsetHeight>o+1)&&(l.style.removeProperty("--lg-filter"),i=o=0)},!0,a!==l),c=()=>n&&!Ct(l)&&!l.hasAttribute("data-within")&&!l.closest("dialog[data-over]")?rh(l):null,f=null,u=null,d=vp,g=!1,v,w=[],S=()=>{let C=f??u,A=Dc(l),z=th(C),D=[A.x,A.y,A.width,A.height,z.x,z.y,z.width,z.height];if(!D.every((j,I)=>j===w[I])){if(w=D,!f&&!C.getClientRects().length)return u=null,void p(null);Ic(A,C)!==!!f&&h()}},p=C=>{f&&x.unobserve(f),u=C?null:f??u,(!u?.isConnected||Ct(l))&&(u=null),f=C,f&&x.observe(f),w=[],f??u?v??=_1(S):v=void v?.()},h=()=>{let C=c();if(C===f&&!g)return void(u&&!u.isConnected&&p(f));g=!1,d.stop(),p(C),d=s(C),Ot(l)},m=l.getBoundingClientRect(),y=!1,k=0,x=new ResizeObserver(()=>{let C=l.getBoundingClientRect(),A=!y&&!f&&(C.left!==m.left||C.top!==m.top||C.width!==m.width||C.height!==m.height);A&&(y=!0),f&&!Ic(Dc(l,C),f)&&(d.stop(),d=vp,p(null),g=!0,Ot(l)),(A||g)&&(cancelAnimationFrame(k),k=requestAnimationFrame(h))});p(c()),d=s(f),r.current=()=>d.refit(),x.observe(l);let b=Jp(()=>Ot(l,!1,!0)),E=Ct(l),T=Zc(()=>{h(),E!==Ct(l)&&(E=!E,d.refit())});return()=>{r.current=null,x.disconnect(),cancelAnimationFrame(k),b(),T(),v?.(),d.stop(),l.removeAttribute("data-rim")}},[e,t,n]),(0,M.useEffect)(()=>r.current?.())}var wp=["--lg-filter","--lg-rim","--lg-rim-bright"];function sh(e,t){let n=t?wp:wp.filter(a=>a!=="--lg-filter"),r=()=>Oc(e,t&&kr()),l=Yc(e,r,n,()=>e.style.getPropertyValue("--lg-rim")||r());if(!t)return l.stop;let i=Ct(e),o=Zc(()=>{i!==Ct(e)&&(i=!i,l.refit())});return()=>{o(),l.stop()}}var xc=new Map;function D1(e,t){let n=new Float32Array(128),r=0;for(let l=0;l<n.length;l++){let i=Math.max(.001,l/(n.length-1)),o=(1-(1-i)**4)**.25,a=Math.atan((1-i)**3/o**3),s=Math.asin(Math.sin(a)/1.5);n[l]=Math.tan(a-s)*(t+o*e),r=Math.max(r,n[l])}return{samples:n,maximum:r}}function O1({width:e,height:t,radius:n,exponent:r=2}){let l=Math.min(devicePixelRatio||1,2),i=yt(Math.min(e,t)*.12,4,10),{samples:o,maximum:a}=D1(i,yt(Math.min(e,t)*.2,8,24)),s=document.createElement("canvas");s.width=Math.ceil(e*l),s.height=Math.ceil(t*l);let c=s.getContext("2d",{willReadFrequently:!0}),f=c.createImageData(s.width,s.height),u=c.createImageData(s.width,s.height),d=c.createImageData(s.width,s.height),g={distance:0,x:0,y:0};for(let S=0;S<s.height;S++)for(let p=0;p<s.width;p++){let h=(p+.5)*e/s.width-e/2,m=(S+.5)*t/s.height-t/2;Ao(h,m,e/2,t/2,n,r,g);let y=-g.distance,k=g.x*Math.sign(h),x=g.y*Math.sign(m),b=0;if(y>=0&&y<i){let D=y/i*(o.length-1),j=Math.floor(D),I=o[j];b=I+(o[Math.min(j+1,o.length-1)]-I)*(D-j)}let E=(S*s.width+p)*4;f.data[E]=Math.round(127.5+k*b/a*127.5),f.data[E+1]=Math.round(127.5+x*b/a*127.5),f.data[E+2]=128,f.data[E+3]=255;let T=-(k+x)*Math.SQRT1_2,C=Math.max(T,0)**3,A=Math.max(-T,0)**3;u.data[E]=u.data[E+1]=u.data[E+2]=255;let z=0;if(y>=0){let D=[.18,.42,.66].map(R=>Math.exp(-(((y-R)/.22)**2))),j=Math.max(...D);z=j*(.06+.8*C+.35*A)*.85;for(let R=0;R<3;R++)u.data[E+R]=Math.round(255*(.65+.35*(j?D[R]/j:0)));let I=[.4,.5,.6].map(R=>Math.exp(-(((y-R)/.4)**2))),K=Math.max(...I);for(let R=0;R<3;R++)d.data[E+R]=Math.round(255*(.85+.15*(K?I[R]/K:0)));d.data[E+3]=Math.round(yt(K*(.55+.3*C+.15*A),0,1)*255)}u.data[E+3]=Math.round(yt(z,0,1)*255)}c.putImageData(f,0,0);let v=s.toDataURL();c.putImageData(u,0,0);let w=s.toDataURL();return c.putImageData(d,0,0),{displacement:v,highlight:w,brightHighlight:s.toDataURL(),scale:a*2}}function U1(e){let{width:t,height:n}=e,r=[t,n,e.radius,e.exponent??2].join("-"),l=xc.get(r);if(l)return l;let{displacement:i,highlight:o,brightHighlight:a,scale:s}=O1(e),c=`glisse-selection-${xc.size}`,f={x:0,y:0,width:t,height:n},u=V("filter",{id:c,...f,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"});u.append(V("feImage",{href:i,...f,preserveAspectRatio:"none",result:"field"}));for(let[g,v,w]of[["r",1.035,"1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"],["g",1,"0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"],["b",.965,"0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"]])u.append(V("feDisplacementMap",{in:"SourceGraphic",in2:"field",scale:s*v,xChannelSelector:"R",yChannelSelector:"G",result:`${g}-ray`}),V("feColorMatrix",{in:`${g}-ray`,type:"matrix",values:w,result:g}));u.append(V("feComposite",{in:"r",in2:"g",operator:"arithmetic",k2:1,k3:1,result:"rg"}),V("feComposite",{in:"rg",in2:"b",operator:"arithmetic",k2:1,k3:1})),Fl().append(u);let d={filter:`url("#${c}")`,rim:`url("${o}")`,brightRim:`url("${a}")`};return xc.set(r,d),d}function Oc(e,t){let n=_n(e);if(!n)return;let{filter:r,rim:l,brightRim:i}=U1(n);t&&Ct(e)?e.style.removeProperty("--lg-filter"):t&&e.style.setProperty("--lg-filter",r),e.style.setProperty("--lg-rim",l),e.style.setProperty("--lg-rim-bright",i)}var Nl=[],zl=null,wc=e=>{zl===e&&(zl=null,Nl.shift()?.())},kp=300,Ep=2400,vr=new Map,kc=new WeakMap,B1=0;function Oo(e,t=e){let n=rh(e);n&&!kc.has(n)&&kc.set(n,++B1);let r=e.getBoundingClientRect(),l=(i,o)=>o?(i/o).toFixed(1):"1.0";return[e.className,e.dataset.variant??"","destructive"in e.dataset?"destructive":"","tint"in e.dataset?e.style.getPropertyValue("--lg-tint"):"",e.closest("[data-theme]")?.dataset.theme??"",Math.round(t.getBoundingClientRect().height),l(r.width,e.offsetWidth),l(r.height,e.offsetHeight),n?kc.get(n):0].join("|")}function Il(e,t,n,r){let l=()=>{},i=0,o=kp,a=-1/0,s=!1,c=null,f=!1,u=b=>{c=b,vr.set(b,(vr.get(b)??0)+1)},d=()=>{if(c===null)return;let b=vr.get(c)-1;b?vr.set(c,b):vr.delete(c),c=null},g=()=>{zl=g,l=Mv(()=>{let b=n();if(vr.has(b))return u(b),wc(g);f=!0,e(E=>{f=!1,E&&u(b),wc(g)})})},v=()=>{s=!1,zl?Nl.push(g):g()},w=()=>{f=!1,clearTimeout(i),l(),t();let b=Nl.indexOf(g);b>=0&&Nl.splice(b,1),wc(g)},S=()=>{w(),d();let b=performance.now();s||(o=b-a>4*Ep?kp:Math.min(o*2,Ep)),a=b,s=!0,i=window.setTimeout(v,o)},p=()=>document.hidden||S();document.addEventListener("visibilitychange",p);let h=()=>{f&&(w(),v())},m=[Zc(S),Jp(S),kv(h)];v();let y=!1,k=()=>{y=!0,w(),d(),document.removeEventListener("visibilitychange",p),m.forEach(b=>b())},x=()=>{y||c!==null||s||zl===g||Nl.includes(g)||v()};if(r&&typeof ResizeObserver<"u"){let b=!An(r),E=new ResizeObserver(()=>{let T=!An(r);T&&!b&&x(),b=T});E.observe(r),m.push(()=>E.disconnect())}return Object.assign(k,{retry:x})}var Tn={grow:6,press:[417.6,29.2],release:[230,23.7]},H1={grow:15,press:[515,27.3],release:[250,11.8]},Sp=20,Uc=e=>getComputedStyle(e).getPropertyValue("--lg-press-stretch").trim()!=="none",j1=120;function ch(e,t=!0){(0,M.useEffect)(()=>{let n=e.current;if(!n||!t)return;let r=[1,1,0,0],l=()=>{n.style.scale=`${r[0]} ${r[1]}`,n.style.translate=`${r[2]}px ${r[3]}px`},i=r.map((x,b)=>et(x,...Tn.release,E=>{r[b]=E,l()})),o=null,a=(x,[b,E])=>{i.forEach((T,C)=>{T.tune(b,E),T.set(x[C]??0)})},s=x=>{if(!o)return;let{box:b,feel:E}=o;n.style.setProperty("--lg-x",`${(x.clientX-b.left)/b.width*100}%`),n.style.setProperty("--lg-y",`${(x.clientY-b.top)/b.height*100}%`);let{width:T,height:C}=b,A=1+E.grow/Math.max(T,C),z=T/C,D=(x.clientX-o.x)/z,j=x.clientY-o.y,I=Math.hypot(D,j);if(!I||!o.stretches)return a([A,A,0,0],E.press);let K=D/I,R=j/I,G=1-1/(1+I/C/(5*z)),N=1+6/C*G*Math.abs(Math.abs(K)-Math.abs(R)),q=Math.abs(K)>Math.abs(R);a([A*(q?N:1/N),A*(q?1/N:N),K*8*G,R*8*G],E.press)},c=x=>{x.pointerId===o?.id&&s(x)},f=x=>{if(x&&x.pointerId!==o?.id)return;let b=o?.feel??Tn;o=null,delete n.dataset.pressed,window.removeEventListener("pointermove",c),window.removeEventListener("pointerup",f),window.removeEventListener("pointercancel",f),a([1,1,0,0],b.release)},u=x=>{!x.isPrimary||x.button!==0||o||n.matches(":disabled, [aria-disabled='true']")||(g(),o={id:x.pointerId,x:x.clientX,y:x.clientY,box:n.getBoundingClientRect(),feel:x.pointerType==="mouse"?Tn:H1,stretches:Uc(n)},n.dataset.pressed="",window.addEventListener("pointermove",c),window.addEventListener("pointerup",f),window.addEventListener("pointercancel",f),s(x))},d=null,g=()=>{d&&(clearTimeout(d.timer),delete d.at.dataset.pressed,d=null,window.removeEventListener("keyup",v),!o&&(delete n.dataset.pressed,a([1,1,0,0],Tn.release)))},v=x=>{!d||x&&x.key!==d.key||(clearTimeout(d.timer),d.timer=window.setTimeout(g,Math.max(0,j1-(performance.now()-d.since))))},w=x=>{if(x.repeat||d||o||x.metaKey||x.ctrlKey||x.altKey||x.key!=="Enter"&&x.key!==" ")return;let b=x.target.closest("button, a[href], [role='button']");if(!b||!n.contains(b)||b.matches(":disabled, [aria-disabled='true']")||x.key===" "&&b.tagName==="A")return;let E=n.getBoundingClientRect(),T=b.getBoundingClientRect();n.style.setProperty("--lg-x",`${(T.left+T.width/2-E.left)/E.width*100}%`),n.style.setProperty("--lg-y",`${(T.top+T.height/2-E.top)/E.height*100}%`),n.dataset.pressed="",b.dataset.pressed="";let C=1+Tn.grow/Math.max(E.width,E.height,1);a([C,C,0,0],Tn.press),d={key:x.key,at:b,since:performance.now(),timer:0},window.addEventListener("keyup",v)},S=()=>{f(),g()},p=null,h=0,m=()=>{cancelAnimationFrame(h),p?.remove(),p=null},y=Il(x=>{if(Sr()||o||n.matches(":disabled")||An(n))return x();let{width:b,height:E}=n.getBoundingClientRect(),T=Uc(n);p=Qc(n),p.dataset.pressed="",p.style.setProperty("--lg-x","50%"),p.style.setProperty("--lg-y","50%");let C=0;h=requestAnimationFrame(function A(){if(!p)return;if(C===Sp)return m(),x(!0);let z=++C/Sp,D=1+Tn.grow/Math.max(b,E,1)*Math.min(1,2*z),j=T?Math.max(0,2*z-1):0,I=1+3/Math.max(E,1)*j;p.style.scale=`${D*I} ${D/I}`,p.style.translate=`${4.5*j}px 0px`,h=requestAnimationFrame(A)})},m,()=>`press|${Oo(n)}`,n),k=new MutationObserver(()=>n.matches(":disabled")||y.retry());k.observe(n,{attributeFilter:["disabled"]});for(let x=n.closest("fieldset");x;x=x.parentElement?.closest("fieldset")??null)k.observe(x,{attributeFilter:["disabled"]});return n.addEventListener("pointerdown",u),n.addEventListener("keydown",w),n.addEventListener("focusout",v),window.addEventListener("blur",S),()=>{f(),g(),y(),k.disconnect(),i.forEach(x=>x.stop()),n.removeEventListener("pointerdown",u),n.removeEventListener("keydown",w),n.removeEventListener("focusout",v),window.removeEventListener("blur",S),n.style.removeProperty("scale"),n.style.removeProperty("translate")}},[e,t])}var W1=[0,1,2,3,4,5,6,7],V1=(0,M.forwardRef)(function({size:t,className:n,...r},l){return(0,P.jsx)("span",{ref:l,role:"progressbar","aria-label":r["aria-labelledby"]?void 0:"Loading",className:Pe("lg-spinner",n),"data-size":t,...r,children:W1.map(i=>(0,P.jsx)("span",{"aria-hidden":!0},i))})}),Ec=e=>parseFloat(getComputedStyle(e).width)||e.offsetWidth,Jc=(0,M.forwardRef)(function({icon:t,variant:n="glass",destructive:r,tint:l,loading:i,size:o,children:a,className:s,style:c,type:f="button",onClick:u,...d},g){let v=(0,M.useRef)(null);(0,M.useImperativeHandle)(g,()=>v.current),ch(v),Fn(v);let w=t==null&&a!=null,[S,p]=(0,M.useState)(i?"in":null);i&&S!=="in"?p("in"):!i&&S==="in"&&p(w?"out":null),S&&(t=(0,P.jsx)(V1,{size:"sm","aria-hidden":!0,className:"lg-button-spinner","data-slide":w?"":void 0}));let h=(0,M.useRef)(null),m=(0,M.useRef)(""),y=(0,M.useRef)(null),k=(0,M.useRef)(null),x=[a,t,i,o,S];v.current&&y.current?.some((E,T)=>E!==x[T])&&!v.current.hasAttribute("data-morphing")&&(k.current=Ec(v.current)),(0,M.useEffect)(()=>{let E=v.current,T=()=>{E.removeAttribute("data-morphing"),E.style.width=m.current},C={spun:1,goal:0,spin:et(1,600,46,A=>{A===C.spun?(E.style.removeProperty("--lg-spin"),A||p(z=>z==="out"?null:z)):E.style.setProperty("--lg-spin",String(Math.min(1,Math.max(0,A))))}),width:et(0,600,46,A=>{A===C.goal?T():E.style.width=`${A}px`})};return h.current=C,()=>{C.spin.stop(),C.width.stop(),E.style.removeProperty("--lg-spin"),E.hasAttribute("data-morphing")&&T(),h.current=null}},[]);let b=(0,M.useRef)(S);return _l(()=>{let E=h.current,T=b.current;b.current=S,!(!E||T===S||!S)&&(E.spun=S==="in"?1:0,T===null&&E.spin.set(0,!0),E.spin.set(E.spun))},[S]),_l(()=>{let E=v.current,T=h.current,C=k.current,A=y.current===null;if(y.current=x,k.current=null,!T||A||C===null&&!E.hasAttribute("data-morphing"))return;let z=E.hasAttribute("data-morphing"),D=z?Ec(E):C;z?E.style.width=m.current:m.current=E.style.width;let j=E.style.getPropertyValue("--lg-spin");S&&E.style.setProperty("--lg-spin",S==="out"?"0":"1");let I=Ec(E);if(j?E.style.setProperty("--lg-spin",j):E.style.removeProperty("--lg-spin"),!I||!D||D===I){z&&(T.goal=I,T.width.set(I,!0));return}E.setAttribute("data-morphing",""),E.style.width=`${D}px`,T.goal=I,z||T.width.set(D,!0),T.width.set(I)},[a,t,i,o,S]),(0,P.jsxs)("button",{ref:v,type:f,className:Pe("lg-glass lg-button",s),"data-icon":t==null?void 0:a==null?"only":"","data-variant":n==="glass"?void 0:n,"data-destructive":r?"":void 0,"data-tint":l?"":void 0,"data-size":o,"data-loading":i?"":void 0,"aria-busy":i||void 0,"aria-disabled":i||void 0,onClick:i?E=>E.preventDefault():u,style:l?{...c,"--lg-tint":l}:c,...d,children:[t,a]})});function eu(e,t,n){let[r,l]=(0,M.useState)(t),i=e!==void 0,o=(0,M.useRef)(n);(0,M.useEffect)(()=>{o.current=n});let a=(0,M.useCallback)(s=>{i||l(s),o.current?.(s)},[i]);return[i?e:r,a]}var G1=(0,M.forwardRef)(function({value:t,defaultValue:n="",onValueChange:r,icon:l,trailing:i,clearable:o,size:a,className:s,style:c,...f},u){let d=(0,M.useRef)(null),g=(0,M.useRef)(null),[v,w]=eu(t,n,r),S=(0,M.useRef)(!1);return(0,M.useImperativeHandle)(u,()=>g.current),Fn(d),(0,P.jsxs)("div",{ref:d,className:Pe("lg-glass lg-input",s),style:c,"data-size":a,onPointerDownCapture:()=>S.current=!0,onFocus:p=>{p.target===g.current&&d.current?.toggleAttribute("data-focus-ring",!S.current),S.current=!1},onBlur:p=>{p.target===g.current&&d.current?.removeAttribute("data-focus-ring"),S.current=!1},onMouseDown:p=>{let h=p.target;h===g.current||h.closest("button")||(p.preventDefault(),g.current?.focus())},children:[l==null?null:(0,P.jsx)("span",{className:"lg-input-icon",children:l}),(0,P.jsx)("input",{ref:g,value:v,onChange:p=>w(p.currentTarget.value),...f}),i==null||i===!1?null:(0,P.jsx)("span",{className:"lg-input-trailing",children:i}),(o??f.type==="search")&&v&&!f.disabled?(0,P.jsx)("button",{type:"button",className:"lg-input-clear","aria-label":"Clear",onPointerDown:p=>p.preventDefault(),onClick:()=>{w(""),g.current?.focus()},children:(0,P.jsx)("svg",{viewBox:"0 0 16 16",fill:"currentColor",fillRule:"evenodd","aria-hidden":!0,children:(0,P.jsx)("path",{d:"M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1ZM8.00 8.99 9.80 10.79 10.79 9.80 8.99 8.00 10.79 6.20 9.80 5.21 8.00 7.01 6.20 5.21 5.21 6.20 7.01 8.00 5.21 9.80 6.20 10.79Z"})})}):null]})});function X1({at:e}){return Fn(e),(0,P.jsx)("span",{ref:e,className:"lg-glass lg-menu-surface","aria-hidden":!0})}function q1({items:e,plate:t}){let n=e.some(r=>r!=="separator"&&r.icon!=null);return(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{ref:t,className:"lg-menu-plate","aria-hidden":!0}),e.map((r,l)=>r==="separator"?(0,P.jsx)("div",{role:"separator",className:"lg-menu-separator"},l):(0,P.jsxs)("button",{type:"button",role:"menuitem",className:"lg-menu-item","data-index":l,"data-destructive":r.destructive?"":void 0,disabled:r.disabled,children:[n&&(0,P.jsx)("span",{className:"lg-menu-icon","aria-hidden":!0,children:r.icon}),r.label]},l))]})}var Q1=e=>[...e.childNodes].filter(t=>!(t instanceof Element&&t.classList.contains("lg-menu-icon"))).map(t=>t.textContent).join("").trim().toLowerCase(),K1=1e3,Mp=e=>Math.sign(e)*7*(1-Math.exp(-Math.abs(e)*.12/7));function Y1(e,t){let n=null;return r=>{if(n===r)return;let l=!n;if(n=r,!r){delete e.dataset.scrubbing,t.style.opacity="0";return}e.dataset.scrubbing="",t.style.width=`${r.offsetWidth}px`,t.style.height=`${r.offsetHeight}px`,l&&(t.style.transition="none"),t.style.transform=`translate(${r.offsetLeft}px, ${r.offsetTop}px)`,t.style.opacity="1",l&&(t.offsetWidth,t.style.transition="")}}function Z1(e,t,n){let r=()=>[...e.querySelectorAll(".lg-menu-item:not(:disabled)")],l={scale:1,x:0,y:0},i=()=>{e.style.scale=String(l.scale),e.style.translate=`${l.x}px ${l.y}px`},o=et(1,650,36,y=>{l.scale=y,i()}),a=et(0,600,30,y=>{l.x=y,i()}),s=et(0,600,30,y=>{l.y=y,i()}),c=null,f=0,u="",d=-1/0,g=(y,k)=>{let x=document.elementFromPoint(y,k)?.closest(".lg-menu-item");return x&&!x.disabled&&e.contains(x)?x:null},v=y=>{!y.isPrimary||y.button!==0||(c={id:y.pointerId,x:y.clientX,y:y.clientY,stretches:Uc(e)},e.setPointerCapture(y.pointerId),e.dataset.pressed="",o.set(1+5/Math.max(e.offsetWidth,e.offsetHeight,200)),t(g(y.clientX,y.clientY)))},w=y=>{if(!c){let k=y.pointerType==="mouse"?g(y.clientX,y.clientY):null;k&&t(k);return}y.pointerId===c.id&&(t(g(y.clientX,y.clientY)),c.stretches&&(a.set(Mp(y.clientX-c.x),!0),s.set(Mp(y.clientY-c.y),!0)))},S=y=>{if(y.pointerId!==c?.id)return;let k=y.type==="pointerup"?g(y.clientX,y.clientY):null;t(null),c=null,delete e.dataset.pressed,o.set(1),a.set(0),s.set(0),f=performance.now()+500,k?.click()},p=y=>{!c&&y.pointerType==="mouse"&&t(null)},h=y=>{let k=y.target.closest(".lg-menu-item");!k||y.detail!==0&&performance.now()<f||n.choose(Number(k.dataset.index))},m=y=>{if(y.key==="Escape")y.preventDefault(),n.close(!0);else if(y.key==="Tab")n.close(!1);else if(["ArrowDown","ArrowUp","Home","End"].includes(y.key)){y.preventDefault(),c||t(null);let k=r(),x=k.indexOf(document.activeElement);k[y.key==="Home"||x<0&&y.key==="ArrowDown"?0:y.key==="End"||x<0?k.length-1:(x+(y.key==="ArrowDown"?1:-1)+k.length)%k.length]?.focus()}else if(y.key.length===1&&!y.ctrlKey&&!y.metaKey&&!y.altKey){let k=performance.now();if(k-d>K1&&(u=""),y.key===" "&&!u)return;y.preventDefault(),u+=y.key.toLowerCase(),d=k;let x=[...u].every(A=>A===u[0]),b=x?u[0]:u,E=r(),T=E.indexOf(document.activeElement)+(x?1:0),C=E.map((A,z)=>E[(T+z+E.length)%E.length]).find(A=>Q1(A).startsWith(b));if(!C)return;c||t(null),C.focus()}};return e.addEventListener("pointerdown",v),e.addEventListener("pointermove",w),e.addEventListener("pointerleave",p),e.addEventListener("pointerup",S),e.addEventListener("pointercancel",S),e.addEventListener("lostpointercapture",S),e.addEventListener("click",h),e.addEventListener("keydown",m),()=>{[o,a,s].forEach(y=>y.stop()),e.removeEventListener("pointerdown",v),e.removeEventListener("pointermove",w),e.removeEventListener("pointerleave",p),e.removeEventListener("pointerup",S),e.removeEventListener("pointercancel",S),e.removeEventListener("lostpointercapture",S),e.removeEventListener("click",h),e.removeEventListener("keydown",m)}}var Cp=12,sn=8,J1=500,ey=10,bo=e=>Math.min(1,Math.max(0,e)),By=(0,M.forwardRef)(function({items:t,"aria-label":n,disabled:r=!1,onOpenChange:l,className:i,children:o,onContextMenu:a,...s},c){let[f,u]=(0,M.useState)("closed"),[d,g]=(0,M.useState)(0),v=(0,M.useRef)(null),w=(0,M.useRef)(null),S=(0,M.useRef)(null),p=(0,M.useRef)(null),h=(0,M.useRef)(null),m=(0,M.useRef)(null),y=(0,M.useRef)({x:0,y:0,keys:!1}),k=(0,M.useRef)(null),x=(0,M.useRef)(-1/0),b=(0,M.useRef)(null),E=(0,M.useRef)({items:t,onOpenChange:l}),T=f!=="closed",C=f==="ahead";(0,M.useImperativeHandle)(c,()=>v.current,[]),(0,M.useEffect)(()=>{E.current={items:t,onOpenChange:l}});let A=(R,G,N=!1)=>{y.current={x:R,y:G,keys:N};let q=!N&&b.current?.isConnected?b.current:document.activeElement;I.current!=="open"&&(k.current=q),b.current=null,g(ie=>ie+1),u("open")},z=f==="open",D=(0,M.useRef)(z);(0,M.useEffect)(()=>{D.current!==z&&(D.current=z,E.current.onOpenChange?.(z))},[z]);let j=(0,M.useRef)(null),I=(0,M.useRef)(f);(0,M.useEffect)(()=>{I.current=f,!C&&(j.current?.(!0),j.current=null)}),(0,M.useEffect)(()=>Il(R=>{if(Sr()||I.current!=="closed"||An(v.current))return R();j.current=R,u("ahead")},()=>u(R=>R==="ahead"?"closed":R),()=>`context-menu|${E.current.items.length}|${Oo(v.current)}`,v.current),[]),(0,M.useEffect)(()=>{let R=v.current;if(r)return;let G=0,N={x:0,y:0},q=()=>clearTimeout(G),ie=B=>{q(),b.current=document.activeElement,!(B.pointerType!=="touch"||!B.isPrimary||w.current?.contains(B.target))&&(N={x:B.clientX,y:B.clientY},G=window.setTimeout(()=>{x.current=performance.now(),A(N.x,N.y)},J1))},te=B=>{Math.hypot(B.clientX-N.x,B.clientY-N.y)>ey&&q()},we=B=>{performance.now()-x.current>1500||w.current?.contains(B.target)||(x.current=-1/0,B.preventDefault(),B.stopPropagation())};return R.addEventListener("pointerdown",ie),R.addEventListener("pointermove",te),R.addEventListener("pointerup",q),R.addEventListener("pointercancel",q),R.addEventListener("click",we,!0),()=>{q(),R.removeEventListener("pointerdown",ie),R.removeEventListener("pointermove",te),R.removeEventListener("pointerup",q),R.removeEventListener("pointercancel",q),R.removeEventListener("click",we,!0)}},[r]);let K=R=>{if(a?.(R),r||R.defaultPrevented||(R.preventDefault(),w.current?.contains(R.target))||performance.now()-x.current<1e3)return;let G=R.nativeEvent.pointerType;if(R.button!==2&&!R.ctrlKey&&G!=="mouse"&&G!=="touch"&&G!=="pen"){let N=document.activeElement,q=(N&&v.current.contains(N)?N:v.current).getBoundingClientRect();A(q.left+Math.min(q.width/2,24),q.top+Math.min(q.height/2,24),!0)}else A(R.clientX,R.clientY)};return(0,M.useEffect)(()=>{if(!T)return;let R=w.current,G=S.current,N=p.current,q=Y1(R,h.current),ie=R.offsetWidth,te=R.offsetHeight,we=parseFloat(getComputedStyle(R).borderTopLeftRadius)||0,B=Math.min(2*we,ie,te),le=!1,O=1,W=0,J=et(0,600,46,Y=>{let Q=le?bo((Y/O-.1)/.9):1,Re=le?O:W=bo(Y),Ge=Re===1,Lt=Re**1.45,Dl=B+(ie-B)*Lt,Ol=B+(te-B)*Lt,gn=Math.min(1,.85+.195*Lt);R.style.transform=Q===1?"":`scale(${.96+.04*Q})`,G.style.width=Ge?"":`${Dl}px`,G.style.height=Ge?"":`${Ol}px`,G.style.opacity=String(bo(Re/.08)*Q),N.style.opacity=String(bo((Re-.3)/.4)*Q),N.style.transform=Ge?"":`scale(${gn})`,N.style.filter=Ge||Re<.3?"":`blur(${6*(1-Lt)}px)`;let Ul=Math.max(0,ie-Dl/gn),Cr=Math.max(0,te-Ol/gn),[Eh,Sh]=R.dataset.y==="end"?[Cr,0]:[0,Cr],[Mh,Ch]=R.dataset.x==="end"?[Ul,0]:[0,Ul];N.style.clipPath=Ge?"":`inset(${Eh}px ${Ch}px ${Sh}px ${Mh}px round ${we/gn}px)`,le&&!Q&&u(du=>du==="leaving"?"closed":du)});if(J.paint(),C){R.inert=!0;let Y=v.current.getBoundingClientRect();R.style.left=`${Math.max(0,Math.min(Y.left,innerWidth-ie))}px`,R.style.top=`${Math.max(0,Math.min(Y.top,innerHeight-te))}px`;let Q=0,Re=requestAnimationFrame(function Ge(){if(Q===Cp)return u(Lt=>Lt==="ahead"?"closed":Lt);J.set(++Q/Cp,!0),Re=requestAnimationFrame(Ge)});return()=>{cancelAnimationFrame(Re),J.stop()}}if(typeof R.showPopover=="function"){R.setAttribute("popover","manual");try{R.showPopover()}catch{R.removeAttribute("popover")}}let{x:oe,y:ne,keys:H}=y.current,ee=oe+ie>innerWidth-sn&&oe-ie>=sn,ae=ne+te>innerHeight-sn&&ne-te>=sn;R.dataset.x=ee?"end":"start",R.dataset.y=ae?"end":"start",R.style.transformOrigin=`${ee?"100%":"0"} ${ae?"100%":"0"}`,R.style.left=`${Math.max(sn,Math.min(ee?oe-ie:oe,innerWidth-sn-ie))}px`,R.style.top=`${Math.max(sn,Math.min(ae?ne-te:ne,innerHeight-sn-te))}px`,m.current={...J,set(Y,Q){Y===0&&!le&&(O=Math.max(W,.05)),le=Y===0,le?J.tune(900,60):J.tune(600,46),J.set(Y,Q)}},J.set(1),(H&&R.querySelector(".lg-menu-item:not(:disabled)")||R).focus({preventScroll:!0});let L=performance.now(),_=(Y=!0)=>{u(Q=>Q==="open"?"leaving":Q),Y&&k.current instanceof HTMLElement&&k.current.focus({preventScroll:!0})},U=Y=>{let Q=E.current.items[Y];!Q||Q==="separator"||(_(),Q.onSelect?.())},ve=Z1(R,q,{choose:U,close:()=>_()}),Ce=Y=>{if(Y.button!==2||performance.now()-L<350)return;let Q=Y.target.closest(".lg-menu-item");Q&&!Q.disabled&&U(Number(Q.dataset.index))},bt=Y=>{Y.target instanceof Node&&R.contains(Y.target)||_(!1)},ct=()=>_(!1);return R.addEventListener("pointerup",Ce),document.addEventListener("pointerdown",bt,!0),addEventListener("scroll",bt,!0),addEventListener("resize",ct),addEventListener("blur",ct),()=>{J.stop(),ve(),m.current=null,R.removeEventListener("pointerup",Ce),document.removeEventListener("pointerdown",bt,!0),removeEventListener("scroll",bt,!0),removeEventListener("resize",ct),removeEventListener("blur",ct)}},[T,C,d]),(0,M.useEffect)(()=>{f==="leaving"&&m.current?.set(0)},[f]),(0,P.jsxs)("div",{...s,ref:v,className:Pe("lg-context-menu",i),onContextMenu:K,children:[o,T&&(0,jc.createPortal)((0,P.jsxs)("div",{ref:w,role:"menu",tabIndex:-1,"aria-label":n,"aria-hidden":C||void 0,className:"lg-menu-card lg-context-menu-card","data-phase":f,"data-lg-extent":"",style:C?void 0:{left:y.current.x,top:y.current.y},"data-theme":v.current?.closest("[data-theme]")?.getAttribute("data-theme")??void 0,children:[(0,P.jsx)(X1,{at:S}),(0,P.jsx)("div",{ref:p,role:"none",className:"lg-menu-content",children:(0,P.jsx)(q1,{items:t,plate:h})})]},d),v.current?.closest("dialog")??document.body)]})}),Lp=0,Np=()=>{};function ty(){if(!Lp++){let e=document.documentElement,t=document.body,{overflow:n,paddingRight:r}=e.style,l=window.innerWidth-e.clientWidth,[i,o]=[window.scrollX,window.scrollY];e.style.overflow="hidden",l>0&&(e.style.paddingRight=`${parseFloat(getComputedStyle(e).paddingRight)+l}px`);let a=window.scrollX!==i||window.scrollY!==o;a&&(t.scrollLeft=i,t.scrollTop=o),Np=()=>{e.style.overflow=n,e.style.paddingRight=r,a&&window.scrollTo({left:i,top:o,behavior:"instant"})}}return()=>{--Lp||Np()}}function ny(e,t,n){let[r,l]=(0,M.useState)(!1),i=(0,M.useRef)(null),o=(0,M.useRef)(t);o.current=t,(0,M.useEffect)(()=>Il(s=>{let c=e.current.parentElement;if(Sr()||o.current||!c||An(c))return s();i.current=s,l(!0)},()=>{i.current=null,l(!1)},()=>`${n}|${e.current.className}|${e.current.closest("[data-theme]")?.dataset.theme??""}`,e.current?.parentElement),[e,n]),(0,M.useEffect)(()=>{!t||!i.current||(i.current(),i.current=null,l(!1))},[t]);let a=(0,M.useCallback)(()=>{l(!1),i.current?.(!0),i.current=null},[]);return[r&&!t,a]}function ry(e){return e.dataset.ahead="",e.inert=!0,e.setAttribute("aria-hidden","true"),()=>{delete e.dataset.ahead,e.inert=!1,e.removeAttribute("aria-hidden")}}function Tp({dialog:e,latest:t,ahead:n,open:r,className:l,children:i}){let o=(0,M.useRef)(null),a=(0,M.useRef)(null),s=(0,M.useRef)(null);return(0,M.useLayoutEffect)(()=>{let c=o.current.closest("dialog");!n&&!c.open&&c.toggleAttribute("data-over",c.ownerDocument.querySelector("dialog.lg-dialog[open]")!=null)},[]),Fn(o),(0,M.useEffect)(()=>{let c=e.current,f=o.current,u=a.current;!n&&!c.open&&c.showModal();let d=!1,g=!1,v=et(0,520,42,m=>{let y=Math.min(1,Math.max(0,m));f.style.opacity=String(Math.min(1,y/.6)),f.style.transform=m===1?"":`scale(${.92+.08*m})`,u.style.opacity=String(y),d&&m<.02&&!g&&(g=!0,c.open&&c.close(),t.current.left())});if(n){let m=ry(c),y=0,k=requestAnimationFrame(function x(){if(y===20)return t.current.drawn();v.set(++y/20,!0),k=requestAnimationFrame(x)});return()=>{cancelAnimationFrame(k),v.stop(),m()}}let w=ty();s.current=m=>{d=!m,d?v.tune(900,60):v.tune(520,42),v.set(m?1:0)},v.paint(),s.current(t.current.open);let S=m=>{m.preventDefault(),t.current.dismissible&&t.current.open&&t.current.ask(!1)},p=()=>{g||c.open||(g=!0,t.current.open&&t.current.ask(!1),t.current.left())},h=()=>t.current.dismissible&&t.current.open&&t.current.ask(!1);return c.addEventListener("cancel",S),c.addEventListener("close",p),u.addEventListener("click",h),()=>{s.current=null,g=!0,v.stop(),c.removeEventListener("cancel",S),c.removeEventListener("close",p),u.removeEventListener("click",h),w(),c.open&&c.close()}},[e,t,n]),(0,M.useEffect)(()=>s.current?.(r),[r]),(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("div",{ref:a,className:"lg-dialog-scrim"}),(0,P.jsx)("div",{ref:o,className:Pe("lg-glass lg-dialog-card",l),children:i})]})}var uh=(0,M.forwardRef)(function({variant:t,interactive:n=!1,tint:r,className:l,style:i,...o},a){let s=(0,M.useRef)(null);return(0,M.useImperativeHandle)(a,()=>s.current),ch(s,n),Fn(s),(0,P.jsx)("div",{ref:s,className:Pe("lg-glass",l),"data-variant":t,"data-interactive":n?"":void 0,"data-tint":r?"":void 0,style:r?{...i,"--lg-tint":r}:i,...o})});var ly=[0,.4,.8,4.5,9.5,11.1,10.1,8.4,6.8,4.9,2.9,1.9,1.1,.2,0,0,0,0,0,0,0],Hy=Math.max(...ly);var Pp=24,iy=.25,oy=12,Rp=[[.15,1],[.34,.8],[.6,.6],[1,.4]],$p=new Map;function ay(e,t=!1){let n=t?-e:e,r=$p.get(n);if(r===void 0){let l=document.createElement("canvas");l.width=1,l.height=64;let i=l.getContext("2d");if(!i)return"";let o=t?i.createLinearGradient(0,l.height,0,0):i.createLinearGradient(0,0,0,l.height);o.addColorStop(Math.max(0,e-.4),"#000"),o.addColorStop(e,"transparent"),i.fillStyle=o,i.fillRect(0,0,1,l.height),r=l.toDataURL(),$p.set(n,r)}return r}var sy=0;function cy(e,t=!1){let n=V("filter",{id:e,x:0,y:0,width:"100%",height:"100%","color-interpolation-filters":"sRGB"}),r=(o,a)=>{let s=a?"foot":"",c=[],f=[],u=(g,v)=>{let w=V(g,{x:0,y:0,...v});return c.push(w),w},d="SourceGraphic";return Rp.forEach(([,g],v)=>{let w=u("feGaussianBlur",{in:"SourceGraphic",stdDeviation:0,result:`${s}blurred${v}`});f.push(w),n.append(u("feImage",{href:ay(g,a),preserveAspectRatio:"none",result:`${s}ramp${v}`}),w,u("feComposite",{in:`${s}blurred${v}`,in2:`${s}ramp${v}`,operator:"in",result:`${s}more${v}`}),u("feComposite",{in:d,in2:`${s}ramp${v}`,operator:"out",result:`${s}less${v}`}),u("feComposite",{in:`${s}more${v}`,in2:`${s}less${v}`,operator:"arithmetic",k1:0,k2:1,k3:1,k4:0,result:`${s}soft${v}`})),d=`${s}soft${v}`}),n.append(u("feFlood",{"flood-color":"#000",result:`${s}band`}),V("feComposite",{in:o,in2:`${s}band`,operator:"out",result:`${s}sharp`}),V("feComposite",{in:d,in2:`${s}sharp`,operator:"arithmetic",k1:0,k2:1,k3:1,k4:0,result:`${s}done`})),(g,v,w)=>{for(let p of c)p.setAttribute("y",String(w)),p.setAttribute("width",String(v)),p.setAttribute("height",String(g));let S=Math.min(oy,g*iy);f.forEach((p,h)=>p.setAttribute("stdDeviation",String(Math.round(S*Rp[h][0]*100)/100)))}},l=r("SourceGraphic",!1),i=t?r("done",!0):void 0;return{filter:n,fit(o,a,s=0,c=0){l(o,a,0),i?.(s,a,Math.max(0,c-s))}}}function dh({view:e,bar:t=!1,foot:n=!1}){return(0,M.useEffect)(()=>{let r=e.current,l=r?.parentElement,i=l?.querySelector(":scope > .lg-scroll-edge"),o=n?l?.querySelector(":scope > .lg-scroll-edge[data-foot]"):null,a=l?.querySelector(":scope > .lg-scroller"),s=a?.firstElementChild;if(!r||!l||!i||!a||!s)return;let c=Io()?void 0:cy(`lg-scroll-${++sy}`,n);c&&Fl().append(c.filter);let f="",u="",d="",g=0,v=1,w=()=>{let b=r.scrollTop/v;Math.abs(a.scrollTop-b)>=1&&(a.scrollTop=b)},S=()=>{let b=a.scrollTop*v;Math.abs(r.scrollTop-b)>v+.5&&(r.scrollTop=b)},p=()=>{let b=r.scrollTop,E=String(c?b>=1:Math.round(Math.min(1,Math.max(0,b/Pp))*100)/100);if(E!==u&&(u=E,c||l.style.setProperty("--lg-edge-top",E),b>=1||!c&&b>0?l.dataset.under="":delete l.dataset.under),o&&!c){let T=g-b,C=String(Math.round(Math.min(1,Math.max(0,T/Pp))*100)/100);C!==d&&(d=C,l.style.setProperty("--lg-edge-bottom",C),T>0?l.dataset.over="":delete l.dataset.over)}w()},h=()=>{let b=r.scrollHeight>r.clientHeight+1&&/auto|scroll/.test(getComputedStyle(r).overflowY),E=b&&parseFloat(getComputedStyle(i).height)||0,T=b&&o&&parseFloat(getComputedStyle(o).height)||0,C=l.clientWidth,A=b?`${E} ${T} ${C} ${r.scrollHeight} ${r.clientHeight}`:"";if(A!==f){if(f=A,b){let z=c?"filter":"backdrop";l.dataset.soften!==z&&(l.dataset.soften=z);let D=`${a.offsetWidth-a.clientWidth}px`;l.style.getPropertyValue("--lg-scroll-gutter")!==D&&l.style.setProperty("--lg-scroll-gutter",D);let j=`${a.clientHeight*r.scrollHeight/r.clientHeight}px`;s.style.height!==j&&(s.style.height=j),v=(r.scrollHeight-r.clientHeight)/(a.scrollHeight-a.clientHeight||1)||1,g=r.scrollHeight-r.clientHeight,d="",p()}else delete l.dataset.soften;c&&(E>0?(c.fit(E,C,T,l.clientHeight),l.style.filter=`url(#${c.filter.id})`):l.style.removeProperty("filter"))}};h(),p(),r.addEventListener("scroll",p,{passive:!0}),a.addEventListener("scroll",S,{passive:!0});let m=typeof ResizeObserver>"u"?void 0:new ResizeObserver(h),y=()=>{if(m){m.disconnect(),m.observe(r);for(let b of r.children)m.observe(b)}};y();let k=m&&typeof MutationObserver<"u"?new MutationObserver(y):void 0;k?.observe(r,{childList:!0});let x=typeof MutationObserver<"u"?new MutationObserver(h):void 0;return l.parentElement&&x?.observe(l.parentElement,{attributes:!0,attributeFilter:["data-top"]}),()=>{r.removeEventListener("scroll",p),a.removeEventListener("scroll",S),m?.disconnect(),k?.disconnect(),x?.disconnect(),c?.filter.remove(),l.style.removeProperty("--lg-edge-top"),l.style.removeProperty("--lg-edge-bottom"),l.style.removeProperty("--lg-scroll-gutter"),l.style.removeProperty("filter"),delete l.dataset.soften,delete l.dataset.under,delete l.dataset.over}},[e,t,n]),(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)("div",{className:"lg-scroll-edge","data-bar":t?"":void 0,"aria-hidden":"true",children:[(0,P.jsx)("i",{}),(0,P.jsx)("i",{}),(0,P.jsx)("i",{}),(0,P.jsx)("i",{})]}),n?(0,P.jsxs)("div",{className:"lg-scroll-edge","data-foot":"","aria-hidden":"true",children:[(0,P.jsx)("i",{}),(0,P.jsx)("i",{}),(0,P.jsx)("i",{}),(0,P.jsx)("i",{})]}):null,(0,P.jsx)("div",{className:"lg-scroller","aria-hidden":"true",tabIndex:-1,children:(0,P.jsx)("i",{})})]})}var fh=(0,M.createContext)(null);function tu(e){let t=(0,M.useContext)(fh);if(!t)throw new Error(`${e} must be inside a Modal`);return t}var Sl=(0,M.forwardRef)(function({className:t,...n},r){return(0,P.jsx)("div",{ref:r,className:Pe("lg-sheet-bar lg-modal-bar",t),...n})}),Sc=(0,M.forwardRef)(function({className:t,...n},r){let l=tu("ModalTitle");return(0,P.jsx)("h2",{ref:r,id:l.title,className:Pe("lg-sheet-title",t),...n})}),zp=(0,M.forwardRef)(function({className:t,...n},r){return(0,P.jsx)("div",{ref:r,className:Pe("lg-sheet-action",t),...n})}),_p=(0,M.forwardRef)(function({className:t,children:n,icon:r,onClick:l,...i},o){let a=tu("ModalClose"),s=n==null&&r==null;return(0,P.jsx)(Jc,{ref:o,className:Pe(s&&"lg-sheet-close",t),"aria-label":s?"Close":void 0,icon:s?(0,P.jsx)("svg",{viewBox:"0 0 16 16",width:"16",height:"16",fill:"none",stroke:"currentColor",strokeWidth:"1.75",strokeLinecap:"round","aria-hidden":"true",children:(0,P.jsx)("path",{d:"M3.5 3.5l9 9M12.5 3.5l-9 9"})}):r,onClick:c=>{l?.(c),c.defaultPrevented||a.close()},...i,children:n})}),Mc=(0,M.forwardRef)(function({className:t,...n},r){let l=tu("ModalBody");return(0,M.useImperativeHandle)(r,()=>l.body.current),(0,P.jsxs)("div",{className:"lg-scroll lg-modal-scroll",children:[(0,P.jsx)("div",{ref:l.body,className:Pe("lg-modal-body",t),...n}),(0,P.jsx)(dh,{view:l.body,bar:l.bar})]})}),xo=(0,M.forwardRef)(function({className:t,...n},r){return(0,P.jsx)("div",{ref:r,className:Pe("lg-modal-footer",t),...n})}),Pn=(e,t)=>(0,M.isValidElement)(e)&&e.type===t,jy=Object.assign((0,M.forwardRef)(function({open:t,defaultOpen:n=!1,onOpenChange:r,title:l,closeButton:i=!0,action:o,footer:a,dismissible:s=!0,size:c,children:f,className:u,...d},g){let v=(0,M.useRef)(null),w=(0,M.useRef)(null);(0,M.useImperativeHandle)(g,()=>v.current);let S=(0,M.useId)(),[p,h]=(0,M.useState)(n),m=t??p,[y,k]=(0,M.useState)(m);m&&!y&&k(!0);let[x,b]=ny(v,y,"modal"),E=(0,M.useRef)(null);E.current={open:m,dismissible:s,ask(I){t===void 0&&h(I),r?.(I)},left:()=>k(!1),drawn:b};let T=M.Children.toArray(f),C=T.find(I=>Pn(I,Sl))??(l!=null||i||o!=null?(0,P.jsxs)(Sl,{children:[l!=null&&(0,P.jsx)(Sc,{children:l}),i&&(0,P.jsx)(_p,{"data-side":o!=null?"near":"far"}),o!=null&&(0,P.jsx)(zp,{children:o})]}):null),A=T.find(I=>Pn(I,xo))??(a!=null?(0,P.jsx)(xo,{children:a}):null),z=T.find(I=>Pn(I,Mc))??(0,P.jsx)(Mc,{children:T.filter(I=>!Pn(I,Sl)&&!Pn(I,xo))}),D=Pn(C,Sl)&&M.Children.toArray(C.props.children).some(I=>Pn(I,Sc)),j={title:`${S}-title`,body:w,bar:C!=null,close:()=>E.current.open&&E.current.ask(!1)};return(0,P.jsxs)("dialog",{ref:v,"aria-labelledby":!D||d["aria-label"]!=null?void 0:j.title,className:Pe("lg-dialog lg-modal",u),"data-size":c,...d,children:[x&&(0,P.jsx)(Tp,{dialog:v,latest:E,ahead:!0,open:!1,className:"lg-modal-card",children:(0,P.jsx)("span",{className:"lg-ahead-thumb","aria-hidden":"true"})},"ahead"),y&&(0,P.jsx)(Tp,{dialog:v,latest:E,ahead:!1,open:m,className:"lg-modal-card",children:(0,P.jsxs)(fh.Provider,{value:j,children:[z,A,C]})},"shown")]})}),{Header:Sl,Title:Sc,Action:zp,Close:_p,Body:Mc,Footer:xo}),gh=(0,M.forwardRef)(function({value:t,max:n=1,className:r,style:l,...i},o){let a=t==null?void 0:Math.min(1,Math.max(0,n>0?t/n:0));return(0,P.jsx)("div",{ref:o,role:"progressbar","aria-valuemin":0,"aria-valuemax":n,"aria-valuenow":t==null?void 0:Math.min(n,Math.max(0,t)),className:Pe("lg-progress",r),"data-indeterminate":a===void 0?"":void 0,style:a===void 0?l:{...l,"--lg-progress":a},...i,children:(0,P.jsx)("span",{className:"lg-progress-fill"})})});var Wy=(0,M.forwardRef)(function({bar:t,foot:n,className:r,style:l,children:i,...o},a){let s=(0,M.useRef)(null);(0,M.useImperativeHandle)(a,()=>s.current,[]);let c=u=>typeof u=="number"?`${u}px`:u,f={...t==null?void 0:{"--lg-edge-top-size":c(t)},...n==null?void 0:{"--lg-edge-bottom-size":c(n)}};return(0,P.jsxs)("div",{className:Pe("lg-scroll lg-scroll-area",r),"data-bar":t==null?void 0:"","data-foot":n==null?void 0:"",style:{...f,...l},children:[(0,P.jsx)("div",{...o,ref:s,className:"lg-scroll-view",children:i}),(0,P.jsx)(dh,{view:s,bar:t!=null,foot:n!=null})]})}),uy=(0,P.jsxs)("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.2,strokeLinecap:"round","aria-hidden":!0,children:[(0,P.jsx)("circle",{cx:"7",cy:"7.25",r:"4.6"}),(0,P.jsx)("path",{d:"m10.4 10.65 3.1 3.1"})]}),ph=(0,M.forwardRef)(function({icon:t=uy,placeholder:n="Search",...r},l){return(0,P.jsx)(G1,{ref:l,type:"search",icon:t,placeholder:n,...r})}),Bc=(e,t)=>t||performance.now()-e>=150,Rn=(e,t,n)=>Math.min(n,Math.max(t,e)),dy=["ArrowLeft","ArrowRight","Home","End"],Ml=[1024,58.9,676,47.8],Cc=.5,fy=[2500,94,576,44.2],gy={strength:.2,strengthProperty:"--lg-tab-bend",dispersion:4,dispersionProperty:"--lg-tab-dispersion",depth:4,dome:0,splay:1,ink:!0,blur:3,lightLifts:!0},py={strength:.3,strengthProperty:"--lg-segment-bend",dispersion:.1,depth:2.5,dome:0,splay:1,lightLifts:!0};function hh({bar:e,glass:t,thumb:n,labels:r,lensed:l,lens:i,tint:o,row:a},s,c,f,u=!0){let d=[...r.querySelectorAll(".lg-tab")],g=0,v=0,w=0,S=0,p=0,h=16,m=12,y=-1,k=!1,x=0,b=null,E={x:0,lift:0},T=Do(i,l,s,r),C=c&&kr()?Pv(i,s):null,A=!1,z=()=>e.toggleAttribute("data-away",y<0||Math.abs(E.x-y*g)>.5),D=()=>{let L=getComputedStyle(e);p=parseFloat(L.paddingLeft)||0,g=(e.clientWidth-p-(parseFloat(L.paddingRight)||0))/d.length,S=parseFloat(L.getPropertyValue("--lg-thumb-inset"))||0,v=g-2*S,w=i.offsetHeight,h=parseFloat(L.getPropertyValue("--lg-lens-grow-x"))||0,m=parseFloat(L.getPropertyValue("--lg-lens-grow-y"))||0;if(d[0]&&v>0){let _x=r.offsetLeft+d[0].offsetLeft+S;for(let _el of[n,i,o])_el&&(_el.style.width=v+"px",_el.style.left=_x+"px")}},j=()=>{let{x:L,lift:_}=E,U=1+h/v*_,ve=1+m/w*_,Ce=`translateX(${L}px) scale(${U}, ${ve})`;i.style.transform=o.style.transform=Ce,n&&(n.style.transform=Ce),i.style.setProperty("--lg-lift",String(Rn(_,0,1))),i.style.setProperty("--lg-lift-y",String(ve)),a.style.transform=`scale(${1/U}, ${1/ve}) translate(${-L+(U-1)*(S+v/2)}px, ${(ve-1)*(S+w/2)}px)`,!b&&_<.01&&delete e.dataset.refracting,z(),_>.01!==A&&(A=_>.01,e.toggleAttribute("data-lensing",A),T.setActive(A));let bt=Rn(_,0,1),ct=Rn((_-Cc)/.5,0,1);i.style.setProperty("--lg-rest",String(Rn(1-_/Cc,0,1))),i.style.setProperty("--lg-under",String(ct)),e.toggleAttribute("data-under",_>Cc),T.update(bt),C?.update(ct)},I=et(0,Ml[0],Ml[1],L=>{E.x=L,j()}),K=et(0,Ml[2],Ml[3],L=>{E.lift=L,j()}),R=(L,_,U=!1)=>{let[ve,Ce,bt,ct]=b?fy:Ml;I.tune(ve,Ce),K.tune(bt,ct),I.set(L,U),K.set(_?1:0,U)},G=(L=!1)=>{if(z(),b)return;let _=y>=0;_?delete e.dataset.hidden:e.dataset.hidden="",_&&R(y*g,!1,L||!k),k=_},N=L=>Rn(b.anchor+(L.clientX-b.x)/b.scale,0,g*(d.length-1)),q=(L,_,U)=>{let ve=(L.clientX-_.left)/U;t.style.setProperty("--lg-x",`${Rn(ve/(_.width/U)*100,0,100)}%`),i.style.setProperty("--lg-x",`${Rn((ve-p-S-E.x)/v*100,0,100)}%`)},ie=()=>{let L=b;return b=null,delete e.dataset.lifted,delete i.dataset.pressed,L&&e.hasPointerCapture(L.id)&&e.releasePointerCapture(L.id),L},te=!1,we=()=>{D(),e.toggleAttribute("data-light",parseFloat(getComputedStyle(i).getPropertyValue("--lg-lens-shine"))<0),C?.refit()},B=L=>{let _=L.target.closest(".lg-tab");if(!L.isPrimary||L.button!==0||b||!_||L.metaKey||L.ctrlKey||L.shiftKey||L.altKey)return;cancelAnimationFrame(x),x=0,we();let U=e.getBoundingClientRect();b={id:L.pointerId,x:L.clientX,anchor:d.indexOf(_)*g,moved:!1,box:U,scale:e.offsetWidth&&U.width?U.width/e.offsetWidth:1,at:performance.now()},te=!1,e.dataset.lifted="",e.dataset.refracting="",delete e.dataset.hidden,i.dataset.pressed="",q(L,U,b.scale),R(b.anchor,!0,!k),k=!0},le=L=>{L.pointerId===b?.id&&(!b.moved&&Math.abs(L.clientX-b.x)>6&&(b.moved=!0,e.setPointerCapture(L.pointerId)),b.moved&&R(N(L),!0),q(L,b.box,b.scale))},O=L=>{if(L.pointerId!==b?.id||L.type==="lostpointercapture"&&L.target!==e)return;let _=Math.round(N(L)/g),{moved:U,box:ve}=ie(),Ce=L.clientY>=ve.top-24&&L.clientY<=ve.bottom+24;L.type==="pointerup"&&(U||Ce)?(te=!0,x=requestAnimationFrame(()=>{x=0,G()}),d[_]?.click()):(te=U,G())},W=L=>{b&&L.cancelable&&Bc(b.at,b.moved)&&L.preventDefault()},J=L=>{if(L.isTrusted&&te&&L.detail!==0){te=!1,L.preventDefault();return}let _=L.target.closest(".lg-tab");if(!_||L.metaKey||L.ctrlKey||L.shiftKey||L.altKey)return;let U=d.indexOf(_);_ instanceof HTMLAnchorElement&&(y=U,G()),f(U)},oe=L=>{let _=L.target.closest(".lg-tab");if(!_||_ instanceof HTMLAnchorElement||!dy.includes(L.key))return;L.preventDefault();let U=d.indexOf(_),ve=L.key==="Home"?0:L.key==="End"?d.length-1:(U+(L.key==="ArrowRight"?1:d.length-1))%d.length;f(ve),d[ve]?.focus()},ne=()=>{cancelAnimationFrame(x),x=0,ie(),G(!0)},H=()=>{document.hidden&&ne()},ee=new ResizeObserver(()=>{D(),b||G(!0)});D(),e.dataset.ready="",e.addEventListener("pointerdown",B),window.addEventListener("pointermove",le),window.addEventListener("pointerup",O),window.addEventListener("pointercancel",O),e.addEventListener("lostpointercapture",O),e.addEventListener("touchmove",W,{passive:!1}),e.addEventListener("click",J,!0),e.addEventListener("keydown",oe),document.addEventListener("visibilitychange",H),window.addEventListener("blur",ne),ee.observe(e);let ae=u?hy(e,s,c,()=>b?-1:y):()=>{};return{setActive(L){cancelAnimationFrame(x),x=0,y=L,G()},hold(L){we(),e.dataset.lifted=e.dataset.refracting=i.dataset.pressed="",I.set((y+(y?-L:L)/2)*g,!0),K.set(L,!0)},destroy(){ae(),cancelAnimationFrame(x),I.stop(),K.stop(),T.destroy(),C?.destroy(),ee.disconnect();for(let L of["ready","hidden","lifted","refracting","lensing","away","light","under"])delete e.dataset[L];e.removeEventListener("pointerdown",B),window.removeEventListener("pointermove",le),window.removeEventListener("pointerup",O),window.removeEventListener("pointercancel",O),e.removeEventListener("lostpointercapture",O),e.removeEventListener("touchmove",W),e.removeEventListener("click",J,!0),e.removeEventListener("keydown",oe),document.removeEventListener("visibilitychange",H),window.removeEventListener("blur",ne)}}}var Ap=20;function hy(e,t,n,r){let l=null,i=null,o=()=>{},a=0,s=()=>{cancelAnimationFrame(a),o(),i?.destroy(),l?.remove(),i=l=null};return Il(f=>{let u=r();if(Sr()||u<0||An(e))return f();l=Qc(e);let d=v=>l.querySelector(v);o=sh(d(".lg-tab-lens"),n===!1),i=hh({bar:l,glass:d(".lg-tab-bar-glass"),thumb:d(".lg-segmented-thumb"),labels:d(".lg-tab-labels"),lensed:d(".lg-tab-lensed"),lens:d(".lg-tab-lens"),tint:d(".lg-tab-tint"),row:d(".lg-tab-row")},t,n,()=>{},!1),i.setActive(u);let g=0;a=requestAnimationFrame(function v(){if(g===Ap)return s(),f(!0);i.hold(++g/Ap),a=requestAnimationFrame(v)})},s,()=>Oo(e,e.querySelector(".lg-tab-lens")??e),e)}function wo(e){return e.icon===void 0?(0,P.jsx)("span",{className:"lg-tab-text",children:e.label}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)("span",{className:"lg-tab-icon","aria-hidden":!0,children:e.icon}),(0,P.jsx)("span",{className:"lg-tab-label",children:e.label})]})}var my=(0,M.forwardRef)(function({kind:t,items:n,value:r,defaultValue:l=null,onValueChange:i,link:o="a",className:a,style:s,...c},f){let u=t==="segmented",d=(0,M.useRef)(null);(0,M.useImperativeHandle)(f,()=>d.current);let g=(0,M.useRef)(null),v=(0,M.useRef)(null),w=(0,M.useRef)(null),S=(0,M.useRef)(null),p=(0,M.useRef)(null),h=(0,M.useRef)(null),m=(0,M.useRef)(null),y=(0,M.useRef)(null),[k,x]=eu(r,l,i),b=n.findIndex(z=>z.value===k),E=(0,M.useRef)({items:n,selected:b,setValue:x}),T=n.map(z=>z.value).join(`
`),C=!u&&n.every(z=>z.href!==void 0),A=!u&&n.some(z=>z.icon!==void 0);return Fn(g),Fn(p,!0,u),(0,M.useEffect)(()=>{E.current={items:n,selected:b,setValue:x}}),(0,M.useEffect)(()=>{let z=hh({bar:d.current,glass:g.current,thumb:v.current,labels:w.current,lensed:S.current,lens:p.current,tint:h.current,row:m.current},u?py:gy,!u,D=>{let j=E.current.items[D];j&&E.current.setValue(j.value)});return z.setActive(E.current.selected),y.current=z,()=>{z.destroy(),y.current=null}},[T,u]),_l(()=>{y.current?.setActive(b)},[b]),(0,P.jsxs)("div",{ref:d,role:u?"radiogroup":C?"navigation":"tablist","data-icons":A?"":void 0,className:Pe(u?"lg-segmented":"lg-tab-bar",a),style:{...s,"--lg-index":Math.max(b,0),"--lg-tabs":n.length},...c,children:[(0,P.jsx)("span",{ref:g,className:"lg-glass lg-tab-bar-glass","aria-hidden":!0}),u&&(0,P.jsx)("span",{ref:v,className:"lg-segmented-thumb","aria-hidden":!0}),(0,P.jsx)("span",{ref:w,className:"lg-tab-labels",role:"none",children:n.map((z,D)=>z.href!==void 0?(0,P.jsx)(o,{href:z.href,className:"lg-tab","data-selected":D===b?"":void 0,"aria-current":D===b?"page":void 0,draggable:!1,children:(0,P.jsx)("span",{className:"lg-tab-face",children:wo(z)})},z.value):(0,P.jsx)("button",{type:"button",role:u?"radio":"tab",className:"lg-tab","data-selected":D===b?"":void 0,"aria-selected":u?void 0:D===b,"aria-checked":u?D===b:void 0,tabIndex:D===b||b<0&&D===0?0:-1,children:(0,P.jsx)("span",{className:"lg-tab-face",children:wo(z)})},z.value))}),(0,P.jsx)("span",{ref:S,className:"lg-tab-labels lg-tab-lensed","aria-hidden":!0,children:n.map((z,D)=>(0,P.jsx)("span",{className:"lg-tab-copy","data-selected":D===b?"":void 0,children:wo(z)},z.value))}),(0,P.jsx)("span",{ref:h,className:"lg-tab-tint","aria-hidden":!0,children:(0,P.jsx)("span",{ref:m,className:"lg-tab-row",children:n.map(z=>(0,P.jsx)("span",{className:"lg-tab-copy",children:wo(z)},z.value))})}),(0,P.jsx)("span",{ref:p,className:"lg-glass lg-tab-lens","aria-hidden":!0,children:(0,P.jsx)("span",{className:"lg-tab-rim"})})]})}),mh=(0,M.forwardRef)(function({size:t,...n},r){return(0,P.jsx)(my,{ref:r,kind:"segmented","data-size":t,...n})});var Vy=(0,M.createContext)(null);var Gy=(0,M.createContext)({collapsible:"none",icons:!1,value:null,select:()=>{}});var Xy=(0,M.createContext)(null);var qy=(0,M.createContext)(null);var vy=57.9*(26/67),ko=e=>Math.min(1,Math.max(0,e)),Hc={strength:.45,strengthProperty:"--lg-switch-bend",dispersion:1,depth:2,dome:6,splay:.4},yy={depth:.35,bend:.6,dispersion:.5,blur:1,zoom:.8,saturate:1.45,rim:.9},Fp=20;function by(e,t,n){let r=null,l=null,i=0,o=()=>{cancelAnimationFrame(i),l?.destroy(),r?.remove(),l=r=null};return Il(s=>{if(Sr()||n()||An(e))return s();r=Qc(e);let c=g=>r.querySelector(g),f=c(".lg-switch-thumb"),u=c(".lg-thumb-face");l=Do(f,c(".lg-switch-inset"),Hc,c(".lg-switch-bed"));let d=0;i=requestAnimationFrame(function g(){if(d===Fp)return o(),s(!0);let v=++d/Fp;f.style.transform=`translate(${v*t()}px, -50%) scale(${.65+.25*v})`,u.style.opacity=String(1-.85*v),r.style.setProperty("--lg-lift",String(v)),l.setActive(!0),l.update(),i=requestAnimationFrame(g)})},o,()=>Oo(e,e.querySelector(".lg-switch-thumb")),e)}var vh=(0,M.forwardRef)(function({checked:t,defaultChecked:n=!1,onCheckedChange:r,className:l,...i},o){let a=(0,M.useRef)(null),s=(0,M.useRef)(null),c=(0,M.useRef)(null),f=(0,M.useRef)(null),u=(0,M.useRef)(null),d=(0,M.useRef)(null),g=(0,M.useRef)(null),v=(0,M.useRef)(null),[w,S]=eu(t,n,r),p=vy,h=(0,M.useRef)({checked:w,setChecked:S,travel:p}),m=(0,M.useRef)(null),y=(0,M.useRef)(null);return(0,M.useImperativeHandle)(o,()=>a.current),(0,M.useEffect)(()=>{h.current={checked:w,setChecked:S,travel:p},m.current?.position.set(w?1:0),m.current?.color.set(w?1:0)},[w,S,p]),(0,M.useEffect)(()=>{m.current?.position.paint()},[p]),(0,M.useEffect)(()=>{let k=a.current,x=[u.current,d.current],b=g.current,E=v.current,T=()=>Do(b,f.current,Hc,s.current),C=Io()&&Wv(),A=C?Vp(b,null,Hc,{layers:()=>[c.current,u.current],replaces:s.current,tune:yy,instead:T}):T(),z=0,D=.65,j=()=>{b.style.transform=`translate(${z}px, -50%) scale(${D})`,A.update()},I=h.current.checked?1:0,K=et(I,1e3,80,H=>{z=H*h.current.travel,j()}),R=et(I,1e3,80,H=>{for(let ee of x)ee.style.opacity=String(ko(H))}),G=et(0,2e3,80,H=>{D=.65+.25*H,E.style.opacity=String(1-.85*ko(H)),k.style.setProperty("--lg-lift",String(ko(H))),A.setActive(H>.01),j()});m.current={position:K,color:R},K.paint(),R.paint(),G.paint();let N=null,q=!1,ie=()=>!!N||k.disabled,te=C?Tv(H=>G.set(H,!0),ie):y.current=by(k,()=>h.current.travel,ie),we=()=>{K.set(h.current.checked?1:0),R.set(h.current.checked?1:0)},B=H=>{let ee=N;if(N=null,G.set(0),ee&&k.hasPointerCapture(ee.id)&&k.releasePointerCapture(ee.id),H===void 0||H===h.current.checked)return we();h.current.setChecked(H),requestAnimationFrame(we)},le=H=>{if(!H.isPrimary||H.button!==0||k.disabled)return;H.preventDefault(),q=!1;let ee=k.getBoundingClientRect();N={id:H.pointerId,x:H.clientX,y:H.clientY,from:h.current.checked?1:0,moved:!1,at:performance.now(),box:ee,scale:k.offsetWidth&&ee.width?ee.width/k.offsetWidth:1},k.setPointerCapture(H.pointerId),G.set(1)},O=H=>{if(H.pointerId!==N?.id)return;let ee=(H.clientX-N.x)/N.scale,ae=Math.abs(H.clientY-N.y);if(!Bc(N.at,N.moved)&&ae>10&&ae>Math.abs(ee)+4)return q=!0,B();if(!N.moved&&Math.abs(ee)<4)return;N.moved=!0;let L=N.from+ee/h.current.travel,_=L<0?L:L>1?L-1:0;K.set(ko(L)+_/22),R.set(L>.5?1:0)},W=H=>{if(H.pointerId!==N?.id)return;q=!0;let{from:ee,x:ae,moved:L,box:_,scale:U}=N,ve=ee+(H.clientX-ae)/U/h.current.travel,Ce=H.clientY>=_.top-24&&H.clientY<=_.bottom+24;B(L?ve>.5:Ce?!h.current.checked:void 0)},J=H=>{N&&H.cancelable&&Bc(N.at,N.moved)&&H.preventDefault()},oe=()=>{N&&(q=!0,B())},ne=()=>{q?q=!1:k.disabled||h.current.setChecked(!h.current.checked)};return k.addEventListener("pointerdown",le),k.addEventListener("pointermove",O),k.addEventListener("pointerup",W),k.addEventListener("pointercancel",oe),k.addEventListener("lostpointercapture",oe),k.addEventListener("touchmove",J,{passive:!1}),k.addEventListener("click",ne),()=>{m.current=null,y.current=null,te(),[K,R,G].forEach(H=>H.stop()),A.destroy(),k.removeEventListener("pointerdown",le),k.removeEventListener("pointermove",O),k.removeEventListener("pointerup",W),k.removeEventListener("pointercancel",oe),k.removeEventListener("lostpointercapture",oe),k.removeEventListener("touchmove",J),k.removeEventListener("click",ne)}},[]),(0,M.useEffect)(()=>{i.disabled||y.current?.retry()},[i.disabled]),(0,P.jsxs)("button",{ref:a,type:"button",role:"switch","aria-checked":w,className:Pe("lg-switch",l),...i,children:[(0,P.jsx)("span",{ref:s,className:"lg-switch-bed","aria-hidden":!0,children:(0,P.jsx)("span",{ref:c,className:"lg-switch-track",children:(0,P.jsx)("span",{ref:u,className:"lg-switch-fill"})})}),(0,P.jsx)("span",{ref:f,className:"lg-switch-bed lg-switch-inset","aria-hidden":!0,children:(0,P.jsx)("span",{className:"lg-switch-track",children:(0,P.jsx)("span",{ref:d,className:"lg-switch-fill"})})}),(0,P.jsx)("span",{ref:g,className:"lg-switch-thumb","aria-hidden":!0,children:(0,P.jsx)("span",{ref:v,className:"lg-thumb-face"})})]})});nv(rv);var xy="umbrellalib-tile-refraction",wy="http://www.w3.org/2000/svg";function In(e,t){let n=document.createElementNS(wy,e);for(let[r,l]of Object.entries(t))n.setAttribute(r,l);return n}function ky(e,t){let l=new Uint8ClampedArray(e*t*4);for(let i=0;i<t;i++)for(let o=0;o<e;o++){let a=o+.5-e/2,s=i+.5-t/2,c=Math.abs(a)-e/2+12,f=Math.abs(s)-t/2+12,u=c>0&&f>0?Math.hypot(c,f):0,d=12-(u||Math.max(c,f)),g=d>=0&&d<11?(1-d/11)**2:0,v=Math.sign(a)*(u?c/u:+(c>f)),w=Math.sign(s)*(u?f/u:+(f>=c)),S=(i*e+o)*4;l[S]=128-127*g*v,l[S+1]=128-127*g*w,l[S+3]=255}return l}function Ey(){let e=document.createElement("canvas");e.width=160,e.height=240;let t=e.getContext("2d");if(!t)return!1;let n=t.createImageData(160,240);n.data.set(ky(160,240)),t.putImageData(n,0,0);let r={x:0,y:0,width:1,height:1},l=In("filter",{...r,id:xy,filterUnits:"objectBoundingBox",primitiveUnits:"objectBoundingBox","color-interpolation-filters":"sRGB"});l.append(In("feImage",{...r,href:e.toDataURL(),preserveAspectRatio:"none",result:"bezel"}));let i=[.15,.091,.039];["r","g","b"].forEach((s,c)=>{let f=Array(20).fill(0);f[c*6]=f[18]=1,l.append(In("feDisplacementMap",{in:"SourceGraphic",in2:"bezel",scale:i[c],xChannelSelector:"R",yChannelSelector:"G",result:`${s}-bent`}),In("feColorMatrix",{in:`${s}-bent`,type:"matrix",values:f.join(" "),result:s}))}),l.append(In("feBlend",{in:"r",in2:"g",mode:"screen",result:"rg"}),In("feBlend",{in:"rg",in2:"b",mode:"screen"}));let a=In("svg",{width:0,height:0,"aria-hidden":"true",style:"position:absolute"});return a.append(l),document.body.append(a),!0}function yh(e){let t,n,r=()=>{t?.removeAttribute("data-cover-refraction"),t=null},l=o=>{let a=o.target.closest?.(".library-content .cover-launch, .discovery-card .card-link");if(!a||a===t||(r(),!document.documentElement.hasAttribute("data-workspace-material")||a.disabled))return;let s=a.querySelector(".cover img.art, .cover img.icon-main");!s?.complete||!s.naturalWidth||(n??=Ey(),n&&(t=a,t.setAttribute("data-cover-refraction","")))},i=o=>{t&&!t.contains(o.relatedTarget)&&r()};e.addEventListener("pointerover",l),e.addEventListener("pointerout",i),e.addEventListener("focusin",l),e.addEventListener("focusout",i),new MutationObserver(()=>{t&&!t.isConnected&&r()}).observe(e,{childList:!0,subtree:!0}),new MutationObserver(()=>{t&&!document.documentElement.hasAttribute("data-workspace-material")&&r()}).observe(document.documentElement,{attributes:!0,attributeFilter:["data-workspace-material"]})}var Dn=document.querySelector(".bar"),Mr=document.documentElement,cu=[...Dn.querySelectorAll(".bar-actions .btn:not(#scanBtn)")],ru=[...Dn.querySelectorAll("input[type=search]")],lu=Dn.querySelector("#scanBtn"),bh=Dn.querySelector("#progress"),Sy=Dn.querySelector("#status"),My=document.getElementById("workspace-ui"),iu=cu.map(e=>({value:e.id,label:e.textContent})),jo=new Map,ou=new Set,xh=matchMedia("(prefers-reduced-transparency: reduce), (forced-colors: active)"),Bo,au,nu=!1;function Uo(e){cu.find(t=>t.id===e)?.click()}function uu(){let e=ru.find(n=>!n.hidden)??ru[0],t={page:cu.find(n=>n.getAttribute("aria-current")==="page")?.id??iu[0].value,field:e.id,label:e.getAttribute("aria-label"),placeholder:e.placeholder,query:e.value,scanLabel:lu.textContent,scanning:lu.disabled,progress:bh.hidden?null:Number(bh.getAttribute("aria-valuenow")),status:Sy.textContent,glass:Mr.dataset.workspaceGlass==="on"&&!xh.matches};if(Mr.toggleAttribute("data-workspace-material",t.glass),!Bo||Object.keys(t).some(n=>t[n]!==Bo[n])){Bo=t;for(let n of ou)n()}document.body.dataset.theme=Mr.dataset.theme==="light"?"light":"dark"}function Wo(){nu||(nu=!0,queueMicrotask(()=>{nu=!1,uu()}))}var wh=e=>(ou.add(e),()=>ou.delete(e)),kh=()=>Bo;function Cy(){let e=(0,fe.useSyncExternalStore)(wh,kh),t=l=>{let i=ru.find(o=>o.id===e.field);i.value=l,i.dispatchEvent(new Event("input",{bubbles:!0})),(0,su.flushSync)(uu)},n=e.glass?Jc:"button",r={ref:l=>{au=l},autoComplete:"off","aria-label":e.label,"aria-keyshortcuts":"Control+F",placeholder:e.placeholder,value:e.query};return fe.default.createElement("header",{className:"workspace-header"},fe.default.createElement("a",{className:"workspace-brand",href:"#/","aria-label":"UmbrellaLib library",onClick:l=>{l.preventDefault(),Uo("libraryBtn")}},fe.default.createElement("img",{src:"assets/umbrella-icon.png",alt:"",width:"27",height:"27"}),fe.default.createElement("span",null,"UmbrellaLib")),fe.default.createElement("nav",{className:"workspace-navigation","aria-label":"Main navigation"},e.glass?fe.default.createElement(mh,{className:"workspace-nav-material",size:"lg",items:iu,value:e.page,"aria-label":"Main navigation",onValueChange:l=>{l!==e.page&&Uo(l)},onClick:l=>{l.target.closest('[role="radio"][aria-checked="true"]')&&Uo(e.page)}}):iu.map(({value:l,label:i})=>fe.default.createElement("button",{type:"button",key:l,"aria-current":e.page===l?"page":void 0,onClick:()=>Uo(l)},i))),fe.default.createElement("div",{className:"workspace-tools"},e.glass?fe.default.createElement(ph,{key:e.field,className:"workspace-search",size:"md",...r,onValueChange:t}):fe.default.createElement("div",{className:"workspace-search"},fe.default.createElement("input",{key:e.field,type:"search",...r,onChange:l=>t(l.currentTarget.value)})),fe.default.createElement("div",{className:"workspace-activity"},fe.default.createElement("span",{role:"status",className:e.scanning?"workspace-status is-scanning":"workspace-status"},e.scanning?e.status:""),fe.default.createElement(n,{type:"button",...e.glass&&{variant:"glass",size:"md",loading:e.scanning},className:"workspace-scan",disabled:e.scanning,title:e.scanning?e.status:void 0,onClick:()=>lu.click()},e.scanLabel))),e.progress!==null&&fe.default.createElement(gh,{className:"workspace-progress","aria-label":"Game library scan progress",value:e.progress,max:100}))}function Ly(){let{glass:e}=(0,fe.useSyncExternalStore)(wh,kh);return e?fe.default.createElement(uh,{variant:"clear",className:"poster-launch-glass","aria-hidden":"true"}):null}function Ny({label:e,description:t,checked:n,onChange:r}){let[l,i]=fe.default.useState(n);return fe.default.createElement(vh,{checked:l,"aria-label":e,"aria-description":t,onCheckedChange:o=>{i(o),r(o)}})}uu();var Ty=(0,Ho.createRoot)(My);Mr.setAttribute("data-glisse-ui","");try{(0,su.flushSync)(()=>Ty.render(fe.default.createElement(Cy,null)))}catch(e){throw Mr.removeAttribute("data-glisse-ui"),e}Dn.hidden=!0;yh(document.getElementById("view"));new MutationObserver(Wo).observe(Dn,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["aria-current","aria-valuenow","disabled","hidden"]});new MutationObserver(Wo).observe(Mr,{attributes:!0,attributeFilter:["data-theme","data-workspace-glass"]});xh.addEventListener("change",Wo);new MutationObserver(()=>{for(let[e,t]of jo)e.isConnected||(jo.delete(e),t.unmount())}).observe(document.getElementById("view"),{childList:!0,subtree:!0});window.umbrellaGlisse={refresh:Wo,focusSearch:()=>au?(au.focus(),!0):!1,mountPosterGlass(e){let t=(0,Ho.createRoot)(e);jo.set(e,t),t.render(fe.default.createElement(Ly,null))},appearanceSwitch(e){let t=document.createElement("span");t.className="workspace-switch";let n=(0,Ho.createRoot)(t);return jo.set(t,n),n.render(fe.default.createElement(Ny,{...e})),t}};})();
/*! For license information please see workspace.js.LEGAL.txt */

} catch (error) { console.error('Glass UI:', error); }
'use strict';
const $ = (s) => document.querySelector(s);
const view = $('#view');

/* ---------- Diagnostics ----------------------------------------------------
   Frontend capture for the diagnostics log (diagnostics.log in the profile
   directory, owned by the backend). diagLog() forwards one line per event
   through the diagnostics:log bridge action, fire-and-forget, and can never
   throw or block the UI: when the bridge method is absent (an older
   preload) it silently does nothing. Image errors are deduplicated per
   game+slot+src within a session, so the virtualized grid re-rendering a
   broken tile cannot flood the log. URLs are logged host+path only, query
   string and fragment stripped; settings values and API keys are never
   logged. NOTE: window.api.* methods are exposed by the app preload (not
   this file); it must expose diagnosticsLog/diagnosticsRead/diagnosticsClear
   mapping to the diagnostics:log/read/clear bridge actions, following the
   same camelCase pattern as applyArtwork -> game:artwork-apply. */
function stripLogUrl(value) {
  try {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const u = new URL(raw, 'file://');
      if (u.protocol === 'file:') return `file://${u.pathname}`;
      return `${u.protocol}//${u.host}${u.pathname}`;
    } catch { return raw.split(/[?#]/)[0].slice(0, 500); }
  } catch { return ''; }
}
const diagSeen = new Set();
function diagLog(level, scope, message) {
  try {
    const text = String(message ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, 1000);
    if (!text) return;
    const api = window.api;
    if (!api || typeof api.diagnosticsLog !== 'function') return;
    const done = api.diagnosticsLog(level, scope, text);
    if (done && typeof done.catch === 'function') done.catch(() => {});
  } catch {}
}
// Bridge call wrapper: logs the method name + error message only (never
// args, which can carry a key or a path) when a bridge call rejects, then
// rethrows so the caller still sees the failure. There is no single invoke
// helper in this file (every call site uses window.api.* directly), so this
// wrapper is used at the failure-prone sites (artwork search/apply,
// diagnostics UI) rather than rewriting all call sites.
async function safeApi(method, ...args) {
  try {
    return await window.api[method](...args);
  } catch (error) {
    diagLog('ERROR', 'frontend', `bridge-error method=${method} error=${String(error?.message || error).replace(/[\r\n]+/g, ' ').slice(0, 300)}`);
    throw error;
  }
}
function logImgError(game, slot, src) {
  try {
    const key = `${game?.id || ''}|${slot}|${stripLogUrl(src)}`;
    if (diagSeen.has(key)) return;
    diagSeen.add(key);
    diagLog('ERROR', 'frontend', `img-error game=${game?.id || ''} name=${String(game?.name || '').replace(/\s+/g, ' ').slice(0, 80)} slot=${slot} src=${stripLogUrl(src)}`);
  } catch {}
}
function installDiagnosticsCapture() {
  if (installDiagnosticsCapture.done) return;
  installDiagnosticsCapture.done = true;
  try {
    const formatArg = (arg) => {
      if (typeof arg === 'string') return arg;
      if (arg instanceof Error) return arg.message || String(arg);
      try { return JSON.stringify(arg) ?? String(arg); } catch { return String(arg); }
    };
    const origError = console.error.bind(console);
    const origWarn = console.warn.bind(console);
    console.error = (...args) => { try { origError(...args); } catch {} diagLog('ERROR', 'frontend', `console-error ${args.map(formatArg).join(' ').slice(0, 800)}`); };
    console.warn = (...args) => { try { origWarn(...args); } catch {} diagLog('WARN', 'frontend', `console-warn ${args.map(formatArg).join(' ').slice(0, 800)}`); };
    window.addEventListener('error', (event) => {
      diagLog('ERROR', 'frontend', `window-error message=${String(event?.message || '').slice(0, 300)} source=${stripLogUrl(event?.filename || '')} line=${event?.lineno || ''} col=${event?.colno || ''}`);
    });
    window.addEventListener('unhandledrejection', (event) => {
      const reason = event?.reason;
      diagLog('ERROR', 'frontend', `unhandledrejection reason=${String(reason?.message || reason || '').slice(0, 300)}`);
    });
  } catch {}
}
installDiagnosticsCapture();
const THEME_PRESETS = [
  ['umbrella', 'Umbrella Blue', '#172331'], ['midnight', 'Midnight Blue', '#171f2b'],
  ['forest', 'Forest Green', '#1b211d'], ['warm', 'Warm Charcoal', '#211e1b'], ['light', 'Soft Light', '#ffffff'],
];
const ACCENT_PRESETS = [
  ['umbrella-blue', 'Umbrella Blue', '#58c4ff'], ['violet', 'Violet', '#b69aff'],
  ['mint', 'Mint', '#61d6b5'], ['coral', 'Coral', '#ff897a'], ['gold', 'Gold', '#f2bd65'], ['ice', 'Ice Blue', '#7baeff'],
];
const CUSTOM_DEFAULTS = Object.freeze({
  theme: 'umbrella', themeColor: '#438bd0', accent: '#58c4ff', accentMode: 'umbrella-blue', density: 'comfortable', cardWidth: 150,
  textScale: 100, cardRadius: 10, sidebarWidth: 212, font: 'system', showCounts: true,
  showSort: true, showGameSource: true, showHiddenToggle: true, animations: true, visibleOnlyCounts: false,
  liquidGlass: false, glassMode: 'default', glassBlur: 10,
  visibleFilters: { All:true, Favorites:true, Steam:true, Epic:true, GOG:true, EA:true, Ubisoft:true, Cemu:true, Dolphin:true, Shortcut:true, Manual:true, Xbox:true, 'No art':true },
});
const GLASS_MODES = {
  default: { blur: 10, opacity: '24%', saturate: '1.6' },
  subtle: { blur: 4, opacity: '16%', saturate: '1.3' },
  frosted: { blur: 20, opacity: '40%', saturate: '1.7' },
  custom: { blur: 10, opacity: '26%', saturate: '1.5' },
};
const CUSTOM_STORAGE_KEY = 'umbrellalib.customization.v1';
const SIDEBAR_STORAGE_KEY = 'umbrellalib.sidebars.v1';
const PRIMARY_LAUNCHERS = new Set(['Steam', 'Epic', 'GOG', 'Xbox']);
const SIDEBAR_DEFAULTS = (() => { try { const saved = JSON.parse(localStorage.getItem(SIDEBAR_STORAGE_KEY) || '{}'); return saved && typeof saved === 'object' ? saved : {}; } catch { return {}; } })();
const READER_SCALE_KEY = 'umbrellalib.readerScale.v1';
const loadReaderScale = () => { try { const value = Number(localStorage.getItem(READER_SCALE_KEY)); return Number.isFinite(value) ? Math.min(140, Math.max(80, value)) : 100; } catch { return 100; } };
function setReaderScale(value) {
  state.news.readerScale = Math.min(140, Math.max(80, value));
  try { localStorage.setItem(READER_SCALE_KEY, String(state.news.readerScale)); } catch {}
  renderLibrary();
}
const defaultCustomization = () => ({ ...CUSTOM_DEFAULTS, visibleFilters: { ...CUSTOM_DEFAULTS.visibleFilters } });
// Library sidebar opens collapsed by default (fresh profile or no saved
// preference); an explicitly saved expanded preference (libraryCollapsed:
// false, written when the user expands it) is still respected on startup.
const state = { games: [], settingsLoaded: false, query: '', launcher: 'All', scanning: false, lastScanCount: null,
  showSettings: false, showCustomization: false, showSearch: false, showNews: false, settingsPanel: 'library', librarySidebarCollapsed: SIDEBAR_DEFAULTS.libraryCollapsed !== false, discoverySidebarCollapsed: SIDEBAR_DEFAULTS.discoveryCollapsed === true, search: { query: '', results: [], errors: [], config: null, discoveryMetadata: {}, loading: false, weekly: null, weeklyLoading: false, weeklyRequested: false, weeklyError: '', timer: null, sequence: 0, priceRange: 'any', sortBy: 'relevance', dealsOnly: false, hideOwned: false }, news: { items: [], visibleCount: 30, loading: false, loaded: false, loadedAt: 0, failedAt: 0, signature: '', query: '', timer: null, fetchedAt: null, warning: '', error: '', promise: null, requestId: 0, progressRequestId: 0, checkedGames: 0, totalGames: 0, activeArticle: null, returnScrollTop: 0, restoreScrollTop: null, readerScale: loadReaderScale(), readerContent: null, readerLoading: false, readerError: '', readerRequestId: 0 }, showHidden: false, slice: null, focusGameSettings: false,
  customization: defaultCustomization(),
  settings: { cemuExe: '', dolphinExe: '', extraEmuFolders: [], customPlatforms: [], scanAdditionalLaunchers: false, sgdbKey: '', ggDealsKey: '', autoStart: false, showGamePassBadges: false, sortBy: 'name', sources: {} }, cacheInfo: null,
  tagFilter: '', lastScanReport: null, scanErrors: [], lastMurkyEventId: null,
  gamePassTitles: [], gamePassKeys: new Set(), gamePassUpdatedAt: null, gamePassStatus: 'Off', gamePassCatalogReady: false };

/* ---------- Reactive glass lighting --------------------------------------
   Every glass surface gets a light source that tracks the pointer. Values
   are written directly to the hovered element, so the highlight is computed
   in real time and does not rely on decorative looping animations.        */
const GLASS_SURFACE_SELECTOR = [
  '.bar', '.library-sidebar', '.discovery-sidebar', '.panel', '.settings-detail', '.settings-nav',
  '.settings-group', '.settings-guide', '.settings-category', '.settings-actions',
  '.platform-card', '.price-panel', '.discovery-refinements', '.no-discovery-matches',
  '.facts', '.empty', '.customize', '.detail-panel', '.detail > div',
  '.artwork-choice', '.discovery-card',
  '.news-card', '.scan-report-row', '.scan-report-errors', 'dialog',
  '.artwork-finder-dialog', '.scan-report-dialog', '.update-dialog',
  '.filter-chip', '.platform-tile',
  'button:not(.cover-launch)', '.btn', 'input:not([type="range"]):not([type="checkbox"]):not([type="color"])',
  'select', '.field', '.search', '.sort-select', '.discovery-select', '.discovery-input',
  '.custom-select', '.switch-track', '.notice',
].join(',');

function markGlassSurfaces(root = document) {
  const nodes = root.matches?.(GLASS_SURFACE_SELECTOR) ? [root] : [];
  for (const node of root.querySelectorAll?.(GLASS_SURFACE_SELECTOR) || []) nodes.push(node);
  for (const node of nodes) if (!node.classList.contains('glass-surface')) node.classList.add('glass-surface');
}
markGlassSurfaces();
if ('MutationObserver' in window) {
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        markGlassSurfaces(node);
      }
    }
  }).observe(document.body, { childList: true, subtree: true });
}

let activeGlassSurface = null;
let glassFrame = 0;
let lastPointer = { x: 0, y: 0 };
function updateGlassLight() {
  glassFrame = 0;
  const target = document.elementFromPoint(lastPointer.x, lastPointer.y);
  const surface = target?.closest?.('.glass-surface') || null;
  if (surface !== activeGlassSurface) {
    if (activeGlassSurface) {
      activeGlassSurface.style.setProperty('--glass-hover', '0');
      activeGlassSurface.style.setProperty('--glass-press', '0');
      activeGlassSurface.removeAttribute('data-glass-lit');
      activeGlassSurface.removeAttribute('data-glass-press');
    }
    activeGlassSurface = surface;
    if (surface) {
      surface.style.setProperty('--glass-hover', '1');
      surface.setAttribute('data-glass-lit', '1');
    }
  }
  if (!surface) return;
  const rect = surface.getBoundingClientRect();
  surface.style.setProperty('--gx', `${Math.round(lastPointer.x - rect.left)}px`);
  surface.style.setProperty('--gy', `${Math.round(lastPointer.y - rect.top)}px`);
  const rx = (lastPointer.x - rect.left) / Math.max(rect.width, 1);
  const ry = (lastPointer.y - rect.top) / Math.max(rect.height, 1);
  surface.style.setProperty('--glass-rx', rx.toFixed(3));
  surface.style.setProperty('--glass-ry', ry.toFixed(3));
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const angle = Math.atan2(lastPointer.y - centerY, lastPointer.x - centerX) * 180 / Math.PI + 90;
  surface.style.setProperty('--glass-angle', `${Math.round(angle)}deg`);
}
document.addEventListener('pointermove', (event) => {
  if (document.documentElement.dataset.glass !== 'on') return;
  lastPointer = { x: event.clientX, y: event.clientY };
  if (!glassFrame) glassFrame = requestAnimationFrame(updateGlassLight);
}, { passive: true });
document.addEventListener('pointerdown', () => {
  if (activeGlassSurface) {
    activeGlassSurface.style.setProperty('--glass-press', '1');
    activeGlassSurface.setAttribute('data-glass-press', '1');
  }
}, { passive: true });
document.addEventListener('pointerup', () => {
  if (activeGlassSurface) {
    activeGlassSurface.style.setProperty('--glass-press', '0');
    activeGlassSurface.removeAttribute('data-glass-press');
  }
}, { passive: true });
document.addEventListener('pointercancel', () => {
  if (activeGlassSurface) {
    activeGlassSurface.style.setProperty('--glass-press', '0');
    activeGlassSurface.removeAttribute('data-glass-press');
  }
}, { passive: true });
document.addEventListener('pointerleave', () => {
  if (activeGlassSurface) {
    activeGlassSurface.style.setProperty('--glass-hover', '0');
    activeGlassSurface.removeAttribute('data-glass-lit');
  }
  activeGlassSurface = null;
});

function saveSidebarPreferences() {
  try { localStorage.setItem(SIDEBAR_STORAGE_KEY, JSON.stringify({ libraryCollapsed: state.librarySidebarCollapsed, discoveryCollapsed: state.discoverySidebarCollapsed })); } catch { showNotice('Sidebar preference could not be saved on this device.', 'warning'); }
}
function sidebarToggleButton(collapsed, section, onToggle) {
  return h('button', { class: 'sidebar-toggle', type: 'button', 'aria-expanded': String(!collapsed),
    'aria-label': `${collapsed ? 'Expand' : 'Collapse'} ${section} sidebar`, 'data-sidebar-tooltip': `${collapsed ? 'Expand' : 'Collapse'} ${section} sidebar`,
    onclick: onToggle }, h('span', { class: `sidebar-toggle-icon${collapsed ? ' is-collapsed' : ''}`, 'aria-hidden': 'true' }),
    h('span', { class: 'sidebar-toggle-label' }, collapsed ? 'Filters' : 'Collapse filters'));
}
function sidebarIcon(name) {
  return h('span', { class: `sidebar-icon sidebar-icon-${name}`, 'aria-hidden': 'true' });
}
function platformTile(name) {
  const normalized = String(name || 'Platform').trim();
  const slug = normalized.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'custom';
  const monograms = { Steam:'S', Epic:'E', GOG:'G', EA:'EA', Ubisoft:'U', Cemu:'C', Dolphin:'D', Manual:'M' };
  const builtInPlatforms = new Set(['Steam', 'Epic', 'GOG', 'EA', 'Ubisoft', 'Cemu', 'Dolphin', 'Manual', 'Shortcut', 'Xbox', 'Other']);
  let mark;
  if (['Steam', 'Epic', 'GOG'].includes(normalized)) mark = h('img', { class: 'platform-launcher-icon', src: `assets/launcher-icons/${normalized.toLowerCase()}.png`, alt: '', 'aria-hidden': 'true', draggable: 'false' });
  else if (normalized === 'Xbox') mark = h('span', { class: 'platform-mark platform-mark-xbox', 'aria-hidden': 'true' });
  else if (normalized === 'Shortcut') mark = h('span', { class: 'platform-mark platform-mark-shortcut', 'aria-hidden': 'true' });
  else if (normalized === 'Other') mark = h('span', { class: 'platform-mark platform-mark-controller', 'aria-hidden': 'true' });
  else mark = h('span', { class: 'platform-monogram', 'aria-hidden': 'true' }, monograms[normalized] || normalized.split(/[\s._-]+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase());
  return h('span', { class: `platform-tile platform-${slug}${builtInPlatforms.has(normalized) ? '' : ' platform-custom'}`, 'aria-hidden': 'true' }, mark);
}
function setupSidebarTooltip() {
  if (document.querySelector('.sidebar-tooltip')) return;
  const tooltip = h('div', { id: 'sidebar-tooltip', class: 'sidebar-tooltip', role: 'tooltip', 'aria-hidden': 'true' });
  document.body.append(tooltip);
  let target = null;
  const hide = () => {
    target?.removeAttribute('aria-describedby');
    target = null;
    tooltip.setAttribute('aria-hidden', 'true');
    tooltip.classList.remove('is-visible');
  };
  const show = (node) => {
    const rail = node.closest('.library-layout.sidebar-collapsed, .discovery-page.sidebar-collapsed');
    if (!rail || window.matchMedia('(max-width: 850px)').matches) return hide();
    const label = node.getAttribute('data-sidebar-tooltip');
    if (!label) return hide();
    if (target && target !== node) target.removeAttribute('aria-describedby');
    target = node;
    tooltip.textContent = label;
    tooltip.setAttribute('aria-hidden', 'false');
    node.setAttribute('aria-describedby', tooltip.id);
    tooltip.classList.add('is-visible');
    const rect = node.getBoundingClientRect();
    const box = tooltip.getBoundingClientRect();
    const left = Math.min(window.innerWidth - box.width - 8, rect.right + 9);
    const top = Math.max(8, Math.min(window.innerHeight - box.height - 8, rect.top + (rect.height - box.height) / 2));
    tooltip.style.left = `${Math.max(8, left)}px`;
    tooltip.style.top = `${top}px`;
  };
  document.addEventListener('pointerover', (event) => { const node = event.target.closest?.('[data-sidebar-tooltip]'); if (node) show(node); });
  document.addEventListener('pointerout', (event) => { if (target && !target.contains(event.relatedTarget)) hide(); });
  document.addEventListener('focusin', (event) => { const node = event.target.closest?.('[data-sidebar-tooltip]'); if (node) show(node); });
  document.addEventListener('focusout', (event) => { if (target && !target.contains(event.relatedTarget)) hide(); });
  window.addEventListener('resize', hide, { passive: true });
  const viewRoot = document.querySelector('#view');
  viewRoot?.addEventListener('scroll', hide, { passive: true });
  if (viewRoot && window.MutationObserver) new MutationObserver(() => {
    if (target && (!target.isConnected || !target.closest('.library-layout.sidebar-collapsed, .discovery-page.sidebar-collapsed'))) hide();
  }).observe(viewRoot, { attributes: true, subtree: true, attributeFilter: ['class'] });
}

setupSidebarTooltip();

let murkyAudioContext = null;
let murkyAudioGain = null;
let murkyEventTimer = null;
let murkyShakeTimer = null;
function primeMurkyAudio() {
  if (murkyAudioContext || !(window.AudioContext || window.webkitAudioContext)) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    murkyAudioContext = new AudioContextClass();
    murkyAudioContext.resume().catch(() => {});
  } catch { murkyAudioContext = null; }
}
function playMurkySound() {
  primeMurkyAudio();
  const ctx = murkyAudioContext;
  if (!ctx) return false;
  ctx.resume().catch(() => {});
  const now = ctx.currentTime;
  if (murkyAudioGain) {
    try { murkyAudioGain.gain.cancelScheduledValues(now); murkyAudioGain.gain.setTargetAtTime(0, now, .025); } catch {}
  }
  const master = ctx.createGain();
  master.gain.setValueAtTime(.0001, now);
  master.gain.exponentialRampToValueAtTime(.24, now + .055);
  master.gain.setValueAtTime(.24, now + 2.8);
  master.gain.exponentialRampToValueAtTime(.0001, now + 4.1);
  master.connect(ctx.destination); murkyAudioGain = master;
  const tone = (type, start, end, delay, duration, volume, filterType = null, frequency = 900) => {
    const oscillator = ctx.createOscillator(), gain = ctx.createGain();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(start, now + delay);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, end), now + delay + duration);
    gain.gain.setValueAtTime(.0001, now + delay);
    gain.gain.exponentialRampToValueAtTime(volume, now + delay + .02);
    gain.gain.exponentialRampToValueAtTime(.0001, now + delay + duration);
    if (filterType) { const filter = ctx.createBiquadFilter(); filter.type = filterType; filter.frequency.value = frequency; oscillator.connect(filter); filter.connect(gain); }
    else oscillator.connect(gain);
    gain.connect(master); oscillator.start(now + delay); oscillator.stop(now + delay + duration + .03);
  };
  tone('sine', 78, 34, 0, 1.05, .8, 'lowpass', 180);
  tone('sawtooth', 180, 43, .025, 1.6, .27, 'lowpass', 320);
  tone('sawtooth', 1350, 320, .055, 1.55, .18, 'bandpass', 1500);
  tone('triangle', 1800, 650, .09, 1.05, .13, 'bandpass', 2200);
  tone('triangle', 920, 240, .1, 1.25, .19, 'bandpass', 1200);
  tone('sine', 520, 270, .7, 2.5, .12, 'bandpass', 820);
  for (let i = 0; i < 5; i++) tone('sine', 390 + (i % 2) * 110, 145, .36 + i * .43, .24, .13, 'bandpass', 680);
  const frames = Math.floor(ctx.sampleRate * 1.35);
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate), data = buffer.getChannelData(0);
  for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 1.5;
  const noise = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), noiseGain = ctx.createGain();
  noise.buffer = buffer; filter.type = 'bandpass'; filter.frequency.setValueAtTime(1450, now); filter.frequency.exponentialRampToValueAtTime(210, now + 1.35); filter.Q.value = .65;
  noiseGain.gain.setValueAtTime(.0001, now); noiseGain.gain.exponentialRampToValueAtTime(.3, now + .035); noiseGain.gain.exponentialRampToValueAtTime(.0001, now + 1.35);
  noise.connect(filter); filter.connect(noiseGain); noiseGain.connect(master); noise.start(now); noise.stop(now + 1.4);
  return true;
}
function stopMurkyEvent() {
  clearTimeout(murkyEventTimer); murkyEventTimer = null;
  clearTimeout(murkyShakeTimer); murkyShakeTimer = null;
  document.querySelector('.murky-event')?.remove();
  document.body.classList.remove('murky-shaking');
  if (murkyAudioContext && murkyAudioGain) {
    try { murkyAudioGain.gain.cancelScheduledValues(murkyAudioContext.currentTime); murkyAudioGain.gain.setTargetAtTime(0, murkyAudioContext.currentTime, .03); } catch {}
  }
}
document.addEventListener('click', (event) => {
  const link = event.target.closest?.('a.card-link[href^="#/game/"]');
  if (!link) return;
  const href = link.getAttribute('href') || '';
  const match = /^#\/game\/(.+)$/.exec(href);
  if (!match) return;
  let id; try { id = decodeURIComponent(match[1]); } catch { return; }
  const libraryMatch = state.games.some((game) => game.id === id && normalizeTitle(game.name) === 'murky divers');
  if (libraryMatch) primeMurkyAudio();
}, true);

function startMurkyEvent(gameName, routeKey) {
  if (normalizeTitle(gameName) !== 'murky divers' || state.lastMurkyEventId === routeKey) return;
  state.lastMurkyEventId = routeKey;
  stopMurkyEvent();
  const eventLayer = h('section', { class: 'murky-event', 'aria-label': 'Murky Divers depth warning' },
    h('div', { class: 'murky-event-vignette', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-scanlines', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-hud', 'aria-hidden': 'true' },
      h('span', {}, h('i', {}, ''), 'LIVE SIGNAL · DIVE SITE 08'), h('span', {}, 'DEPTH CRITICAL · 03:17')),
    ...Array.from({ length: 20 }, (_, index) => h('i', { class: 'murky-event-ray', 'aria-hidden': 'true', style: `--angle:${index * 18}deg;--ray-delay:${(index % 5) * 72}ms` })),
    ...[[50, 48, 0], [27, 34, 420], [73, 66, 760]].map(([x, y, delay], index) => h('i', { class: `murky-explosion explosion-${index}`, 'aria-hidden': 'true', style: `--blast-x:${x}%;--blast-y:${y}%;--blast-delay:${delay}ms` })),
    h('div', { class: 'murky-event-ripple ripple-one', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-ripple ripple-two', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-ripple ripple-three', 'aria-hidden': 'true' }),
    h('div', { class: 'murky-event-warning-stamp', 'aria-hidden': 'true' }, 'BREACH'),
    ...Array.from({ length: 54 }, (_, index) => h('i', { class: `murky-particle particle-${index % 6}`, style: `--x:${(index * 47 + 8) % 100}%;--wait:${(index % 12) * 58}ms;--drift:${((index * 19) % 190) - 95}px;--size:${4 + (index % 6) * 3}px` })),
    ...Array.from({ length: 34 }, (_, index) => h('b', { class: `murky-bubble bubble-${index % 4}`, style: `--x:${(index * 61 + 3) % 100}%;--wait:${(index % 10) * 100}ms;--drift:${((index * 23) % 140) - 70}px;--size:${12 + (index % 7) * 7}px` })),
    h('div', { class: 'murky-event-center' },
      h('span', { class: 'murky-event-kicker' }, 'UNIDENTIFIED SIGNAL · 03:17 AM'),
      h('img', { class: 'murky-event-icon', src: 'assets/murky-divers-icon.png', alt: 'Murky Divers diver lunging out of the dark' }),
      h('h1', { class: 'murky-event-title' }, 'MURKY DIVERS'),
      h('p', { class: 'murky-event-warning' }, 'SOMETHING IS IN THE WATER'),
      h('p', { class: 'murky-event-live-copy' }, 'THE SIGNAL IS COMING FROM INSIDE THE SUB.'),
      h('div', { class: 'murky-event-controls' },
        h('button', { class: 'btn murky-sound-button', type: 'button', onclick: (e) => { if (playMurkySound()) e.currentTarget.textContent = 'Replay scream'; else e.currentTarget.textContent = 'Sound unavailable'; } }, 'Replay scream'),
        h('button', { class: 'btn primary', type: 'button', onclick: stopMurkyEvent }, 'Skip event'))));
  document.body.append(eventLayer);
  document.body.classList.add('murky-shaking');
  murkyShakeTimer = setTimeout(() => document.body.classList.remove('murky-shaking'), 1320);
  const soundStarted = murkyAudioContext?.state === 'running' && playMurkySound();
  if (!soundStarted) eventLayer.querySelector('.murky-sound-button').textContent = 'Enable scream';
  murkyEventTimer = setTimeout(stopMurkyEvent, 6600);
}

function loadCustomization() {
  try {
    const saved = JSON.parse(localStorage.getItem(CUSTOM_STORAGE_KEY) || '{}');
    const value = { ...CUSTOM_DEFAULTS, ...(saved && typeof saved === 'object' ? saved : {}) };
    const numberInRange = (key, min, max) => {
      const n = Number(value[key]);
      return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : CUSTOM_DEFAULTS[key];
    };
    state.customization = {
      ...value,
      theme: ['dark','umbrella','midnight','forest','warm','light','custom'].includes(value.theme) ? (value.theme === 'dark' ? 'umbrella' : value.theme) : CUSTOM_DEFAULTS.theme,
      themeColor: typeof value.themeColor === 'string' && /^#[\da-f]{6}$/i.test(value.themeColor) ? value.themeColor : CUSTOM_DEFAULTS.themeColor,
      accent: typeof value.accent === 'string' && /^#[\da-f]{6}$/i.test(value.accent) ? value.accent : CUSTOM_DEFAULTS.accent,
      accentMode: ['custom', ...ACCENT_PRESETS.map(([key]) => key)].includes(value.accentMode) ? value.accentMode
        : (ACCENT_PRESETS.find(([, , hex]) => hex.toLowerCase() === String(value.accent || '').toLowerCase())?.[0] || 'custom'),
      density: ['compact','comfortable','spacious'].includes(value.density) ? value.density : CUSTOM_DEFAULTS.density,
      font: ['system','segoe','arial','trebuchet','mono'].includes(value.font) ? value.font : CUSTOM_DEFAULTS.font,
      cardWidth: numberInRange('cardWidth', 120, 240), textScale: numberInRange('textScale', 85, 125),
      cardRadius: numberInRange('cardRadius', 0, 20), sidebarWidth: numberInRange('sidebarWidth', 180, 280),
      showCounts: value.showCounts !== false, showSort: value.showSort !== false,
      showGameSource: value.showGameSource !== false, showHiddenToggle: value.showHiddenToggle !== false,
      animations: value.animations !== false, visibleOnlyCounts: value.visibleOnlyCounts === true,
      liquidGlass: value.liquidGlass === true,
      glassMode: Object.hasOwn(GLASS_MODES, value.glassMode) ? value.glassMode : 'default',
      glassBlur: numberInRange('glassBlur', 0, 40),
      visibleFilters: { ...CUSTOM_DEFAULTS.visibleFilters, ...(value.visibleFilters && typeof value.visibleFilters === 'object' ? value.visibleFilters : {}) },
    };
    if (!Object.values(state.customization.visibleFilters).some(Boolean)) state.customization.visibleFilters.All = true;
  } catch { state.customization = defaultCustomization(); }
  applyCustomization();
}

function applyCustomization() {
  const c = state.customization;
  const root = document.documentElement;
  root.dataset.theme = c.theme;
  for (const property of ['--bg','--panel','--raised','--hover','--line','--text','--muted']) root.style.removeProperty(property);
  if (c.theme === 'custom') {
    const { h: hue, s } = hexToHsl(c.themeColor);
    const saturation = Math.max(12, Math.min(42, s * 0.42));
    const surface = (lightness) => `hsl(${Math.round(hue)}, ${Math.round(saturation)}%, ${lightness}%)`;
    root.style.setProperty('--bg', surface(8));
    root.style.setProperty('--panel', surface(11));
    root.style.setProperty('--raised', surface(15));
    root.style.setProperty('--hover', surface(20));
    root.style.setProperty('--line', surface(25));
    root.style.setProperty('--text', '#e8edf3');
    root.style.setProperty('--muted', '#a3afbd');
  }
  root.dataset.density = c.density;
  root.dataset.font = c.font;
  root.dataset.workspaceGlass = c.liquidGlass ? 'on' : 'off';
  const glass = GLASS_MODES[c.glassMode] || GLASS_MODES.default;
  root.style.setProperty('--glass-blur', `${c.glassBlur}px`);
  root.style.setProperty('--glass-opacity', c.glassMode === 'custom' ? GLASS_MODES.custom.opacity : glass.opacity);
  root.style.setProperty('--glass-saturate', c.glassMode === 'custom' ? GLASS_MODES.custom.saturate : glass.saturate);
  root.style.setProperty('--accent', c.accent);
  root.style.setProperty('--accent-ink', colorInk(c.accent));
  root.style.setProperty('--card-width', `${c.cardWidth}px`);
  root.style.setProperty('--library-sidebar-width', `${c.sidebarWidth}px`);
  const scale = c.textScale / 100;
  root.style.setProperty('--ui-scale', scale);
  document.body.style.fontSize = `${14 * scale}px`;
  root.style.setProperty('--card-title-size', `${20.3 * scale}px`);
  root.style.setProperty('--card-sub-size', `${18.125 * scale}px`);
  root.style.setProperty('--card-sub-font', `${12.5 * scale}px`);
  const gaps = c.density === 'compact' ? [10, 10] : c.density === 'spacious' ? [22, 26] : [16, 18];
  root.style.setProperty('--grid-column-gap', `${gaps[0]}px`);
  root.style.setProperty('--grid-row-gap', `${gaps[1]}px`);
  root.style.setProperty('--card-radius', `${c.cardRadius}px`);
  document.body.classList.toggle('no-animations', !c.animations);
  document.body.classList.toggle('hide-counts', !c.showCounts);
  document.body.classList.toggle('hide-sort', !c.showSort);
  document.body.classList.toggle('hide-game-source', !c.showGameSource);
  document.body.classList.toggle('hide-hidden-toggle', !c.showHiddenToggle);
  if (state.slice) {
    const metrics = gridMetrics(state.slice.list);
    Object.assign(state.slice, metrics, { startRow: undefined, endRow: undefined });
    paintSlice();
  }
}

function colorInk(hex) {
  const value = hex.replace('#', '');
  if (!/^[\da-f]{6}$/i.test(value)) return '#06202e';
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255).map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4);
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) > 0.42 ? '#11131b' : '#ffffff';
}

function hexToHsl(hex) {
  const value = hex.replace('#', '');
  if (!/^[\da-f]{6}$/i.test(value)) return { h: 200, s: 100, l: 67 };
  let [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: s * 100, l: l * 100 };
}

function hslToHex(h, s, l) {
  const huePart = ((h % 360) + 360) % 360 / 60;
  const chroma = (1 - Math.abs(2 * l / 100 - 1)) * s / 100;
  const x = chroma * (1 - Math.abs(huePart % 2 - 1));
  const rgb = huePart < 1 ? [chroma, x, 0] : huePart < 2 ? [x, chroma, 0] : huePart < 3 ? [0, chroma, x] : huePart < 4 ? [0, x, chroma] : huePart < 5 ? [x, 0, chroma] : [chroma, 0, x];
  const m = l / 100 - chroma / 2;
  return `#${rgb.map((n) => Math.round((n + m) * 255).toString(16).padStart(2, '0')).join('')}`;
}

function paintColorWheel(canvas, marker, selected) {
  const size = canvas.width;
  const radius = size / 2 - 1;
  if (!canvas.dataset.drawn) {
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (x + .5 - size / 2) / radius, dy = (y + .5 - size / 2) / radius;
      const distance = Math.hypot(dx, dy);
      if (distance > 1) continue;
      const hueValue = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      const hex = hslToHex(hueValue, distance * 100, 58);
      const offset = (y * size + x) * 4;
      image.data[offset] = parseInt(hex.slice(1, 3), 16);
      image.data[offset + 1] = parseInt(hex.slice(3, 5), 16);
      image.data[offset + 2] = parseInt(hex.slice(5, 7), 16);
      image.data[offset + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    canvas.dataset.drawn = 'true';
  }
  const { h: hueValue, s } = hexToHsl(selected);
  const angle = hueValue * Math.PI / 180;
  marker.style.left = `${size / 2 + Math.cos(angle) * radius * s / 100}px`;
  marker.style.top = `${size / 2 + Math.sin(angle) * radius * s / 100}px`;
  canvas.setAttribute('aria-valuenow', String(Math.round(hueValue)));
  canvas.setAttribute('aria-valuetext', `${selected}, hue ${Math.round(hueValue)} degrees`);
}

function saveCustomization() {
  applyCustomization();
  try { localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(state.customization)); }
  catch { showNotice('Customization changes are active, but could not be saved on this device.', 'warning'); if (!state.scanning) setStatus(`${visibleGameCount()} games`); return false; }
  if (!state.scanning) setStatus(`${visibleGameCount()} games`);
  return true;
}

function visibleGameCount() {
  return state.customization.visibleOnlyCounts ? state.games.filter((game) => !game.hidden).length : state.games.length;
}

function renderCustomizationPage() {
  const c = state.customization;
  const blurOutput = h('output', { class: 'range-value' }, `${c.glassBlur} px`);
  const blurInput = h('input', { class: 'custom-range', type: 'range', min: 0, max: 40, step: 1, value: c.glassBlur,
    oninput: (e) => {
      c.glassBlur = Number(e.target.value);
      c.glassMode = 'custom';
      blurOutput.value = `${c.glassBlur} px`;
      blurOutput.textContent = blurOutput.value;
      saveCustomization();
    } });
  const control = (title, description, input) => h('div', { class: 'custom-control' },
    h('div', { class: 'custom-control-copy' }, h('strong', {}, title), h('small', {}, description)), input);
  const select = (value, items, onChange) => {
    const el = h('select', { class: 'field custom-select', onchange: (e) => { onChange(e.target.value); saveCustomization(); } },
      items.map(([key, label]) => h('option', { value: key }, label)));
    el.value = value;
    return el;
  };
  const range = (value, min, max, step, onChange, suffix = '') => {
    const output = h('output', { class: 'range-value' }, `${value}${suffix}`);
    const input = h('input', { class: 'custom-range', type: 'range', min, max, step, value,
      oninput: (e) => { onChange(Number(e.target.value)); output.value = `${e.target.value}${suffix}`; output.textContent = output.value; saveCustomization(); } });
    return h('div', { class: 'custom-range-wrap' }, input, output);
  };
  const toggle = (key, title, description) => {
    const onChange = value => { c[key] = value; saveCustomization(); };
    if (key === 'liquidGlass' && window.umbrellaGlisse?.appearanceSwitch) {
      return control(title, description, window.umbrellaGlisse.appearanceSwitch({
        label: title, description, checked: c[key], onChange,
      }));
    }
    const input = h('input', { type: 'checkbox', checked: c[key], onchange: (e) => onChange(e.target.checked) });
    return control(title, description, h('label', { class: 'switch' }, input, h('span', { class: 'switch-track' })));
  };
  const makeColorWheel = (selected, label, onChange) => {
    const marker = h('span', { class: 'color-wheel-marker' });
    const input = h('input', { class: 'custom-color', type: 'color', value: selected, 'aria-label': `${label} exact color` });
    const canvas = h('canvas', { class: 'color-wheel', width: 176, height: 176, tabindex: '0', role: 'slider',
      'aria-label': `${label} color wheel`, 'aria-valuemin': '0', 'aria-valuemax': '359' });
    const update = (hex) => { onChange(hex); input.value = hex; paintColorWheel(canvas, marker, hex); saveCustomization(); };
    const choose = (e) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width, scaleY = canvas.height / rect.height;
      const dx = (e.clientX - rect.left) * scaleX - canvas.width / 2;
      const dy = (e.clientY - rect.top) * scaleY - canvas.height / 2;
      const radius = canvas.width / 2 - 1;
      const distance = Math.min(1, Math.hypot(dx, dy) / radius);
      const hueValue = (Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360;
      update(hslToHex(hueValue, distance * 100, 58));
    };
    canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); canvas.setPointerCapture(e.pointerId); choose(e); });
    canvas.addEventListener('pointermove', (e) => { if (e.buttons === 1) choose(e); });
    canvas.addEventListener('keydown', (e) => {
      if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault(); const current = hexToHsl(input.value); const amount = e.shiftKey ? 5 : 2;
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') current.h += amount; else current.h -= amount;
      update(hslToHex(current.h, current.s, 58));
    });
    input.addEventListener('input', (e) => update(e.target.value));
    paintColorWheel(canvas, marker, selected);
    return h('div', { class: 'color-wheel-wrap' }, h('div', { class: 'color-wheel-display' }, canvas, marker), input);
  };
  const themePresets = h('div', { class: 'theme-presets' },
    ...THEME_PRESETS.map(([key, label, sample]) => h('button', { class: `theme-preset${c.theme === key ? ' active' : ''}`, type: 'button', 'aria-pressed': c.theme === key,
      onclick: () => { c.theme = key; saveCustomization(); renderLibrary(); } },
    h('span', { class: 'theme-swatch', style: `--swatch:${sample}` }), label)),
    h('button', { class: `theme-preset${c.theme === 'custom' ? ' active' : ''}`, type: 'button', 'aria-pressed': c.theme === 'custom',
      onclick: () => { c.theme = 'custom'; saveCustomization(); renderLibrary(); } },
    h('span', { class: 'theme-swatch custom-swatch' }), 'Custom…'));
  const accentPresets = h('div', { class: 'accent-presets' },
    ...ACCENT_PRESETS.map(([key, label, hex]) => h('button', { class: `accent-preset${c.accentMode === key ? ' active' : ''}`, type: 'button', 'aria-pressed': c.accentMode === key,
      title: label, onclick: () => { c.accentMode = key; c.accent = hex; saveCustomization(); renderLibrary(); } },
    h('span', { class: 'accent-swatch', style: `--swatch:${hex}` }), label)),
    h('button', { class: `accent-preset custom-accent${c.accentMode === 'custom' ? ' active' : ''}`, type: 'button', 'aria-pressed': c.accentMode === 'custom',
      onclick: () => { c.accentMode = 'custom'; saveCustomization(); renderLibrary(); } },
    h('span', { class: 'accent-swatch custom-swatch' }), 'Custom…'));
  const filterOptions = [['All','All games'],['Favorites','Favorites'],['Steam','Steam'],['Epic','Epic Games'],['GOG','GOG'],['EA','EA app'],['Ubisoft','Ubisoft Connect'],['Xbox','Xbox'],['Cemu','Cemu'],['Dolphin','Dolphin'],['Shortcut','Shortcuts'],['Manual','Manual'],['No art','Missing artwork']];
  for (const platform of state.settings.customPlatforms || []) {
    const name = String(platform.name || '').trim();
    if (name && !filterOptions.some(([key]) => key === name)) filterOptions.push([name, name]);
  }
  const filterToggles = h('div', { class: 'filter-options' }, filterOptions.map(([key, title]) => h('label', { class: 'filter-option' },
    h('input', { type: 'checkbox', checked: c.visibleFilters[key] !== false, onchange: (e) => {
      c.visibleFilters[key] = e.target.checked;
      let enabled = filterOptions.filter(([filter]) => c.visibleFilters[filter] !== false).map(([filter]) => filter);
      if (!enabled.length) { c.visibleFilters.All = true; enabled = ['All']; }
      if (!enabled.includes(state.launcher)) state.launcher = enabled[0];
      saveCustomization();
    } }), h('span', {}, title))));
  return h('section', { class: 'settings customization-page' },
    h('button', { class: 'back settings-back', onclick: () => { state.showCustomization = false; renderLibrary(); } }, '‹ Back to Settings'),
    h('div', { class: 'customization-title' }, h('div', {}, h('h1', {}, 'Appearance & layout'), h('p', { class: 'note' }, 'Changes apply immediately and stay on this device.')),
      h('button', { class: 'btn reset-custom', onclick: () => {
        // saveCustomization() already warns when the write fails; only
        // claim the reset succeeded when it actually persisted, otherwise
        // the user sees a warning and a success notice for the same click.
        state.customization = defaultCustomization(); const saved = saveCustomization(); renderLibrary(); if (saved) showNotice('Customizations reset to the UmbrellaLib defaults.', 'success');
      } }, 'Reset to defaults')),
    h('div', { class: 'customization-grid' },
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '◐'), h('div', {}, h('h3', {}, 'Colors & mood'), h('p', { class: 'note' }, 'Choose a complete palette, then tune the accent to match.'))),
      control('Main color theme', 'Pick a coordinated set of panel, surface, and text colors.', themePresets),
      c.theme === 'custom' ? control('Custom theme color', 'Choose the hue for a coordinated dark palette.', makeColorWheel(c.themeColor, 'Theme', (hex) => { c.themeColor = hex; })) : null,
      control('Accent color', 'Set the highlight color used on buttons, controls, and active filters.', accentPresets),
      c.accentMode === 'custom' ? control('Custom accent color', 'Pick any exact accent shade from the wheel.', makeColorWheel(c.accent, 'Accent', (hex) => { c.accent = hex; })) : null),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '◍'), h('div', {}, h('h3', {}, 'Liquid glass'), h('p', { class: 'note' }, 'Tinted, rim-lit glass across buttons, fields, panels, and cards. Off by default.'))),
      toggle('liquidGlass', 'Liquid Glass', 'Translucent controls and refractive artwork edges.'),
      control('Glass profile', 'Start from a preset, then fine-tune the blur below.', select(c.glassMode, [['default','Default'],['subtle','Subtle'],['frosted','Frosted'],['custom','Custom']], (v) => {
        c.glassMode = v;
        if (Object.hasOwn(GLASS_MODES, v)) {
          c.glassBlur = GLASS_MODES[v].blur;
          blurInput.value = c.glassBlur;
          blurOutput.value = `${c.glassBlur} px`;
          blurOutput.textContent = blurOutput.value;
        }
      })),
      control('Blur strength', 'How much the content behind each glass surface is softened.', h('div', { class: 'custom-range-wrap' }, blurInput, blurOutput))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '▦'), h('div', {}, h('h3', {}, 'Library layout'), h('p', { class: 'note' }, 'Shape the game grid and how much fits on screen.'))),
      control('Game tile width', 'Smaller tiles show more games; larger tiles give covers more room.', range(c.cardWidth, 120, 240, 10, (v) => { c.cardWidth = v; }, ' px')),
      control('Sidebar width', 'Adjust the space used by your library and platform filters.', range(c.sidebarWidth, 180, 280, 10, (v) => { c.sidebarWidth = v; }, ' px')),
      control('Interface spacing', 'Choose a tighter or roomier library grid.', select(c.density, [['compact','Compact'],['comfortable','Comfortable'],['spacious','Spacious']], (v) => { c.density = v; })),
      control('Cover corner roundness', 'Adjust the shape of game covers.', range(c.cardRadius, 0, 20, 1, (v) => { c.cardRadius = v; }, ' px'))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, 'Aa'), h('div', {}, h('h3', {}, 'Type & readability'), h('p', { class: 'note' }, 'Set the interface text to a size and style you like.'))),
      control('Interface scale', 'Scale the interface without changing your system display settings.', range(c.textScale, 85, 125, 5, (v) => { c.textScale = v; }, '%')),
      control('Font style', 'Choose a familiar system font or a clean modern look.', select(c.font, [['system','System default'],['segoe','Segoe UI'],['arial','Arial'],['trebuchet','Trebuchet'],['mono','Monospace']], (v) => { c.font = v; }))),
    h('section', { class: 'settings-group custom-section' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '☷'), h('div', {}, h('h3', {}, 'Library details'), h('p', { class: 'note' }, 'Choose which extra information and controls stay visible.'))),
      toggle('showCounts', 'Show item counts', 'Show the number of games beside filters and the collection total.'),
      toggle('visibleOnlyCounts', 'Exclude hidden games from counts', 'Counts include only games that are not hidden.'),
      toggle('showSort', 'Show sorting options', 'Keep the sort control beside the collection.'),
      toggle('showGameSource', 'Show platform labels', 'Show where each game comes from below its cover.'),
      toggle('showHiddenToggle', 'Show “Show hidden” control', 'Keep the library filter for games you have hidden.'),
      toggle('animations', 'Use interface animations', 'Enable small transitions and the scan progress shimmer.')),
    h('section', { class: 'settings-group custom-section custom-section-wide' }, h('div', { class: 'custom-section-title' }, h('span', { class: 'custom-section-icon' }, '☰'), h('div', {}, h('h3', {}, 'Library filters'), h('p', { class: 'note' }, 'Choose which collections and platforms appear in the sidebar.'))), filterToggles)),
    h('div', { class: 'custom-footer' }, h('p', { class: 'note' }, 'Your library, games, and launcher settings are not changed by personalization.'), h('button', { class: 'btn', onclick: () => { state.showCustomization = false; renderLibrary(); } }, 'Done')));
}

// Small DOM helper: text is always set via textContent, so game names can never inject markup.
function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') el.className = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else if (v !== false && v != null) el.setAttribute(k, v);
  }
  for (const k of kids.flat()) if (k != null) el.append(k);
  return el;
}

function cleanDisplayMessage(value) {
  if (typeof value !== 'string') return '';
  const message = value.trim();
  return /^(?:null|undefined|\[object object\])$/i.test(message) ? '' : message;
}
function displayErrorMessage(error, fallback = '') {
  return cleanDisplayMessage(typeof error === 'string' ? error : error?.message) || fallback;
}

function numberOrNull(value) {
  if (value == null || typeof value === 'string' && !value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function percentValue(value) {
  const number = numberOrNull(typeof value === 'string' ? value.trim().replace(/%$/, '') : value);
  return number == null ? 0 : Math.max(0, Math.min(100, Math.abs(number)));
}
function priceDiscount(price) {
  if (!price || typeof price !== 'object') return 0;
  const explicit = percentValue(price.discountPercent ?? price.discount_percent ?? price.discountPercentage ?? price.discount_percentage ?? price.discount ?? price.salePercent ?? price.sale_percent);
  const amount = numberOrNull(price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final);
  const original = numberOrNull(price.originalAmount ?? price.original_amount ?? price.originalPrice ?? price.original_price ?? price.initialAmount ?? price.initial_amount ?? price.initialPrice ?? price.initial_price ?? price.regularPrice ?? price.regular_price ?? price.initial);
  if (amount == null || original == null || original <= 0 || amount >= original) return explicit;
  const derived = Math.max(1, Math.round((1 - amount / original) * 100));
  return Math.max(explicit, derived);
}
function priceIsOnSale(price) {
  if (!price || typeof price !== 'object') return false;
  return price.onSale === true || price.isOnSale === true || price.is_on_sale === true || price.isDiscounted === true || price.is_discounted === true || price.discounted === true || price.is_sale === true || price.hasDiscount === true || price.has_discount === true || priceDiscount(price) > 0;
}

const hue = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
function normalizeTitle(value) { return String(value || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' '); }
function gamePassTitleKey(value) {
  return normalizeTitle(value)
    .replace(/\b(?:for pc|pc edition|windows edition|windows)\b/g, ' ')
    .replace(/\s+(?:standard|deluxe|premium|ultimate|complete|definitive|collector s|goty|game of the year|anniversary)\s+edition$/g, '')
    .replace(/\s+/g, ' ').trim();
}
function isGamePassTitle(value) {
  const key = gamePassTitleKey(value);
  return state.settings.showGamePassBadges === true && !!key && state.gamePassKeys.has(key);
}
function gamePassBadge(value) {
  return isGamePassTitle(value) ? h('span', { class: 'gamepass-badge', title: 'Included with PC Game Pass', 'aria-label': 'Included with PC Game Pass' },
    h('img', { class: 'gamepass-badge-mark', src: 'assets/xbox-logo.svg', alt: '', 'aria-hidden': 'true' }), 'PC Game Pass') : null;
}
async function refreshGamePassCatalog() {
  state.gamePassStatus = 'Checking PC Game Pass catalog…';
  state.gamePassCatalogReady = false;
  try {
    const catalog = await window.api.getGamePassCatalog();
    state.gamePassTitles = Array.isArray(catalog?.titles) ? catalog.titles : [];
    state.gamePassKeys = new Set(state.gamePassTitles.map(gamePassTitleKey).filter(Boolean));
    state.gamePassUpdatedAt = catalog?.updatedAt || null;
    state.gamePassCatalogReady = !catalog?.error || state.gamePassTitles.length > 0;
    state.gamePassStatus = catalog?.error
      ? (state.gamePassTitles.length ? `Using saved catalog (${state.gamePassTitles.length} games); refresh failed.` : `Could not load catalog: ${cleanDisplayMessage(catalog.error)}`)
      : `${state.gamePassTitles.length} PC Game Pass games · refreshed ${state.gamePassUpdatedAt ? new Date(state.gamePassUpdatedAt).toLocaleDateString() : 'now'}`;
    return catalog;
  } catch (error) {
    state.gamePassCatalogReady = false;
    state.gamePassStatus = `Could not load PC Game Pass catalog: ${cleanDisplayMessage(error?.message) || 'Check your internet connection.'}`;
    return null;
  }
}
function discoveryArtwork(game) {
  if (!game.cover) return h('div', { class: 'cover ph discovery-cover' }, h('span', {}, game.name));
  const fallbackImage = (event) => {
    const image = event.currentTarget;
    logImgError(game, 'discovery-cover', image.src);
    if (!game.fallbackCover || image.dataset.fallbackUsed) { image.hidden = true; return; }
    image.dataset.fallbackUsed = 'true';
    image.classList.add('fallback-art');
    image.src = game.fallbackCover;
  };
  return h('div', { class: 'cover discovery-cover' },
    h('img', { class: 'cover-backdrop', src: game.cover, alt: '', 'aria-hidden': 'true', onerror: fallbackImage }),
    h('img', { class: 'art', src: game.cover, alt: '', onerror: fallbackImage }));
}

function iconTile(g, fallback) {
  const box = h('div', { class: 'cover icon-tile' });
  const img = h('img', { class: 'icon-main', src: g.icon, alt: '' });
  // The background scan re-derives deleted icon-cache files after the tile
  // first renders (cache:clear leaves library.json pointing at files the
  // scan has not recreated yet). Retry the same src a few times before
  // giving up, so a tile rendered in that window recovers on its own.
  let attempts = 0;
  img.addEventListener('error', () => {
    if (attempts < 3 && box.isConnected) {
      attempts++;
      setTimeout(() => { if (box.isConnected) img.src = g.icon; }, attempts * 1000);
      return;
    }
    logImgError(g, 'icon', img.src); if (box.isConnected) box.replaceWith(fallback());
  });
  box.append(img);
  return box;
}
function cover(g, preferIcon = false) {
  const placeholder = () => {
    const hu = hue(g.name);
    const phImg = g.icon ? h('img', { class: 'icon', src: g.icon, alt: '' }) : null;
    // Logging only: a failed placeholder icon still leaves the gradient +
    // name tile exactly as before, but the failure is now on record.
    if (phImg) phImg.addEventListener('error', () => logImgError(g, 'placeholder-icon', phImg.src));
    const box = h('div', { class: 'cover ph' },
      phImg,
      h('span', {}, g.name));
    box.style.background = `linear-gradient(160deg, hsl(${hu} 38% 30%), hsl(${(hu + 40) % 360} 42% 15%))`;
    return box;
  };
  // Most-recent-pick-wins (2026-12-09): when a game has both a picked cover
  // and a picked icon, the library tile shows whichever was picked last.
  // lastArt ('cover' | 'icon') is stamped by the backend whenever a cover
  // or icon is picked, and backfilled once from the files' modification
  // times for older picks. Entries with no stamp keep the old behavior
  // (a picked icon wins) so nothing changes for games whose pick order is
  // unknown. The cover stays visible on the detail page, which calls
  // cover(g) without preferIcon. A bad icon file falls back to the cover,
  // never a blank tile: the fallback renders the cover-first path below.
  if (preferIcon && g.customIcon && g.icon && g.lastArt !== 'cover') return iconTile(g, () => cover(g));
  if (g.brokenArt || (!g.cover && !g.coverAlt)) return g.icon ? iconTile(g, placeholder) : placeholder();
  if (!g.cover && g.icon) return iconTile(g, placeholder);
  if (!g.cover) return placeholder();
  const box = h('div', { class: 'cover' });
  const img = h('img', { class: 'art', src: g.cover, alt: '' });
  img.addEventListener('error', () => {
    logImgError(g, 'cover', img.src);
    // Portrait failed: try the landscape header once, then the generated tile.
    if (g.coverAlt && img.src !== g.coverAlt) img.src = g.coverAlt;
    else {
      g.brokenArt = true;
      if (g.icon) box.replaceWith(iconTile(g, placeholder));
      else box.replaceWith(placeholder());
      // No renderLibrary() here: the tile is already fixed in place, and a
      // full re-render would destroy/recreate every tile (and reload every
      // image) for one broken cover. Sidebar counts refresh on next render.
    }
  });
  box.append(img);
  return box;
}

const launcherLabel = (g) => (g.launcher === 'Epic' ? 'Epic Games' : g.launcher);
const badge = (g) => h('span', {}, h('span', { class: `dot ${g.launcher}` }), launcherLabel(g));

// ---- windowed grid: only visible cards exist in the DOM ----
// With a big library, rendering every card costs DOM nodes and decoded images
// for games far below the fold. Above this size, only the rows around the
// viewport are rendered, with spacers holding the scroll height.
const VIRTUAL_MIN = 24;
const COL_MIN = 150, COL_GAP = 16, ROW_GAP = 18;

function cardEl(g) {
  const launch = h('button', { class: 'cover-launch', type: 'button', 'data-game-id': g.id, 'aria-label': `Play ${g.name}`,
    onclick: launchFromTile }, cover(g, true), h('span', { class: 'cover-play', 'aria-hidden': 'true' }, 'Play'),
    h('span', { class: 'launch-feedback', 'aria-live': 'polite' }));
  return h('article', { class: 'card', 'data-game-id': g.id, oncontextmenu: (e) => {
    e.preventDefault(); openGameSettings(g.id);
  } },
    launch,
    gamePassBadge(g.name),
    h('a', { class: 'card-link', href: `#/game/${encodeURIComponent(g.id)}` },
      h('div', { class: 'name' }, g.favorite ? `★ ${g.name}` : g.name),
      h('div', { class: 'sub' }, badge(g), g.hidden ? ' · Hidden' : '')));
}

async function launchFromTile(e) {
  const button = e.currentTarget;
  const gameId = button.getAttribute('data-game-id') || null;
  if (!gameId) return;
  button.disabled = true; button.classList.add('launching');
  let result = false;
  try { result = await window.api.launch(gameId); } catch {}
  const feedback = button.querySelector('.launch-feedback');
  button.classList.remove('launching'); button.disabled = false;
  if (result) {
    const game = state.games.find((g) => g.id === gameId);
    if (game) { game.lastPlayed = Date.now(); game.playCount = (game.playCount || 0) + 1; }
    if (result.focusFailed) {
      feedback.textContent = 'Cemu is running'; button.classList.add('launch-ok');
      showNotice('Cemu started, but its game window did not appear. The launcher is staying open so you can check Cemu.', 'warning');
      setTimeout(() => { feedback.textContent = ''; button.classList.remove('launch-ok'); }, 3500);
    } else {
      feedback.textContent = 'Launched'; button.classList.add('launch-ok');
      setTimeout(() => { feedback.textContent = ''; button.classList.remove('launch-ok'); }, 1400);
    }
  } else {
    feedback.textContent = 'Could not launch'; button.classList.add('launch-failed');
    setTimeout(() => { feedback.textContent = ''; button.classList.remove('launch-failed'); }, 2200);
    showNotice('The game could not be opened. Right-click its tile to check game settings.', 'warning');
  }
}

function openGameSettings(id) {
  state.focusGameSettings = true;
  const routeHash = `#/game/${encodeURIComponent(id)}`;
  if (location.hash === routeHash) renderDetail(id);
  else location.hash = routeHash;
}

function gridMetrics(list) {
  const viewStyles = getComputedStyle(view);
  const styles = getComputedStyle(document.documentElement);
  const mobileLayout = window.matchMedia('(max-width: 850px)').matches;
  const layoutStyles = getComputedStyle(view.querySelector('.library-layout') || document.documentElement);
  const actualSidebarWidth = parseFloat(layoutStyles.gridTemplateColumns) || 64;
  const actualSidebarGap = parseFloat(layoutStyles.columnGap) || 16;
  const sideWidth = mobileLayout ? 0 : actualSidebarWidth + actualSidebarGap;
  const contentW = Math.max(200, view.clientWidth - parseFloat(viewStyles.paddingLeft) - parseFloat(viewStyles.paddingRight) - sideWidth);
  const minW = parseFloat(styles.getPropertyValue('--card-width')) || COL_MIN;
  const colGap = parseFloat(styles.getPropertyValue('--grid-column-gap')) || COL_GAP;
  const rowGap = parseFloat(styles.getPropertyValue('--grid-row-gap')) || ROW_GAP;
  const cols = Math.max(1, Math.floor((contentW + colGap) / (minW + colGap)));
  const colW = (contentW - (cols - 1) * colGap) / cols;
  const scale = state.customization.textScale / 100;
  const titleHeight = 20.3 * scale;
  const subtitleHeight = state.customization.showGameSource ? 18.125 * scale : 0;
  return { cols, rowH: colW * 1.5 + 8 + titleHeight + subtitleHeight + rowGap, rows: Math.ceil(list.length / cols) };
}

function paintSlice() {
  const s = state.slice;
  if (!s) return;
  const { list, cols, rowH, rows } = s;
  const viewRect = view.getBoundingClientRect();
  const contentTop = s.topSpacer.getBoundingClientRect().top - viewRect.top + view.scrollTop;
  const top = Math.max(0, view.scrollTop - contentTop);
  const vh = view.clientHeight || 600;
  const startRow = Math.max(0, Math.floor(top / rowH) - 1);
  const endRow = Math.min(rows, Math.ceil((top + vh) / rowH) + 1);
  if (s.startRow === startRow && s.endRow === endRow) return;
  s.startRow = startRow; s.endRow = endRow;
  s.topSpacer.style.height = `${startRow * rowH}px`;
  s.bottomSpacer.style.height = `${Math.max(0, (rows - endRow) * rowH)}px`;
  // Reuse the tile nodes (and their already-loaded <img>s) for games already
  // in the window: only detach cards that scrolled out and build cards that
  // scrolled in. Rebuilding the whole slice on every scroll step recreated
  // every <img>, so cover/icon art popped in again on each step. NOTE: do not
  // re-append cards that are already attached in the right place — appendChild
  // on an attached node disconnects and reconnects it, and this webview
  // reloads the <img> on reconnect, so re-appending every visible card
  // re-popped every icon on each scroll step. Only cards that are missing or
  // out of place are touched.
  const wanted = new Set();
  for (let i = startRow * cols; i < Math.min(endRow * cols, list.length); i++) wanted.add(list[i].id);
  for (const child of [...s.grid.children]) {
    if (!wanted.has(child.dataset.gameId)) s.grid.removeChild(child);
  }
  let at = 0;
  for (let i = startRow * cols; i < Math.min(endRow * cols, list.length); i++) {
    const g = list[i];
    let card = s.cards.get(g.id);
    if (!card) { card = cardEl(g); s.cards.set(g.id, card); }
    if (s.grid.children[at] !== card) s.grid.insertBefore(card, s.grid.children[at] || null);
    at++;
  }
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  return state.games.filter((g) => {
    if (!state.showHidden && g.hidden) return false;
    if (state.launcher === 'Favorites' && !g.favorite) return false;
    if (state.launcher === 'No art' && !g.brokenArt && (!!g.cover || !!g.coverAlt)) return false;
    if (state.launcher === 'Other' && PRIMARY_LAUNCHERS.has(g.launcher)) return false;
    if (!['All', 'Favorites', 'No art', 'Other'].includes(state.launcher) && g.launcher !== state.launcher) return false;
    if (state.tagFilter) {
      const tags = state.search.discoveryMetadata?.[normalizeTitle(g.name)]?.tags;
      if (!Array.isArray(tags) || !tags.some((tag) => String(tag).toLowerCase() === state.tagFilter.toLowerCase())) return false;
    }
    return !q || g.name.toLowerCase().includes(q);
  }).sort((a, b) => {
    const byName = () => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
    if (state.settings.sortBy === 'lastPlayed') return (b.lastPlayed || 0) - (a.lastPlayed || 0) || byName();
    if (state.settings.sortBy === 'recentlyAdded') return (b.firstSeen || 0) - (a.firstSeen || 0) || byName();
    if (state.settings.sortBy === 'launcher') return a.launcher.localeCompare(b.launcher) || byName();
    return byName();
  });
}

function renderSettings() {
  const s = state.settings;
  const cemuStatusNote = h('p', { class: 'note warning' }, 'Checking Cemu path…');
  const dolphinStatusNote = h('p', { class: 'note warning' }, 'Checking Dolphin path…');
  const folderStatusText = {};
  let updateStatus = null;
  const cemuInput = h('input', { class: 'field', value: s.cemuExe || '', placeholder: 'Cemu executable path (blank = auto-detect)',
    oninput: (e) => { s.cemuExe = e.target.value; }, onchange: () => updateStatus?.() });
  const dolphinInput = h('input', { class: 'field', value: s.dolphinExe || '', placeholder: 'Dolphin executable path (blank = auto-detect)',
    oninput: (e) => { s.dolphinExe = e.target.value; }, onchange: () => updateStatus?.() });
  const manualNameInput = h('input', { class: 'field', placeholder: 'Game name (optional)' });
  const manualExeInput = h('input', { class: 'field', readonly: true, placeholder: 'Select the game executable' });
  const manualStatus = h('span', { class: 'note', role: 'status' });
  const addManualButton = h('button', { class: 'btn primary', disabled: true, onclick: async () => {
    addManualButton.disabled = true; addManualButton.textContent = 'Adding…'; manualStatus.textContent = '';
    try {
      state.games = await window.api.addManualGame(manualNameInput.value.trim(), manualExeInput.value.trim());
      manualNameInput.value = ''; manualExeInput.value = '';
      showNotice('Game added to your library.', 'success');
      setStatus(`${visibleGameCount()} games`);
      renderLibrary();
    } catch (error) {
      manualStatus.textContent = error?.message || 'Could not add this game.';
      manualStatus.className = 'note error';
      addManualButton.disabled = !manualExeInput.value;
      addManualButton.textContent = 'Add game';
    }
  } }, 'Add game');
  const updateManualButton = () => { addManualButton.disabled = !manualExeInput.value.trim(); };
  const manualGameGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Add a game manually'),
    h('p', { class: 'note' }, 'For a regular PC game, choose its main executable. The entry is kept across scans.'),
    h('label', {}, 'Display name'), manualNameInput,
    h('label', {}, 'Game executable'),
    h('div', { class: 'row' }, manualExeInput,
      h('button', { class: 'btn', onclick: async () => {
        const file = await window.api.pickFile('exe');
        if (file) {
          manualExeInput.value = file;
          if (!manualNameInput.value.trim()) manualNameInput.value = file.split(/[\\/]/).pop().replace(/\.(exe|sh|appimage|bin)$/i, '');
          manualStatus.textContent = '';
          updateManualButton();
        }
      } }, 'Browse')),
    h('div', { class: 'row' }, addManualButton, manualStatus));
  const sgdbInput = h('input', { class: 'field', type: 'password', value: s.sgdbKey || '', placeholder: 'SteamGridDB API key (optional)',
    oninput: (e) => { s.sgdbKey = e.target.value; } });
  const ggDealsInput = h('input', { class: 'field', type: 'password', value: s.ggDealsKey || '', placeholder: 'GG.deals API key (optional)', autocomplete: 'new-password',
    oninput: (e) => { s.ggDealsKey = e.target.value; } });
  const folderList = h('div', { class: 'folders' }, s.extraEmuFolders.map((f, i) => {
    const line = h('span', { class: 'path-status' }, `${f} · Checking…`); folderStatusText[f] = line;
    return h('div', { class: 'folderrow' }, line,
      h('button', { class: 'btn small', onclick: () => { s.extraEmuFolders.splice(i, 1); renderLibrary(); } }, 'Remove'));
  }));
  const customPlatforms = Array.isArray(s.customPlatforms) ? s.customPlatforms : (s.customPlatforms = []);
  const platformRows = h('div', { class: 'platform-list' });
  const platformStatusText = new Map();
  const makePlatformRow = (platform, index) => {
    const title = h('strong', {}, platform.name || (platform.mode === 'launcher' ? 'Custom launcher' : 'Custom emulator'));
    const summaryStatus = h('span', { class: 'platform-summary-status' }, 'Needs setup');
    const name = h('input', { class: 'field', value: platform.name || '', placeholder: 'Name, e.g. RetroArch', oninput: (e) => { platform.name = e.target.value; title.textContent = e.target.value || 'Custom emulator / launcher'; } });
    const summarySubtitle = h('small', {}, platform.mode === 'launcher' ? 'Game shortcuts and executables' : 'ROM and disc library');
    const mode = h('select', { class: 'field', onchange: (e) => { platform.mode = e.target.value; title.textContent = platform.name || (platform.mode === 'launcher' ? 'Custom launcher' : 'Custom emulator'); summarySubtitle.textContent = platform.mode === 'launcher' ? 'Game shortcuts and executables' : 'ROM and disc library'; exeGroup.hidden = e.target.value === 'launcher'; argsGroup.hidden = e.target.value === 'launcher'; updateStatus?.(); } },
      h('option', { value: 'emulator' }, 'Emulator: scan ROM/disc files and pass them to an emulator'),
      h('option', { value: 'launcher' }, 'Launcher: scan game executables and shortcuts in a folder'));
    mode.value = platform.mode === 'launcher' ? 'launcher' : 'emulator';
    const exe = h('input', { class: 'field', value: platform.exe || '', placeholder: 'Emulator or launcher executable path', oninput: (e) => { platform.exe = e.target.value; }, onchange: () => updateStatus?.() });
    const gamesFolder = h('input', { class: 'field', value: platform.gamesFolder || '', placeholder: 'Folder containing games or ROMs', oninput: (e) => { platform.gamesFolder = e.target.value; }, onchange: () => updateStatus?.() });
    const args = h('input', { class: 'field', value: platform.args || '"{game}"', placeholder: 'Launch arguments; use {game} for the game path', oninput: (e) => { platform.args = e.target.value; } });
    const status = h('div', { class: 'platform-health pending', role: 'status' }, 'Checking paths…');
    const mark = h('span', { class: 'health-mark bad' }, '×');
    platformStatusText.set(platform.id, { line: status, mark, platform });
    const chooseExe = h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { platform.exe = p; exe.value = p; updateStatus?.(); } } }, 'Browse');
    const chooseFolder = h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFolder(); if (p) { platform.gamesFolder = p; gamesFolder.value = p; updateStatus?.(); } } }, 'Browse');
    const exeGroup = h('div', {}, h('label', {}, 'Emulator executable'), h('div', { class: 'row' }, exe, chooseExe));
    const argsGroup = h('div', {}, h('label', {}, 'Launch arguments'), args, h('p', { class: 'note' }, 'Use {game} where the game file path should go.'));
    exeGroup.hidden = platform.mode === 'launcher';
    argsGroup.hidden = platform.mode === 'launcher';
    const card = h('details', { class: 'platform-card' },
      h('summary', { class: 'platform-summary' }, h('span', { class: 'platform-summary-copy' }, title, summarySubtitle), summaryStatus, mark),
      h('div', { class: 'platform-card-body' },
        h('div', { class: 'platform-card-head' }, h('div', {}, h('p', { class: 'note' }, 'Configure this entry once; it stays saved for future scans.')),
          h('button', { class: 'btn small danger-quiet', title: 'Remove this entry', 'aria-label': 'Remove platform', onclick: (e) => { e.preventDefault(); customPlatforms.splice(index, 1); renderLibrary(); } }, '×')),
        h('label', {}, 'Entry type'), mode,
        h('label', {}, 'Display name'), name,
        exeGroup,
        h('label', {}, 'Games folder'), h('div', { class: 'row' }, gamesFolder, chooseFolder),
        argsGroup, status));
    return card;
  };
  customPlatforms.forEach((platform, index) => platformRows.append(makePlatformRow(platform, index)));
  const addPlatform = h('button', { class: 'btn', onclick: () => {
    const id = globalThis.crypto?.randomUUID?.() || `platform-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    customPlatforms.push({ id, name: '', mode: 'emulator', exe: '', gamesFolder: '', args: '"{game}"' });
    renderLibrary();
  } }, '+ Add platform');
  const addGameFolder = h('button', { class: 'btn', onclick: async () => {
    const folder = await window.api.pickFolder();
    if (!folder) return;
    const id = globalThis.crypto?.randomUUID?.() || `folder-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    const name = folder.replace(/[\\/]+$/, '').split(/[\\/]/).pop() || 'Game folder';
    customPlatforms.push({ id, name, mode: 'launcher', exe: '', gamesFolder: folder, args: '"{game}"' });
    renderLibrary();
  } }, '+ Add game folder');
  const cacheStatus = h('span', { class: 'note' }, state.cacheInfo ? `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}` : 'Reading cache size…');
  const sourceLabels = [['Steam','Steam'],['Epic','Epic Games'],['GOG','GOG'],['EA','EA app'],['Ubisoft','Ubisoft Connect'],['Shortcut','Shortcuts'],['Cemu','Cemu'],['Dolphin','Dolphin'],['Xbox','Xbox']];
  const gatedSources = new Set(['EA', 'Ubisoft', 'Shortcut']);
  const sourceToggles = sourceLabels.map(([key, label]) => h('label', { class: `check ${gatedSources.has(key) ? 'additional-source' : ''}` },
    h('input', { type: 'checkbox', checked: s.sources?.[key] !== false, disabled: gatedSources.has(key) && !s.scanAdditionalLaunchers, onchange: (e) => { s.sources[key] = e.target.checked; } }), label));
  updateStatus = async () => {
    try {
      const status = await window.api.getSettingsStatus(s);
      state.emulatorStatus = status.emulators; state.folderStatus = status.folders;
      for (const [key, note] of [['Cemu', cemuStatusNote], ['Dolphin', dolphinStatusNote]]) {
        const value = status.emulators[key];
        note.className = `note ${value.exists ? 'success' : 'warning'}`;
        note.textContent = `${key === 'Cemu' ? (s.cemuExe ? 'Selected path' : 'Auto-detected') : (s.dolphinExe ? 'Selected path' : 'Auto-detected')}: ${value.path || 'No executable found'} · ${value.exists ? 'File exists' : 'File not found'}`;
      }
      for (const [folder, line] of Object.entries(folderStatusText)) {
        const ok = !!status.folders[folder];
        line.replaceChildren(h('span', { class: `health-mark ${ok ? 'ok' : 'bad'}`, 'aria-label': ok ? 'Valid path' : 'Invalid path' }, ok ? '✓' : '×'), document.createTextNode(`${folder} · ${ok ? 'Folder found' : 'Folder not found'}`));
      }
      for (const platform of customPlatforms) {
        const item = platformStatusText.get(platform.id); if (!item) continue;
        const { line } = item;
        const value = status.platforms?.[platform.id] || {};
        const exeOk = platform.mode === 'launcher' || !!value.exeExists;
        const folderOk = !!value.folderExists;
        const allOk = exeOk && folderOk;
        line.className = `platform-health ${allOk ? 'valid' : 'invalid'}`;
        line.replaceChildren(h('span', { class: `health-mark ${allOk ? 'ok' : 'bad'}` }, allOk ? '✓' : '×'),
          document.createTextNode(allOk ? 'Ready to scan and launch games' : `${!exeOk ? 'Executable missing or not a valid executable path' : ''}${!exeOk && !folderOk ? ' · ' : ''}${!folderOk ? 'Games folder not found' : ''}`));
        item.mark.textContent = allOk ? '✓' : '×';
        item.mark.className = `health-mark ${allOk ? 'ok' : 'bad'}`;
        item.line.parentElement.closest('.platform-card')?.querySelector('.platform-summary-status')?.replaceChildren(document.createTextNode(allOk ? 'Ready' : 'Needs setup'));
      }
    } catch (error) {
      for (const { line, mark } of platformStatusText.values()) {
        line.className = 'platform-health invalid';
        line.replaceChildren(h('span', { class: 'health-mark bad' }, '×'), document.createTextNode(`Could not check paths: ${error?.message || error}`));
        mark.textContent = '×'; mark.className = 'health-mark bad';
      }
    }
  };
  const testStatus = h('span', { class: 'note', role: 'status' });
  const ggDealsTestStatus = h('span', { class: 'note', role: 'status' });
  const updaterStatus = h('span', { class: 'note', role: 'status' });
  const versionStatus = h('span', { class: 'version-number', role: 'status' }, 'Loading…');
  const startupStatus = h('span', { class: `note${s.autoStart ? ' success' : ''}`, role: 'status' }, s.autoStart ? 'Enabled for this user account.' : 'Off by default.');
  const startupToggle = h('input', { type: 'checkbox', checked: s.autoStart === true, onchange: async (e) => {
    const enabled = e.target.checked;
    e.target.disabled = true;
    startupStatus.className = 'note'; startupStatus.textContent = enabled ? 'Enabling…' : 'Disabling…';
    try {
      await window.api.setAutostart(enabled);
      s.autoStart = enabled; state.settings.autoStart = enabled;
      startupStatus.className = `note${enabled ? ' success' : ''}`;
      startupStatus.textContent = enabled ? 'UmbrellaLib will open when you sign in.' : 'UmbrellaLib will not open at sign-in.';
    } catch (error) {
      e.target.checked = !enabled;
      startupStatus.className = 'note error';
      startupStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not change the startup setting.';
    } finally { e.target.disabled = false; }
  } });
  const gamePassStatus = h('span', { class: 'note', role: 'status' }, state.gamePassStatus);
  const gamePassToggle = h('input', { type: 'checkbox', checked: s.showGamePassBadges === true, onchange: async (e) => {
    const enabled = e.target.checked;
    e.target.disabled = true;
    gamePassStatus.className = 'note'; gamePassStatus.textContent = enabled ? 'Enabling badge and loading catalog…' : 'Turning off badges…';
    try {
      await window.api.setGamePassBadges(enabled);
      s.showGamePassBadges = enabled; state.settings.showGamePassBadges = enabled;
      if (enabled) {
        state.gamePassCatalogReady = false;
        await refreshGamePassCatalog();
        gamePassStatus.textContent = state.gamePassStatus;
        gamePassStatus.className = state.gamePassTitles.length ? 'note success' : 'note warning';
      } else {
        state.gamePassTitles = []; state.gamePassKeys = new Set(); state.gamePassStatus = 'Off';
        state.gamePassCatalogReady = false;
        gamePassStatus.textContent = 'PC Game Pass badges are off.';
      }
      if (!state.showSettings) route();
    } catch (error) {
      e.target.checked = !enabled;
      gamePassStatus.className = 'note error';
      gamePassStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not change the Game Pass badge setting.';
    } finally { e.target.disabled = false; }
  } });
  const updaterButton = h('button', { class: 'btn', onclick: async () => { updaterStatus.textContent = 'Checking…'; try { const result = await checkForUpdates(true); updaterStatus.textContent = result; } catch (error) { updaterStatus.textContent = displayErrorMessage(error, 'Could not check for updates.'); updaterStatus.className = 'note error'; } } }, 'Check for updates');
  const testKey = h('button', { class: 'btn', onclick: async () => { testStatus.textContent = 'Testing…'; const r = await window.api.testKey(sgdbInput.value); testStatus.textContent = r.message; testStatus.className = `note ${r.ok ? 'success' : 'error'}`; } }, 'Test key');
  const testGGDealsKey = h('button', { class: 'btn', onclick: async () => {
    testGGDealsKey.disabled = true; ggDealsTestStatus.textContent = 'Testing…'; ggDealsTestStatus.className = 'note';
    try {
      const result = await window.api.testGGDealsKey(ggDealsInput.value);
      ggDealsTestStatus.textContent = result.message;
      ggDealsTestStatus.className = `note ${result.ok ? 'success' : 'error'}`;
    } catch (error) {
      ggDealsTestStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not reach GG.deals.';
      ggDealsTestStatus.className = 'note error';
    } finally { testGGDealsKey.disabled = false; }
  } }, 'Test key');
  const cacheButtons = h('div', { class: 'row' },
    h('button', { class: 'btn', onclick: async () => { try { const cleared = await window.api.clearCache('art'); const clearErrors = cleared === false ? ['Some cached files could not be removed.'] : (cleared && Array.isArray(cleared.errors) ? cleared.errors : []); if (clearErrors.length) throw Error(clearErrors.join('; ')); state.cacheInfo = await window.api.cacheInfo(); cacheStatus.textContent = `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}`; } catch (error) { showNotice(`Could not clear the art cache: ${error?.message || error}`, 'warning'); } } }, 'Clear art cache'),
    h('button', { class: 'btn', onclick: async () => { try { const cleared = await window.api.clearCache('icons'); const clearErrors = cleared === false ? ['Some cached files could not be removed.'] : (cleared && Array.isArray(cleared.errors) ? cleared.errors : []); if (clearErrors.length) throw Error(clearErrors.join('; ')); state.cacheInfo = await window.api.cacheInfo(); cacheStatus.textContent = `Art cache ${formatBytes(state.cacheInfo.artBytes)} · Icon cache ${formatBytes(state.cacheInfo.iconBytes)}`; } catch (error) { showNotice(`Could not clear the icon cache: ${error?.message || error}`, 'warning'); } } }, 'Clear icon cache'));
  const save = h('button', { class: 'btn primary', onclick: async () => {
    // The settings page can render (and be saved) before the boot-time
    // getSettings() resolves; until then state.settings is the hardcoded
    // initial object (empty key, empty sources, no searchStores), and
    // saving it would wipe the stored key and reset every source.
    // Refuse to save until the real settings have loaded.
    if (!state.settingsLoaded) { showNotice('Settings are still loading. Wait a moment, then save again.', 'warning'); return; }
    save.disabled = true; save.textContent = 'Saving…';
    try {
      const games = await window.api.saveSettings(s);
      state.games = games;
      const status = await window.api.getSettingsStatus(); state.emulatorStatus = status.emulators; state.folderStatus = status.folders;
      setStatus(`${visibleGameCount()} games`);
      route();
    } catch (error) {
      showNotice(`Settings could not be saved or the scan failed: ${error?.message || error}`, 'warning');
    } finally {
      save.disabled = false; save.textContent = 'Save and rescan';
    }
  } }, 'Save and rescan');
  const emulatorGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Emulator locations'),
    h('p', { class: 'note' }, 'Leave exe paths blank for auto-detect. Extra folders are scanned for Wii U dumps, .wua/.wux files, and GameCube/Wii disc images.'),
    h('label', {}, 'Cemu exe'),
    h('div', { class: 'row' }, cemuInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { s.cemuExe = p; renderLibrary(); } } }, 'Browse')),
    cemuStatusNote,
    h('label', {}, 'Dolphin exe'),
    h('div', { class: 'row' }, dolphinInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('exe'); if (p) { s.dolphinExe = p; renderLibrary(); } } }, 'Browse')),
    dolphinStatusNote,
    h('label', {}, 'Extra emulator game folders'), folderList,
    h('button', { class: 'btn', onclick: async () => {
      const p = await window.api.pickFolder();
      if (p && !s.extraEmuFolders.includes(p)) { s.extraEmuFolders.push(p); renderLibrary(); }
    } }, 'Add folder'));
  const artworkGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Cover art'),
    h('label', {}, 'SteamGridDB API key (optional)'),
    h('div', { class: 'row' }, sgdbInput),
    h('p', { class: 'note' }, 'A free key from steamgriddb.com unlocks community cover art. Without a key, Find artwork still searches Steam’s public catalog for covers. The key stays in your local app settings.'),
    h('div', { class: 'row' }, testKey, testStatus));
  const pricesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Game discovery prices'),
    h('label', {}, 'GG.deals API key (optional)'), h('div', { class: 'row' }, ggDealsInput),
    h('p', { class: 'note' }, 'Add your key to see GG.deals retail and keyshop price ranges in Find games. The key is stored in your local app settings. GG.deals price data is attributed on each game page.'),
    h('a', { class: 'note external-link', href: 'https://gg.deals/api/', target: '_blank', rel: 'noreferrer' }, 'Get an API key and view API details'),
    h('div', { class: 'row key-test-row' }, testGGDealsKey, ggDealsTestStatus));
  const startupGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'App behavior'),
    h('label', { class: 'check startup-setting' }, startupToggle, ' Open UmbrellaLib when I sign in'), startupStatus,
    h('p', { class: 'note' }, 'This creates an autostart entry for this user account. It is off by default.'));
  const gamePassGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Library badges'),
    h('label', { class: 'check' }, gamePassToggle, ' Show PC Game Pass badges'), gamePassStatus,
    h('p', { class: 'note' }, 'Matches your library against the current Canada PC Game Pass catalog. When enabled, catalog matches are removed from Find games recommendations. The catalog is cached locally and refreshes about twice a day.'));
  const updatesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Updates'),
    h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: s.autoUpdateCheck !== false, onchange: (e) => { s.autoUpdateCheck = e.target.checked; } }), ' Check for updates when UmbrellaLib starts'),
    h('p', { class: 'note' }, 'UmbrellaLib checks for a newer release at startup and asks before installing. Updates are never installed silently. Portable updates require a newer release with a signed ZIP.'),
    h('div', { class: 'row' }, updaterButton, updaterStatus));
  const sourcesGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Launcher and scan sources'),
    h('label', { class: 'check scan-master' }, h('input', { type: 'checkbox', checked: !!s.scanAdditionalLaunchers, onchange: (e) => { s.scanAdditionalLaunchers = e.target.checked; document.querySelectorAll('.additional-source input').forEach((input) => { input.disabled = !e.target.checked; }); } }), h('span', {}, h('strong', {}, 'Automatically scan other launchers'), h('small', {}, 'EA app, Ubisoft Connect and game shortcuts. Off by default.'))),
    h('p', { class: 'note' }, 'Xbox scanning is controlled by its own checkbox and runs independently of the optional launcher group. Steam, Epic Games and GOG keep their existing settings.'), h('div', { class: 'checks' }, sourceToggles));
  const platformGroup = h('section', { class: 'settings-group settings-card-wide' },
    h('div', { class: 'section-heading' }, h('div', {}, h('h3', {}, 'Custom emulator or launcher'), h('p', { class: 'note' }, 'Choose an entry type and game folder. Emulators also need an executable; missing paths are marked.')), h('div', { class: 'row' }, addGameFolder, addPlatform)),
    platformRows);
  const cacheGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Cache'),
    h('p', { class: 'note' }, 'Clearing a cache leaves settings and customizations untouched. Art downloads again during the next scan.'), cacheStatus, cacheButtons);
  const versionGroup = h('section', { class: 'settings-group settings-version' },
    h('div', {}, h('h3', {}, 'Version'), h('p', { class: 'note' }, 'The installed app version.')),
    h('div', { class: 'version-pill' }, h('span', {}, 'Current'), versionStatus));
  const guide = h('details', { class: 'settings-guide' },
    h('summary', {}, 'Adding games and emulators'),
    h('ul', {},
      h('li', {}, 'Xbox scanning is controlled by its own checkbox. EA app, Ubisoft Connect, and game shortcut scans are off by default; turn on “Automatically scan other launchers” to include them.'),
      h('li', {}, 'For a regular PC game, use “Add a game manually” and select the game’s main executable.'),
      h('li', {}, 'For another emulator, add its executable and games folder below. The launcher scans common ROM and disc formats; use {game} in launch arguments where the game file path belongs.'),
      h('li', {}, 'For Cemu, set the Cemu executable path and save. Existing Cemu Game Paths and installed titles are scanned. To add a dump manually, use “Add folder” for the folder directly containing game folders with meta/meta.xml plus code or content, or .wua/.wux files.'),
      h('li', {}, 'For Dolphin, set the Dolphin executable and use “Add folder” to select a folder containing .iso, .wbfs, .rvz, .ciso, .gcm, or .wia games. Dolphin’s configured ISO paths are also scanned.')));

  // Diagnostics log viewer: reads diagnostics.log through the backend
  // (never the file directly) when the Data & version section is opened.
  const diagLogView = h('pre', { class: 'diagnostics-log' }, 'No diagnostics logged yet.');
  const diagStatus = h('p', { class: 'note', role: 'status' }, 'Recent log lines, newest last. The log is capped at about 200 KB and only keeps the last 1000 lines.');
  async function refreshDiagnostics() {
    if (typeof window.api?.diagnosticsRead !== 'function') { diagLogView.textContent = 'Diagnostics logging is not available in this build.'; return; }
    diagStatus.textContent = 'Loading diagnostics…';
    try {
      const result = await safeApi('diagnosticsRead', 200);
      const text = typeof result === 'string' ? result : (result?.text || '');
      diagLogView.textContent = text || 'No diagnostics logged yet.';
      diagStatus.textContent = result && typeof result.count === 'number' && result.count > 0 ? `Showing the last ${text.split('\n').filter(Boolean).length} of ${result.count} logged lines.` : 'Recent log lines, newest last. The log is capped at about 200 KB and only keeps the last 1000 lines.';
    } catch (error) {
      diagLogView.textContent = 'Could not load the diagnostics log.';
      diagStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not load the diagnostics log.';
    }
  }
  async function copyDiagnostics() {
    const text = diagLogView.textContent || '';
    try {
      if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); }
      else {
        const area = document.createElement('textarea');
        area.value = text; area.style.position = 'fixed'; area.style.opacity = '0';
        document.body.append(area); area.select();
        document.execCommand('copy'); area.remove();
      }
      diagStatus.textContent = 'Diagnostics copied to the clipboard.';
    } catch { diagStatus.textContent = 'Could not copy the diagnostics log.'; }
  }
  const diagnosticsGroup = h('section', { class: 'settings-group' }, h('h3', {}, 'Diagnostics'),
    h('p', { class: 'note' }, 'When something fails without a visible error, the trail lands here: image load failures, failed artwork saves, downloads, and icon conversions. Share these lines when reporting a problem.'),
    diagLogView, diagStatus,
    h('div', { class: 'row' },
      h('button', { class: 'btn', type: 'button', onclick: () => refreshDiagnostics() }, 'Refresh'),
      h('button', { class: 'btn', type: 'button', onclick: () => copyDiagnostics() }, 'Copy'),
      h('button', { class: 'btn', type: 'button', onclick: async () => {
        if (!globalThis.confirm('Clear the diagnostics log? This cannot be undone.')) return;
        if (typeof window.api?.diagnosticsClear !== 'function') { diagStatus.textContent = 'Diagnostics logging is not available in this build.'; return; }
        try { await safeApi('diagnosticsClear'); await refreshDiagnostics(); diagStatus.textContent = 'Diagnostics log cleared.'; }
        catch (error) { diagStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not clear the diagnostics log.'; }
      } }, 'Clear')));
  const pageDefinitions = [
    { id: 'library', label: 'Library', detail: 'Add games and emulator paths', title: 'Library setup', description: 'Add a game manually or point UmbrellaLib to your emulator and game folders.', groups: [manualGameGroup, emulatorGroup, guide] },
    { id: 'sources', label: 'Sources', detail: 'Choose what to scan', title: 'Game sources', description: 'Control launcher scans and configure custom platforms.', groups: [sourcesGroup, platformGroup] },
    { id: 'services', label: 'Services', detail: 'Artwork and price lookup', title: 'Connected services', description: 'Optional API keys stay in your local app settings.', groups: [artworkGroup, pricesGroup] },
    { id: 'preferences', label: 'Preferences', detail: 'Startup, badges, and updates', title: 'Preferences', description: 'Set how UmbrellaLib starts, labels games, and checks for releases.', groups: [startupGroup, gamePassGroup, updatesGroup] },
    { id: 'about', label: 'Data & version', detail: 'Caches and app information', title: 'Data and version', description: 'Manage local artwork caches and check the installed app version.', groups: [cacheGroup, versionGroup, diagnosticsGroup] },
  ];
  const navButtons = new Map();
  const panels = new Map();
  const panelTitle = h('h2', {}, 'Library setup');
  const panelDescription = h('p', { class: 'note' }, 'Add a game manually or point UmbrellaLib to your emulator and game folders.');
  const panelBody = h('div', { class: 'settings-panel-body' });
  const settingsNav = h('nav', { class: 'settings-nav', 'aria-label': 'Settings sections' });
  for (const [index, definition] of pageDefinitions.entries()) {
    const button = h('button', { class: 'settings-nav-item', type: 'button', 'aria-current': index === 0 ? 'page' : null,
      onclick: () => activateSettingsPanel(definition.id) },
      h('span', { class: 'settings-nav-number', 'aria-hidden': 'true' }, String(index + 1).padStart(2, '0')),
      h('span', { class: 'settings-nav-copy' }, h('strong', {}, definition.label), h('small', {}, definition.detail)));
    const panel = h('section', { class: 'settings-panel', 'data-settings-panel': definition.id, hidden: index !== 0 });
    for (const group of definition.groups) panel.append(group);
    navButtons.set(definition.id, button);
    panels.set(definition.id, panel);
    settingsNav.append(button);
    panelBody.append(panel);
  }
  function activateSettingsPanel(id) {
    const selected = pageDefinitions.find((definition) => definition.id === id) || pageDefinitions[0];
    state.settingsPanel = selected.id;
    if (selected.id === 'about') refreshDiagnostics();
    for (const definition of pageDefinitions) {
      const active = definition.id === selected.id;
      navButtons.get(definition.id).toggleAttribute('aria-current', active);
      if (active) navButtons.get(definition.id).setAttribute('aria-current', 'page');
      panels.get(definition.id).hidden = !active;
    }
    panelTitle.textContent = selected.title;
    panelDescription.textContent = selected.description;
  }
  activateSettingsPanel(state.settingsPanel || 'library');
  const settings = h('section', { class: 'settings settings-redesigned' },
    h('div', { class: 'settings-page-header' },
      h('div', {}, h('span', { class: 'settings-eyebrow' }, 'UmbrellaLib controls'), h('h1', {}, 'Settings'), h('p', { class: 'note' }, 'Make UmbrellaLib fit the way you find, organize, and play games.')),
      h('button', { class: 'btn', onclick: () => { state.showCustomization = true; renderLibrary(); } }, 'Appearance')),
    h('div', { class: 'settings-workspace' }, settingsNav,
      h('div', { class: 'settings-detail' }, h('div', { class: 'settings-panel-header' }, panelTitle, panelDescription), panelBody)),
    h('div', { class: 'row settings-actions' }, save,
      h('button', { class: 'btn', onclick: async () => { if (!globalThis.confirm('Reset all settings to defaults? This erases your saved API keys, emulator paths, custom platforms, and scan sources. This cannot be undone.')) return; try { if (state.settings.autoStart) await window.api.setAutostart(false); state.games = await window.api.resetSettings(); state.settings = await window.api.getSettings(); state.settingsLoaded = true; const status = await window.api.getSettingsStatus(); state.emulatorStatus = status.emulators; state.folderStatus = status.folders; route(); } catch (error) { showNotice(`Could not reset settings: ${error?.message || error}`, 'warning'); } } }, 'Reset settings')));
  window.api.cacheInfo().then((info) => { state.cacheInfo = info; cacheStatus.textContent = `Art cache ${formatBytes(info.artBytes)} · Icon cache ${formatBytes(info.iconBytes)}`; }).catch(() => { cacheStatus.textContent = 'Cache size unavailable.'; });
  window.api.getAppVersion().then((version) => { versionStatus.textContent = String(version || '').match(/^\d+\.\d+\.\d+/)?.[0] || version; }).catch(() => { versionStatus.textContent = 'Unavailable'; });
  updateStatus();
  return settings;
}

function formatBytes(n) { return n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`; }

function renderLibrary() {
  const current = (id, active) => active ? $(id).setAttribute('aria-current', 'page') : $(id).removeAttribute('aria-current');
  current('#libraryBtn', !state.showSettings && !state.showSearch && !state.showNews);
  current('#discoveryBtn', state.showSearch);
  current('#newsBtn', state.showNews);
  current('#settingsBtn', state.showSettings);
  $('#search').hidden = state.showSearch || state.showNews;
  $('#discoverySearch').hidden = !state.showSearch;
  $('#newsSearch').hidden = !state.showNews;
  if (state.showSettings) {
    state.slice = null;
    view.replaceChildren(state.showCustomization ? renderCustomizationPage() : renderSettings());
    view.scrollTop = 0;
    return;
  }
  if (state.showSearch) {
    state.slice = null;
    view.replaceChildren(renderStoreSearch());
    return;
  }
  if (state.showNews) {
    state.slice = null;
    view.replaceChildren(state.news.activeArticle ? renderNewsReader() : renderNews());
    if (state.news.restoreScrollTop != null) {
      view.scrollTop = state.news.restoreScrollTop;
      state.news.restoreScrollTop = null;
    }
    return;
  }
  state.slice = null;
  let list = filtered();
  const countedGames = state.customization.visibleOnlyCounts ? state.games.filter((game) => !game.hidden) : state.games;
  const counts = {};
  let favCount = 0;
  for (const g of countedGames) {
    counts[g.launcher] = (counts[g.launcher] || 0) + 1;
    if (g.favorite) favCount++;
  }
  counts.All = countedGames.length;

  const order = ['All', 'Favorites', 'Steam', 'Epic', 'GOG', 'EA', 'Ubisoft', 'Cemu', 'Dolphin', 'Shortcut', 'Manual'];
  for (const platform of state.settings.customPlatforms || []) {
    const name = String(platform.name || platform.exe?.split(/[\\/]/).pop()?.replace(/\.exe$/i, '') || '').trim();
    if (name && counts[name] && !order.includes(name)) order.push(name);
  }
  if (counts.Xbox) order.push('Xbox');
  if (countedGames.some((g) => g.brokenArt || (!g.cover && !g.coverAlt))) order.push('No art');
  const filters = state.customization.visibleFilters;
  const platformOrder = order.filter((launcher) => !['All','Favorites','No art'].includes(launcher) && counts[launcher] && filters[launcher] !== false);
  const mainPlatformOrder = platformOrder.filter((launcher) => PRIMARY_LAUNCHERS.has(launcher));
  const otherPlatformOrder = platformOrder.filter((launcher) => !PRIMARY_LAUNCHERS.has(launcher));
  const otherPlatformCount = otherPlatformOrder.reduce((sum, launcher) => sum + (counts[launcher] || 0), 0);
  const labels = { Epic: 'Epic Games', EA: 'EA app', Ubisoft: 'Ubisoft Connect', Shortcut: 'Shortcuts', Manual: 'Manual', 'No art': 'Missing artwork', Other: 'Emulators and other launchers' };
  const noArtCount = countedGames.filter((g) => g.brokenArt || (!g.cover && !g.coverAlt)).length;
  const sortSelect = h('select', { class: 'sort-select', onchange: async (e) => {
    state.settings.sortBy = e.target.value; await window.api.saveSort(state.settings.sortBy); renderLibrary();
  } },
    h('option', { value: 'name' }, 'Name A–Z'), h('option', { value: 'lastPlayed' }, 'Last played'),
    h('option', { value: 'recentlyAdded' }, 'Recently added'), h('option', { value: 'launcher' }, 'Launcher'));
  sortSelect.value = state.settings.sortBy || 'name';
  const navItem = (launcher, title, count, symbol, source = false, extraClass = '') => {
    const active = launcher === 'Other'
      ? state.launcher === 'Other' || otherPlatformOrder.includes(state.launcher)
      : state.launcher === launcher;
    return h('button', {
      class: `side-link${extraClass ? ` ${extraClass}` : ''}`, 'data-sidebar-tooltip': title, 'aria-label': title, 'aria-current': active ? 'page' : 'false',
      onclick: () => { state.launcher = launcher; view.scrollTop = 0; renderLibrary(); },
    }, source ? platformTile(launcher) : sidebarIcon(({ All:'grid', Favorites:'star', Other:'controller', 'No art':'missing' })[launcher] || 'grid'),
    h('span', { class: 'side-link-label' }, title), h('small', {}, String(count)));
  };
  const sidebarOrder = [
    ...(filters.All !== false ? ['All'] : []),
    ...(filters.Favorites !== false && favCount ? ['Favorites'] : []),
    ...mainPlatformOrder,
    ...(otherPlatformCount ? ['Other', ...otherPlatformOrder] : []),
    ...(filters['No art'] !== false && noArtCount ? ['No art'] : []),
  ];
  if (!sidebarOrder.length) { filters.All = true; sidebarOrder.push('All'); }
  if (!sidebarOrder.includes(state.launcher)) { state.launcher = sidebarOrder[0]; list = filtered(); }
  const librarySidebar = h('aside', { class: `library-sidebar${state.librarySidebarCollapsed ? ' is-collapsed' : ''}`, 'aria-label': 'Library filters' });
  const libraryToggle = sidebarToggleButton(state.librarySidebarCollapsed, 'Library', () => {
    state.librarySidebarCollapsed = !state.librarySidebarCollapsed;
    saveSidebarPreferences();
    const collapsed = state.librarySidebarCollapsed;
    layout.classList.toggle('sidebar-collapsed', collapsed);
    librarySidebar.classList.toggle('is-collapsed', collapsed);
    libraryToggle.setAttribute('aria-expanded', String(!collapsed));
    libraryToggle.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} Library sidebar`);
    libraryToggle.setAttribute('data-sidebar-tooltip', `${collapsed ? 'Expand' : 'Collapse'} Library sidebar`);
    libraryToggle.querySelector('.sidebar-toggle-icon').classList.toggle('is-collapsed', collapsed);
    libraryToggle.querySelector('.sidebar-toggle-label').textContent = collapsed ? 'Filters' : 'Collapse filters';
    if (state.slice) {
      let updated = false;
      const updateSliceLayout = () => {
        if (updated || !state.slice) return;
        updated = true;
        Object.assign(state.slice, gridMetrics(state.slice.list));
        state.slice.startRow = -1; state.slice.endRow = -1;
        paintSlice();
      };
      layout.addEventListener('transitionend', (event) => { if (event.propertyName === 'grid-template-columns') updateSliceLayout(); }, { once: true });
      setTimeout(updateSliceLayout, 360);
    }
  });
  const libraryGroup = h('section', { class: 'sidebar-group' }, h('h2', {}, 'Library'),
    filters.All !== false ? navItem('All', 'All games', counts.All || 0, '▦') : null,
    filters.Favorites !== false && favCount ? navItem('Favorites', 'Favorites', favCount, '☆') : null);
  const platformGroup = mainPlatformOrder.length || !otherPlatformOrder.length
    ? h('section', { class: 'sidebar-group' }, h('h2', {}, 'Platforms'),
      mainPlatformOrder.length ? mainPlatformOrder.map((launcher) => navItem(launcher, labels[launcher] || launcher, counts[launcher], '', true))
        : h('p', { class: 'sidebar-empty' }, 'Platforms appear here when games are found.'))
    : null;
  const otherGroup = otherPlatformOrder.length ? h('section', { class: 'sidebar-group sidebar-other-group' },
    h('h2', {}, labels.Other),
    navItem('Other', 'Other platforms', otherPlatformCount, '', false, 'side-link-other-group'),
    ...otherPlatformOrder.map((launcher) => navItem(launcher, labels[launcher] || launcher, counts[launcher], '', true, 'side-link-other-child'))) : null;
  const toolsGroup = filters['No art'] !== false && noArtCount
    ? h('section', { class: 'sidebar-group' }, h('h2', {}, 'Library tools'), navItem('No art', 'Missing artwork', noArtCount, '◌')) : null;
  librarySidebar.addEventListener('keydown', (event) => {
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
    const rows = [...librarySidebar.querySelectorAll('.side-link')].filter((row) => !row.hidden && row.getClientRects().length > 0);
    if (!rows.length) return;
    const currentIndex = rows.indexOf(document.activeElement);
    let nextIndex;
    if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = rows.length - 1;
    else if (event.key === 'ArrowDown') nextIndex = currentIndex < 0 ? 0 : (currentIndex + 1) % rows.length;
    else nextIndex = currentIndex < 0 ? rows.length - 1 : (currentIndex - 1 + rows.length) % rows.length;
    event.preventDefault();
    rows[nextIndex].focus();
  });
  librarySidebar.append(libraryToggle,
    h('div', { class: 'sidebar-scroll' }, libraryGroup, platformGroup, otherGroup, toolsGroup),
    h('div', { class: 'sidebar-footer', role: 'status', 'aria-live': 'polite' }, h('i', { class: 'sidebar-footer-dot', 'aria-hidden': 'true' }),
      h('div', { class: 'sidebar-footer-copy' }, h('span', { class: 'sidebar-footer-primary' }, `${countedGames.length} games counted`),
        h('small', { class: 'sidebar-footer-summary' }, state.scanning ? 'Scan in progress' : 'Library ready'))));

  const selectedTitle = state.launcher === 'All' ? 'All games' : labels[state.launcher] || state.launcher;
  const resultCount = state.customization.visibleOnlyCounts ? list.filter((game) => !game.hidden).length : list.length;
  const summary = state.query ? `${resultCount} results for “${state.query}”` : `${resultCount} ${resultCount === 1 ? 'game' : 'games'}`;
  const libraryTags = [...new Set(Object.values(state.search.discoveryMetadata || {}).flatMap((item) => Array.isArray(item?.tags) ? item.tags : []).map((tag) => String(tag).trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  const tagSelect = h('select', { class: 'sort-select library-tag-select', 'aria-label': 'Filter by tag', onchange: (e) => { state.tagFilter = e.target.value; renderLibrary(); } },
    h('option', { value: '' }, 'All tags'), ...libraryTags.map((tag) => h('option', { value: tag, selected: state.tagFilter === tag }, tag)));
  const reportButton = state.lastScanReport ? h('button', { class: 'btn small', onclick: showLastScanReport }, 'Last scan') : null;
  const toolbar = h('div', { class: 'library-toolbar' },
    h('div', { class: 'toolbar-actions' },
      libraryTags.length ? h('label', { class: 'sort-control' }, 'Tag', tagSelect) : null,
      reportButton,
      h('label', { class: 'showhidden' }, h('input', { type: 'checkbox', checked: state.showHidden,
        onchange: (e) => { state.showHidden = e.target.checked; renderLibrary(); } }), ' Show hidden'),
      h('label', { class: 'sort-control' }, 'Sort by', sortSelect)));

  let body;
  if (!state.games.length) {
    body = h('div', { class: 'empty' },
      h('h2', {}, state.scanning ? 'Looking for games…' : 'No games found yet'),
      h('p', {}, state.scanning
      ? 'Checking enabled Steam, Epic Games, GOG, EA app, Ubisoft Connect, Xbox, shortcuts and emulator sources.'
      : 'No installed games were found in the enabled sources. Check scan sources and emulator locations in Settings, then scan again.'),
      !state.scanning ? h('button', { class: 'btn primary', onclick: scan }, 'Scan for games') : null);
  } else if (!list.length) {
    body = h('div', { class: 'empty' }, h('h2', {}, 'No games to show'), h('p', {}, state.launcher === 'No art'
      ? `No games without cover art match “${state.query}”. Clear the search or choose another filter.`
      : `Nothing in this collection matches “${state.query}”. Clear the search or choose another filter.`));
  } else {
    const wrap = h('div', {});
    if (list.length > VIRTUAL_MIN) {
      const m = gridMetrics(list);
      const topSpacer = h('div', {});
      const grid = h('div', { class: 'grid' });
      const bottomSpacer = h('div', {});
      wrap.append(topSpacer, grid, bottomSpacer);
      state.slice = { list, cols: m.cols, rowH: m.rowH, rows: m.rows, grid, topSpacer, bottomSpacer, cards: new Map() };
    } else {
      state.slice = null;
      wrap.append(h('div', { class: 'grid' }, list.map(cardEl)));
    }
    body = wrap;
  }
  const scroll = view.scrollTop;
  const content = h('section', { class: 'library-content' },
    h('div', { class: 'library-header' },
      h('div', { class: 'library-heading' }, h('h1', {}, selectedTitle),
        h('span', { class: 'result-count' }, summary)),
      toolbar),
    body);
  const layout = h('div', { class: `library-layout${state.librarySidebarCollapsed ? ' sidebar-collapsed' : ''}` }, librarySidebar, content);
  view.replaceChildren(layout);
  // Virtualized grid: the spacers have no height until paintSlice() runs, so
  // restoring scrollTop first would clamp it to ~0 (the grid is still empty)
  // and the view would jump to the top. Paint once to establish the full
  // scroll height, then restore, then repaint the slice at that position.
  if (state.slice) paintSlice();
  view.scrollTop = scroll;
  if (state.slice) paintSlice();
}

const artSourceLabel = (s) => ({
  'steam-cache': 'Steam (on your PC)',
  'steam-cdn': 'Steam (online)',
  custom: 'Chosen cover',
  'custom-icon': 'Chosen icon',
  folder: 'Game folder',
  gog: 'GOG',
  sgdb: 'SteamGridDB',
  'icon:cemu': 'Wii U icon',
  'icon:folder-ico': 'Game folder icon',
  'icon:shortcut': 'Shortcut icon',
  'icon:exe': 'Exe icon',
  'icon:gog': 'GOG icon',
  'icon:sgdb': 'SteamGridDB icon',
  'xbox:logo': 'Xbox package logo',
}[s] || s);

async function renderDetail(id) {
  state.slice = null;
  const entry = state.games.find((x) => x.id === id);
  if (!entry) { location.hash = '#/'; return; }
  view.replaceChildren(
    h('a', { class: 'back', href: '#/' }, '‹ Library'),
    h('div', { class: 'empty' }, h('h2', {}, 'Loading…')));
  // The grid only holds compact entries; the full game (paths, launch args,
  // customization fields) is fetched one at a time for the detail page.
  const g = await window.api.getGame(id);
  if (!g) { location.hash = '#/'; return; }
  const playedAt = h('dd', {}, g.lastPlayed ? new Date(g.lastPlayed).toLocaleString() : 'Never');
  const playCountValue = h('dd', {}, `${g.playCount || 0} times`);
  const playCountLabel = h('dt', {}, 'Launched');
  playCountLabel.hidden = !g.playCount; playCountValue.hidden = !g.playCount;
  const play = h('button', {
    class: 'btn primary', disabled: !g.launchable,
    onclick: async (e) => {
      const b = e.currentTarget;
      b.disabled = true; b.textContent = 'Launching…';
      const result = await window.api.launch(g.id);
      const ok = !!result;
      if (ok) {
        g.lastPlayed = Date.now(); g.playCount = (g.playCount || 0) + 1;
        const tile = state.games.find((game) => game.id === g.id);
        if (tile) { tile.lastPlayed = g.lastPlayed; tile.playCount = g.playCount; }
        playedAt.textContent = new Date(g.lastPlayed).toLocaleString(); playCountValue.textContent = `${g.playCount} times`; playCountLabel.hidden = false; playCountValue.hidden = false;
      }
      b.textContent = ok ? 'Launched' : 'Could not launch';
      if (!ok) showNotice('The game could not be opened. Check its launcher or executable path.', 'warning');
      else if (result.focusFailed) showNotice('Cemu started, but its game window did not appear. The launcher is staying open so you can check Cemu.', 'warning');
      setTimeout(() => { b.disabled = !g.launchable; b.textContent = 'Play'; }, 2500);
    },
  }, 'Play');
  const refreshBtn = h('button', { class: 'btn', onclick: async () => {
    refreshBtn.disabled = true; refreshBtn.textContent = 'Refreshing…';
    try { state.games = await window.api.refreshArt(g.id); renderDetail(g.id); }
    catch (error) { refreshBtn.disabled = false; refreshBtn.textContent = 'Refresh art'; showNotice(`Could not refresh artwork: ${error?.message || error}`, 'warning'); }
  } }, 'Refresh art');

  const murkyDivers = normalizeTitle(g.name) === 'murky divers';
  const glassHost = h('div', { class: 'poster-glass-host', 'aria-hidden': 'true' });
  const poster = h('div', { class: 'detail-poster' },
    h('div', { 'data-glisse-backdrop': true }, cover(g)),
    h('div', { class: 'poster-launch' }, glassHost, play));
  const detailPanel = h('div', { class: 'detail' },
      poster,
      h('div', {},
        h('div', { class: 'game-title-line' }, h('h1', {}, g.name), gamePassBadge(g.name)),
        h('dl', { class: 'facts' },
          h('dt', {}, 'Launcher'), h('dd', {}, badge(g)),
          h('dt', {}, 'Location'), h('dd', {}, g.installDir),
          h('dt', {}, 'Last played'), playedAt,
          playCountLabel, playCountValue,
          h('dt', {}, 'Art from'), h('dd', {}, g.artSource ? artSourceLabel(g.artSource) : 'None found')),
        h('div', { class: 'actions' },
          h('button', { class: 'btn', onclick: () => window.api.reveal(g.id) }, 'Open folder'),
          refreshBtn),
        h('p', { class: 'note' }, 'Refresh art re-runs the icon search for this game only, in case a tile came out wrong or blank.'),
        !g.cover ? h('p', { class: 'note' }, `Art sources tried: ${(g.artTried || []).join(', ') || 'No source returned a cover.'}`) : null,
        g.launchable ? null : h('p', { class: 'note' }, g.launcher === 'Cemu' || g.launcher === 'Dolphin'
          ? 'No emulator exe was found for this game. Set it in Settings, then press Scan now.'
          : 'No launch method was found for this game.'),
        customizeSection(g)));
  view.replaceChildren(h('a', { class: 'back', href: '#/' }, '‹ Library'), detailPanel);
  window.umbrellaGlisse?.mountPosterGlass(glassHost);
  view.scrollTop = 0;
  if (murkyDivers) startMurkyEvent(g.name, `library:${g.id}`);
  if (state.focusGameSettings) {
    state.focusGameSettings = false;
    requestAnimationFrame(() => {
      const section = view.querySelector('.customize');
      if (section) { section.scrollIntoView({ block: 'start' }); section.querySelector('input')?.focus(); }
    });
  }
}

function customizeSection(g) {
  const nameInput = h('input', { class: 'field', value: g.customName || '', placeholder: g.baseName || g.name });
  const coverInput = h('input', { class: 'field', value: g.customCover || '', placeholder: 'Custom cover image (blank = automatic)' });
  const argsInput = h('input', { class: 'field', value: g.customArgsStr || '', placeholder: 'Extra launch arguments' });
  const favCheck = h('input', { type: 'checkbox', checked: !!g.favorite });
  const hidCheck = h('input', { type: 'checkbox', checked: !!g.hidden });
  const saveBtn = h('button', { class: 'btn primary', onclick: async () => {
    saveBtn.disabled = true; saveBtn.textContent = 'Saving…';
    try {
      state.games = await window.api.saveCustom(g.id, {
        name: nameInput.value.trim(),
        cover: coverInput.value.trim(),
        launchArgs: argsInput.value.trim(),
        favorite: favCheck.checked,
        hidden: hidCheck.checked,
      });
      showNotice('Game settings saved.', 'success');
      route();
    } catch (error) {
      saveBtn.disabled = false; saveBtn.textContent = 'Save customization';
      showNotice(`Could not save game settings: ${error?.message || error}`, 'warning');
    }
  } }, 'Save customization');
  const resetBtn = h('button', { class: 'btn', onclick: async () => {
    try { state.games = await window.api.clearCustom(g.id); route(); }
    catch (error) { showNotice(`Could not reset game settings: ${error?.message || error}`, 'warning'); }
  } }, 'Reset');
  return h('section', { class: 'customize' },
    h('h2', {}, 'Customize'),
    h('label', {}, 'Display name'), nameInput,
    h('label', {}, 'Cover image'),
    h('div', { class: 'row' }, coverInput,
      h('button', { class: 'btn', onclick: async () => { const p = await window.api.pickFile('image'); if (p) coverInput.value = p; } }, 'Browse'),
      h('button', { class: 'btn', onclick: () => openArtworkFinder(g, (cover) => { coverInput.value = cover; route(); }) }, 'Find artwork')),
    h('label', {}, 'Launch arguments'), argsInput,
    h('p', { class: 'note' }, 'Launch arguments only apply when the game starts through an exe file (emulators, GOG, shortcuts). Steam and Epic launches use their client links.'),
    h('label', { class: 'check' }, favCheck, ' Favorite (shows in the Favorites tab)'),
    h('label', { class: 'check' }, hidCheck, ' Hide from the library'),
    h('div', { class: 'row' }, saveBtn, resetBtn));
}

async function openArtworkFinder(game, onPicked) {
  const dialog = h('dialog', { class: 'artwork-finder-dialog' });
  const status = h('p', { class: 'note', role: 'status', 'aria-live': 'polite' }, 'Searching for portrait covers and icons…');
  const hint = h('p', { class: 'note' }, 'Results come from SteamGridDB when an API key is set, otherwise from Steam’s public catalog. Click a cover or an icon to save it locally.');
  const choices = h('div', { class: 'artwork-choice-grid' });
  const retry = h('button', { class: 'btn', type: 'button', hidden: true }, 'Try again');
  const close = h('button', { class: 'btn', type: 'button', onclick: () => dialog.close() }, 'Close');
  dialog.replaceChildren(
    h('div', { class: 'dialog-heading' }, h('div', {}, h('span', { class: 'eyebrow' }, 'Artwork search'), h('h2', {}, `Choose artwork for ${game.name}`)), close),
    status, hint, choices, h('div', { class: 'row' }, retry));
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();

  const runSearch = async () => {
    retry.hidden = true;
    status.className = 'note';
    status.textContent = 'Searching for portrait covers and icons…';
    choices.replaceChildren();
    try {
      const payload = await safeApi('searchArtwork', game.id);
      if (!dialog.isConnected) return;
      // searchArtworkCandidates returns { results, iconsFailed, iconsFound };
      // accept a bare array too, so an older bridge still works.
      const results = Array.isArray(payload) ? payload : (payload?.results || []);
      const iconsFailed = !Array.isArray(payload) && payload?.iconsFailed === true;
      const iconCount = results.filter((r) => r.kind === 'icon').length;
      if (iconsFailed) {
        status.textContent = results.length
          ? `${results.length} covers found. The icon search failed, so only covers are shown — try again to load icons.`
          : 'No covers found, and the icon search failed. Try again.';
        retry.hidden = false;
      } else {
        status.textContent = results.length
          ? (iconCount ? `${results.length} covers and icons found. Choose one to save it locally.`
            : `${results.length} covers found. No icons are available for this title.`)
          : 'No covers or icons found for this title. Try a different name or add a SteamGridDB API key in Settings.';
      }
      choices.replaceChildren(...results.map((result) => h('button', {
        class: 'artwork-choice', type: 'button', title: `Use ${result.title} ${result.kind === 'icon' ? 'icon' : 'cover'}`,
        onclick: async (event) => {
          const button = event.currentTarget;
          button.disabled = true; button.classList.add('is-saving'); status.textContent = result.kind === 'icon' ? 'Downloading and saving your icon…' : 'Downloading and saving your cover…';
          try {
            const applied = await safeApi('applyArtwork', game.id, result.url);
            // The toast must reflect what was actually stored: a resolved
            // call without the expected field is a failure, not a success.
            const stored = result.kind === 'icon' ? applied?.icon : applied?.cover;
            if (!stored) {
              const message = 'The artwork was not saved. Try another image.';
              diagLog('ERROR', 'frontend', `apply-failed game=${game.id} kind=${result.kind} reason=missing-stored-field`);
              button.disabled = false; button.classList.remove('is-saving');
              status.className = 'note error';
              status.textContent = message;
              showNotice(message, 'warning');
              return;
            }
            state.games = applied.games;
            if (applied.cover) onPicked?.(applied.cover);
            else if (applied.icon) route();
            diagLog('INFO', 'frontend', `apply-ok game=${game.id} kind=${result.kind}`);
            showNotice(applied.icon ? 'Icon updated.' : 'Cover updated.', 'success');
            dialog.close();
          } catch (error) {
            const message = cleanDisplayMessage(error?.message) || (result.kind === 'icon' ? 'Could not save this icon.' : 'Could not save this cover.');
            button.disabled = false; button.classList.remove('is-saving');
            status.className = 'note error';
            status.textContent = message;
            showNotice(message, 'warning');
          }
        },
      }, h('img', { src: result.kind === 'icon' && result.thumb ? result.thumb : result.url, alt: '', loading: 'lazy', decoding: 'async', onerror: (event) => {
        const img = event.currentTarget;
        // Icon previews use SteamGridDB's server-rendered PNG thumb: the
        // full .ico URL does not render in this webview. If the thumb
        // itself fails, try the full URL once (it renders for PNG/JPG
        // icons), and only then hide the image. A failed preview never
        // makes the choice unclickable.
        logImgError(game, 'dialog-preview', img.src);
        if (!img.dataset.previewTriedFull && result.url && img.src !== result.url) { img.dataset.previewTriedFull = 'true'; img.src = result.url; return; }
        img.hidden = true; img.closest('.artwork-choice')?.classList.add('artwork-choice-image-failed');
      } }), h('span', {}, result.kind === 'icon' ? `${result.title} (icon)` : result.title))));
    } catch (error) {
      status.className = 'note error';
      status.textContent = cleanDisplayMessage(error?.message) || 'Artwork search could not load.';
      retry.hidden = false;
    }
  };
  retry.onclick = runSearch;
  await runSearch();
}

function newsGames() {
  const byTitle = new Map();
  for (const game of [...state.games].sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0) || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))) {
    const name = String(game.name || '').trim().replace(/\s+/g, ' ');
    const key = normalizeTitle(name);
    if (name && key && !byTitle.has(key)) byTitle.set(key, { name });
  }
  return [...byTitle.values()];
}

function loadNews(force = false) {
  const news = state.news;
  const query = news.query.trim();
  const games = query ? [{ name: query }] : newsGames();
  const signature = `${query ? `query:${normalizeTitle(query)}` : 'library'}|${games.map((game) => normalizeTitle(game.name)).join('|')}`;
  if (news.loading && news.promise) return news.promise;
  const cacheFresh = Number.isFinite(news.loadedAt) && Date.now() - news.loadedAt < 12 * 60 * 60 * 1000;
  if (!force && news.loaded && news.signature === signature && cacheFresh) return Promise.resolve(news);
  // Auto-retries after a failure are throttled to once a minute so
  // re-renders while offline do not spam Google News. Refresh / Try again
  // force a retry.
  if (!force && news.failedAt && Date.now() - news.failedAt < 60 * 1000) return Promise.resolve(news);
  const request = ++news.requestId;
  news.loading = true;
  news.progressRequestId = request;
  news.checkedGames = 0;
  news.totalGames = games.length;
  news.visibleCount = 30;
  news.error = '';
  news.warning = '';
  news.signature = signature;
  news.promise = window.api.getNews(games, query, force, request).then((result) => {
    if (request !== news.requestId || news.signature !== signature) return news;
    news.items = Array.isArray(result?.items) ? result.items : [];
    news.visibleCount = Math.min(30, news.items.length);
    news.fetchedAt = result?.fetchedAt || null;
    news.warning = cleanDisplayMessage(result?.warning);
    news.error = cleanDisplayMessage(result?.error);
    news.checkedGames = Number(result?.checkedGames) || 0;
    news.totalGames = Number(result?.totalGames) || games.length;
    // A backend error (every search failed, no items) is a failed load, not
    // a fresh one: mark it unloaded so the next visit retries instead of
    // serving the error for the whole 12h cache window.
    const failed = !!result?.error;
    news.loaded = !failed;
    if (!failed) news.loadedAt = Date.now();
    else news.failedAt = Date.now();
    return news;
  }).catch((error) => {
    if (request === news.requestId) {
      news.error = cleanDisplayMessage(error?.message) || 'Google News could not be loaded. Check your internet connection and try again.';
      // Same as above: a thrown load must not be cached as fresh for 12h.
      news.loaded = false;
      news.failedAt = Date.now();
    }
    return news;
  }).finally(() => {
    if (request === news.requestId) {
      news.loading = false;
      news.promise = null;
      if (state.showNews && location.hash === '#/news') renderLibrary();
    }
  });
  return news.promise;
}

function renderNews() {
  const news = state.news;
  const query = news.query.trim();
  const games = query ? [{ name: query }] : newsGames();
  const signature = `${query ? `query:${normalizeTitle(query)}` : 'library'}|${games.map((game) => normalizeTitle(game.name)).join('|')}`;
  const searchInput = $('#newsSearch');
  if (searchInput.value !== news.query) searchInput.value = news.query;
  const page = h('section', { class: 'news-page' });
  const refresh = h('button', { class: 'btn', type: 'button', disabled: news.loading || !games.length, onclick: () => { void loadNews(true); renderLibrary(); } }, news.loading ? 'Refreshing…' : 'Refresh news');
  const header = h('div', { class: 'news-heading' },
    h('div', {}, h('span', { class: 'news-eyebrow' }, query ? 'Google News search' : 'All games in your library'), h('h1', {}, 'News'),
      h('p', { class: 'note' }, query ? `News results matching “${query}”.` : 'Recent coverage for games across your installed library.')),
    refresh);
  const disclosure = h('div', { class: 'news-disclosure', role: 'note' },
    h('span', { class: 'news-disclosure-icon', 'aria-hidden': 'true' }, 'i'),
      h('p', {}, query ? 'Search terms are sent to Google News to retrieve matching RSS results. Read in app loads the publisher’s publicly available article text into this window. Some sites may block text extraction or require JavaScript or a subscription.' : 'UmbrellaLib searches Google News RSS using every unique game title in your library, across launchers and emulators. Game names are sent to Google News. Results are cached on this PC for 12 hours. Articles are filtered for game-specific wording and sale coverage is removed. Read in app opens the article text in this window when the publisher makes it available.'));
  const status = h('p', { class: 'news-status note', role: 'status', 'aria-live': 'polite' });
  const list = h('div', { class: 'news-list' });

  if (games.length && (signature !== news.signature || !news.loaded) && !news.loading) void loadNews(false);
  if (!games.length) {
    status.textContent = 'Search for a game or add games to your library to see news here.';
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'Search Google News for any game'),
      h('p', { class: 'note' }, 'Use the search box in the top bar to find news for a title, or add games from any launcher to see news across your library.')));
  } else if (news.loading && !news.items.length) {
    status.textContent = news.progressRequestId === news.requestId ? `Searching Google News: ${news.checkedGames} of ${news.totalGames} game${news.totalGames === 1 ? '' : 's'}…` : 'Updating search…';
    list.append(h('div', { class: 'news-empty news-loading' }, h('h2', {}, 'Loading game news'),
      h('p', { class: 'note' }, 'News loads in the background. Your library and other pages remain available.')));
  } else if (news.error && !news.items.length) {
    status.classList.add('error');
    status.textContent = news.error;
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'News is unavailable'),
      h('p', { class: 'note' }, 'Check your connection and retry when Google News is reachable.'),
      h('button', { class: 'btn', type: 'button', onclick: () => { void loadNews(true); renderLibrary(); } }, 'Try again')));
  } else if (!news.items.length) {
    status.textContent = 'No recent articles passed the game-title and gaming-context checks.';
    list.append(h('div', { class: 'news-empty' }, h('h2', {}, 'No matching articles'),
      h('p', { class: 'note' }, 'Sale and discount coverage is excluded. Try another game title or refresh later.')));
  } else {
    const fetched = news.fetchedAt ? new Date(news.fetchedAt).toLocaleString() : '';
    const checked = query ? `${news.items.length} results for “${query}”` : `Checked ${news.checkedGames} of ${news.totalGames || news.checkedGames} games · ${news.items.length} articles`;
    status.textContent = `${checked}${fetched ? ` · refreshed ${fetched}` : ''}${news.loading ? ' · refreshing' : ''}`;
    if (news.warning) status.classList.add('warning');
    const visibleItems = news.items.slice(0, news.visibleCount);
    list.replaceChildren(...visibleItems.map((article) => {
      const date = article.date ? new Date(article.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) : 'Recent';
      const gamesLabel = Array.isArray(article.games) && article.games.length ? article.games.join(', ') : article.game || (query || 'Your library');
      return h('article', { class: 'news-card' },
        h('div', { class: 'news-card-meta' }, h('span', { class: 'news-game-name', title: gamesLabel }, gamesLabel),
          h('span', { class: 'news-meta-separator', 'aria-hidden': 'true' }, '·'), h('span', { class: 'news-publisher', title: article.source || 'Google News' }, newsSourceLabel(article.source)),
          h('time', { datetime: article.date || '' }, date)),
        h('h2', { class: 'news-title' }, article.title),
        article.summary ? h('p', { class: 'news-summary' }, article.summary) : null,
        h('div', { class: 'news-card-actions' }, h('button', { class: 'btn small', type: 'button', onclick: async () => {
          openNewsReader(article);
        } }, 'Read in app')));
    }));
    if (news.items.length > visibleItems.length) list.append(h('button', { class: 'btn small news-more', type: 'button', onclick: () => { news.visibleCount = Math.min(news.items.length, news.visibleCount + 30); renderLibrary(); } }, `Show ${Math.min(30, news.items.length - visibleItems.length)} more articles`));
  }
  if (news.warning && !news.error) status.textContent = `${status.textContent} · ${news.warning}`;
  // A failed refresh with cached items used to stay silent: the status
  // still showed the old "refreshed <time>" with no hint the refresh
  // failed (news.error is only rendered when there are no items at all).
  // Surface the failure next to the stale timestamp instead.
  if (news.error && news.items.length) { status.classList.add('warning'); status.textContent = `${status.textContent} · ${news.error}`; }
  if (news.loading && news.items.length) status.textContent = `${status.textContent} · updating`;
  page.append(header, disclosure, status, list);
  return page;
}

function newsSourceLabel(value) {
  const source = String(value || 'Google News').trim();
  try {
    const url = new URL(source);
    if (url.protocol === 'http:' || url.protocol === 'https:') return url.hostname.replace(/^www\./i, '');
  } catch {}
  return source.replace(/\/$/, '') || 'Google News';
}

function openNewsReader(article) {
  state.news.returnScrollTop = view.scrollTop;
  state.news.restoreScrollTop = 0;
  state.news.activeArticle = article;
  state.news.readerContent = null;
  state.news.readerLoading = true;
  state.news.readerError = '';
  const requestId = ++state.news.readerRequestId;
  if (location.hash !== '#/news/read') location.hash = '#/news/read';
  else renderLibrary();
  void loadNewsArticle(article, requestId);
}

async function loadNewsArticle(article, requestId) {
  try {
    let page = await window.api.getNewsArticle(article.url);
    const extractor = window.umbrellalibNewsReaderExtractor;
    if (!extractor || typeof DOMParser !== 'function') throw new Error('Reader mode could not start its article parser.');
    if (new URL(page.publisherUrl).hostname.toLowerCase() === 'news.google.com') {
      const linkData = extractor.readGoogleNewsLinkData(page.html, page.publisherUrl);
      const publisherUrl = await window.api.resolveNewsArticle(linkData.id, linkData.timestamp, linkData.signature);
      const publisher = new URL(publisherUrl);
      if (publisher.protocol !== 'https:' || publisher.hostname.toLowerCase() === 'news.google.com') {
        throw new Error('Google News did not resolve this story to a publisher page.');
      }
      page = await window.api.getNewsArticlePage(publisher.href, publisher.hostname);
    }
    const result = await extractor.collectArticlePages(page, (url, publisherHost) => window.api.getNewsArticlePage(url, publisherHost), article.title);
    if (requestId !== state.news.readerRequestId || state.news.activeArticle?.id !== article.id) return;
    state.news.readerContent = result;
    state.news.readerError = result?.error || '';
  } catch (error) {
    if (requestId !== state.news.readerRequestId || state.news.activeArticle?.id !== article.id) return;
    state.news.readerError = cleanDisplayMessage(error?.message) || 'The full article could not be loaded.';
  } finally {
    if (requestId === state.news.readerRequestId && state.news.activeArticle?.id === article.id) {
      state.news.readerLoading = false;
      renderLibrary();
    }
  }
}

function closeNewsReader() {
  state.news.readerRequestId++;
  state.news.activeArticle = null;
  state.news.readerLoading = false;
  state.news.restoreScrollTop = state.news.returnScrollTop;
  if (location.hash !== '#/news') location.hash = '#/news';
  else renderLibrary();
}

function renderNewsReader() {
  const article = state.news.activeArticle;
  if (!article) return renderNews();
  const page = h('section', { class: 'news-reader-page' });
  const toolbar = h('div', { class: 'news-reader-toolbar' },
    h('button', { class: 'btn news-reader-back', type: 'button', onclick: closeNewsReader }, '← Back to News'),
    h('span', { class: 'news-reader-mode' }, 'Reader'),
    h('div', { class: 'news-reader-size', role: 'group', 'aria-label': 'Reader text size' },
      h('button', { class: 'btn small', type: 'button', 'aria-label': 'Decrease text size', title: 'Decrease text size', onclick: () => setReaderScale(state.news.readerScale - 10) }, 'A−'),
      h('button', { class: 'btn small', type: 'button', 'aria-label': 'Increase text size', title: 'Increase text size', onclick: () => setReaderScale(state.news.readerScale + 10) }, 'A+')));
  const reader = state.news.readerContent;
  const dateValue = reader?.date || article.date;
  const parsedDate = Date.parse(dateValue || '');
  const date = Number.isFinite(parsedDate) ? new Date(parsedDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }) : 'Recent';
  const gameLabels = Array.isArray(article.games) && article.games.length ? article.games.join(', ') : article.game || state.news.query || 'Your library';
  const content = Array.isArray(reader?.content) ? reader.content : [];
  const articleContent = state.news.readerLoading
    ? h('div', { class: 'news-reader-state', role: 'status', 'aria-live': 'polite' }, h('span', { class: 'news-reader-spinner', 'aria-hidden': 'true' }), h('p', {}, `Loading the full article from ${newsSourceLabel(article.source)}…`))
    : reader?.available && content.length
      ? h('div', { class: 'news-reader-body' }, ...content.map((block) => {
        const item = typeof block === 'string' ? { type: 'paragraph', text: block } : block;
        if (item.type === 'image') return h('figure', { class: 'news-reader-figure' },
          h('img', { src: item.src, alt: item.alt || item.caption || '', loading: 'lazy', referrerpolicy: 'no-referrer' }),
          item.caption ? h('figcaption', {}, item.caption) : null);
        return item.type === 'heading' ? h(`h${Math.min(4, Math.max(2, Number(item.level) || 2))}`, {}, item.text) : h('p', {}, item.text);
      }))
      : h('div', { class: 'news-reader-unavailable', role: 'status' },
        h('h2', {}, 'The full article could not be displayed'),
        h('p', { class: 'news-reader-copy' }, state.news.readerError || reader?.error || 'The publisher did not provide readable article text.'),
        article.summary ? h('p', { class: 'news-reader-excerpt' }, h('strong', {}, 'Publisher preview: '), article.summary) : null,
        h('button', { class: 'btn small', type: 'button', onclick: () => {
          state.news.readerContent = null;
          state.news.readerLoading = true;
          state.news.readerError = '';
          const retryId = ++state.news.readerRequestId;
          renderLibrary();
          void loadNewsArticle(article, retryId);
        } }, 'Try loading again'));
  const readingPane = h('article', { class: 'news-reader-article', style: `--reader-scale:${state.news.readerScale / 100}` },
    h('div', { class: 'news-reader-kicker' }, 'Reader mode'),
    h('h1', {}, reader?.title || article.title),
    h('div', { class: 'news-reader-byline' }, h('strong', {}, newsSourceLabel(article.source)), reader?.author ? h('span', {}, `· ${reader.author}`) : null, h('span', { 'aria-hidden': 'true' }, '·'), h('time', { datetime: dateValue || '' }, date)),
    h('p', { class: 'news-reader-game' }, `Game${Array.isArray(article.games) && article.games.length > 1 ? 's' : ''}: ${gameLabels}`),
    h('div', { class: 'news-reader-divider', 'aria-hidden': 'true' }),
    articleContent,
    reader?.available ? h('p', { class: 'news-reader-attribution' }, 'Article text is presented from the publisher’s public page.') : null,
    h('button', { class: 'btn primary news-reader-source', type: 'button', onclick: async () => {
      try { await window.api.openNewsSource(article.url); }
      catch (error) { showNotice(cleanDisplayMessage(error?.message) || 'Could not open the publisher page.', 'warning'); }
    } }, `Open original story at ${newsSourceLabel(article.source)}`));
  page.append(toolbar, readingPane);
  return page;
}

function route() {
  const newsReaderRoute = location.hash === '#/news/read';
  const newsRoute = location.hash === '#/news' || newsReaderRoute;
  const discoveryRoute = location.hash === '#/search' || location.hash.startsWith('#/search-game/');
  $('#search').hidden = discoveryRoute || newsRoute;
  $('#discoverySearch').hidden = !discoveryRoute;
  $('#newsSearch').hidden = !newsRoute;
  const libraryRoute = /^#\/game\/(.+)$/.exec(location.hash);
  const storeRoute = /^#\/search-game\/(.+)$/.exec(location.hash);
  let activeDetailKey = null;
  try { if (libraryRoute) activeDetailKey = `library:${decodeURIComponent(libraryRoute[1])}`; else if (storeRoute) activeDetailKey = `discovery:${decodeURIComponent(storeRoute[1])}`; } catch {}
  if (state.lastMurkyEventId && state.lastMurkyEventId !== activeDetailKey) {
    state.lastMurkyEventId = null;
    stopMurkyEvent();
  }
  if (location.hash === '#/search') {
    state.showSettings = false; state.showCustomization = false; state.showSearch = true; state.showNews = false; renderLibrary(); return;
  }
  const searchGame = location.hash.match(/^#\/search-game\/(.+)$/);
  if (searchGame) { state.showSettings = false; state.showCustomization = false; state.showSearch = true; state.showNews = false; renderStoreGameDetail(decodeURIComponent(searchGame[1])); return; }
  if (newsRoute) {
    state.showSettings = false; state.showCustomization = false; state.showSearch = false; state.showNews = true;
    if (!newsReaderRoute) state.news.activeArticle = null;
    renderLibrary(); return;
  }
  state.showNews = false;
  state.showSearch = false;
  const m = location.hash.match(/^#\/game\/(.+)$/);
  if (m) renderDetail(decodeURIComponent(m[1]));
  else { state.showSettings = location.hash === '#/settings' || state.showSettings && location.hash === '#/'; renderLibrary(); }
}

function renderStoreSearch() {
  const s = state.search;
  const searchInput = $('#discoverySearch');
  searchInput.value = s.query;
  const status = h('div', { class: 'discovery-status', role: 'status' });
  const filters = h('div', { class: 'store-filters', role: 'group', 'aria-label': 'Search stores' });
  const refinements = h('div', { class: 'discovery-refinements', role: 'group', 'aria-label': 'Discovery filters' });
  const shelves = h('div', { class: 'discovery-shelves' });
  const resultsHeading = h('div', { class: 'discovery-results-heading', hidden: true });
  const grid = h('div', { class: 'grid discovery-grid' });
  const sidebarFooter = h('div', { class: 'sidebar-footer discovery-sidebar-footer', role: 'status', 'aria-live': 'polite' },
    h('i', { class: 'sidebar-footer-dot', 'aria-hidden': 'true' }),
    h('div', { class: 'sidebar-footer-copy' }, h('span', { class: 'sidebar-footer-primary' }, 'Loading stores…'),
      h('small', { class: 'sidebar-footer-summary' }, 'Any price · Best match')));
  const discoverySidebar = h('aside', { class: `discovery-sidebar${state.discoverySidebarCollapsed ? ' is-collapsed' : ''}`, 'aria-label': 'Find games filters' });
  const discoveryToggle = sidebarToggleButton(state.discoverySidebarCollapsed, 'Find games', () => {
    state.discoverySidebarCollapsed = !state.discoverySidebarCollapsed;
    saveSidebarPreferences();
    list.classList.toggle('sidebar-collapsed', state.discoverySidebarCollapsed);
    discoverySidebar.classList.toggle('is-collapsed', state.discoverySidebarCollapsed);
    discoveryToggle.setAttribute('aria-expanded', String(!state.discoverySidebarCollapsed));
    discoveryToggle.setAttribute('aria-label', `${state.discoverySidebarCollapsed ? 'Expand' : 'Collapse'} Find games sidebar`);
    discoveryToggle.setAttribute('data-sidebar-tooltip', `${state.discoverySidebarCollapsed ? 'Expand' : 'Collapse'} Find games sidebar`);
    discoveryToggle.querySelector('.sidebar-toggle-icon').classList.toggle('is-collapsed', state.discoverySidebarCollapsed);
    discoveryToggle.querySelector('.sidebar-toggle-label').textContent = state.discoverySidebarCollapsed ? 'Filters' : 'Collapse filters';
  });
  discoverySidebar.append(discoveryToggle,
    h('div', { class: 'discovery-sidebar-scroll' },
      h('section', { class: 'discovery-filter-group' }, h('h2', {}, 'Stores'), filters),
      h('section', { class: 'discovery-filter-group' }, h('h2', {}, 'Filters'), refinements)), sidebarFooter);
  const resultsPane = h('div', { class: 'discovery-content' },
    h('div', { class: 'discovery-hero' },
      h('div', {}, h('span', { class: 'discovery-kicker' }, h('i', {}, ''), 'Game discovery'),
        h('h1', {}, 'Find your next game'), h('p', { class: 'note' }, 'Search store listings or explore this week’s popular picks.'))),
    shelves, resultsHeading, status, grid);
  const list = h('section', { class: `discovery-page${state.discoverySidebarCollapsed ? ' sidebar-collapsed' : ''}` }, discoverySidebar, resultsPane);
  s.view = { status, filters, refinements, shelves, resultsHeading, grid, sidebar: discoverySidebar, sidebarFooter, page: list };
  if (s.config) paintStoreFilters(); else window.api.getSearchConfig().then((config) => {
    s.config = config && typeof config === 'object' ? config : null;
    s.discoveryMetadata = s.config?.discoveryMetadata && typeof s.config.discoveryMetadata === 'object' ? s.config.discoveryMetadata : {};
    if (s.view?.filters === filters) { paintStoreFilters(); renderSearchResults(); }
  }).catch((error) => { status.textContent = cleanDisplayMessage(error?.message) || 'Could not load store settings.'; });
  paintDiscoveryRefinements();
  if (!s.weeklyRequested) loadWeeklyGames();
  renderDiscoveryShelves();
  renderSearchResults();
  return list;
}

function paintStoreFilters() {
  const s = state.search, filters = s.view?.filters;
  if (!filters || !s.config) return;
  filters.replaceChildren(...['Steam', 'GOG', 'Epic'].map((store) => {
    const selected = !!s.config.selected[store];
    const toggle = h('input', { type: 'checkbox', checked: !!s.config.selected[store], onchange: async (e) => {
      const row = e.target.closest('.store-filter');
      row?.classList.toggle('is-selected', e.target.checked);
      const selected = { ...s.config.selected, [store]: e.target.checked };
      try { s.config = await window.api.saveSearchStores(selected); state.settings.searchStores = { ...s.config.selected }; paintDiscoverySidebarFooter(); if (s.query.trim().length > 1) searchStoresNow(s.query); }
      catch (error) { e.target.checked = !e.target.checked; row?.classList.toggle('is-selected', e.target.checked); showNotice(error.message || 'Could not save store filters.', 'warning'); }
    } });
    toggle.className = 'store-switch';
    return h('label', { class: `store-filter${selected ? ' is-selected' : ''}`, 'data-sidebar-tooltip': `${store}${s.config.installed[store] ? ' · Installed' : ''}`, 'aria-label': `${store}${s.config.installed[store] ? ', Installed' : ''}` },
      platformTile(store), h('span', { class: 'store-filter-copy' }, h('span', { class: 'store-filter-name' }, store),
        s.config.installed[store] ? h('small', {}, 'Installed') : null), toggle);
  }));
  paintDiscoverySidebarFooter();
}

function paintDiscoverySidebarFooter() {
  const s = state.search, footer = s.view?.sidebarFooter;
  if (!footer) return;
  const selectedCount = Object.values(s.config?.selected || {}).filter(Boolean).length;
  footer.querySelector('.sidebar-footer-primary').textContent = s.config ? `${selectedCount} ${selectedCount === 1 ? 'store' : 'stores'} selected` : 'Loading stores…';
  const priceLabels = { any:'Any price', free:'Free', under10:'Under $10', '10to25':'$10–$24.99', '25to50':'$25–$49.99', '50plus':'$50+' };
  const sortLabels = { relevance:'Best match', 'price-asc':'Price: low to high', 'price-desc':'Price: high to low', discount:'Biggest discount', title:'Title A–Z' };
  const active = [priceLabels[s.priceRange] || 'Any price', sortLabels[s.sortBy] || 'Best match'];
  if (s.dealsOnly) active.push('Deals only');
  if (s.hideOwned) active.push('Hide owned');
  footer.querySelector('.sidebar-footer-summary').textContent = active.join(' · ');
}

function paintDiscoveryRefinements() {
  const s = state.search, controls = s.view?.refinements;
  if (!controls) return;
  const price = h('select', { class: 'discovery-select', 'aria-label': 'Price range', onchange: (e) => { s.priceRange = e.target.value; paintDiscoveryRefinements(); renderSearchResults(); } },
    ...[['any','Any price'],['free','Free'],['under10','Under $10'],['10to25','$10–$24.99'],['25to50','$25–$49.99'],['50plus','$50 and up']].map(([value, label]) => h('option', { value, selected: s.priceRange === value }, label)));
  const sort = h('select', { class: 'discovery-select', 'aria-label': 'Sort games', onchange: (e) => { s.sortBy = e.target.value; paintDiscoveryRefinements(); renderSearchResults(); } },
    ...[['relevance','Best match'],['price-asc','Price: low to high'],['price-desc','Price: high to low'],['discount','Biggest discount'],['title','Title A–Z']].map(([value, label]) => h('option', { value, selected: s.sortBy === value }, label)));
  const deals = h('input', { class: 'filter-switch', type: 'checkbox', checked: s.dealsOnly, onchange: (e) => { s.dealsOnly = e.target.checked; paintDiscoveryRefinements(); renderSearchResults(); } });
  const hideOwned = h('input', { class: 'filter-switch', type: 'checkbox', checked: s.hideOwned, onchange: (e) => { s.hideOwned = e.target.checked; paintDiscoveryRefinements(); renderSearchResults(); } });
  const filtersActive = s.priceRange !== 'any' || s.sortBy !== 'relevance' || s.dealsOnly || s.hideOwned;
  controls.replaceChildren(
    h('label', { class: 'discovery-control' }, h('span', {}, 'Price'), price),
    h('label', { class: 'discovery-control' }, h('span', {}, 'Sort by'), sort),
    h('label', { class: 'discovery-check switch-row' }, deals, h('span', {}, 'Deals only')),
    h('label', { class: 'discovery-check switch-row' }, hideOwned, h('span', {}, 'Hide owned')),
    ...(filtersActive ? [h('button', { class: 'discovery-clear', onclick: () => { s.priceRange = 'any'; s.sortBy = 'relevance'; s.dealsOnly = false; s.hideOwned = false; paintDiscoveryRefinements(); renderSearchResults(); } }, 'Reset filters')] : []));
  paintDiscoverySidebarFooter();
}

function discoveryPriceInfo(game) {
  if (!game || typeof game !== 'object') return { amount: null, discount: 0, onSale: false };
  const rawPrice = game.price;
  const price = rawPrice && typeof rawPrice === 'object' ? rawPrice : null;
  const amount = numberOrNull(price ? (price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final) : rawPrice);
  if (game.freeToPlay === true || game.isFreeToPlay === true) return { amount: 0, discount: 0, onSale: false };
  const gameSale = game.onSale === true || game.hasActiveDiscount === true || game.isOnSale === true || game.is_on_sale === true || game.discounted === true;
  const gameDiscount = percentValue(game.discountPercent ?? game.discount_percent ?? game.discountPercentage);
  const salePrice = price ? { ...price,
    amount: price.amount ?? price.currentPrice ?? price.current_price ?? price.salePrice ?? price.sale_price ?? price.finalPrice ?? price.final_price ?? price.final,
    originalAmount: price.originalAmount ?? price.original_amount ?? price.originalPrice ?? price.original_price ?? price.initialAmount ?? price.initial_amount ?? price.initialPrice ?? price.initial_price ?? price.regularPrice ?? price.regular_price ?? game.originalPrice ?? game.original_price,
    discountPercent: price.discountPercent ?? price.discount_percent ?? price.discountPercentage ?? price.discount_percentage ?? price.discount ?? price.salePercent ?? gameDiscount,
    onSale: price.onSale ?? price.isOnSale ?? price.is_on_sale ?? gameSale,
  } : null;
  const storeRows = Object.values(game.stores || {}).filter((store) => store && typeof store === 'object');
  const entries = storeRows.map((store) => store.price || store).filter((entry) => entry && typeof entry === 'object');
  const entryAmounts = entries.map((entry) => numberOrNull(entry.amount ?? entry.currentPrice ?? entry.current_price ?? entry.salePrice ?? entry.sale_price ?? entry.finalPrice ?? entry.final_price ?? entry.final)).filter((value) => value != null);
  const storeSale = storeRows.some((store) => store.isFreeToPlay !== true && store.freeToPlay !== true && (priceIsOnSale(store.price || store) || store.hasActiveDiscount === true || store.onSale === true));
  const isFree = amount === 0 || (entryAmounts.length > 0 && Math.min(...entryAmounts) <= 0) || storeRows.some((store) => store.isFreeToPlay === true || store.freeToPlay === true);
  if (isFree) return { amount: 0, discount: Math.max(gameDiscount, priceDiscount(salePrice || {}), ...entries.map(priceDiscount)), onSale: false };
  const discount = Math.max(gameDiscount, priceDiscount(salePrice || {}), ...entries.map(priceDiscount));
  const onSale = gameSale || priceIsOnSale(salePrice) || storeSale || entries.some(priceIsOnSale);
  if (amount != null) return { amount, discount, onSale };
  const bestAmount = entryAmounts.length ? Math.min(...entryAmounts) : null;
  return {
    amount: bestAmount,
    discount,
    onSale,
  };
}

function discoveryMetadataFor(name) {
  const key = normalizeTitle(typeof name === 'string' ? name : name?.name);
  const metadata = state.search.discoveryMetadata?.[key];
  return metadata && typeof metadata === 'object' ? metadata : { owned: false, tags: [], note: '' };
}
function discoveryTagsFor(name) {
  const tags = discoveryMetadataFor(name).tags;
  return Array.isArray(tags) ? tags.map(cleanDisplayMessage).filter(Boolean).slice(0, 2) : [];
}

async function saveDiscoveryMetadata(name, updates) {
  const result = await window.api.saveDiscoveryMetadata(name, updates);
  const key = cleanDisplayMessage(result?.key) || normalizeTitle(name);
  const metadata = result?.value && typeof result.value === 'object' ? result.value : { owned: false, tags: [], note: '' };
  state.search.discoveryMetadata = { ...(state.search.discoveryMetadata || {}) };
  if (metadata.owned || metadata.tags?.length || metadata.note) state.search.discoveryMetadata[key] = metadata;
  else delete state.search.discoveryMetadata[key];
  return metadata;
}

function discoveryGameOwned(game) {
  if (!game?.name) return false;
  return state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name)) || discoveryMetadataFor(game.name).owned === true;
}

function discoveryOwnedButton(game) {
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  const markedOwned = discoveryMetadataFor(game.name).owned === true;
  const button = h('button', {
    class: `discovery-own-toggle${inLibrary || markedOwned ? ' is-owned' : ''}`,
    type: 'button',
    'aria-pressed': inLibrary || markedOwned ? 'true' : 'false',
    title: inLibrary ? 'This game is already in your library' : markedOwned ? 'Remove the owned mark' : 'Mark this game as owned',
    disabled: inLibrary,
    onclick: async () => {
      if (inLibrary) return;
      const previousOwned = discoveryMetadataFor(game.name).owned === true;
      button.disabled = true;
      button.textContent = 'Saving…';
      try {
        await saveDiscoveryMetadata(game.name, { owned: !previousOwned });
        renderSearchResults();
      } catch (error) {
        button.disabled = false;
        button.textContent = previousOwned ? '✓ Owned' : '+ Mark owned';
        button.title = cleanDisplayMessage(error?.message) || 'Could not save the owned mark. Click to retry.';
        showNotice('Could not save the owned mark. Please try again.', 'warning');
      }
    },
  }, inLibrary ? 'In library' : markedOwned ? '✓ Owned' : '+ Mark owned');
  return button;
}

function filterDiscoveryGames(games) {
  const s = state.search;
  return games.filter((game) => {
    if (s.hideOwned && discoveryGameOwned(game)) return false;
    const { amount, onSale } = discoveryPriceInfo(game);
    if (s.dealsOnly && (game.freeToPlay === true || amount === 0 || !onSale)) return false;
    if (s.priceRange !== 'any') {
      if (amount == null) return false;
      if (s.priceRange === 'free' && amount !== 0) return false;
      if (s.priceRange === 'under10' && !(amount > 0 && amount < 10)) return false;
      if (s.priceRange === '10to25' && !(amount >= 10 && amount < 25)) return false;
      if (s.priceRange === '25to50' && !(amount >= 25 && amount < 50)) return false;
      if (s.priceRange === '50plus' && amount < 50) return false;
    }
    return true;
  });
}

function sortDiscoveryGames(games) {
  const sorted = [...games], sortBy = state.search.sortBy;
  if (sortBy === 'title') return sorted.sort((a, b) => a.name.localeCompare(b.name));
  if (sortBy === 'price-asc' || sortBy === 'price-desc') return sorted.sort((a, b) => {
    const aa = discoveryPriceInfo(a).amount, bb = discoveryPriceInfo(b).amount;
    if (aa == null) return 1; if (bb == null) return -1;
    return (sortBy === 'price-asc' ? aa - bb : bb - aa) || a.name.localeCompare(b.name);
  });
  if (sortBy === 'discount') return sorted.sort((a, b) => discoveryPriceInfo(b).discount - discoveryPriceInfo(a).discount || a.name.localeCompare(b.name));
  return sorted;
}

async function searchStoresNow(query) {
  const s = state.search, seq = ++s.sequence;
  s.loading = true; s.results = []; s.errors = []; s.message = ''; renderSearchResults();
  try {
    const response = await window.api.searchStoreGames(query.trim());
    if (seq !== s.sequence || query.trim() !== s.query.trim()) return;
    s.results = (Array.isArray(response?.results) ? response.results : []).filter((game) => game && typeof game === 'object' && cleanDisplayMessage(game.name));
    s.errors = (Array.isArray(response?.errors) ? response.errors : []).map((error) => {
      const store = cleanDisplayMessage(typeof error === 'object' && error ? error.store : '');
      const message = cleanDisplayMessage(typeof error === 'string' ? error : error?.message);
      if (!message && !store) return null;
      return { store, message: message || `${store} search could not load. Try again.` };
    }).filter(Boolean);
    s.message = cleanDisplayMessage(response?.message);
  } catch (error) { if (seq === s.sequence) { s.results = []; s.errors = [{ message: cleanDisplayMessage(error?.message) || 'Store search failed. Try again.' }]; s.message = ''; } }
  if (seq === s.sequence) { s.loading = false; renderSearchResults(); }
}

async function loadWeeklyGames() {
  const s = state.search;
  s.weeklyRequested = true; s.weeklyLoading = true; s.weeklyError = '';
  renderDiscoveryShelves();
  try { s.weekly = await window.api.getWeeklyGames(); }
  catch (error) { s.weeklyError = cleanDisplayMessage(error?.message) || 'Weekly picks could not be loaded.'; }
  s.weeklyLoading = false;
  renderDiscoveryShelves();
}

function discoveryShelfCard(game) {
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  const alreadyOwned = inLibrary || discoveryMetadataFor(game.name).owned === true;
  const art = discoveryArtwork(game);
  art.append(h('span', { class: 'rank-badge' }, `#${game.rank}`));
  if (alreadyOwned) art.append(h('span', { class: 'owned-badge' }, inLibrary ? 'In library' : 'Owned'));
  const movement = game.movement === 'new' ? 'New this week' : game.movement === 'up' ? `↑ ${game.movementBy}` : game.movement === 'down' ? `↓ ${game.movementBy}` : 'Holding rank';
  const price = game.freeToPlay ? 'Free to play' : game.price == null ? 'Price unavailable' : formatPrice(game.price, 'CAD');
  const priceInfo = discoveryPriceInfo(game);
  const priceMeta = priceInfo.discount > 0 ? `${priceInfo.discount}% off` : priceInfo.onSale ? 'On sale' : (game.weeks ? `${game.weeks} ${game.weeks === 1 ? 'week' : 'weeks'} on chart` : 'Steam price');
  const personalTags = discoveryTagsFor(game.name);
  const detailsUrl = `#/search-game/${encodeURIComponent(`weekly:${game.id}`)}`;
  const open = h('a', { class: 'discovery-open', href: detailsUrl }, 'Prices & stores');
  return h('article', { class: 'card discovery-card shelf-card' },
    h('a', { class: 'card-link', href: detailsUrl, 'aria-label': `View ${game.name} prices and stores` }, art, h('div', { class: 'name', title: game.name }, game.name)),
    gamePassBadge(game.name),
    h('div', { class: 'search-providers' }, h('span', { class: 'provider-chip' }, h('i', { class: 'dot Steam', 'aria-hidden': 'true' }), 'Steam'), h('span', { class: `rank-movement ${game.movement}` }, movement)),
    personalTags.length ? h('div', { class: 'personal-card-tags' }, personalTags.map((tag) => h('span', { class: 'personal-tag' }, tag))) : null,
    h('div', { class: 'discovery-price' }, h('strong', {}, price), h('small', {}, priceMeta)),
    h('div', { class: 'discovery-card-actions' }, discoveryOwnedButton(game), open));
}

function renderDiscoveryShelves() {
  const s = state.search, shelves = s.view?.shelves;
  if (!shelves) return;
  const searching = s.query.trim().length >= 2;
  shelves.hidden = searching;
  if (searching) return;
  if (s.weeklyLoading) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf' }, h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, 'Loading this week’s Steam picks and prices…')))));
    return;
  }
  const sourceGames = s.weekly?.games || [];
  if (!sourceGames.length) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf' }, h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, s.weeklyError || 'Weekly recommendations are temporarily unavailable. You can still search above.')))));
    return;
  }
  const games = sortDiscoveryGames(filterDiscoveryGames(sourceGames));
  if (!games.length) {
    shelves.replaceChildren(h('section', { class: 'discovery-shelf no-discovery-matches' }, h('h2', {}, 'No games match these filters'), h('p', { class: 'note' }, 'Try a wider price range or reset your discovery filters.'), h('button', { class: 'btn small', onclick: () => { s.priceRange = 'any'; s.sortBy = 'relevance'; s.dealsOnly = false; s.hideOwned = false; paintDiscoveryRefinements(); renderSearchResults(); } }, 'Reset filters')));
    return;
  }
  const candidates = games.filter((game) => !discoveryGameOwned(game) && !isGamePassTitle(game.name));
  const recommended = [...candidates.filter((game) => game.movement !== 'down'), ...candidates.filter((game) => game.movement === 'down')].slice(0, 12);
  const date = s.weekly.weekOf ? new Date(`${s.weekly.weekOf}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '';
  const passCatalogPending = state.settings.showGamePassBadges && !state.gamePassCatalogReady;
  const checkingPassCatalog = state.gamePassStatus.startsWith('Checking');
  const recommendationSection = passCatalogPending
    ? h('section', { class: 'discovery-shelf gamepass-recommendations-paused' },
      h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'),
        h('p', { class: 'note' }, checkingPassCatalog ? 'Checking PC Game Pass titles before showing recommendations…' : 'Recommendations are paused because the PC Game Pass catalog is unavailable.'))),
      !checkingPassCatalog ? h('button', { class: 'btn small', type: 'button', onclick: () => { void refreshGamePassCatalog().then(() => { if (location.hash === '#/search') renderLibrary(); }); } }, 'Try catalog again') : null)
    : h('section', { class: 'discovery-shelf' },
      h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'This week'), h('h2', {}, 'Recommended'), h('p', { class: 'note' }, 'Trending picks you don’t already own.'))),
      recommended.length ? h('div', { class: 'shelf-grid' }, recommended.map(discoveryShelfCard)) : h('p', { class: 'note' }, state.settings.showGamePassBadges ? 'This week’s picks are already owned or included with PC Game Pass. Try the full chart below.' : 'You already own this week’s picks. Try the full chart below.'));
  const popularSection = h('section', { class: 'discovery-shelf' },
    h('div', { class: 'shelf-heading' }, h('div', {}, h('span', { class: 'shelf-kicker' }, 'Steam chart'), h('h2', {}, 'Popular this week'), h('p', { class: 'note' }, `${s.weekly.source || 'Steam weekly chart'}${date ? ` · week of ${date}` : ''} · ranked by sales`))),
    h('div', { class: 'shelf-grid' }, games.slice(0, 18).map(discoveryShelfCard)));
  shelves.replaceChildren(recommendationSection, popularSection);
}

function renderSearchResults() {
  const s = state.search, viewData = s.view;
  if (!viewData?.grid) return;
  const queryActive = s.query.trim().length >= 2;
  const visibleResults = sortDiscoveryGames(filterDiscoveryGames(s.results));
  viewData.resultsHeading.hidden = !queryActive;
  viewData.resultsHeading.replaceChildren(h('h2', {}, 'Search results'), h('span', {}, `${visibleResults.length} of ${s.results.length} games`));
  viewData.grid.replaceChildren(...visibleResults.map((game) => {
    const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
    const alreadyOwned = inLibrary || discoveryMetadataFor(game.name).owned === true;
    const pricing = discoveryPriceInfo(game);
    const art = discoveryArtwork(game);
    if (alreadyOwned) art.append(h('span', { class: 'owned-badge' }, inLibrary ? 'In library' : 'Owned'));
    const personalTags = discoveryTagsFor(game.name);
    const providers = h('div', { class: 'search-providers' }, Object.keys(game.stores || {}).map((store) =>
      h('span', { class: 'provider-chip' }, h('i', { class: `dot ${store}`, 'aria-hidden': 'true' }), store)));
    return h('article', { class: 'card discovery-card' },
      h('a', { class: 'card-link', href: `#/search-game/${encodeURIComponent(game.id)}` }, art,
        h('div', { class: 'name', title: game.name }, game.name), providers),
      gamePassBadge(game.name),
      personalTags.length ? h('div', { class: 'personal-card-tags' }, personalTags.map((tag) => h('span', { class: 'personal-tag' }, tag))) : null,
      h('div', { class: 'discovery-price result-price' }, h('strong', {}, pricing.amount === 0 ? 'Free' : pricing.amount == null ? 'Check prices' : formatPrice(pricing.amount, 'CAD')), h('small', {}, pricing.discount > 0 ? `${pricing.discount}% off` : pricing.onSale ? 'On sale' : 'Best listed price')),
      h('div', { class: 'discovery-card-actions' }, discoveryOwnedButton(game), h('a', { class: 'discovery-open', href: `#/search-game/${encodeURIComponent(game.id)}` }, 'Store details')));
  }));
  const notes = [];
  if (s.loading) notes.push(h('p', { class: 'note' }, 'Searching stores…'));
  if (!s.loading && s.query.trim().length === 1) notes.push(h('p', { class: 'note' }, 'Enter one more character to search.'));
  if (!s.loading && queryActive && !s.results.length) notes.push(h('p', { class: 'note' }, s.message || 'No matching games found.'));
  else if (!s.loading && queryActive && !visibleResults.length) notes.push(h('p', { class: 'note' }, 'No results match these filters. Try a wider price range or reset the filters.'));
  for (const error of (Array.isArray(s.errors) ? s.errors : [])) {
    const store = cleanDisplayMessage(typeof error === 'object' && error ? error.store : '');
    const message = cleanDisplayMessage(typeof error === 'string' ? error : error?.message);
    if (message) notes.push(h('p', { class: 'note warning' }, `${store ? `${store}: ` : ''}${message}`));
  }
  viewData.status.replaceChildren(...notes);
  if (s.config) paintStoreFilters();
  renderDiscoveryShelves();
}

function formatPrice(value, currency) {
  const amount = Number(value);
  if (!Number.isFinite(amount)) return 'Price unavailable';
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: /^[A-Z]{3}$/.test(String(currency || '')) ? currency : 'CAD' }).format(amount); }
  catch { return `${amount.toFixed(2)} ${currency || 'CAD'}`; }
}

async function renderStoreGameDetail(id) {
  state.slice = null;
  const currentId = id;
  view.replaceChildren(h('a', { class: 'back', href: '#/search' }, '‹ Search'), h('div', { class: 'empty' }, h('h2', {}, 'Loading store details…')));
  let game;
  try { game = await window.api.getStoreGame(id); }
  catch (error) { if (location.hash === `#/search-game/${encodeURIComponent(currentId)}`) view.replaceChildren(h('a', { class: 'back', href: '#/search' }, '‹ Search'), h('div', { class: 'empty' }, h('h2', {}, 'Could not load game details'), h('p', {}, cleanDisplayMessage(error?.message) || 'Search for the game again.'))); return; }
  if (location.hash !== `#/search-game/${encodeURIComponent(currentId)}`) return;
  const inLibrary = state.games.some((owned) => normalizeTitle(owned.name) === normalizeTitle(game.name));
  let metadata = discoveryMetadataFor(game.name);
  const alreadyOwned = inLibrary || metadata.owned === true;
  const hero = discoveryArtwork(game);
  const ownedBadge = h('span', { class: 'owned-badge', hidden: !alreadyOwned }, inLibrary ? 'In library' : 'Owned');
  hero.append(ownedBadge);
  const gameEyebrow = h('span', { class: 'eyebrow' }, inLibrary ? 'In your library · store discovery' : metadata.owned ? 'Owned · store discovery' : 'Store discovery · not in your library');
  const gameTitle = h('div', { class: 'game-title-line' }, h('h1', {}, game.name), gamePassBadge(game.name));
  const ownedStatus = h('span', { class: 'note', role: 'status' });
  const personalStatus = h('span', { class: 'note', role: 'status' });
  const ownedButton = h('button', { class: `btn${!inLibrary && !metadata.owned ? ' primary' : ''}`, type: 'button', disabled: inLibrary, onclick: async () => {
    ownedButton.disabled = true; ownedButton.textContent = 'Saving…'; ownedStatus.textContent = 'Saving owned status…';
    try {
      metadata = await saveDiscoveryMetadata(game.name, { owned: metadata.owned !== true });
      ownedBadge.hidden = !(inLibrary || metadata.owned);
      ownedBadge.textContent = inLibrary ? 'In library' : 'Owned';
      gameEyebrow.textContent = inLibrary ? 'In your library · store discovery' : metadata.owned ? 'Owned · store discovery' : 'Store discovery · not in your library';
      ownedButton.textContent = inLibrary ? 'In your library' : metadata.owned ? 'Remove owned mark' : 'Mark as owned';
      ownedButton.className = `btn${!inLibrary && !metadata.owned ? ' primary' : ''}`;
      ownedButton.disabled = inLibrary;
      ownedStatus.textContent = metadata.owned ? 'Marked as owned on this device.' : 'Owned mark removed.';
      renderSearchResults();
    } catch (error) {
      ownedStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not save owned status.';
      ownedButton.disabled = inLibrary;
      ownedButton.textContent = metadata.owned ? 'Remove owned mark' : inLibrary ? 'In your library' : 'Mark as owned';
    }
  } }, inLibrary ? 'In your library' : metadata.owned ? 'Remove owned mark' : 'Mark as owned');
  const savedTags = Array.isArray(metadata.tags) ? metadata.tags.map(cleanDisplayMessage).filter(Boolean) : [];
  const tagsInput = h('input', { class: 'field', type: 'text', maxlength: '240', value: savedTags.join(', '), placeholder: 'Xbox, co-op, backlog', 'aria-label': 'Game tags, separated by commas' });
  const noteInput = h('textarea', { class: 'field personal-note-input', maxlength: '240', rows: '3', placeholder: 'A short reminder for later', 'aria-label': 'Personal note for this game' }, typeof metadata.note === 'string' ? metadata.note : '');
  const tagsPreview = h('div', { class: 'personal-tag-list', 'aria-label': 'Saved tags' }, savedTags.map((tag) => h('span', { class: 'personal-tag' }, tag)));
  tagsPreview.hidden = !savedTags.length;
  const savePersonalButton = h('button', { class: 'btn', type: 'button', onclick: async () => {
    const tags = [...new Set(tagsInput.value.split(',').map((tag) => tag.trim().replace(/\s+/g, ' ').slice(0, 28)).filter(Boolean))].slice(0, 8);
    const note = noteInput.value.trim().slice(0, 240);
    savePersonalButton.disabled = true; savePersonalButton.textContent = 'Saving…'; personalStatus.textContent = 'Saving your tags and note…';
    try {
      metadata = await saveDiscoveryMetadata(game.name, { tags, note });
      const currentTags = Array.isArray(metadata.tags) ? metadata.tags.map(cleanDisplayMessage).filter(Boolean) : [];
      tagsPreview.replaceChildren(...currentTags.map((tag) => h('span', { class: 'personal-tag' }, tag)));
      tagsPreview.hidden = !currentTags.length;
      personalStatus.textContent = 'Saved on this device.';
      renderSearchResults();
    } catch (error) { personalStatus.textContent = cleanDisplayMessage(error?.message) || 'Could not save your game details.'; }
    savePersonalButton.disabled = false; savePersonalButton.textContent = 'Save details';
  } }, 'Save details');
  const personalPanel = h('section', { class: 'settings-group discovery-personal' },
    h('div', { class: 'personal-heading' }, h('div', {}, h('h2', {}, 'Your notes & tags'), h('p', { class: 'note' }, 'Keep a short reminder and your own labels for this game.'))),
    h('label', { class: 'personal-field' }, 'Tags', tagsInput),
    h('p', { class: 'note personal-help' }, 'Separate tags with commas. For example: Xbox, co-op, backlog.'), tagsPreview,
    h('label', { class: 'personal-field' }, 'Note', noteInput),
    h('div', { class: 'personal-footer' }, savePersonalButton, personalStatus));
  const priceRows = [];
  const addRow = (label, price, currency, detail, action = null, highlight = false, extraClass = '') => {
    const unavailable = price == null;
    const amount = unavailable ? 'No current offer' : formatPrice(price, currency);
    priceRows.push(h('div', { class: `price-row${highlight ? ' lowest' : ''}${unavailable ? ' unavailable' : ''}${extraClass ? ` ${extraClass}` : ''}` }, h('div', {}, h('strong', {}, label), detail ? h('small', {}, detail) : null), h('span', { class: 'price-value' }, amount), action));
  };
  const storeOrder = ['Steam', 'GOG'];
  for (const store of ['Steam', 'GOG', 'Epic']) {
    if (!game.selected[store] || !game.stores[store]) continue;
    const item = game.stores[store], direct = game.direct[store];
    const urlOk = item.url && ['Steam', 'GOG', 'Epic'].includes(store);
    const open = urlOk ? h('button', { class: 'btn small', onclick: async () => {
      try { if (!await window.api.openStoreGame(id, store)) showNotice(`Could not resolve the ${store} store page.`, 'warning'); }
      catch (error) { showNotice(error.message || `Could not open ${store}.`, 'warning'); }
    } }, `Open ${store} page`) : null;
    const directPrice = direct?.price || (store === 'GOG' ? item.price : null);
    const updated = directPrice?.updatedAt ? ` · source updated ${new Date(directPrice.updatedAt).toLocaleDateString()}` : '';
    const label = store === 'Epic' ? 'Epic direct · EGDATA' : `${store} direct`;
    addRow(label, directPrice?.amount, directPrice?.currency, `${directPrice?.discountPercent ? `${directPrice.discountPercent}% off` : directPrice ? 'Store listing' : 'No current price returned by this store'}${updated}`, open);
  }
  const gg = game.gg;
  if (gg) {
    const retail = Number.isFinite(gg.currentRetail) ? gg.currentRetail : null;
    const keyshop = Number.isFinite(gg.currentKeyshops) ? gg.currentKeyshops : null;
    const values = [retail, keyshop].filter((value) => value != null);
    const best = values.length ? Math.min(...values) : null;
    const bestLabel = retail != null && retail === best ? 'Authorized retailer' : 'Third-party keyshop';
    const compare = () => h('a', { class: 'btn small', href: gg.url || 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'See offers');
    if (best != null) priceRows.push(h('div', { class: 'gg-best' },
      h('span', { class: 'gg-best-icon', 'aria-hidden': 'true' }, 'BEST'),
      h('div', {}, h('small', {}, 'Current best price'), h('strong', {}, formatPrice(best, gg.currency)), h('span', {}, `Lowest at an ${bestLabel.toLowerCase()}`))));
    const historic = (value) => Number.isFinite(value) ? `Historical low ${formatPrice(value, gg.currency)}` : 'No historical low available';
    addRow('Authorized retailers', retail, gg.currency, historic(gg.historicalRetail), compare(), retail != null && retail === best, 'gg-price-row');
    addRow('Third-party keyshops', keyshop, gg.currency, `${historic(gg.historicalKeyshops)} · resale marketplace`, compare(), keyshop != null && keyshop === best, 'gg-price-row');
    priceRows.push(h('p', { class: 'price-disclaimer' }, 'Retail offers come from authorized sellers. Third-party keyshop offers are resale listings and may have different buyer protections.'));
  } else if (!game.hasKey) {
    const ggSearch = new URL('https://gg.deals/games/'); ggSearch.searchParams.set('title', game.name);
    priceRows.push(h('div', { class: 'price-key-hint' }, h('span', { class: 'price-key-icon', 'aria-hidden': 'true' }, '↗'), h('div', {}, h('strong', {}, 'Unlock live price comparison'), h('p', {}, 'Add your GG.deals API key to compare authorized retail and third-party keyshop lows here.'), h('a', { class: 'external-link', href: '#/settings' }, 'Open settings'))));
    priceRows.push(h('a', { class: 'btn small external-link', href: ggSearch.href, target: '_blank', rel: 'noreferrer' }, 'Compare this game on GG.deals'));
  } else {
    const ggSearch = new URL('https://gg.deals/games/'); ggSearch.searchParams.set('title', game.name);
    if (game.ggError) priceRows.push(h('div', { class: 'price-error', role: 'status' }, h('span', { class: 'price-error-icon', 'aria-hidden': 'true' }, '!'), h('div', {}, h('strong', {}, 'GG.deals needs attention'), h('p', {}, game.ggError), h('div', { class: 'price-error-actions' },
      h('button', { class: 'btn small', onclick: () => renderStoreGameDetail(currentId) }, 'Retry prices'),
      h('a', { class: 'external-link', href: 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'Open GG.deals'),
      h('a', { class: 'external-link', href: '#/settings' }, 'API key settings')))));
    priceRows.push(h('a', { class: 'btn small external-link', href: ggSearch.href, target: '_blank', rel: 'noreferrer' }, 'Compare this game on GG.deals'));
  }
  if (!priceRows.length) priceRows.push(h('p', { class: 'note' }, 'No enabled store has a verified listing for this result.'));
  const priceHeading = h('div', { class: 'price-panel-heading' }, h('div', {}, h('span', { class: 'price-kicker' }, 'Price comparison'), h('h2', {}, 'Prices & stores')),
    gg ? h('span', { class: 'price-live-chip' }, h('i', {}, ''), `CANADA · ${gg.currency || 'CAD'}`) : h('span', { class: 'price-live-chip muted' }, 'STORE PRICES'));
  const content = h('div', { class: 'search-game-detail' },
      h('div', { class: 'search-game-heading' }, hero, h('div', {}, gameEyebrow, gameTitle, game.description ? h('p', { class: 'note' }, game.description) : null, h('div', { class: 'discovery-owned-control' }, ownedButton, ownedStatus))),
    h('section', { class: 'settings-group price-panel' }, priceHeading, ...priceRows,
      gg ? h('p', { class: 'note attribution' }, 'Price data by ', h('a', { href: gg.url || 'https://gg.deals/', target: '_blank', rel: 'noreferrer' }, 'GG.deals')) : null),
    personalPanel);
  view.replaceChildren(h('a', { class: 'back', href: '#/search' }, '‹ Search'), content);
  view.scrollTop = 0;
}

function scrollAnchor() {
  const viewTop = view.getBoundingClientRect().top;
  const candidate = [...view.querySelectorAll('.cover-launch')]
    .map((el) => ({ el, rect: el.getBoundingClientRect() }))
    .filter(({ rect }) => rect.bottom > viewTop + 1)
    .sort((a, b) => a.rect.top - b.rect.top)[0];
  if (!candidate) return null;
  const id = candidate.el.getAttribute('data-game-id');
  return { id, index: filtered().findIndex((game) => game.id === id), top: candidate.rect.top - viewTop };
}

function restoreScrollAnchor(anchor) {
  const list = state.slice?.list || filtered();
  if (!list.length) return;
  let index = list.findIndex((game) => game.id === anchor.id);
  if (index < 0) index = Math.min(Math.max(anchor.index, 0), list.length - 1);
  const row = Math.floor(index / (state.slice?.cols || gridMetrics(list).cols));
  let contentTop, rowH;
  if (state.slice) {
    const rect = view.getBoundingClientRect();
    contentTop = state.slice.topSpacer.getBoundingClientRect().top - rect.top + view.scrollTop;
    rowH = state.slice.rowH;
  } else {
    const grid = view.querySelector('.grid');
    if (!grid) return;
    const rect = view.getBoundingClientRect();
    contentTop = grid.getBoundingClientRect().top - rect.top + view.scrollTop;
    rowH = gridMetrics(list).rowH;
  }
  view.scrollTop = Math.max(0, contentTop + row * rowH - anchor.top);
}

window.addEventListener('umbrellalib:library-update', (event) => {
  const anchor = location.hash.startsWith('#/game/') ? null : scrollAnchor();
  state.games = event.detail;
  if (location.hash.startsWith('#/game/')) route();
  else if (!state.showSettings) {
    renderLibrary();
    if (anchor) requestAnimationFrame(() => restoreScrollAnchor(anchor));
  }
});

// ---- scanning UI ----
function setStatus(text) { $('#status').textContent = text; }

function onProgress(p) {
  state.scanning = p.pct < 1;
  const libraryScanStatus = document.querySelector('.library-sidebar .sidebar-footer-summary');
  if (libraryScanStatus) libraryScanStatus.textContent = state.scanning ? 'Scan in progress' : 'Library ready';
  $('#progress').hidden = !state.scanning;
  const pct = Math.max(0, Math.min(100, Math.round(p.pct * 100)));
  $('#progress i').style.width = `${pct}%`;
  $('#progress').setAttribute('aria-valuenow', String(pct));
  document.body.classList.toggle('is-scanning', state.scanning);
  $('#scanBtn').disabled = state.scanning;
  $('#scanBtn').textContent = state.scanning ? 'Scanning…' : 'Scan now';
  setStatus(state.scanning ? `${p.label} · ${p.found} found` : `${visibleGameCount()} games`);
}

function showNotice(message, kind = 'warning') {
  const notice = $('#notice');
  notice.textContent = message;
  notice.className = `notice ${kind}`;
  notice.hidden = false;
  clearTimeout(showNotice.timer);
  showNotice.timer = setTimeout(() => { notice.hidden = true; }, 6000);
}

function showLastScanReport() {
  const report = state.lastScanReport;
  if (!report) return;
  const dialog = h('dialog', { class: 'scan-report-dialog' },
    h('div', { class: 'dialog-heading' }, h('div', {}, h('span', { class: 'eyebrow' }, 'Library diagnostics'), h('h2', {}, 'Last scan')),
      h('button', { class: 'btn small', type: 'button', onclick: () => dialog.close(), 'aria-label': 'Close scan report' }, 'Close')),
    h('p', { class: 'note' }, `${new Date(report.at).toLocaleString()} · ${report.total} ${report.total === 1 ? 'game' : 'games'} found`),
    h('div', { class: 'scan-report-sources' }, report.sources.map(([source, count]) => h('div', { class: 'scan-report-row' }, h('span', {}, source), h('strong', {}, String(count))))),
    report.missingArt ? h('p', { class: 'note' }, `${report.missingArt} ${report.missingArt === 1 ? 'game has' : 'games have'} no cover art. Open a game and choose Find artwork to search for a better match.`) : null,
    report.errors.length ? h('section', { class: 'scan-report-errors' }, h('h3', {}, 'Sources that reported an issue'), report.errors.map((error) => h('p', { class: 'note warning' }, `${error.source}: ${error.message}`)))
      : h('p', { class: 'note success' }, 'All enabled scan sources finished without reporting an error.'),
    h('button', { class: 'btn primary', type: 'button', onclick: () => dialog.close() }, 'Done'));
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
}

function showUpdateDialog(update) {
  const dialog = h('dialog', { class: 'update-dialog' });
  const isPortable = update.portable === true;
  const canPreparePortable = isPortable && update.portableSignatureAvailable === true;
  const installerUnavailable = !isPortable && (!!update.installerFallback || !!update.manifestMissing);
  const initialStatus = isPortable
    ? canPreparePortable ? 'The signed portable package will be downloaded to a temporary folder, verified, and staged. Your current app stays untouched until you choose Apply.'
      : update.portableFallbackAvailable ? 'This release has a portable ZIP but no signature. UmbrellaLib will not apply an unsigned package.' : 'This release does not include a portable ZIP yet.'
    : update.installerFallback
      ? 'The signed installer updater could not be reached. Automatic installation is unavailable for this release; use the release page to review available downloads.'
      : update.manifestMissing
        ? 'This release is missing its signed installer update manifest. Automatic installation is unavailable.'
        : 'The signed update package will be verified before it is installed. UmbrellaLib will restart after installation.';
  const status = h('p', { class: `note${installerUnavailable || (isPortable && !canPreparePortable) ? ' warning' : ''}`, role: 'status', 'aria-live': 'polite' }, initialStatus);
  const progress = h('progress', { class: 'update-progress', hidden: true, max: 100, 'aria-label': 'Update progress' });
  let unlistenProgress = null;
  let portablePrepared = false;
  const updateButton = h('button', { class: 'btn primary', onclick: async () => {
    if (portablePrepared) {
      updateButton.disabled = true;
      updateButton.textContent = 'Applying…';
      status.className = 'note';
      status.textContent = 'UmbrellaLib will close, replace its portable files, and reopen. The previous version is kept until the new app stays open.';
      try {
        await new Promise((resolve) => setTimeout(resolve, 250));
        await window.api.applyPortableUpdate();
      } catch (error) {
        status.className = 'note error';
        status.textContent = `Could not start the update helper: ${cleanDisplayMessage(error?.message) || 'Try again.'}`;
        updateButton.disabled = false;
        updateButton.textContent = 'Apply update and restart';
      }
      return;
    }
    updateButton.disabled = true;
    updateButton.textContent = isPortable ? 'Preparing…' : 'Installing…';
    status.className = 'note';
    status.textContent = isPortable ? 'Downloading the signed portable package…' : 'Downloading and verifying the signed update…';
    progress.hidden = false;
    progress.removeAttribute('value');
    try {
      if (!unlistenProgress) {
        unlistenProgress = await window.api.onUpdateProgress((event) => {
          const total = Number(event?.total) || 0;
          const loaded = Math.max(0, Number(event?.loaded) || 0);
          if (total > 0) {
            progress.max = total;
            progress.value = Math.min(loaded, total);
          } else progress.removeAttribute('value');
          progress.setAttribute('aria-label', cleanDisplayMessage(event?.message) || 'Update progress');
          status.textContent = cleanDisplayMessage(event?.message) || 'Preparing update…';
        });
      }
      if (isPortable) {
        const result = await window.api.preparePortableUpdate(update.version);
        if (!result?.prepared || !result.signatureVerified) throw Error('The portable package was not verified and staged.');
        portablePrepared = true;
        progress.max = 1; progress.value = 1;
        status.className = 'note success';
        status.textContent = `UmbrellaLib ${update.version} is signed and ready. Apply it when you are ready to restart.`;
        updateButton.disabled = false;
        updateButton.textContent = 'Apply update and restart';
      } else {
        await window.api.installUpdate(update.version);
      }
    } catch (error) {
      status.className = 'note error';
      status.textContent = `Update failed: ${cleanDisplayMessage(error?.message) || 'The signature could not be verified or the download failed.'}`;
      updateButton.disabled = false;
      updateButton.textContent = 'Try again';
      progress.hidden = true;
    }
  } }, isPortable ? `Download and verify ${update.version}` : installerUnavailable ? 'Installer update unavailable' : `Update to ${update.version}`);
  updateButton.disabled = isPortable ? !canPreparePortable : installerUnavailable;
  dialog.append(h('h2', {}, `UmbrellaLib ${update.version} is available`),
    h('p', { class: 'note update-notes' }, update.notes || 'A new version is ready to install.'), status,
    progress,
    update.url ? h('a', { class: 'note external-link', href: update.url, target: '_blank', rel: 'noreferrer' }, 'Open this release on GitHub') : null,
    h('div', { class: 'row' }, updateButton, h('button', { class: 'btn', onclick: () => dialog.close() }, 'Later')));
  document.body.append(dialog);
  dialog.addEventListener('close', () => { unlistenProgress?.(); dialog.remove(); }, { once: true });
  dialog.showModal();
}

async function checkForUpdates(manual = false) {
  let result;
  try { result = await window.api.checkForUpdates(); }
  catch (error) {
    const detail = displayErrorMessage(error, 'The update service returned no error details.');
    if (manual) throw Error(`Update check failed: ${detail}`);
    showNotice(`Automatic update check failed: ${detail}`, 'warning');
    return 'Update check failed';
  }
  if (result.available) { showUpdateDialog(result); return `Version ${result.version} is available.`; }
  return 'You’re up to date.';
}

async function scan() {
  if (state.scanning) return;
  state.scanErrors = [];
  state.scanning = true;
  document.body.classList.add('is-scanning');
  $('#scanBtn').disabled = true;
  $('#progress').hidden = false;
  setStatus('Starting scan');
  try {
    const games = await window.api.scan();
    state.games = games;
    const bySource = new Map();
    for (const game of games) bySource.set(game.launcher || 'Other', (bySource.get(game.launcher || 'Other') || 0) + 1);
    state.lastScanReport = { at: Date.now(), total: games.length, sources: [...bySource].sort(([a], [b]) => a.localeCompare(b)), missingArt: games.filter((game) => !game.cover && !game.coverAlt).length, errors: [...state.scanErrors] };
    setStatus(`${visibleGameCount()} games`);
    route();
  } catch (error) {
    showNotice(`Scan failed: ${error?.message || error}`, 'warning');
  } finally {
    state.scanning = false;
    document.body.classList.remove('is-scanning');
    $('#scanBtn').disabled = false;
    $('#scanBtn').textContent = 'Scan now';
    $('#progress').hidden = true;
  }
}

$('#scanBtn').addEventListener('click', scan);
$('#libraryBtn').addEventListener('click', () => {
  state.showSettings = false; state.showCustomization = false; state.showSearch = false; state.showNews = false;
  if (location.hash !== '#/') location.hash = '#/'; else renderLibrary();
});
$('#discoveryBtn').addEventListener('click', () => {
  state.showSettings = false; state.showCustomization = false; state.showSearch = true; state.showNews = false;
  if (location.hash !== '#/search') location.hash = '#/search'; else renderLibrary();
});
$('#newsBtn').addEventListener('click', () => {
  state.showSettings = false; state.showCustomization = false; state.showSearch = false; state.showNews = true;
  if (location.hash !== '#/news') location.hash = '#/news'; else renderLibrary();
});
$('#settingsBtn').addEventListener('click', () => {
  state.showSearch = false; state.showNews = false; state.showSettings = true;
  state.showCustomization = false;
  if (location.hash !== '#/') location.hash = '#/'; else renderLibrary();
});
$('#search').addEventListener('input', (e) => {
  state.query = e.target.value;
  if (location.hash !== '#/' && location.hash !== '') location.hash = '#/';
  else renderLibrary();
});
$('#discoverySearch').addEventListener('input', (e) => {
  const s = state.search;
  s.query = e.target.value; clearTimeout(s.timer);
  if (s.query.trim().length < 2) { s.sequence++; s.loading = false; s.results = []; s.errors = []; s.message = ''; renderSearchResults(); return; }
  s.sequence++; s.loading = true; s.results = []; s.errors = []; s.message = ''; renderSearchResults();
  s.timer = setTimeout(() => searchStoresNow(s.query), 300);
});
$('#newsSearch').addEventListener('input', (e) => {
  const news = state.news;
  news.query = e.target.value;
  if (news.activeArticle) {
    news.activeArticle = null;
    if (location.hash !== '#/news') location.hash = '#/news';
  }
  news.items = [];
  news.visibleCount = 30;
  news.signature = '';
  news.loaded = false;
  news.failedAt = 0;
  news.error = '';
  news.warning = '';
  news.checkedGames = 0;
  news.progressRequestId = 0;
  clearTimeout(news.timer);
  news.timer = setTimeout(() => {
    void loadNews(false);
    renderLibrary();
  }, 400);
});
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key.toLowerCase() === 'f') { e.preventDefault(); if (!window.umbrellaGlisse?.focusSearch()) (state.showNews ? $('#newsSearch') : state.showSearch ? $('#discoverySearch') : $('#search')).focus(); }
  if (e.key === 'Escape' && location.hash === '#/news/read') closeNewsReader();
  if (e.key === 'Escape' && (location.hash.startsWith('#/game/') || location.hash.startsWith('#/search-game/'))) location.hash = location.hash.startsWith('#/search-game/') ? '#/search' : '#/';
});
window.addEventListener('hashchange', route);

// Windowed grid: repaint the visible slice on scroll / resize, throttled.
let scrollQueued = false;
view.addEventListener('scroll', () => {
  if (!state.slice || scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => { scrollQueued = false; paintSlice(); });
});
window.addEventListener('resize', () => {
  if (!state.slice) return;
  const m = gridMetrics(state.slice.list);
  state.slice.cols = m.cols; state.slice.rowH = m.rowH; state.slice.rows = m.rows;
  state.slice.startRow = state.slice.endRow = undefined;
  paintSlice();
});

window.api.onProgress(onProgress);
window.api.onNewsProgress((progress = {}) => {
  const news = state.news;
  if (!news.loading || news.progressRequestId !== Number(progress.requestId)) return;
  news.checkedGames = Number(progress.checked) || 0;
  news.totalGames = Number(progress.total) || news.totalGames;
  const status = $('.news-status');
  if (status) status.textContent = `Searching Google News: ${news.checkedGames} of ${news.totalGames} game${news.totalGames === 1 ? '' : 's'}…`;
});
window.api.onScanError((e) => { state.scanErrors.push({ source: e.source || 'Scan source', message: e.message || 'Unknown error' }); showNotice(`${e.source} scan failed: ${e.message}`, 'warning'); });
loadCustomization();
(async () => {
  const { games, scanning } = await window.api.getLibrary();
  state.games = games;
  state.scanning = scanning;
  if (scanning) { document.body.classList.add('is-scanning'); $('#progress').hidden = false; }
  state.settings = await window.api.getSettings(); state.settingsLoaded = true;
  state.search.discoveryMetadata = await window.api.getDiscoveryMetadata().catch(() => ({}));
  const settingStatus = await window.api.getSettingsStatus();
  state.emulatorStatus = settingStatus.emulators;
  state.folderStatus = settingStatus.folders;
  if (games.length) setStatus(`${visibleGameCount()} games`);
  if (state.settings.showGamePassBadges) state.gamePassStatus = 'Checking PC Game Pass catalog…';
  route();
  if (state.settings.showGamePassBadges) void refreshGamePassCatalog().then(() => route());
  if (state.settings.autoUpdateCheck !== false) setTimeout(() => checkForUpdates(false), 1800);
  // The main process starts a scan on launch; pick up its result when it finishes.
  const poll = setInterval(async () => {
    const r = await window.api.getLibrary();
    if (!r.scanning) {
      clearInterval(poll);
      if (r.games.length !== state.games.length || r.games.some((g, i) => g.id !== state.games[i]?.id || g.cover !== state.games[i]?.cover || g.icon !== state.games[i]?.icon || g.coverAlt !== state.games[i]?.coverAlt || g.name !== state.games[i]?.name)) {
        state.games = r.games;
        setStatus(`${visibleGameCount()} games`);
        route();
      } else if (!state.games.length) { setStatus('0 games'); route(); }
    }
  }, 700);
})();
