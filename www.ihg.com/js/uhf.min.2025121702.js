/*! jQuery sandbox - http://api.jquery.com/jQuery.noConflict/ */
if(!window.jQuery){
/*! jQuery v3.5.1 | (c) JS Foundation and other contributors | jquery.org/license */
!function(e,t){"use strict";"object"==typeof module&&"object"==typeof module.exports?module.exports=e.document?t(e,!0):function(e){if(!e.document)throw new Error("jQuery requires a window with a document");return t(e)}:t(e)}("undefined"!=typeof window?window:this,function(C,e){"use strict";var t=[],r=Object.getPrototypeOf,s=t.slice,g=t.flat?function(e){return t.flat.call(e)}:function(e){return t.concat.apply([],e)},u=t.push,i=t.indexOf,n={},o=n.toString,v=n.hasOwnProperty,a=v.toString,l=a.call(Object),y={},m=function(e){return"function"==typeof e&&"number"!=typeof e.nodeType},x=function(e){return null!=e&&e===e.window},E=C.document,c={type:!0,src:!0,nonce:!0,noModule:!0};function b(e,t,n){var r,i,o=(n=n||E).createElement("script");if(o.text=e,t)for(r in c)(i=t[r]||t.getAttribute&&t.getAttribute(r))&&o.setAttribute(r,i);n.head.appendChild(o).parentNode.removeChild(o)}function w(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?n[o.call(e)]||"object":typeof e}var f="3.5.1",S=function(e,t){return new S.fn.init(e,t)};function p(e){var t=!!e&&"length"in e&&e.length,n=w(e);return!m(e)&&!x(e)&&("array"===n||0===t||"number"==typeof t&&0<t&&t-1 in e)}S.fn=S.prototype={jquery:f,constructor:S,length:0,toArray:function(){return s.call(this)},get:function(e){return null==e?s.call(this):e<0?this[e+this.length]:this[e]},pushStack:function(e){var t=S.merge(this.constructor(),e);return t.prevObject=this,t},each:function(e){return S.each(this,e)},map:function(n){return this.pushStack(S.map(this,function(e,t){return n.call(e,t,e)}))},slice:function(){return this.pushStack(s.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},even:function(){return this.pushStack(S.grep(this,function(e,t){return(t+1)%2}))},odd:function(){return this.pushStack(S.grep(this,function(e,t){return t%2}))},eq:function(e){var t=this.length,n=+e+(e<0?t:0);return this.pushStack(0<=n&&n<t?[this[n]]:[])},end:function(){return this.prevObject||this.constructor()},push:u,sort:t.sort,splice:t.splice},S.extend=S.fn.extend=function(){var e,t,n,r,i,o,a=arguments[0]||{},s=1,u=arguments.length,l=!1;for("boolean"==typeof a&&(l=a,a=arguments[s]||{},s++),"object"==typeof a||m(a)||(a={}),s===u&&(a=this,s--);s<u;s++)if(null!=(e=arguments[s]))for(t in e)r=e[t],"__proto__"!==t&&a!==r&&(l&&r&&(S.isPlainObject(r)||(i=Array.isArray(r)))?(n=a[t],o=i&&!Array.isArray(n)?[]:i||S.isPlainObject(n)?n:{},i=!1,a[t]=S.extend(l,o,r)):void 0!==r&&(a[t]=r));return a},S.extend({expando:"jQuery"+(f+Math.random()).replace(/\D/g,""),isReady:!0,error:function(e){throw new Error(e)},noop:function(){},isPlainObject:function(e){var t,n;return!(!e||"[object Object]"!==o.call(e))&&(!(t=r(e))||"function"==typeof(n=v.call(t,"constructor")&&t.constructor)&&a.call(n)===l)},isEmptyObject:function(e){var t;for(t in e)return!1;return!0},globalEval:function(e,t,n){b(e,{nonce:t&&t.nonce},n)},each:function(e,t){var n,r=0;if(p(e)){for(n=e.length;r<n;r++)if(!1===t.call(e[r],r,e[r]))break}else for(r in e)if(!1===t.call(e[r],r,e[r]))break;return e},makeArray:function(e,t){var n=t||[];return null!=e&&(p(Object(e))?S.merge(n,"string"==typeof e?[e]:e):u.call(n,e)),n},inArray:function(e,t,n){return null==t?-1:i.call(t,e,n)},merge:function(e,t){for(var n=+t.length,r=0,i=e.length;r<n;r++)e[i++]=t[r];return e.length=i,e},grep:function(e,t,n){for(var r=[],i=0,o=e.length,a=!n;i<o;i++)!t(e[i],i)!==a&&r.push(e[i]);return r},map:function(e,t,n){var r,i,o=0,a=[];if(p(e))for(r=e.length;o<r;o++)null!=(i=t(e[o],o,n))&&a.push(i);else for(o in e)null!=(i=t(e[o],o,n))&&a.push(i);return g(a)},guid:1,support:y}),"function"==typeof Symbol&&(S.fn[Symbol.iterator]=t[Symbol.iterator]),S.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "),function(e,t){n["[object "+t+"]"]=t.toLowerCase()});var d=function(n){var e,d,b,o,i,h,f,g,w,u,l,T,C,a,E,v,s,c,y,S="sizzle"+1*new Date,p=n.document,k=0,r=0,m=ue(),x=ue(),A=ue(),N=ue(),D=function(e,t){return e===t&&(l=!0),0},j={}.hasOwnProperty,t=[],q=t.pop,L=t.push,H=t.push,O=t.slice,P=function(e,t){for(var n=0,r=e.length;n<r;n++)if(e[n]===t)return n;return-1},R="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",M="[\\x20\\t\\r\\n\\f]",I="(?:\\\\[\\da-fA-F]{1,6}"+M+"?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+",W="\\["+M+"*("+I+")(?:"+M+"*([*^$|!~]?=)"+M+"*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|("+I+"))|)"+M+"*\\]",F=":("+I+")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|"+W+")*)|.*)\\)|)",B=new RegExp(M+"+","g"),$=new RegExp("^"+M+"+|((?:^|[^\\\\])(?:\\\\.)*)"+M+"+$","g"),_=new RegExp("^"+M+"*,"+M+"*"),z=new RegExp("^"+M+"*([>+~]|"+M+")"+M+"*"),U=new RegExp(M+"|>"),X=new RegExp(F),V=new RegExp("^"+I+"$"),G={ID:new RegExp("^#("+I+")"),CLASS:new RegExp("^\\.("+I+")"),TAG:new RegExp("^("+I+"|[*])"),ATTR:new RegExp("^"+W),PSEUDO:new RegExp("^"+F),CHILD:new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+M+"*(even|odd|(([+-]|)(\\d*)n|)"+M+"*(?:([+-]|)"+M+"*(\\d+)|))"+M+"*\\)|)","i"),bool:new RegExp("^(?:"+R+")$","i"),needsContext:new RegExp("^"+M+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+M+"*((?:-\\d)?\\d*)"+M+"*\\)|)(?=[^-]|$)","i")},Y=/HTML$/i,Q=/^(?:input|select|textarea|button)$/i,J=/^h\d$/i,K=/^[^{]+\{\s*\[native \w/,Z=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,ee=/[+~]/,te=new RegExp("\\\\[\\da-fA-F]{1,6}"+M+"?|\\\\([^\\r\\n\\f])","g"),ne=function(e,t){var n="0x"+e.slice(1)-65536;return t||(n<0?String.fromCharCode(n+65536):String.fromCharCode(n>>10|55296,1023&n|56320))},re=/([\0-\x1f\x7f]|^-?\d)|^-$|[^\0-\x1f\x7f-\uFFFF\w-]/g,ie=function(e,t){return t?"\0"===e?"\ufffd":e.slice(0,-1)+"\\"+e.charCodeAt(e.length-1).toString(16)+" ":"\\"+e},oe=function(){T()},ae=be(function(e){return!0===e.disabled&&"fieldset"===e.nodeName.toLowerCase()},{dir:"parentNode",next:"legend"});try{H.apply(t=O.call(p.childNodes),p.childNodes),t[p.childNodes.length].nodeType}catch(e){H={apply:t.length?function(e,t){L.apply(e,O.call(t))}:function(e,t){var n=e.length,r=0;while(e[n++]=t[r++]);e.length=n-1}}}function se(t,e,n,r){var i,o,a,s,u,l,c,f=e&&e.ownerDocument,p=e?e.nodeType:9;if(n=n||[],"string"!=typeof t||!t||1!==p&&9!==p&&11!==p)return n;if(!r&&(T(e),e=e||C,E)){if(11!==p&&(u=Z.exec(t)))if(i=u[1]){if(9===p){if(!(a=e.getElementById(i)))return n;if(a.id===i)return n.push(a),n}else if(f&&(a=f.getElementById(i))&&y(e,a)&&a.id===i)return n.push(a),n}else{if(u[2])return H.apply(n,e.getElementsByTagName(t)),n;if((i=u[3])&&d.getElementsByClassName&&e.getElementsByClassName)return H.apply(n,e.getElementsByClassName(i)),n}if(d.qsa&&!N[t+" "]&&(!v||!v.test(t))&&(1!==p||"object"!==e.nodeName.toLowerCase())){if(c=t,f=e,1===p&&(U.test(t)||z.test(t))){(f=ee.test(t)&&ye(e.parentNode)||e)===e&&d.scope||((s=e.getAttribute("id"))?s=s.replace(re,ie):e.setAttribute("id",s=S)),o=(l=h(t)).length;while(o--)l[o]=(s?"#"+s:":scope")+" "+xe(l[o]);c=l.join(",")}try{return H.apply(n,f.querySelectorAll(c)),n}catch(e){N(t,!0)}finally{s===S&&e.removeAttribute("id")}}}return g(t.replace($,"$1"),e,n,r)}function ue(){var r=[];return function e(t,n){return r.push(t+" ")>b.cacheLength&&delete e[r.shift()],e[t+" "]=n}}function le(e){return e[S]=!0,e}function ce(e){var t=C.createElement("fieldset");try{return!!e(t)}catch(e){return!1}finally{t.parentNode&&t.parentNode.removeChild(t),t=null}}function fe(e,t){var n=e.split("|"),r=n.length;while(r--)b.attrHandle[n[r]]=t}function pe(e,t){var n=t&&e,r=n&&1===e.nodeType&&1===t.nodeType&&e.sourceIndex-t.sourceIndex;if(r)return r;if(n)while(n=n.nextSibling)if(n===t)return-1;return e?1:-1}function de(t){return function(e){return"input"===e.nodeName.toLowerCase()&&e.type===t}}function he(n){return function(e){var t=e.nodeName.toLowerCase();return("input"===t||"button"===t)&&e.type===n}}function ge(t){return function(e){return"form"in e?e.parentNode&&!1===e.disabled?"label"in e?"label"in e.parentNode?e.parentNode.disabled===t:e.disabled===t:e.isDisabled===t||e.isDisabled!==!t&&ae(e)===t:e.disabled===t:"label"in e&&e.disabled===t}}function ve(a){return le(function(o){return o=+o,le(function(e,t){var n,r=a([],e.length,o),i=r.length;while(i--)e[n=r[i]]&&(e[n]=!(t[n]=e[n]))})})}function ye(e){return e&&"undefined"!=typeof e.getElementsByTagName&&e}for(e in d=se.support={},i=se.isXML=function(e){var t=e.namespaceURI,n=(e.ownerDocument||e).documentElement;return!Y.test(t||n&&n.nodeName||"HTML")},T=se.setDocument=function(e){var t,n,r=e?e.ownerDocument||e:p;return r!=C&&9===r.nodeType&&r.documentElement&&(a=(C=r).documentElement,E=!i(C),p!=C&&(n=C.defaultView)&&n.top!==n&&(n.addEventListener?n.addEventListener("unload",oe,!1):n.attachEvent&&n.attachEvent("onunload",oe)),d.scope=ce(function(e){return a.appendChild(e).appendChild(C.createElement("div")),"undefined"!=typeof e.querySelectorAll&&!e.querySelectorAll(":scope fieldset div").length}),d.attributes=ce(function(e){return e.className="i",!e.getAttribute("className")}),d.getElementsByTagName=ce(function(e){return e.appendChild(C.createComment("")),!e.getElementsByTagName("*").length}),d.getElementsByClassName=K.test(C.getElementsByClassName),d.getById=ce(function(e){return a.appendChild(e).id=S,!C.getElementsByName||!C.getElementsByName(S).length}),d.getById?(b.filter.ID=function(e){var t=e.replace(te,ne);return function(e){return e.getAttribute("id")===t}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n=t.getElementById(e);return n?[n]:[]}}):(b.filter.ID=function(e){var n=e.replace(te,ne);return function(e){var t="undefined"!=typeof e.getAttributeNode&&e.getAttributeNode("id");return t&&t.value===n}},b.find.ID=function(e,t){if("undefined"!=typeof t.getElementById&&E){var n,r,i,o=t.getElementById(e);if(o){if((n=o.getAttributeNode("id"))&&n.value===e)return[o];i=t.getElementsByName(e),r=0;while(o=i[r++])if((n=o.getAttributeNode("id"))&&n.value===e)return[o]}return[]}}),b.find.TAG=d.getElementsByTagName?function(e,t){return"undefined"!=typeof t.getElementsByTagName?t.getElementsByTagName(e):d.qsa?t.querySelectorAll(e):void 0}:function(e,t){var n,r=[],i=0,o=t.getElementsByTagName(e);if("*"===e){while(n=o[i++])1===n.nodeType&&r.push(n);return r}return o},b.find.CLASS=d.getElementsByClassName&&function(e,t){if("undefined"!=typeof t.getElementsByClassName&&E)return t.getElementsByClassName(e)},s=[],v=[],(d.qsa=K.test(C.querySelectorAll))&&(ce(function(e){var t;a.appendChild(e).innerHTML="<a id='"+S+"'></a><select id='"+S+"-\r\\' msallowcapture=''><option selected=''></option></select>",e.querySelectorAll("[msallowcapture^='']").length&&v.push("[*^$]="+M+"*(?:''|\"\")"),e.querySelectorAll("[selected]").length||v.push("\\["+M+"*(?:value|"+R+")"),e.querySelectorAll("[id~="+S+"-]").length||v.push("~="),(t=C.createElement("input")).setAttribute("name",""),e.appendChild(t),e.querySelectorAll("[name='']").length||v.push("\\["+M+"*name"+M+"*="+M+"*(?:''|\"\")"),e.querySelectorAll(":checked").length||v.push(":checked"),e.querySelectorAll("a#"+S+"+*").length||v.push(".#.+[+~]"),e.querySelectorAll("\\\f"),v.push("[\\r\\n\\f]")}),ce(function(e){e.innerHTML="<a href='' disabled='disabled'></a><select disabled='disabled'><option/></select>";var t=C.createElement("input");t.setAttribute("type","hidden"),e.appendChild(t).setAttribute("name","D"),e.querySelectorAll("[name=d]").length&&v.push("name"+M+"*[*^$|!~]?="),2!==e.querySelectorAll(":enabled").length&&v.push(":enabled",":disabled"),a.appendChild(e).disabled=!0,2!==e.querySelectorAll(":disabled").length&&v.push(":enabled",":disabled"),e.querySelectorAll("*,:x"),v.push(",.*:")})),(d.matchesSelector=K.test(c=a.matches||a.webkitMatchesSelector||a.mozMatchesSelector||a.oMatchesSelector||a.msMatchesSelector))&&ce(function(e){d.disconnectedMatch=c.call(e,"*"),c.call(e,"[s!='']:x"),s.push("!=",F)}),v=v.length&&new RegExp(v.join("|")),s=s.length&&new RegExp(s.join("|")),t=K.test(a.compareDocumentPosition),y=t||K.test(a.contains)?function(e,t){var n=9===e.nodeType?e.documentElement:e,r=t&&t.parentNode;return e===r||!(!r||1!==r.nodeType||!(n.contains?n.contains(r):e.compareDocumentPosition&&16&e.compareDocumentPosition(r)))}:function(e,t){if(t)while(t=t.parentNode)if(t===e)return!0;return!1},D=t?function(e,t){if(e===t)return l=!0,0;var n=!e.compareDocumentPosition-!t.compareDocumentPosition;return n||(1&(n=(e.ownerDocument||e)==(t.ownerDocument||t)?e.compareDocumentPosition(t):1)||!d.sortDetached&&t.compareDocumentPosition(e)===n?e==C||e.ownerDocument==p&&y(p,e)?-1:t==C||t.ownerDocument==p&&y(p,t)?1:u?P(u,e)-P(u,t):0:4&n?-1:1)}:function(e,t){if(e===t)return l=!0,0;var n,r=0,i=e.parentNode,o=t.parentNode,a=[e],s=[t];if(!i||!o)return e==C?-1:t==C?1:i?-1:o?1:u?P(u,e)-P(u,t):0;if(i===o)return pe(e,t);n=e;while(n=n.parentNode)a.unshift(n);n=t;while(n=n.parentNode)s.unshift(n);while(a[r]===s[r])r++;return r?pe(a[r],s[r]):a[r]==p?-1:s[r]==p?1:0}),C},se.matches=function(e,t){return se(e,null,null,t)},se.matchesSelector=function(e,t){if(T(e),d.matchesSelector&&E&&!N[t+" "]&&(!s||!s.test(t))&&(!v||!v.test(t)))try{var n=c.call(e,t);if(n||d.disconnectedMatch||e.document&&11!==e.document.nodeType)return n}catch(e){N(t,!0)}return 0<se(t,C,null,[e]).length},se.contains=function(e,t){return(e.ownerDocument||e)!=C&&T(e),y(e,t)},se.attr=function(e,t){(e.ownerDocument||e)!=C&&T(e);var n=b.attrHandle[t.toLowerCase()],r=n&&j.call(b.attrHandle,t.toLowerCase())?n(e,t,!E):void 0;return void 0!==r?r:d.attributes||!E?e.getAttribute(t):(r=e.getAttributeNode(t))&&r.specified?r.value:null},se.escape=function(e){return(e+"").replace(re,ie)},se.error=function(e){throw new Error("Syntax error, unrecognized expression: "+e)},se.uniqueSort=function(e){var t,n=[],r=0,i=0;if(l=!d.detectDuplicates,u=!d.sortStable&&e.slice(0),e.sort(D),l){while(t=e[i++])t===e[i]&&(r=n.push(i));while(r--)e.splice(n[r],1)}return u=null,e},o=se.getText=function(e){var t,n="",r=0,i=e.nodeType;if(i){if(1===i||9===i||11===i){if("string"==typeof e.textContent)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=o(e)}else if(3===i||4===i)return e.nodeValue}else while(t=e[r++])n+=o(t);return n},(b=se.selectors={cacheLength:50,createPseudo:le,match:G,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(e){return e[1]=e[1].replace(te,ne),e[3]=(e[3]||e[4]||e[5]||"").replace(te,ne),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)},CHILD:function(e){return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||se.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&se.error(e[0]),e},PSEUDO:function(e){var t,n=!e[6]&&e[2];return G.CHILD.test(e[0])?null:(e[3]?e[2]=e[4]||e[5]||"":n&&X.test(n)&&(t=h(n,!0))&&(t=n.indexOf(")",n.length-t)-n.length)&&(e[0]=e[0].slice(0,t),e[2]=n.slice(0,t)),e.slice(0,3))}},filter:{TAG:function(e){var t=e.replace(te,ne).toLowerCase();return"*"===e?function(){return!0}:function(e){return e.nodeName&&e.nodeName.toLowerCase()===t}},CLASS:function(e){var t=m[e+" "];return t||(t=new RegExp("(^|"+M+")"+e+"("+M+"|$)"))&&m(e,function(e){return t.test("string"==typeof e.className&&e.className||"undefined"!=typeof e.getAttribute&&e.getAttribute("class")||"")})},ATTR:function(n,r,i){return function(e){var t=se.attr(e,n);return null==t?"!="===r:!r||(t+="","="===r?t===i:"!="===r?t!==i:"^="===r?i&&0===t.indexOf(i):"*="===r?i&&-1<t.indexOf(i):"$="===r?i&&t.slice(-i.length)===i:"~="===r?-1<(" "+t.replace(B," ")+" ").indexOf(i):"|="===r&&(t===i||t.slice(0,i.length+1)===i+"-"))}},CHILD:function(h,e,t,g,v){var y="nth"!==h.slice(0,3),m="last"!==h.slice(-4),x="of-type"===e;return 1===g&&0===v?function(e){return!!e.parentNode}:function(e,t,n){var r,i,o,a,s,u,l=y!==m?"nextSibling":"previousSibling",c=e.parentNode,f=x&&e.nodeName.toLowerCase(),p=!n&&!x,d=!1;if(c){if(y){while(l){a=e;while(a=a[l])if(x?a.nodeName.toLowerCase()===f:1===a.nodeType)return!1;u=l="only"===h&&!u&&"nextSibling"}return!0}if(u=[m?c.firstChild:c.lastChild],m&&p){d=(s=(r=(i=(o=(a=c)[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===k&&r[1])&&r[2],a=s&&c.childNodes[s];while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if(1===a.nodeType&&++d&&a===e){i[h]=[k,s,d];break}}else if(p&&(d=s=(r=(i=(o=(a=e)[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]||[])[0]===k&&r[1]),!1===d)while(a=++s&&a&&a[l]||(d=s=0)||u.pop())if((x?a.nodeName.toLowerCase()===f:1===a.nodeType)&&++d&&(p&&((i=(o=a[S]||(a[S]={}))[a.uniqueID]||(o[a.uniqueID]={}))[h]=[k,d]),a===e))break;return(d-=v)===g||d%g==0&&0<=d/g}}},PSEUDO:function(e,o){var t,a=b.pseudos[e]||b.setFilters[e.toLowerCase()]||se.error("unsupported pseudo: "+e);return a[S]?a(o):1<a.length?(t=[e,e,"",o],b.setFilters.hasOwnProperty(e.toLowerCase())?le(function(e,t){var n,r=a(e,o),i=r.length;while(i--)e[n=P(e,r[i])]=!(t[n]=r[i])}):function(e){return a(e,0,t)}):a}},pseudos:{not:le(function(e){var r=[],i=[],s=f(e.replace($,"$1"));return s[S]?le(function(e,t,n,r){var i,o=s(e,null,r,[]),a=e.length;while(a--)(i=o[a])&&(e[a]=!(t[a]=i))}):function(e,t,n){return r[0]=e,s(r,null,n,i),r[0]=null,!i.pop()}}),has:le(function(t){return function(e){return 0<se(t,e).length}}),contains:le(function(t){return t=t.replace(te,ne),function(e){return-1<(e.textContent||o(e)).indexOf(t)}}),lang:le(function(n){return V.test(n||"")||se.error("unsupported lang: "+n),n=n.replace(te,ne).toLowerCase(),function(e){var t;do{if(t=E?e.lang:e.getAttribute("xml:lang")||e.getAttribute("lang"))return(t=t.toLowerCase())===n||0===t.indexOf(n+"-")}while((e=e.parentNode)&&1===e.nodeType);return!1}}),target:function(e){var t=n.location&&n.location.hash;return t&&t.slice(1)===e.id},root:function(e){return e===a},focus:function(e){return e===C.activeElement&&(!C.hasFocus||C.hasFocus())&&!!(e.type||e.href||~e.tabIndex)},enabled:ge(!1),disabled:ge(!0),checked:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&!!e.checked||"option"===t&&!!e.selected},selected:function(e){return e.parentNode&&e.parentNode.selectedIndex,!0===e.selected},empty:function(e){for(e=e.firstChild;e;e=e.nextSibling)if(e.nodeType<6)return!1;return!0},parent:function(e){return!b.pseudos.empty(e)},header:function(e){return J.test(e.nodeName)},input:function(e){return Q.test(e.nodeName)},button:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&"button"===e.type||"button"===t},text:function(e){var t;return"input"===e.nodeName.toLowerCase()&&"text"===e.type&&(null==(t=e.getAttribute("type"))||"text"===t.toLowerCase())},first:ve(function(){return[0]}),last:ve(function(e,t){return[t-1]}),eq:ve(function(e,t,n){return[n<0?n+t:n]}),even:ve(function(e,t){for(var n=0;n<t;n+=2)e.push(n);return e}),odd:ve(function(e,t){for(var n=1;n<t;n+=2)e.push(n);return e}),lt:ve(function(e,t,n){for(var r=n<0?n+t:t<n?t:n;0<=--r;)e.push(r);return e}),gt:ve(function(e,t,n){for(var r=n<0?n+t:n;++r<t;)e.push(r);return e})}}).pseudos.nth=b.pseudos.eq,{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})b.pseudos[e]=de(e);for(e in{submit:!0,reset:!0})b.pseudos[e]=he(e);function me(){}function xe(e){for(var t=0,n=e.length,r="";t<n;t++)r+=e[t].value;return r}function be(s,e,t){var u=e.dir,l=e.next,c=l||u,f=t&&"parentNode"===c,p=r++;return e.first?function(e,t,n){while(e=e[u])if(1===e.nodeType||f)return s(e,t,n);return!1}:function(e,t,n){var r,i,o,a=[k,p];if(n){while(e=e[u])if((1===e.nodeType||f)&&s(e,t,n))return!0}else while(e=e[u])if(1===e.nodeType||f)if(i=(o=e[S]||(e[S]={}))[e.uniqueID]||(o[e.uniqueID]={}),l&&l===e.nodeName.toLowerCase())e=e[u]||e;else{if((r=i[c])&&r[0]===k&&r[1]===p)return a[2]=r[2];if((i[c]=a)[2]=s(e,t,n))return!0}return!1}}function we(i){return 1<i.length?function(e,t,n){var r=i.length;while(r--)if(!i[r](e,t,n))return!1;return!0}:i[0]}function Te(e,t,n,r,i){for(var o,a=[],s=0,u=e.length,l=null!=t;s<u;s++)(o=e[s])&&(n&&!n(o,r,i)||(a.push(o),l&&t.push(s)));return a}function Ce(d,h,g,v,y,e){return v&&!v[S]&&(v=Ce(v)),y&&!y[S]&&(y=Ce(y,e)),le(function(e,t,n,r){var i,o,a,s=[],u=[],l=t.length,c=e||function(e,t,n){for(var r=0,i=t.length;r<i;r++)se(e,t[r],n);return n}(h||"*",n.nodeType?[n]:n,[]),f=!d||!e&&h?c:Te(c,s,d,n,r),p=g?y||(e?d:l||v)?[]:t:f;if(g&&g(f,p,n,r),v){i=Te(p,u),v(i,[],n,r),o=i.length;while(o--)(a=i[o])&&(p[u[o]]=!(f[u[o]]=a))}if(e){if(y||d){if(y){i=[],o=p.length;while(o--)(a=p[o])&&i.push(f[o]=a);y(null,p=[],i,r)}o=p.length;while(o--)(a=p[o])&&-1<(i=y?P(e,a):s[o])&&(e[i]=!(t[i]=a))}}else p=Te(p===t?p.splice(l,p.length):p),y?y(null,t,p,r):H.apply(t,p)})}function Ee(e){for(var i,t,n,r=e.length,o=b.relative[e[0].type],a=o||b.relative[" "],s=o?1:0,u=be(function(e){return e===i},a,!0),l=be(function(e){return-1<P(i,e)},a,!0),c=[function(e,t,n){var r=!o&&(n||t!==w)||((i=t).nodeType?u(e,t,n):l(e,t,n));return i=null,r}];s<r;s++)if(t=b.relative[e[s].type])c=[be(we(c),t)];else{if((t=b.filter[e[s].type].apply(null,e[s].matches))[S]){for(n=++s;n<r;n++)if(b.relative[e[n].type])break;return Ce(1<s&&we(c),1<s&&xe(e.slice(0,s-1).concat({value:" "===e[s-2].type?"*":""})).replace($,"$1"),t,s<n&&Ee(e.slice(s,n)),n<r&&Ee(e=e.slice(n)),n<r&&xe(e))}c.push(t)}return we(c)}return me.prototype=b.filters=b.pseudos,b.setFilters=new me,h=se.tokenize=function(e,t){var n,r,i,o,a,s,u,l=x[e+" "];if(l)return t?0:l.slice(0);a=e,s=[],u=b.preFilter;while(a){for(o in n&&!(r=_.exec(a))||(r&&(a=a.slice(r[0].length)||a),s.push(i=[])),n=!1,(r=z.exec(a))&&(n=r.shift(),i.push({value:n,type:r[0].replace($," ")}),a=a.slice(n.length)),b.filter)!(r=G[o].exec(a))||u[o]&&!(r=u[o](r))||(n=r.shift(),i.push({value:n,type:o,matches:r}),a=a.slice(n.length));if(!n)break}return t?a.length:a?se.error(e):x(e,s).slice(0)},f=se.compile=function(e,t){var n,v,y,m,x,r,i=[],o=[],a=A[e+" "];if(!a){t||(t=h(e)),n=t.length;while(n--)(a=Ee(t[n]))[S]?i.push(a):o.push(a);(a=A(e,(v=o,m=0<(y=i).length,x=0<v.length,r=function(e,t,n,r,i){var o,a,s,u=0,l="0",c=e&&[],f=[],p=w,d=e||x&&b.find.TAG("*",i),h=k+=null==p?1:Math.random()||.1,g=d.length;for(i&&(w=t==C||t||i);l!==g&&null!=(o=d[l]);l++){if(x&&o){a=0,t||o.ownerDocument==C||(T(o),n=!E);while(s=v[a++])if(s(o,t||C,n)){r.push(o);break}i&&(k=h)}m&&((o=!s&&o)&&u--,e&&c.push(o))}if(u+=l,m&&l!==u){a=0;while(s=y[a++])s(c,f,t,n);if(e){if(0<u)while(l--)c[l]||f[l]||(f[l]=q.call(r));f=Te(f)}H.apply(r,f),i&&!e&&0<f.length&&1<u+y.length&&se.uniqueSort(r)}return i&&(k=h,w=p),c},m?le(r):r))).selector=e}return a},g=se.select=function(e,t,n,r){var i,o,a,s,u,l="function"==typeof e&&e,c=!r&&h(e=l.selector||e);if(n=n||[],1===c.length){if(2<(o=c[0]=c[0].slice(0)).length&&"ID"===(a=o[0]).type&&9===t.nodeType&&E&&b.relative[o[1].type]){if(!(t=(b.find.ID(a.matches[0].replace(te,ne),t)||[])[0]))return n;l&&(t=t.parentNode),e=e.slice(o.shift().value.length)}i=G.needsContext.test(e)?0:o.length;while(i--){if(a=o[i],b.relative[s=a.type])break;if((u=b.find[s])&&(r=u(a.matches[0].replace(te,ne),ee.test(o[0].type)&&ye(t.parentNode)||t))){if(o.splice(i,1),!(e=r.length&&xe(o)))return H.apply(n,r),n;break}}}return(l||f(e,c))(r,t,!E,n,!t||ee.test(e)&&ye(t.parentNode)||t),n},d.sortStable=S.split("").sort(D).join("")===S,d.detectDuplicates=!!l,T(),d.sortDetached=ce(function(e){return 1&e.compareDocumentPosition(C.createElement("fieldset"))}),ce(function(e){return e.innerHTML="<a href='#'></a>","#"===e.firstChild.getAttribute("href")})||fe("type|href|height|width",function(e,t,n){if(!n)return e.getAttribute(t,"type"===t.toLowerCase()?1:2)}),d.attributes&&ce(function(e){return e.innerHTML="<input/>",e.firstChild.setAttribute("value",""),""===e.firstChild.getAttribute("value")})||fe("value",function(e,t,n){if(!n&&"input"===e.nodeName.toLowerCase())return e.defaultValue}),ce(function(e){return null==e.getAttribute("disabled")})||fe(R,function(e,t,n){var r;if(!n)return!0===e[t]?t.toLowerCase():(r=e.getAttributeNode(t))&&r.specified?r.value:null}),se}(C);S.find=d,S.expr=d.selectors,S.expr[":"]=S.expr.pseudos,S.uniqueSort=S.unique=d.uniqueSort,S.text=d.getText,S.isXMLDoc=d.isXML,S.contains=d.contains,S.escapeSelector=d.escape;var h=function(e,t,n){var r=[],i=void 0!==n;while((e=e[t])&&9!==e.nodeType)if(1===e.nodeType){if(i&&S(e).is(n))break;r.push(e)}return r},T=function(e,t){for(var n=[];e;e=e.nextSibling)1===e.nodeType&&e!==t&&n.push(e);return n},k=S.expr.match.needsContext;function A(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()}var N=/^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;function D(e,n,r){return m(n)?S.grep(e,function(e,t){return!!n.call(e,t,e)!==r}):n.nodeType?S.grep(e,function(e){return e===n!==r}):"string"!=typeof n?S.grep(e,function(e){return-1<i.call(n,e)!==r}):S.filter(n,e,r)}S.filter=function(e,t,n){var r=t[0];return n&&(e=":not("+e+")"),1===t.length&&1===r.nodeType?S.find.matchesSelector(r,e)?[r]:[]:S.find.matches(e,S.grep(t,function(e){return 1===e.nodeType}))},S.fn.extend({find:function(e){var t,n,r=this.length,i=this;if("string"!=typeof e)return this.pushStack(S(e).filter(function(){for(t=0;t<r;t++)if(S.contains(i[t],this))return!0}));for(n=this.pushStack([]),t=0;t<r;t++)S.find(e,i[t],n);return 1<r?S.uniqueSort(n):n},filter:function(e){return this.pushStack(D(this,e||[],!1))},not:function(e){return this.pushStack(D(this,e||[],!0))},is:function(e){return!!D(this,"string"==typeof e&&k.test(e)?S(e):e||[],!1).length}});var j,q=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;(S.fn.init=function(e,t,n){var r,i;if(!e)return this;if(n=n||j,"string"==typeof e){if(!(r="<"===e[0]&&">"===e[e.length-1]&&3<=e.length?[null,e,null]:q.exec(e))||!r[1]&&t)return!t||t.jquery?(t||n).find(e):this.constructor(t).find(e);if(r[1]){if(t=t instanceof S?t[0]:t,S.merge(this,S.parseHTML(r[1],t&&t.nodeType?t.ownerDocument||t:E,!0)),N.test(r[1])&&S.isPlainObject(t))for(r in t)m(this[r])?this[r](t[r]):this.attr(r,t[r]);return this}return(i=E.getElementById(r[2]))&&(this[0]=i,this.length=1),this}return e.nodeType?(this[0]=e,this.length=1,this):m(e)?void 0!==n.ready?n.ready(e):e(S):S.makeArray(e,this)}).prototype=S.fn,j=S(E);var L=/^(?:parents|prev(?:Until|All))/,H={children:!0,contents:!0,next:!0,prev:!0};function O(e,t){while((e=e[t])&&1!==e.nodeType);return e}S.fn.extend({has:function(e){var t=S(e,this),n=t.length;return this.filter(function(){for(var e=0;e<n;e++)if(S.contains(this,t[e]))return!0})},closest:function(e,t){var n,r=0,i=this.length,o=[],a="string"!=typeof e&&S(e);if(!k.test(e))for(;r<i;r++)for(n=this[r];n&&n!==t;n=n.parentNode)if(n.nodeType<11&&(a?-1<a.index(n):1===n.nodeType&&S.find.matchesSelector(n,e))){o.push(n);break}return this.pushStack(1<o.length?S.uniqueSort(o):o)},index:function(e){return e?"string"==typeof e?i.call(S(e),this[0]):i.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,t){return this.pushStack(S.uniqueSort(S.merge(this.get(),S(e,t))))},addBack:function(e){return this.add(null==e?this.prevObject:this.prevObject.filter(e))}}),S.each({parent:function(e){var t=e.parentNode;return t&&11!==t.nodeType?t:null},parents:function(e){return h(e,"parentNode")},parentsUntil:function(e,t,n){return h(e,"parentNode",n)},next:function(e){return O(e,"nextSibling")},prev:function(e){return O(e,"previousSibling")},nextAll:function(e){return h(e,"nextSibling")},prevAll:function(e){return h(e,"previousSibling")},nextUntil:function(e,t,n){return h(e,"nextSibling",n)},prevUntil:function(e,t,n){return h(e,"previousSibling",n)},siblings:function(e){return T((e.parentNode||{}).firstChild,e)},children:function(e){return T(e.firstChild)},contents:function(e){return null!=e.contentDocument&&r(e.contentDocument)?e.contentDocument:(A(e,"template")&&(e=e.content||e),S.merge([],e.childNodes))}},function(r,i){S.fn[r]=function(e,t){var n=S.map(this,i,e);return"Until"!==r.slice(-5)&&(t=e),t&&"string"==typeof t&&(n=S.filter(t,n)),1<this.length&&(H[r]||S.uniqueSort(n),L.test(r)&&n.reverse()),this.pushStack(n)}});var P=/[^\x20\t\r\n\f]+/g;function R(e){return e}function M(e){throw e}function I(e,t,n,r){var i;try{e&&m(i=e.promise)?i.call(e).done(t).fail(n):e&&m(i=e.then)?i.call(e,t,n):t.apply(void 0,[e].slice(r))}catch(e){n.apply(void 0,[e])}}S.Callbacks=function(r){var e,n;r="string"==typeof r?(e=r,n={},S.each(e.match(P)||[],function(e,t){n[t]=!0}),n):S.extend({},r);var i,t,o,a,s=[],u=[],l=-1,c=function(){for(a=a||r.once,o=i=!0;u.length;l=-1){t=u.shift();while(++l<s.length)!1===s[l].apply(t[0],t[1])&&r.stopOnFalse&&(l=s.length,t=!1)}r.memory||(t=!1),i=!1,a&&(s=t?[]:"")},f={add:function(){return s&&(t&&!i&&(l=s.length-1,u.push(t)),function n(e){S.each(e,function(e,t){m(t)?r.unique&&f.has(t)||s.push(t):t&&t.length&&"string"!==w(t)&&n(t)})}(arguments),t&&!i&&c()),this},remove:function(){return S.each(arguments,function(e,t){var n;while(-1<(n=S.inArray(t,s,n)))s.splice(n,1),n<=l&&l--}),this},has:function(e){return e?-1<S.inArray(e,s):0<s.length},empty:function(){return s&&(s=[]),this},disable:function(){return a=u=[],s=t="",this},disabled:function(){return!s},lock:function(){return a=u=[],t||i||(s=t=""),this},locked:function(){return!!a},fireWith:function(e,t){return a||(t=[e,(t=t||[]).slice?t.slice():t],u.push(t),i||c()),this},fire:function(){return f.fireWith(this,arguments),this},fired:function(){return!!o}};return f},S.extend({Deferred:function(e){var o=[["notify","progress",S.Callbacks("memory"),S.Callbacks("memory"),2],["resolve","done",S.Callbacks("once memory"),S.Callbacks("once memory"),0,"resolved"],["reject","fail",S.Callbacks("once memory"),S.Callbacks("once memory"),1,"rejected"]],i="pending",a={state:function(){return i},always:function(){return s.done(arguments).fail(arguments),this},"catch":function(e){return a.then(null,e)},pipe:function(){var i=arguments;return S.Deferred(function(r){S.each(o,function(e,t){var n=m(i[t[4]])&&i[t[4]];s[t[1]](function(){var e=n&&n.apply(this,arguments);e&&m(e.promise)?e.promise().progress(r.notify).done(r.resolve).fail(r.reject):r[t[0]+"With"](this,n?[e]:arguments)})}),i=null}).promise()},then:function(t,n,r){var u=0;function l(i,o,a,s){return function(){var n=this,r=arguments,e=function(){var e,t;if(!(i<u)){if((e=a.apply(n,r))===o.promise())throw new TypeError("Thenable self-resolution");t=e&&("object"==typeof e||"function"==typeof e)&&e.then,m(t)?s?t.call(e,l(u,o,R,s),l(u,o,M,s)):(u++,t.call(e,l(u,o,R,s),l(u,o,M,s),l(u,o,R,o.notifyWith))):(a!==R&&(n=void 0,r=[e]),(s||o.resolveWith)(n,r))}},t=s?e:function(){try{e()}catch(e){S.Deferred.exceptionHook&&S.Deferred.exceptionHook(e,t.stackTrace),u<=i+1&&(a!==M&&(n=void 0,r=[e]),o.rejectWith(n,r))}};i?t():(S.Deferred.getStackHook&&(t.stackTrace=S.Deferred.getStackHook()),C.setTimeout(t))}}return S.Deferred(function(e){o[0][3].add(l(0,e,m(r)?r:R,e.notifyWith)),o[1][3].add(l(0,e,m(t)?t:R)),o[2][3].add(l(0,e,m(n)?n:M))}).promise()},promise:function(e){return null!=e?S.extend(e,a):a}},s={};return S.each(o,function(e,t){var n=t[2],r=t[5];a[t[1]]=n.add,r&&n.add(function(){i=r},o[3-e][2].disable,o[3-e][3].disable,o[0][2].lock,o[0][3].lock),n.add(t[3].fire),s[t[0]]=function(){return s[t[0]+"With"](this===s?void 0:this,arguments),this},s[t[0]+"With"]=n.fireWith}),a.promise(s),e&&e.call(s,s),s},when:function(e){var n=arguments.length,t=n,r=Array(t),i=s.call(arguments),o=S.Deferred(),a=function(t){return function(e){r[t]=this,i[t]=1<arguments.length?s.call(arguments):e,--n||o.resolveWith(r,i)}};if(n<=1&&(I(e,o.done(a(t)).resolve,o.reject,!n),"pending"===o.state()||m(i[t]&&i[t].then)))return o.then();while(t--)I(i[t],a(t),o.reject);return o.promise()}});var W=/^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;S.Deferred.exceptionHook=function(e,t){C.console&&C.console.warn&&e&&W.test(e.name)&&C.console.warn("jQuery.Deferred exception: "+e.message,e.stack,t)},S.readyException=function(e){C.setTimeout(function(){throw e})};var F=S.Deferred();function B(){E.removeEventListener("DOMContentLoaded",B),C.removeEventListener("load",B),S.ready()}S.fn.ready=function(e){return F.then(e)["catch"](function(e){S.readyException(e)}),this},S.extend({isReady:!1,readyWait:1,ready:function(e){(!0===e?--S.readyWait:S.isReady)||(S.isReady=!0)!==e&&0<--S.readyWait||F.resolveWith(E,[S])}}),S.ready.then=F.then,"complete"===E.readyState||"loading"!==E.readyState&&!E.documentElement.doScroll?C.setTimeout(S.ready):(E.addEventListener("DOMContentLoaded",B),C.addEventListener("load",B));var $=function(e,t,n,r,i,o,a){var s=0,u=e.length,l=null==n;if("object"===w(n))for(s in i=!0,n)$(e,t,s,n[s],!0,o,a);else if(void 0!==r&&(i=!0,m(r)||(a=!0),l&&(a?(t.call(e,r),t=null):(l=t,t=function(e,t,n){return l.call(S(e),n)})),t))for(;s<u;s++)t(e[s],n,a?r:r.call(e[s],s,t(e[s],n)));return i?e:l?t.call(e):u?t(e[0],n):o},_=/^-ms-/,z=/-([a-z])/g;function U(e,t){return t.toUpperCase()}function X(e){return e.replace(_,"ms-").replace(z,U)}var V=function(e){return 1===e.nodeType||9===e.nodeType||!+e.nodeType};function G(){this.expando=S.expando+G.uid++}G.uid=1,G.prototype={cache:function(e){var t=e[this.expando];return t||(t={},V(e)&&(e.nodeType?e[this.expando]=t:Object.defineProperty(e,this.expando,{value:t,configurable:!0}))),t},set:function(e,t,n){var r,i=this.cache(e);if("string"==typeof t)i[X(t)]=n;else for(r in t)i[X(r)]=t[r];return i},get:function(e,t){return void 0===t?this.cache(e):e[this.expando]&&e[this.expando][X(t)]},access:function(e,t,n){return void 0===t||t&&"string"==typeof t&&void 0===n?this.get(e,t):(this.set(e,t,n),void 0!==n?n:t)},remove:function(e,t){var n,r=e[this.expando];if(void 0!==r){if(void 0!==t){n=(t=Array.isArray(t)?t.map(X):(t=X(t))in r?[t]:t.match(P)||[]).length;while(n--)delete r[t[n]]}(void 0===t||S.isEmptyObject(r))&&(e.nodeType?e[this.expando]=void 0:delete e[this.expando])}},hasData:function(e){var t=e[this.expando];return void 0!==t&&!S.isEmptyObject(t)}};var Y=new G,Q=new G,J=/^(?:\{[\w\W]*\}|\[[\w\W]*\])$/,K=/[A-Z]/g;function Z(e,t,n){var r,i;if(void 0===n&&1===e.nodeType)if(r="data-"+t.replace(K,"-$&").toLowerCase(),"string"==typeof(n=e.getAttribute(r))){try{n="true"===(i=n)||"false"!==i&&("null"===i?null:i===+i+""?+i:J.test(i)?JSON.parse(i):i)}catch(e){}Q.set(e,t,n)}else n=void 0;return n}S.extend({hasData:function(e){return Q.hasData(e)||Y.hasData(e)},data:function(e,t,n){return Q.access(e,t,n)},removeData:function(e,t){Q.remove(e,t)},_data:function(e,t,n){return Y.access(e,t,n)},_removeData:function(e,t){Y.remove(e,t)}}),S.fn.extend({data:function(n,e){var t,r,i,o=this[0],a=o&&o.attributes;if(void 0===n){if(this.length&&(i=Q.get(o),1===o.nodeType&&!Y.get(o,"hasDataAttrs"))){t=a.length;while(t--)a[t]&&0===(r=a[t].name).indexOf("data-")&&(r=X(r.slice(5)),Z(o,r,i[r]));Y.set(o,"hasDataAttrs",!0)}return i}return"object"==typeof n?this.each(function(){Q.set(this,n)}):$(this,function(e){var t;if(o&&void 0===e)return void 0!==(t=Q.get(o,n))?t:void 0!==(t=Z(o,n))?t:void 0;this.each(function(){Q.set(this,n,e)})},null,e,1<arguments.length,null,!0)},removeData:function(e){return this.each(function(){Q.remove(this,e)})}}),S.extend({queue:function(e,t,n){var r;if(e)return t=(t||"fx")+"queue",r=Y.get(e,t),n&&(!r||Array.isArray(n)?r=Y.access(e,t,S.makeArray(n)):r.push(n)),r||[]},dequeue:function(e,t){t=t||"fx";var n=S.queue(e,t),r=n.length,i=n.shift(),o=S._queueHooks(e,t);"inprogress"===i&&(i=n.shift(),r--),i&&("fx"===t&&n.unshift("inprogress"),delete o.stop,i.call(e,function(){S.dequeue(e,t)},o)),!r&&o&&o.empty.fire()},_queueHooks:function(e,t){var n=t+"queueHooks";return Y.get(e,n)||Y.access(e,n,{empty:S.Callbacks("once memory").add(function(){Y.remove(e,[t+"queue",n])})})}}),S.fn.extend({queue:function(t,n){var e=2;return"string"!=typeof t&&(n=t,t="fx",e--),arguments.length<e?S.queue(this[0],t):void 0===n?this:this.each(function(){var e=S.queue(this,t,n);S._queueHooks(this,t),"fx"===t&&"inprogress"!==e[0]&&S.dequeue(this,t)})},dequeue:function(e){return this.each(function(){S.dequeue(this,e)})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,t){var n,r=1,i=S.Deferred(),o=this,a=this.length,s=function(){--r||i.resolveWith(o,[o])};"string"!=typeof e&&(t=e,e=void 0),e=e||"fx";while(a--)(n=Y.get(o[a],e+"queueHooks"))&&n.empty&&(r++,n.empty.add(s));return s(),i.promise(t)}});var ee=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,te=new RegExp("^(?:([+-])=|)("+ee+")([a-z%]*)$","i"),ne=["Top","Right","Bottom","Left"],re=E.documentElement,ie=function(e){return S.contains(e.ownerDocument,e)},oe={composed:!0};re.getRootNode&&(ie=function(e){return S.contains(e.ownerDocument,e)||e.getRootNode(oe)===e.ownerDocument});var ae=function(e,t){return"none"===(e=t||e).style.display||""===e.style.display&&ie(e)&&"none"===S.css(e,"display")};function se(e,t,n,r){var i,o,a=20,s=r?function(){return r.cur()}:function(){return S.css(e,t,"")},u=s(),l=n&&n[3]||(S.cssNumber[t]?"":"px"),c=e.nodeType&&(S.cssNumber[t]||"px"!==l&&+u)&&te.exec(S.css(e,t));if(c&&c[3]!==l){u/=2,l=l||c[3],c=+u||1;while(a--)S.style(e,t,c+l),(1-o)*(1-(o=s()/u||.5))<=0&&(a=0),c/=o;c*=2,S.style(e,t,c+l),n=n||[]}return n&&(c=+c||+u||0,i=n[1]?c+(n[1]+1)*n[2]:+n[2],r&&(r.unit=l,r.start=c,r.end=i)),i}var ue={};function le(e,t){for(var n,r,i,o,a,s,u,l=[],c=0,f=e.length;c<f;c++)(r=e[c]).style&&(n=r.style.display,t?("none"===n&&(l[c]=Y.get(r,"display")||null,l[c]||(r.style.display="")),""===r.style.display&&ae(r)&&(l[c]=(u=a=o=void 0,a=(i=r).ownerDocument,s=i.nodeName,(u=ue[s])||(o=a.body.appendChild(a.createElement(s)),u=S.css(o,"display"),o.parentNode.removeChild(o),"none"===u&&(u="block"),ue[s]=u)))):"none"!==n&&(l[c]="none",Y.set(r,"display",n)));for(c=0;c<f;c++)null!=l[c]&&(e[c].style.display=l[c]);return e}S.fn.extend({show:function(){return le(this,!0)},hide:function(){return le(this)},toggle:function(e){return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){ae(this)?S(this).show():S(this).hide()})}});var ce,fe,pe=/^(?:checkbox|radio)$/i,de=/<([a-z][^\/\0>\x20\t\r\n\f]*)/i,he=/^$|^module$|\/(?:java|ecma)script/i;ce=E.createDocumentFragment().appendChild(E.createElement("div")),(fe=E.createElement("input")).setAttribute("type","radio"),fe.setAttribute("checked","checked"),fe.setAttribute("name","t"),ce.appendChild(fe),y.checkClone=ce.cloneNode(!0).cloneNode(!0).lastChild.checked,ce.innerHTML="<textarea>x</textarea>",y.noCloneChecked=!!ce.cloneNode(!0).lastChild.defaultValue,ce.innerHTML="<option></option>",y.option=!!ce.lastChild;var ge={thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};function ve(e,t){var n;return n="undefined"!=typeof e.getElementsByTagName?e.getElementsByTagName(t||"*"):"undefined"!=typeof e.querySelectorAll?e.querySelectorAll(t||"*"):[],void 0===t||t&&A(e,t)?S.merge([e],n):n}function ye(e,t){for(var n=0,r=e.length;n<r;n++)Y.set(e[n],"globalEval",!t||Y.get(t[n],"globalEval"))}ge.tbody=ge.tfoot=ge.colgroup=ge.caption=ge.thead,ge.th=ge.td,y.option||(ge.optgroup=ge.option=[1,"<select multiple='multiple'>","</select>"]);var me=/<|&#?\w+;/;function xe(e,t,n,r,i){for(var o,a,s,u,l,c,f=t.createDocumentFragment(),p=[],d=0,h=e.length;d<h;d++)if((o=e[d])||0===o)if("object"===w(o))S.merge(p,o.nodeType?[o]:o);else if(me.test(o)){a=a||f.appendChild(t.createElement("div")),s=(de.exec(o)||["",""])[1].toLowerCase(),u=ge[s]||ge._default,a.innerHTML=u[1]+S.htmlPrefilter(o)+u[2],c=u[0];while(c--)a=a.lastChild;S.merge(p,a.childNodes),(a=f.firstChild).textContent=""}else p.push(t.createTextNode(o));f.textContent="",d=0;while(o=p[d++])if(r&&-1<S.inArray(o,r))i&&i.push(o);else if(l=ie(o),a=ve(f.appendChild(o),"script"),l&&ye(a),n){c=0;while(o=a[c++])he.test(o.type||"")&&n.push(o)}return f}var be=/^key/,we=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,Te=/^([^.]*)(?:\.(.+)|)/;function Ce(){return!0}function Ee(){return!1}function Se(e,t){return e===function(){try{return E.activeElement}catch(e){}}()==("focus"===t)}function ke(e,t,n,r,i,o){var a,s;if("object"==typeof t){for(s in"string"!=typeof n&&(r=r||n,n=void 0),t)ke(e,s,n,r,t[s],o);return e}if(null==r&&null==i?(i=n,r=n=void 0):null==i&&("string"==typeof n?(i=r,r=void 0):(i=r,r=n,n=void 0)),!1===i)i=Ee;else if(!i)return e;return 1===o&&(a=i,(i=function(e){return S().off(e),a.apply(this,arguments)}).guid=a.guid||(a.guid=S.guid++)),e.each(function(){S.event.add(this,t,i,r,n)})}function Ae(e,i,o){o?(Y.set(e,i,!1),S.event.add(e,i,{namespace:!1,handler:function(e){var t,n,r=Y.get(this,i);if(1&e.isTrigger&&this[i]){if(r.length)(S.event.special[i]||{}).delegateType&&e.stopPropagation();else if(r=s.call(arguments),Y.set(this,i,r),t=o(this,i),this[i](),r!==(n=Y.get(this,i))||t?Y.set(this,i,!1):n={},r!==n)return e.stopImmediatePropagation(),e.preventDefault(),n.value}else r.length&&(Y.set(this,i,{value:S.event.trigger(S.extend(r[0],S.Event.prototype),r.slice(1),this)}),e.stopImmediatePropagation())}})):void 0===Y.get(e,i)&&S.event.add(e,i,Ce)}S.event={global:{},add:function(t,e,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=Y.get(t);if(V(t)){n.handler&&(n=(o=n).handler,i=o.selector),i&&S.find.matchesSelector(re,i),n.guid||(n.guid=S.guid++),(u=v.events)||(u=v.events=Object.create(null)),(a=v.handle)||(a=v.handle=function(e){return"undefined"!=typeof S&&S.event.triggered!==e.type?S.event.dispatch.apply(t,arguments):void 0}),l=(e=(e||"").match(P)||[""]).length;while(l--)d=g=(s=Te.exec(e[l])||[])[1],h=(s[2]||"").split(".").sort(),d&&(f=S.event.special[d]||{},d=(i?f.delegateType:f.bindType)||d,f=S.event.special[d]||{},c=S.extend({type:d,origType:g,data:r,handler:n,guid:n.guid,selector:i,needsContext:i&&S.expr.match.needsContext.test(i),namespace:h.join(".")},o),(p=u[d])||((p=u[d]=[]).delegateCount=0,f.setup&&!1!==f.setup.call(t,r,h,a)||t.addEventListener&&t.addEventListener(d,a)),f.add&&(f.add.call(t,c),c.handler.guid||(c.handler.guid=n.guid)),i?p.splice(p.delegateCount++,0,c):p.push(c),S.event.global[d]=!0)}},remove:function(e,t,n,r,i){var o,a,s,u,l,c,f,p,d,h,g,v=Y.hasData(e)&&Y.get(e);if(v&&(u=v.events)){l=(t=(t||"").match(P)||[""]).length;while(l--)if(d=g=(s=Te.exec(t[l])||[])[1],h=(s[2]||"").split(".").sort(),d){f=S.event.special[d]||{},p=u[d=(r?f.delegateType:f.bindType)||d]||[],s=s[2]&&new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"),a=o=p.length;while(o--)c=p[o],!i&&g!==c.origType||n&&n.guid!==c.guid||s&&!s.test(c.namespace)||r&&r!==c.selector&&("**"!==r||!c.selector)||(p.splice(o,1),c.selector&&p.delegateCount--,f.remove&&f.remove.call(e,c));a&&!p.length&&(f.teardown&&!1!==f.teardown.call(e,h,v.handle)||S.removeEvent(e,d,v.handle),delete u[d])}else for(d in u)S.event.remove(e,d+t[l],n,r,!0);S.isEmptyObject(u)&&Y.remove(e,"handle events")}},dispatch:function(e){var t,n,r,i,o,a,s=new Array(arguments.length),u=S.event.fix(e),l=(Y.get(this,"events")||Object.create(null))[u.type]||[],c=S.event.special[u.type]||{};for(s[0]=u,t=1;t<arguments.length;t++)s[t]=arguments[t];if(u.delegateTarget=this,!c.preDispatch||!1!==c.preDispatch.call(this,u)){a=S.event.handlers.call(this,u,l),t=0;while((i=a[t++])&&!u.isPropagationStopped()){u.currentTarget=i.elem,n=0;while((o=i.handlers[n++])&&!u.isImmediatePropagationStopped())u.rnamespace&&!1!==o.namespace&&!u.rnamespace.test(o.namespace)||(u.handleObj=o,u.data=o.data,void 0!==(r=((S.event.special[o.origType]||{}).handle||o.handler).apply(i.elem,s))&&!1===(u.result=r)&&(u.preventDefault(),u.stopPropagation()))}return c.postDispatch&&c.postDispatch.call(this,u),u.result}},handlers:function(e,t){var n,r,i,o,a,s=[],u=t.delegateCount,l=e.target;if(u&&l.nodeType&&!("click"===e.type&&1<=e.button))for(;l!==this;l=l.parentNode||this)if(1===l.nodeType&&("click"!==e.type||!0!==l.disabled)){for(o=[],a={},n=0;n<u;n++)void 0===a[i=(r=t[n]).selector+" "]&&(a[i]=r.needsContext?-1<S(i,this).index(l):S.find(i,this,null,[l]).length),a[i]&&o.push(r);o.length&&s.push({elem:l,handlers:o})}return l=this,u<t.length&&s.push({elem:l,handlers:t.slice(u)}),s},addProp:function(t,e){Object.defineProperty(S.Event.prototype,t,{enumerable:!0,configurable:!0,get:m(e)?function(){if(this.originalEvent)return e(this.originalEvent)}:function(){if(this.originalEvent)return this.originalEvent[t]},set:function(e){Object.defineProperty(this,t,{enumerable:!0,configurable:!0,writable:!0,value:e})}})},fix:function(e){return e[S.expando]?e:new S.Event(e)},special:{load:{noBubble:!0},click:{setup:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&Ae(t,"click",Ce),!1},trigger:function(e){var t=this||e;return pe.test(t.type)&&t.click&&A(t,"input")&&Ae(t,"click"),!0},_default:function(e){var t=e.target;return pe.test(t.type)&&t.click&&A(t,"input")&&Y.get(t,"click")||A(t,"a")}},beforeunload:{postDispatch:function(e){void 0!==e.result&&e.originalEvent&&(e.originalEvent.returnValue=e.result)}}}},S.removeEvent=function(e,t,n){e.removeEventListener&&e.removeEventListener(t,n)},S.Event=function(e,t){if(!(this instanceof S.Event))return new S.Event(e,t);e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||void 0===e.defaultPrevented&&!1===e.returnValue?Ce:Ee,this.target=e.target&&3===e.target.nodeType?e.target.parentNode:e.target,this.currentTarget=e.currentTarget,this.relatedTarget=e.relatedTarget):this.type=e,t&&S.extend(this,t),this.timeStamp=e&&e.timeStamp||Date.now(),this[S.expando]=!0},S.Event.prototype={constructor:S.Event,isDefaultPrevented:Ee,isPropagationStopped:Ee,isImmediatePropagationStopped:Ee,isSimulated:!1,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=Ce,e&&!this.isSimulated&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=Ce,e&&!this.isSimulated&&e.stopPropagation()},stopImmediatePropagation:function(){var e=this.originalEvent;this.isImmediatePropagationStopped=Ce,e&&!this.isSimulated&&e.stopImmediatePropagation(),this.stopPropagation()}},S.each({altKey:!0,bubbles:!0,cancelable:!0,changedTouches:!0,ctrlKey:!0,detail:!0,eventPhase:!0,metaKey:!0,pageX:!0,pageY:!0,shiftKey:!0,view:!0,"char":!0,code:!0,charCode:!0,key:!0,keyCode:!0,button:!0,buttons:!0,clientX:!0,clientY:!0,offsetX:!0,offsetY:!0,pointerId:!0,pointerType:!0,screenX:!0,screenY:!0,targetTouches:!0,toElement:!0,touches:!0,which:function(e){var t=e.button;return null==e.which&&be.test(e.type)?null!=e.charCode?e.charCode:e.keyCode:!e.which&&void 0!==t&&we.test(e.type)?1&t?1:2&t?3:4&t?2:0:e.which}},S.event.addProp),S.each({focus:"focusin",blur:"focusout"},function(e,t){S.event.special[e]={setup:function(){return Ae(this,e,Se),!1},trigger:function(){return Ae(this,e),!0},delegateType:t}}),S.each({mouseenter:"mouseover",mouseleave:"mouseout",pointerenter:"pointerover",pointerleave:"pointerout"},function(e,i){S.event.special[e]={delegateType:i,bindType:i,handle:function(e){var t,n=e.relatedTarget,r=e.handleObj;return n&&(n===this||S.contains(this,n))||(e.type=r.origType,t=r.handler.apply(this,arguments),e.type=i),t}}}),S.fn.extend({on:function(e,t,n,r){return ke(this,e,t,n,r)},one:function(e,t,n,r){return ke(this,e,t,n,r,1)},off:function(e,t,n){var r,i;if(e&&e.preventDefault&&e.handleObj)return r=e.handleObj,S(e.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;if("object"==typeof e){for(i in e)this.off(i,t,e[i]);return this}return!1!==t&&"function"!=typeof t||(n=t,t=void 0),!1===n&&(n=Ee),this.each(function(){S.event.remove(this,e,n,t)})}});var Ne=/<script|<style|<link/i,De=/checked\s*(?:[^=]|=\s*.checked.)/i,je=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g;function qe(e,t){return A(e,"table")&&A(11!==t.nodeType?t:t.firstChild,"tr")&&S(e).children("tbody")[0]||e}function Le(e){return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e}function He(e){return"true/"===(e.type||"").slice(0,5)?e.type=e.type.slice(5):e.removeAttribute("type"),e}function Oe(e,t){var n,r,i,o,a,s;if(1===t.nodeType){if(Y.hasData(e)&&(s=Y.get(e).events))for(i in Y.remove(t,"handle events"),s)for(n=0,r=s[i].length;n<r;n++)S.event.add(t,i,s[i][n]);Q.hasData(e)&&(o=Q.access(e),a=S.extend({},o),Q.set(t,a))}}function Pe(n,r,i,o){r=g(r);var e,t,a,s,u,l,c=0,f=n.length,p=f-1,d=r[0],h=m(d);if(h||1<f&&"string"==typeof d&&!y.checkClone&&De.test(d))return n.each(function(e){var t=n.eq(e);h&&(r[0]=d.call(this,e,t.html())),Pe(t,r,i,o)});if(f&&(t=(e=xe(r,n[0].ownerDocument,!1,n,o)).firstChild,1===e.childNodes.length&&(e=t),t||o)){for(s=(a=S.map(ve(e,"script"),Le)).length;c<f;c++)u=e,c!==p&&(u=S.clone(u,!0,!0),s&&S.merge(a,ve(u,"script"))),i.call(n[c],u,c);if(s)for(l=a[a.length-1].ownerDocument,S.map(a,He),c=0;c<s;c++)u=a[c],he.test(u.type||"")&&!Y.access(u,"globalEval")&&S.contains(l,u)&&(u.src&&"module"!==(u.type||"").toLowerCase()?S._evalUrl&&!u.noModule&&S._evalUrl(u.src,{nonce:u.nonce||u.getAttribute("nonce")},l):b(u.textContent.replace(je,""),u,l))}return n}function Re(e,t,n){for(var r,i=t?S.filter(t,e):e,o=0;null!=(r=i[o]);o++)n||1!==r.nodeType||S.cleanData(ve(r)),r.parentNode&&(n&&ie(r)&&ye(ve(r,"script")),r.parentNode.removeChild(r));return e}S.extend({htmlPrefilter:function(e){return e},clone:function(e,t,n){var r,i,o,a,s,u,l,c=e.cloneNode(!0),f=ie(e);if(!(y.noCloneChecked||1!==e.nodeType&&11!==e.nodeType||S.isXMLDoc(e)))for(a=ve(c),r=0,i=(o=ve(e)).length;r<i;r++)s=o[r],u=a[r],void 0,"input"===(l=u.nodeName.toLowerCase())&&pe.test(s.type)?u.checked=s.checked:"input"!==l&&"textarea"!==l||(u.defaultValue=s.defaultValue);if(t)if(n)for(o=o||ve(e),a=a||ve(c),r=0,i=o.length;r<i;r++)Oe(o[r],a[r]);else Oe(e,c);return 0<(a=ve(c,"script")).length&&ye(a,!f&&ve(e,"script")),c},cleanData:function(e){for(var t,n,r,i=S.event.special,o=0;void 0!==(n=e[o]);o++)if(V(n)){if(t=n[Y.expando]){if(t.events)for(r in t.events)i[r]?S.event.remove(n,r):S.removeEvent(n,r,t.handle);n[Y.expando]=void 0}n[Q.expando]&&(n[Q.expando]=void 0)}}}),S.fn.extend({detach:function(e){return Re(this,e,!0)},remove:function(e){return Re(this,e)},text:function(e){return $(this,function(e){return void 0===e?S.text(this):this.empty().each(function(){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||(this.textContent=e)})},null,e,arguments.length)},append:function(){return Pe(this,arguments,function(e){1!==this.nodeType&&11!==this.nodeType&&9!==this.nodeType||qe(this,e).appendChild(e)})},prepend:function(){return Pe(this,arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=qe(this,e);t.insertBefore(e,t.firstChild)}})},before:function(){return Pe(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return Pe(this,arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},empty:function(){for(var e,t=0;null!=(e=this[t]);t++)1===e.nodeType&&(S.cleanData(ve(e,!1)),e.textContent="");return this},clone:function(e,t){return e=null!=e&&e,t=null==t?e:t,this.map(function(){return S.clone(this,e,t)})},html:function(e){return $(this,function(e){var t=this[0]||{},n=0,r=this.length;if(void 0===e&&1===t.nodeType)return t.innerHTML;if("string"==typeof e&&!Ne.test(e)&&!ge[(de.exec(e)||["",""])[1].toLowerCase()]){e=S.htmlPrefilter(e);try{for(;n<r;n++)1===(t=this[n]||{}).nodeType&&(S.cleanData(ve(t,!1)),t.innerHTML=e);t=0}catch(e){}}t&&this.empty().append(e)},null,e,arguments.length)},replaceWith:function(){var n=[];return Pe(this,arguments,function(e){var t=this.parentNode;S.inArray(this,n)<0&&(S.cleanData(ve(this)),t&&t.replaceChild(e,this))},n)}}),S.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,a){S.fn[e]=function(e){for(var t,n=[],r=S(e),i=r.length-1,o=0;o<=i;o++)t=o===i?this:this.clone(!0),S(r[o])[a](t),u.apply(n,t.get());return this.pushStack(n)}});var Me=new RegExp("^("+ee+")(?!px)[a-z%]+$","i"),Ie=function(e){var t=e.ownerDocument.defaultView;return t&&t.opener||(t=C),t.getComputedStyle(e)},We=function(e,t,n){var r,i,o={};for(i in t)o[i]=e.style[i],e.style[i]=t[i];for(i in r=n.call(e),t)e.style[i]=o[i];return r},Fe=new RegExp(ne.join("|"),"i");function Be(e,t,n){var r,i,o,a,s=e.style;return(n=n||Ie(e))&&(""!==(a=n.getPropertyValue(t)||n[t])||ie(e)||(a=S.style(e,t)),!y.pixelBoxStyles()&&Me.test(a)&&Fe.test(t)&&(r=s.width,i=s.minWidth,o=s.maxWidth,s.minWidth=s.maxWidth=s.width=a,a=n.width,s.width=r,s.minWidth=i,s.maxWidth=o)),void 0!==a?a+"":a}function $e(e,t){return{get:function(){if(!e())return(this.get=t).apply(this,arguments);delete this.get}}}!function(){function e(){if(l){u.style.cssText="position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",l.style.cssText="position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",re.appendChild(u).appendChild(l);var e=C.getComputedStyle(l);n="1%"!==e.top,s=12===t(e.marginLeft),l.style.right="60%",o=36===t(e.right),r=36===t(e.width),l.style.position="absolute",i=12===t(l.offsetWidth/3),re.removeChild(u),l=null}}function t(e){return Math.round(parseFloat(e))}var n,r,i,o,a,s,u=E.createElement("div"),l=E.createElement("div");l.style&&(l.style.backgroundClip="content-box",l.cloneNode(!0).style.backgroundClip="",y.clearCloneStyle="content-box"===l.style.backgroundClip,S.extend(y,{boxSizingReliable:function(){return e(),r},pixelBoxStyles:function(){return e(),o},pixelPosition:function(){return e(),n},reliableMarginLeft:function(){return e(),s},scrollboxSize:function(){return e(),i},reliableTrDimensions:function(){var e,t,n,r;return null==a&&(e=E.createElement("table"),t=E.createElement("tr"),n=E.createElement("div"),e.style.cssText="position:absolute;left:-11111px",t.style.height="1px",n.style.height="9px",re.appendChild(e).appendChild(t).appendChild(n),r=C.getComputedStyle(t),a=3<parseInt(r.height),re.removeChild(e)),a}}))}();var _e=["Webkit","Moz","ms"],ze=E.createElement("div").style,Ue={};function Xe(e){var t=S.cssProps[e]||Ue[e];return t||(e in ze?e:Ue[e]=function(e){var t=e[0].toUpperCase()+e.slice(1),n=_e.length;while(n--)if((e=_e[n]+t)in ze)return e}(e)||e)}var Ve=/^(none|table(?!-c[ea]).+)/,Ge=/^--/,Ye={position:"absolute",visibility:"hidden",display:"block"},Qe={letterSpacing:"0",fontWeight:"400"};function Je(e,t,n){var r=te.exec(t);return r?Math.max(0,r[2]-(n||0))+(r[3]||"px"):t}function Ke(e,t,n,r,i,o){var a="width"===t?1:0,s=0,u=0;if(n===(r?"border":"content"))return 0;for(;a<4;a+=2)"margin"===n&&(u+=S.css(e,n+ne[a],!0,i)),r?("content"===n&&(u-=S.css(e,"padding"+ne[a],!0,i)),"margin"!==n&&(u-=S.css(e,"border"+ne[a]+"Width",!0,i))):(u+=S.css(e,"padding"+ne[a],!0,i),"padding"!==n?u+=S.css(e,"border"+ne[a]+"Width",!0,i):s+=S.css(e,"border"+ne[a]+"Width",!0,i));return!r&&0<=o&&(u+=Math.max(0,Math.ceil(e["offset"+t[0].toUpperCase()+t.slice(1)]-o-u-s-.5))||0),u}function Ze(e,t,n){var r=Ie(e),i=(!y.boxSizingReliable()||n)&&"border-box"===S.css(e,"boxSizing",!1,r),o=i,a=Be(e,t,r),s="offset"+t[0].toUpperCase()+t.slice(1);if(Me.test(a)){if(!n)return a;a="auto"}return(!y.boxSizingReliable()&&i||!y.reliableTrDimensions()&&A(e,"tr")||"auto"===a||!parseFloat(a)&&"inline"===S.css(e,"display",!1,r))&&e.getClientRects().length&&(i="border-box"===S.css(e,"boxSizing",!1,r),(o=s in e)&&(a=e[s])),(a=parseFloat(a)||0)+Ke(e,t,n||(i?"border":"content"),o,r,a)+"px"}function et(e,t,n,r,i){return new et.prototype.init(e,t,n,r,i)}S.extend({cssHooks:{opacity:{get:function(e,t){if(t){var n=Be(e,"opacity");return""===n?"1":n}}}},cssNumber:{animationIterationCount:!0,columnCount:!0,fillOpacity:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{},style:function(e,t,n,r){if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){var i,o,a,s=X(t),u=Ge.test(t),l=e.style;if(u||(t=Xe(s)),a=S.cssHooks[t]||S.cssHooks[s],void 0===n)return a&&"get"in a&&void 0!==(i=a.get(e,!1,r))?i:l[t];"string"===(o=typeof n)&&(i=te.exec(n))&&i[1]&&(n=se(e,t,i),o="number"),null!=n&&n==n&&("number"!==o||u||(n+=i&&i[3]||(S.cssNumber[s]?"":"px")),y.clearCloneStyle||""!==n||0!==t.indexOf("background")||(l[t]="inherit"),a&&"set"in a&&void 0===(n=a.set(e,n,r))||(u?l.setProperty(t,n):l[t]=n))}},css:function(e,t,n,r){var i,o,a,s=X(t);return Ge.test(t)||(t=Xe(s)),(a=S.cssHooks[t]||S.cssHooks[s])&&"get"in a&&(i=a.get(e,!0,n)),void 0===i&&(i=Be(e,t,r)),"normal"===i&&t in Qe&&(i=Qe[t]),""===n||n?(o=parseFloat(i),!0===n||isFinite(o)?o||0:i):i}}),S.each(["height","width"],function(e,u){S.cssHooks[u]={get:function(e,t,n){if(t)return!Ve.test(S.css(e,"display"))||e.getClientRects().length&&e.getBoundingClientRect().width?Ze(e,u,n):We(e,Ye,function(){return Ze(e,u,n)})},set:function(e,t,n){var r,i=Ie(e),o=!y.scrollboxSize()&&"absolute"===i.position,a=(o||n)&&"border-box"===S.css(e,"boxSizing",!1,i),s=n?Ke(e,u,n,a,i):0;return a&&o&&(s-=Math.ceil(e["offset"+u[0].toUpperCase()+u.slice(1)]-parseFloat(i[u])-Ke(e,u,"border",!1,i)-.5)),s&&(r=te.exec(t))&&"px"!==(r[3]||"px")&&(e.style[u]=t,t=S.css(e,u)),Je(0,t,s)}}}),S.cssHooks.marginLeft=$e(y.reliableMarginLeft,function(e,t){if(t)return(parseFloat(Be(e,"marginLeft"))||e.getBoundingClientRect().left-We(e,{marginLeft:0},function(){return e.getBoundingClientRect().left}))+"px"}),S.each({margin:"",padding:"",border:"Width"},function(i,o){S.cssHooks[i+o]={expand:function(e){for(var t=0,n={},r="string"==typeof e?e.split(" "):[e];t<4;t++)n[i+ne[t]+o]=r[t]||r[t-2]||r[0];return n}},"margin"!==i&&(S.cssHooks[i+o].set=Je)}),S.fn.extend({css:function(e,t){return $(this,function(e,t,n){var r,i,o={},a=0;if(Array.isArray(t)){for(r=Ie(e),i=t.length;a<i;a++)o[t[a]]=S.css(e,t[a],!1,r);return o}return void 0!==n?S.style(e,t,n):S.css(e,t)},e,t,1<arguments.length)}}),((S.Tween=et).prototype={constructor:et,init:function(e,t,n,r,i,o){this.elem=e,this.prop=n,this.easing=i||S.easing._default,this.options=t,this.start=this.now=this.cur(),this.end=r,this.unit=o||(S.cssNumber[n]?"":"px")},cur:function(){var e=et.propHooks[this.prop];return e&&e.get?e.get(this):et.propHooks._default.get(this)},run:function(e){var t,n=et.propHooks[this.prop];return this.options.duration?this.pos=t=S.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):this.pos=t=e,this.now=(this.end-this.start)*t+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),n&&n.set?n.set(this):et.propHooks._default.set(this),this}}).init.prototype=et.prototype,(et.propHooks={_default:{get:function(e){var t;return 1!==e.elem.nodeType||null!=e.elem[e.prop]&&null==e.elem.style[e.prop]?e.elem[e.prop]:(t=S.css(e.elem,e.prop,""))&&"auto"!==t?t:0},set:function(e){S.fx.step[e.prop]?S.fx.step[e.prop](e):1!==e.elem.nodeType||!S.cssHooks[e.prop]&&null==e.elem.style[Xe(e.prop)]?e.elem[e.prop]=e.now:S.style(e.elem,e.prop,e.now+e.unit)}}}).scrollTop=et.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},S.easing={linear:function(e){return e},swing:function(e){return.5-Math.cos(e*Math.PI)/2},_default:"swing"},S.fx=et.prototype.init,S.fx.step={};var tt,nt,rt,it,ot=/^(?:toggle|show|hide)$/,at=/queueHooks$/;function st(){nt&&(!1===E.hidden&&C.requestAnimationFrame?C.requestAnimationFrame(st):C.setTimeout(st,S.fx.interval),S.fx.tick())}function ut(){return C.setTimeout(function(){tt=void 0}),tt=Date.now()}function lt(e,t){var n,r=0,i={height:e};for(t=t?1:0;r<4;r+=2-t)i["margin"+(n=ne[r])]=i["padding"+n]=e;return t&&(i.opacity=i.width=e),i}function ct(e,t,n){for(var r,i=(ft.tweeners[t]||[]).concat(ft.tweeners["*"]),o=0,a=i.length;o<a;o++)if(r=i[o].call(n,t,e))return r}function ft(o,e,t){var n,a,r=0,i=ft.prefilters.length,s=S.Deferred().always(function(){delete u.elem}),u=function(){if(a)return!1;for(var e=tt||ut(),t=Math.max(0,l.startTime+l.duration-e),n=1-(t/l.duration||0),r=0,i=l.tweens.length;r<i;r++)l.tweens[r].run(n);return s.notifyWith(o,[l,n,t]),n<1&&i?t:(i||s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l]),!1)},l=s.promise({elem:o,props:S.extend({},e),opts:S.extend(!0,{specialEasing:{},easing:S.easing._default},t),originalProperties:e,originalOptions:t,startTime:tt||ut(),duration:t.duration,tweens:[],createTween:function(e,t){var n=S.Tween(o,l.opts,e,t,l.opts.specialEasing[e]||l.opts.easing);return l.tweens.push(n),n},stop:function(e){var t=0,n=e?l.tweens.length:0;if(a)return this;for(a=!0;t<n;t++)l.tweens[t].run(1);return e?(s.notifyWith(o,[l,1,0]),s.resolveWith(o,[l,e])):s.rejectWith(o,[l,e]),this}}),c=l.props;for(!function(e,t){var n,r,i,o,a;for(n in e)if(i=t[r=X(n)],o=e[n],Array.isArray(o)&&(i=o[1],o=e[n]=o[0]),n!==r&&(e[r]=o,delete e[n]),(a=S.cssHooks[r])&&"expand"in a)for(n in o=a.expand(o),delete e[r],o)n in e||(e[n]=o[n],t[n]=i);else t[r]=i}(c,l.opts.specialEasing);r<i;r++)if(n=ft.prefilters[r].call(l,o,c,l.opts))return m(n.stop)&&(S._queueHooks(l.elem,l.opts.queue).stop=n.stop.bind(n)),n;return S.map(c,ct,l),m(l.opts.start)&&l.opts.start.call(o,l),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always),S.fx.timer(S.extend(u,{elem:o,anim:l,queue:l.opts.queue})),l}S.Animation=S.extend(ft,{tweeners:{"*":[function(e,t){var n=this.createTween(e,t);return se(n.elem,e,te.exec(t),n),n}]},tweener:function(e,t){m(e)?(t=e,e=["*"]):e=e.match(P);for(var n,r=0,i=e.length;r<i;r++)n=e[r],ft.tweeners[n]=ft.tweeners[n]||[],ft.tweeners[n].unshift(t)},prefilters:[function(e,t,n){var r,i,o,a,s,u,l,c,f="width"in t||"height"in t,p=this,d={},h=e.style,g=e.nodeType&&ae(e),v=Y.get(e,"fxshow");for(r in n.queue||(null==(a=S._queueHooks(e,"fx")).unqueued&&(a.unqueued=0,s=a.empty.fire,a.empty.fire=function(){a.unqueued||s()}),a.unqueued++,p.always(function(){p.always(function(){a.unqueued--,S.queue(e,"fx").length||a.empty.fire()})})),t)if(i=t[r],ot.test(i)){if(delete t[r],o=o||"toggle"===i,i===(g?"hide":"show")){if("show"!==i||!v||void 0===v[r])continue;g=!0}d[r]=v&&v[r]||S.style(e,r)}if((u=!S.isEmptyObject(t))||!S.isEmptyObject(d))for(r in f&&1===e.nodeType&&(n.overflow=[h.overflow,h.overflowX,h.overflowY],null==(l=v&&v.display)&&(l=Y.get(e,"display")),"none"===(c=S.css(e,"display"))&&(l?c=l:(le([e],!0),l=e.style.display||l,c=S.css(e,"display"),le([e]))),("inline"===c||"inline-block"===c&&null!=l)&&"none"===S.css(e,"float")&&(u||(p.done(function(){h.display=l}),null==l&&(c=h.display,l="none"===c?"":c)),h.display="inline-block")),n.overflow&&(h.overflow="hidden",p.always(function(){h.overflow=n.overflow[0],h.overflowX=n.overflow[1],h.overflowY=n.overflow[2]})),u=!1,d)u||(v?"hidden"in v&&(g=v.hidden):v=Y.access(e,"fxshow",{display:l}),o&&(v.hidden=!g),g&&le([e],!0),p.done(function(){for(r in g||le([e]),Y.remove(e,"fxshow"),d)S.style(e,r,d[r])})),u=ct(g?v[r]:0,r,p),r in v||(v[r]=u.start,g&&(u.end=u.start,u.start=0))}],prefilter:function(e,t){t?ft.prefilters.unshift(e):ft.prefilters.push(e)}}),S.speed=function(e,t,n){var r=e&&"object"==typeof e?S.extend({},e):{complete:n||!n&&t||m(e)&&e,duration:e,easing:n&&t||t&&!m(t)&&t};return S.fx.off?r.duration=0:"number"!=typeof r.duration&&(r.duration in S.fx.speeds?r.duration=S.fx.speeds[r.duration]:r.duration=S.fx.speeds._default),null!=r.queue&&!0!==r.queue||(r.queue="fx"),r.old=r.complete,r.complete=function(){m(r.old)&&r.old.call(this),r.queue&&S.dequeue(this,r.queue)},r},S.fn.extend({fadeTo:function(e,t,n,r){return this.filter(ae).css("opacity",0).show().end().animate({opacity:t},e,n,r)},animate:function(t,e,n,r){var i=S.isEmptyObject(t),o=S.speed(e,n,r),a=function(){var e=ft(this,S.extend({},t),o);(i||Y.get(this,"finish"))&&e.stop(!0)};return a.finish=a,i||!1===o.queue?this.each(a):this.queue(o.queue,a)},stop:function(i,e,o){var a=function(e){var t=e.stop;delete e.stop,t(o)};return"string"!=typeof i&&(o=e,e=i,i=void 0),e&&this.queue(i||"fx",[]),this.each(function(){var e=!0,t=null!=i&&i+"queueHooks",n=S.timers,r=Y.get(this);if(t)r[t]&&r[t].stop&&a(r[t]);else for(t in r)r[t]&&r[t].stop&&at.test(t)&&a(r[t]);for(t=n.length;t--;)n[t].elem!==this||null!=i&&n[t].queue!==i||(n[t].anim.stop(o),e=!1,n.splice(t,1));!e&&o||S.dequeue(this,i)})},finish:function(a){return!1!==a&&(a=a||"fx"),this.each(function(){var e,t=Y.get(this),n=t[a+"queue"],r=t[a+"queueHooks"],i=S.timers,o=n?n.length:0;for(t.finish=!0,S.queue(this,a,[]),r&&r.stop&&r.stop.call(this,!0),e=i.length;e--;)i[e].elem===this&&i[e].queue===a&&(i[e].anim.stop(!0),i.splice(e,1));for(e=0;e<o;e++)n[e]&&n[e].finish&&n[e].finish.call(this);delete t.finish})}}),S.each(["toggle","show","hide"],function(e,r){var i=S.fn[r];S.fn[r]=function(e,t,n){return null==e||"boolean"==typeof e?i.apply(this,arguments):this.animate(lt(r,!0),e,t,n)}}),S.each({slideDown:lt("show"),slideUp:lt("hide"),slideToggle:lt("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,r){S.fn[e]=function(e,t,n){return this.animate(r,e,t,n)}}),S.timers=[],S.fx.tick=function(){var e,t=0,n=S.timers;for(tt=Date.now();t<n.length;t++)(e=n[t])()||n[t]!==e||n.splice(t--,1);n.length||S.fx.stop(),tt=void 0},S.fx.timer=function(e){S.timers.push(e),S.fx.start()},S.fx.interval=13,S.fx.start=function(){nt||(nt=!0,st())},S.fx.stop=function(){nt=null},S.fx.speeds={slow:600,fast:200,_default:400},S.fn.delay=function(r,e){return r=S.fx&&S.fx.speeds[r]||r,e=e||"fx",this.queue(e,function(e,t){var n=C.setTimeout(e,r);t.stop=function(){C.clearTimeout(n)}})},rt=E.createElement("input"),it=E.createElement("select").appendChild(E.createElement("option")),rt.type="checkbox",y.checkOn=""!==rt.value,y.optSelected=it.selected,(rt=E.createElement("input")).value="t",rt.type="radio",y.radioValue="t"===rt.value;var pt,dt=S.expr.attrHandle;S.fn.extend({attr:function(e,t){return $(this,S.attr,e,t,1<arguments.length)},removeAttr:function(e){return this.each(function(){S.removeAttr(this,e)})}}),S.extend({attr:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return"undefined"==typeof e.getAttribute?S.prop(e,t,n):(1===o&&S.isXMLDoc(e)||(i=S.attrHooks[t.toLowerCase()]||(S.expr.match.bool.test(t)?pt:void 0)),void 0!==n?null===n?void S.removeAttr(e,t):i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:(e.setAttribute(t,n+""),n):i&&"get"in i&&null!==(r=i.get(e,t))?r:null==(r=S.find.attr(e,t))?void 0:r)},attrHooks:{type:{set:function(e,t){if(!y.radioValue&&"radio"===t&&A(e,"input")){var n=e.value;return e.setAttribute("type",t),n&&(e.value=n),t}}}},removeAttr:function(e,t){var n,r=0,i=t&&t.match(P);if(i&&1===e.nodeType)while(n=i[r++])e.removeAttribute(n)}}),pt={set:function(e,t,n){return!1===t?S.removeAttr(e,n):e.setAttribute(n,n),n}},S.each(S.expr.match.bool.source.match(/\w+/g),function(e,t){var a=dt[t]||S.find.attr;dt[t]=function(e,t,n){var r,i,o=t.toLowerCase();return n||(i=dt[o],dt[o]=r,r=null!=a(e,t,n)?o:null,dt[o]=i),r}});var ht=/^(?:input|select|textarea|button)$/i,gt=/^(?:a|area)$/i;function vt(e){return(e.match(P)||[]).join(" ")}function yt(e){return e.getAttribute&&e.getAttribute("class")||""}function mt(e){return Array.isArray(e)?e:"string"==typeof e&&e.match(P)||[]}S.fn.extend({prop:function(e,t){return $(this,S.prop,e,t,1<arguments.length)},removeProp:function(e){return this.each(function(){delete this[S.propFix[e]||e]})}}),S.extend({prop:function(e,t,n){var r,i,o=e.nodeType;if(3!==o&&8!==o&&2!==o)return 1===o&&S.isXMLDoc(e)||(t=S.propFix[t]||t,i=S.propHooks[t]),void 0!==n?i&&"set"in i&&void 0!==(r=i.set(e,n,t))?r:e[t]=n:i&&"get"in i&&null!==(r=i.get(e,t))?r:e[t]},propHooks:{tabIndex:{get:function(e){var t=S.find.attr(e,"tabindex");return t?parseInt(t,10):ht.test(e.nodeName)||gt.test(e.nodeName)&&e.href?0:-1}}},propFix:{"for":"htmlFor","class":"className"}}),y.optSelected||(S.propHooks.selected={get:function(e){var t=e.parentNode;return t&&t.parentNode&&t.parentNode.selectedIndex,null},set:function(e){var t=e.parentNode;t&&(t.selectedIndex,t.parentNode&&t.parentNode.selectedIndex)}}),S.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){S.propFix[this.toLowerCase()]=this}),S.fn.extend({addClass:function(t){var e,n,r,i,o,a,s,u=0;if(m(t))return this.each(function(e){S(this).addClass(t.call(this,e,yt(this)))});if((e=mt(t)).length)while(n=this[u++])if(i=yt(n),r=1===n.nodeType&&" "+vt(i)+" "){a=0;while(o=e[a++])r.indexOf(" "+o+" ")<0&&(r+=o+" ");i!==(s=vt(r))&&n.setAttribute("class",s)}return this},removeClass:function(t){var e,n,r,i,o,a,s,u=0;if(m(t))return this.each(function(e){S(this).removeClass(t.call(this,e,yt(this)))});if(!arguments.length)return this.attr("class","");if((e=mt(t)).length)while(n=this[u++])if(i=yt(n),r=1===n.nodeType&&" "+vt(i)+" "){a=0;while(o=e[a++])while(-1<r.indexOf(" "+o+" "))r=r.replace(" "+o+" "," ");i!==(s=vt(r))&&n.setAttribute("class",s)}return this},toggleClass:function(i,t){var o=typeof i,a="string"===o||Array.isArray(i);return"boolean"==typeof t&&a?t?this.addClass(i):this.removeClass(i):m(i)?this.each(function(e){S(this).toggleClass(i.call(this,e,yt(this),t),t)}):this.each(function(){var e,t,n,r;if(a){t=0,n=S(this),r=mt(i);while(e=r[t++])n.hasClass(e)?n.removeClass(e):n.addClass(e)}else void 0!==i&&"boolean"!==o||((e=yt(this))&&Y.set(this,"__className__",e),this.setAttribute&&this.setAttribute("class",e||!1===i?"":Y.get(this,"__className__")||""))})},hasClass:function(e){var t,n,r=0;t=" "+e+" ";while(n=this[r++])if(1===n.nodeType&&-1<(" "+vt(yt(n))+" ").indexOf(t))return!0;return!1}});var xt=/\r/g;S.fn.extend({val:function(n){var r,e,i,t=this[0];return arguments.length?(i=m(n),this.each(function(e){var t;1===this.nodeType&&(null==(t=i?n.call(this,e,S(this).val()):n)?t="":"number"==typeof t?t+="":Array.isArray(t)&&(t=S.map(t,function(e){return null==e?"":e+""})),(r=S.valHooks[this.type]||S.valHooks[this.nodeName.toLowerCase()])&&"set"in r&&void 0!==r.set(this,t,"value")||(this.value=t))})):t?(r=S.valHooks[t.type]||S.valHooks[t.nodeName.toLowerCase()])&&"get"in r&&void 0!==(e=r.get(t,"value"))?e:"string"==typeof(e=t.value)?e.replace(xt,""):null==e?"":e:void 0}}),S.extend({valHooks:{option:{get:function(e){var t=S.find.attr(e,"value");return null!=t?t:vt(S.text(e))}},select:{get:function(e){var t,n,r,i=e.options,o=e.selectedIndex,a="select-one"===e.type,s=a?null:[],u=a?o+1:i.length;for(r=o<0?u:a?o:0;r<u;r++)if(((n=i[r]).selected||r===o)&&!n.disabled&&(!n.parentNode.disabled||!A(n.parentNode,"optgroup"))){if(t=S(n).val(),a)return t;s.push(t)}return s},set:function(e,t){var n,r,i=e.options,o=S.makeArray(t),a=i.length;while(a--)((r=i[a]).selected=-1<S.inArray(S.valHooks.option.get(r),o))&&(n=!0);return n||(e.selectedIndex=-1),o}}}}),S.each(["radio","checkbox"],function(){S.valHooks[this]={set:function(e,t){if(Array.isArray(t))return e.checked=-1<S.inArray(S(e).val(),t)}},y.checkOn||(S.valHooks[this].get=function(e){return null===e.getAttribute("value")?"on":e.value})}),y.focusin="onfocusin"in C;var bt=/^(?:focusinfocus|focusoutblur)$/,wt=function(e){e.stopPropagation()};S.extend(S.event,{trigger:function(e,t,n,r){var i,o,a,s,u,l,c,f,p=[n||E],d=v.call(e,"type")?e.type:e,h=v.call(e,"namespace")?e.namespace.split("."):[];if(o=f=a=n=n||E,3!==n.nodeType&&8!==n.nodeType&&!bt.test(d+S.event.triggered)&&(-1<d.indexOf(".")&&(d=(h=d.split(".")).shift(),h.sort()),u=d.indexOf(":")<0&&"on"+d,(e=e[S.expando]?e:new S.Event(d,"object"==typeof e&&e)).isTrigger=r?2:3,e.namespace=h.join("."),e.rnamespace=e.namespace?new RegExp("(^|\\.)"+h.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,e.result=void 0,e.target||(e.target=n),t=null==t?[e]:S.makeArray(t,[e]),c=S.event.special[d]||{},r||!c.trigger||!1!==c.trigger.apply(n,t))){if(!r&&!c.noBubble&&!x(n)){for(s=c.delegateType||d,bt.test(s+d)||(o=o.parentNode);o;o=o.parentNode)p.push(o),a=o;a===(n.ownerDocument||E)&&p.push(a.defaultView||a.parentWindow||C)}i=0;while((o=p[i++])&&!e.isPropagationStopped())f=o,e.type=1<i?s:c.bindType||d,(l=(Y.get(o,"events")||Object.create(null))[e.type]&&Y.get(o,"handle"))&&l.apply(o,t),(l=u&&o[u])&&l.apply&&V(o)&&(e.result=l.apply(o,t),!1===e.result&&e.preventDefault());return e.type=d,r||e.isDefaultPrevented()||c._default&&!1!==c._default.apply(p.pop(),t)||!V(n)||u&&m(n[d])&&!x(n)&&((a=n[u])&&(n[u]=null),S.event.triggered=d,e.isPropagationStopped()&&f.addEventListener(d,wt),n[d](),e.isPropagationStopped()&&f.removeEventListener(d,wt),S.event.triggered=void 0,a&&(n[u]=a)),e.result}},simulate:function(e,t,n){var r=S.extend(new S.Event,n,{type:e,isSimulated:!0});S.event.trigger(r,null,t)}}),S.fn.extend({trigger:function(e,t){return this.each(function(){S.event.trigger(e,t,this)})},triggerHandler:function(e,t){var n=this[0];if(n)return S.event.trigger(e,t,n,!0)}}),y.focusin||S.each({focus:"focusin",blur:"focusout"},function(n,r){var i=function(e){S.event.simulate(r,e.target,S.event.fix(e))};S.event.special[r]={setup:function(){var e=this.ownerDocument||this.document||this,t=Y.access(e,r);t||e.addEventListener(n,i,!0),Y.access(e,r,(t||0)+1)},teardown:function(){var e=this.ownerDocument||this.document||this,t=Y.access(e,r)-1;t?Y.access(e,r,t):(e.removeEventListener(n,i,!0),Y.remove(e,r))}}});var Tt=C.location,Ct={guid:Date.now()},Et=/\?/;S.parseXML=function(e){var t;if(!e||"string"!=typeof e)return null;try{t=(new C.DOMParser).parseFromString(e,"text/xml")}catch(e){t=void 0}return t&&!t.getElementsByTagName("parsererror").length||S.error("Invalid XML: "+e),t};var St=/\[\]$/,kt=/\r?\n/g,At=/^(?:submit|button|image|reset|file)$/i,Nt=/^(?:input|select|textarea|keygen)/i;function Dt(n,e,r,i){var t;if(Array.isArray(e))S.each(e,function(e,t){r||St.test(n)?i(n,t):Dt(n+"["+("object"==typeof t&&null!=t?e:"")+"]",t,r,i)});else if(r||"object"!==w(e))i(n,e);else for(t in e)Dt(n+"["+t+"]",e[t],r,i)}S.param=function(e,t){var n,r=[],i=function(e,t){var n=m(t)?t():t;r[r.length]=encodeURIComponent(e)+"="+encodeURIComponent(null==n?"":n)};if(null==e)return"";if(Array.isArray(e)||e.jquery&&!S.isPlainObject(e))S.each(e,function(){i(this.name,this.value)});else for(n in e)Dt(n,e[n],t,i);return r.join("&")},S.fn.extend({serialize:function(){return S.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=S.prop(this,"elements");return e?S.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!S(this).is(":disabled")&&Nt.test(this.nodeName)&&!At.test(e)&&(this.checked||!pe.test(e))}).map(function(e,t){var n=S(this).val();return null==n?null:Array.isArray(n)?S.map(n,function(e){return{name:t.name,value:e.replace(kt,"\r\n")}}):{name:t.name,value:n.replace(kt,"\r\n")}}).get()}});var jt=/%20/g,qt=/#.*$/,Lt=/([?&])_=[^&]*/,Ht=/^(.*?):[ \t]*([^\r\n]*)$/gm,Ot=/^(?:GET|HEAD)$/,Pt=/^\/\//,Rt={},Mt={},It="*/".concat("*"),Wt=E.createElement("a");function Ft(o){return function(e,t){"string"!=typeof e&&(t=e,e="*");var n,r=0,i=e.toLowerCase().match(P)||[];if(m(t))while(n=i[r++])"+"===n[0]?(n=n.slice(1)||"*",(o[n]=o[n]||[]).unshift(t)):(o[n]=o[n]||[]).push(t)}}function Bt(t,i,o,a){var s={},u=t===Mt;function l(e){var r;return s[e]=!0,S.each(t[e]||[],function(e,t){var n=t(i,o,a);return"string"!=typeof n||u||s[n]?u?!(r=n):void 0:(i.dataTypes.unshift(n),l(n),!1)}),r}return l(i.dataTypes[0])||!s["*"]&&l("*")}function $t(e,t){var n,r,i=S.ajaxSettings.flatOptions||{};for(n in t)void 0!==t[n]&&((i[n]?e:r||(r={}))[n]=t[n]);return r&&S.extend(!0,e,r),e}Wt.href=Tt.href,S.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Tt.href,type:"GET",isLocal:/^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Tt.protocol),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":It,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/\bxml\b/,html:/\bhtml/,json:/\bjson\b/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":JSON.parse,"text xml":S.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,t){return t?$t($t(e,S.ajaxSettings),t):$t(S.ajaxSettings,e)},ajaxPrefilter:Ft(Rt),ajaxTransport:Ft(Mt),ajax:function(e,t){"object"==typeof e&&(t=e,e=void 0),t=t||{};var c,f,p,n,d,r,h,g,i,o,v=S.ajaxSetup({},t),y=v.context||v,m=v.context&&(y.nodeType||y.jquery)?S(y):S.event,x=S.Deferred(),b=S.Callbacks("once memory"),w=v.statusCode||{},a={},s={},u="canceled",T={readyState:0,getResponseHeader:function(e){var t;if(h){if(!n){n={};while(t=Ht.exec(p))n[t[1].toLowerCase()+" "]=(n[t[1].toLowerCase()+" "]||[]).concat(t[2])}t=n[e.toLowerCase()+" "]}return null==t?null:t.join(", ")},getAllResponseHeaders:function(){return h?p:null},setRequestHeader:function(e,t){return null==h&&(e=s[e.toLowerCase()]=s[e.toLowerCase()]||e,a[e]=t),this},overrideMimeType:function(e){return null==h&&(v.mimeType=e),this},statusCode:function(e){var t;if(e)if(h)T.always(e[T.status]);else for(t in e)w[t]=[w[t],e[t]];return this},abort:function(e){var t=e||u;return c&&c.abort(t),l(0,t),this}};if(x.promise(T),v.url=((e||v.url||Tt.href)+"").replace(Pt,Tt.protocol+"//"),v.type=t.method||t.type||v.method||v.type,v.dataTypes=(v.dataType||"*").toLowerCase().match(P)||[""],null==v.crossDomain){r=E.createElement("a");try{r.href=v.url,r.href=r.href,v.crossDomain=Wt.protocol+"//"+Wt.host!=r.protocol+"//"+r.host}catch(e){v.crossDomain=!0}}if(v.data&&v.processData&&"string"!=typeof v.data&&(v.data=S.param(v.data,v.traditional)),Bt(Rt,v,t,T),h)return T;for(i in(g=S.event&&v.global)&&0==S.active++&&S.event.trigger("ajaxStart"),v.type=v.type.toUpperCase(),v.hasContent=!Ot.test(v.type),f=v.url.replace(qt,""),v.hasContent?v.data&&v.processData&&0===(v.contentType||"").indexOf("application/x-www-form-urlencoded")&&(v.data=v.data.replace(jt,"+")):(o=v.url.slice(f.length),v.data&&(v.processData||"string"==typeof v.data)&&(f+=(Et.test(f)?"&":"?")+v.data,delete v.data),!1===v.cache&&(f=f.replace(Lt,"$1"),o=(Et.test(f)?"&":"?")+"_="+Ct.guid+++o),v.url=f+o),v.ifModified&&(S.lastModified[f]&&T.setRequestHeader("If-Modified-Since",S.lastModified[f]),S.etag[f]&&T.setRequestHeader("If-None-Match",S.etag[f])),(v.data&&v.hasContent&&!1!==v.contentType||t.contentType)&&T.setRequestHeader("Content-Type",v.contentType),T.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+It+"; q=0.01":""):v.accepts["*"]),v.headers)T.setRequestHeader(i,v.headers[i]);if(v.beforeSend&&(!1===v.beforeSend.call(y,T,v)||h))return T.abort();if(u="abort",b.add(v.complete),T.done(v.success),T.fail(v.error),c=Bt(Mt,v,t,T)){if(T.readyState=1,g&&m.trigger("ajaxSend",[T,v]),h)return T;v.async&&0<v.timeout&&(d=C.setTimeout(function(){T.abort("timeout")},v.timeout));try{h=!1,c.send(a,l)}catch(e){if(h)throw e;l(-1,e)}}else l(-1,"No Transport");function l(e,t,n,r){var i,o,a,s,u,l=t;h||(h=!0,d&&C.clearTimeout(d),c=void 0,p=r||"",T.readyState=0<e?4:0,i=200<=e&&e<300||304===e,n&&(s=function(e,t,n){var r,i,o,a,s=e.contents,u=e.dataTypes;while("*"===u[0])u.shift(),void 0===r&&(r=e.mimeType||t.getResponseHeader("Content-Type"));if(r)for(i in s)if(s[i]&&s[i].test(r)){u.unshift(i);break}if(u[0]in n)o=u[0];else{for(i in n){if(!u[0]||e.converters[i+" "+u[0]]){o=i;break}a||(a=i)}o=o||a}if(o)return o!==u[0]&&u.unshift(o),n[o]}(v,T,n)),!i&&-1<S.inArray("script",v.dataTypes)&&(v.converters["text script"]=function(){}),s=function(e,t,n,r){var i,o,a,s,u,l={},c=e.dataTypes.slice();if(c[1])for(a in e.converters)l[a.toLowerCase()]=e.converters[a];o=c.shift();while(o)if(e.responseFields[o]&&(n[e.responseFields[o]]=t),!u&&r&&e.dataFilter&&(t=e.dataFilter(t,e.dataType)),u=o,o=c.shift())if("*"===o)o=u;else if("*"!==u&&u!==o){if(!(a=l[u+" "+o]||l["* "+o]))for(i in l)if((s=i.split(" "))[1]===o&&(a=l[u+" "+s[0]]||l["* "+s[0]])){!0===a?a=l[i]:!0!==l[i]&&(o=s[0],c.unshift(s[1]));break}if(!0!==a)if(a&&e["throws"])t=a(t);else try{t=a(t)}catch(e){return{state:"parsererror",error:a?e:"No conversion from "+u+" to "+o}}}return{state:"success",data:t}}(v,s,T,i),i?(v.ifModified&&((u=T.getResponseHeader("Last-Modified"))&&(S.lastModified[f]=u),(u=T.getResponseHeader("etag"))&&(S.etag[f]=u)),204===e||"HEAD"===v.type?l="nocontent":304===e?l="notmodified":(l=s.state,o=s.data,i=!(a=s.error))):(a=l,!e&&l||(l="error",e<0&&(e=0))),T.status=e,T.statusText=(t||l)+"",i?x.resolveWith(y,[o,l,T]):x.rejectWith(y,[T,l,a]),T.statusCode(w),w=void 0,g&&m.trigger(i?"ajaxSuccess":"ajaxError",[T,v,i?o:a]),b.fireWith(y,[T,l]),g&&(m.trigger("ajaxComplete",[T,v]),--S.active||S.event.trigger("ajaxStop")))}return T},getJSON:function(e,t,n){return S.get(e,t,n,"json")},getScript:function(e,t){return S.get(e,void 0,t,"script")}}),S.each(["get","post"],function(e,i){S[i]=function(e,t,n,r){return m(t)&&(r=r||n,n=t,t=void 0),S.ajax(S.extend({url:e,type:i,dataType:r,data:t,success:n},S.isPlainObject(e)&&e))}}),S.ajaxPrefilter(function(e){var t;for(t in e.headers)"content-type"===t.toLowerCase()&&(e.contentType=e.headers[t]||"")}),S._evalUrl=function(e,t,n){return S.ajax({url:e,type:"GET",dataType:"script",cache:!0,async:!1,global:!1,converters:{"text script":function(){}},dataFilter:function(e){S.globalEval(e,t,n)}})},S.fn.extend({wrapAll:function(e){var t;return this[0]&&(m(e)&&(e=e.call(this[0])),t=S(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&t.insertBefore(this[0]),t.map(function(){var e=this;while(e.firstElementChild)e=e.firstElementChild;return e}).append(this)),this},wrapInner:function(n){return m(n)?this.each(function(e){S(this).wrapInner(n.call(this,e))}):this.each(function(){var e=S(this),t=e.contents();t.length?t.wrapAll(n):e.append(n)})},wrap:function(t){var n=m(t);return this.each(function(e){S(this).wrapAll(n?t.call(this,e):t)})},unwrap:function(e){return this.parent(e).not("body").each(function(){S(this).replaceWith(this.childNodes)}),this}}),S.expr.pseudos.hidden=function(e){return!S.expr.pseudos.visible(e)},S.expr.pseudos.visible=function(e){return!!(e.offsetWidth||e.offsetHeight||e.getClientRects().length)},S.ajaxSettings.xhr=function(){try{return new C.XMLHttpRequest}catch(e){}};var _t={0:200,1223:204},zt=S.ajaxSettings.xhr();y.cors=!!zt&&"withCredentials"in zt,y.ajax=zt=!!zt,S.ajaxTransport(function(i){var o,a;if(y.cors||zt&&!i.crossDomain)return{send:function(e,t){var n,r=i.xhr();if(r.open(i.type,i.url,i.async,i.username,i.password),i.xhrFields)for(n in i.xhrFields)r[n]=i.xhrFields[n];for(n in i.mimeType&&r.overrideMimeType&&r.overrideMimeType(i.mimeType),i.crossDomain||e["X-Requested-With"]||(e["X-Requested-With"]="XMLHttpRequest"),e)r.setRequestHeader(n,e[n]);o=function(e){return function(){o&&(o=a=r.onload=r.onerror=r.onabort=r.ontimeout=r.onreadystatechange=null,"abort"===e?r.abort():"error"===e?"number"!=typeof r.status?t(0,"error"):t(r.status,r.statusText):t(_t[r.status]||r.status,r.statusText,"text"!==(r.responseType||"text")||"string"!=typeof r.responseText?{binary:r.response}:{text:r.responseText},r.getAllResponseHeaders()))}},r.onload=o(),a=r.onerror=r.ontimeout=o("error"),void 0!==r.onabort?r.onabort=a:r.onreadystatechange=function(){4===r.readyState&&C.setTimeout(function(){o&&a()})},o=o("abort");try{r.send(i.hasContent&&i.data||null)}catch(e){if(o)throw e}},abort:function(){o&&o()}}}),S.ajaxPrefilter(function(e){e.crossDomain&&(e.contents.script=!1)}),S.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/\b(?:java|ecma)script\b/},converters:{"text script":function(e){return S.globalEval(e),e}}}),S.ajaxPrefilter("script",function(e){void 0===e.cache&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),S.ajaxTransport("script",function(n){var r,i;if(n.crossDomain||n.scriptAttrs)return{send:function(e,t){r=S("<script>").attr(n.scriptAttrs||{}).prop({charset:n.scriptCharset,src:n.url}).on("load error",i=function(e){r.remove(),i=null,e&&t("error"===e.type?404:200,e.type)}),E.head.appendChild(r[0])},abort:function(){i&&i()}}});var Ut,Xt=[],Vt=/(=)\?(?=&|$)|\?\?/;S.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=Xt.pop()||S.expando+"_"+Ct.guid++;return this[e]=!0,e}}),S.ajaxPrefilter("json jsonp",function(e,t,n){var r,i,o,a=!1!==e.jsonp&&(Vt.test(e.url)?"url":"string"==typeof e.data&&0===(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Vt.test(e.data)&&"data");if(a||"jsonp"===e.dataTypes[0])return r=e.jsonpCallback=m(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,a?e[a]=e[a].replace(Vt,"$1"+r):!1!==e.jsonp&&(e.url+=(Et.test(e.url)?"&":"?")+e.jsonp+"="+r),e.converters["script json"]=function(){return o||S.error(r+" was not called"),o[0]},e.dataTypes[0]="json",i=C[r],C[r]=function(){o=arguments},n.always(function(){void 0===i?S(C).removeProp(r):C[r]=i,e[r]&&(e.jsonpCallback=t.jsonpCallback,Xt.push(r)),o&&m(i)&&i(o[0]),o=i=void 0}),"script"}),y.createHTMLDocument=((Ut=E.implementation.createHTMLDocument("").body).innerHTML="<form></form><form></form>",2===Ut.childNodes.length),S.parseHTML=function(e,t,n){return"string"!=typeof e?[]:("boolean"==typeof t&&(n=t,t=!1),t||(y.createHTMLDocument?((r=(t=E.implementation.createHTMLDocument("")).createElement("base")).href=E.location.href,t.head.appendChild(r)):t=E),o=!n&&[],(i=N.exec(e))?[t.createElement(i[1])]:(i=xe([e],t,o),o&&o.length&&S(o).remove(),S.merge([],i.childNodes)));var r,i,o},S.fn.load=function(e,t,n){var r,i,o,a=this,s=e.indexOf(" ");return-1<s&&(r=vt(e.slice(s)),e=e.slice(0,s)),m(t)?(n=t,t=void 0):t&&"object"==typeof t&&(i="POST"),0<a.length&&S.ajax({url:e,type:i||"GET",dataType:"html",data:t}).done(function(e){o=arguments,a.html(r?S("<div>").append(S.parseHTML(e)).find(r):e)}).always(n&&function(e,t){a.each(function(){n.apply(this,o||[e.responseText,t,e])})}),this},S.expr.pseudos.animated=function(t){return S.grep(S.timers,function(e){return t===e.elem}).length},S.offset={setOffset:function(e,t,n){var r,i,o,a,s,u,l=S.css(e,"position"),c=S(e),f={};"static"===l&&(e.style.position="relative"),s=c.offset(),o=S.css(e,"top"),u=S.css(e,"left"),("absolute"===l||"fixed"===l)&&-1<(o+u).indexOf("auto")?(a=(r=c.position()).top,i=r.left):(a=parseFloat(o)||0,i=parseFloat(u)||0),m(t)&&(t=t.call(e,n,S.extend({},s))),null!=t.top&&(f.top=t.top-s.top+a),null!=t.left&&(f.left=t.left-s.left+i),"using"in t?t.using.call(e,f):("number"==typeof f.top&&(f.top+="px"),"number"==typeof f.left&&(f.left+="px"),c.css(f))}},S.fn.extend({offset:function(t){if(arguments.length)return void 0===t?this:this.each(function(e){S.offset.setOffset(this,t,e)});var e,n,r=this[0];return r?r.getClientRects().length?(e=r.getBoundingClientRect(),n=r.ownerDocument.defaultView,{top:e.top+n.pageYOffset,left:e.left+n.pageXOffset}):{top:0,left:0}:void 0},position:function(){if(this[0]){var e,t,n,r=this[0],i={top:0,left:0};if("fixed"===S.css(r,"position"))t=r.getBoundingClientRect();else{t=this.offset(),n=r.ownerDocument,e=r.offsetParent||n.documentElement;while(e&&(e===n.body||e===n.documentElement)&&"static"===S.css(e,"position"))e=e.parentNode;e&&e!==r&&1===e.nodeType&&((i=S(e).offset()).top+=S.css(e,"borderTopWidth",!0),i.left+=S.css(e,"borderLeftWidth",!0))}return{top:t.top-i.top-S.css(r,"marginTop",!0),left:t.left-i.left-S.css(r,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var e=this.offsetParent;while(e&&"static"===S.css(e,"position"))e=e.offsetParent;return e||re})}}),S.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,i){var o="pageYOffset"===i;S.fn[t]=function(e){return $(this,function(e,t,n){var r;if(x(e)?r=e:9===e.nodeType&&(r=e.defaultView),void 0===n)return r?r[i]:e[t];r?r.scrollTo(o?r.pageXOffset:n,o?n:r.pageYOffset):e[t]=n},t,e,arguments.length)}}),S.each(["top","left"],function(e,n){S.cssHooks[n]=$e(y.pixelPosition,function(e,t){if(t)return t=Be(e,n),Me.test(t)?S(e).position()[n]+"px":t})}),S.each({Height:"height",Width:"width"},function(a,s){S.each({padding:"inner"+a,content:s,"":"outer"+a},function(r,o){S.fn[o]=function(e,t){var n=arguments.length&&(r||"boolean"!=typeof e),i=r||(!0===e||!0===t?"margin":"border");return $(this,function(e,t,n){var r;return x(e)?0===o.indexOf("outer")?e["inner"+a]:e.document.documentElement["client"+a]:9===e.nodeType?(r=e.documentElement,Math.max(e.body["scroll"+a],r["scroll"+a],e.body["offset"+a],r["offset"+a],r["client"+a])):void 0===n?S.css(e,t,i):S.style(e,t,n,i)},s,n?e:void 0,n)}})}),S.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,t){S.fn[t]=function(e){return this.on(t,e)}}),S.fn.extend({bind:function(e,t,n){return this.on(e,null,t,n)},unbind:function(e,t){return this.off(e,null,t)},delegate:function(e,t,n,r){return this.on(t,e,n,r)},undelegate:function(e,t,n){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",n)},hover:function(e,t){return this.mouseenter(e).mouseleave(t||e)}}),S.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "),function(e,n){S.fn[n]=function(e,t){return 0<arguments.length?this.on(n,null,e,t):this.trigger(n)}});var Gt=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;S.proxy=function(e,t){var n,r,i;if("string"==typeof t&&(n=e[t],t=e,e=n),m(e))return r=s.call(arguments,2),(i=function(){return e.apply(t||this,r.concat(s.call(arguments)))}).guid=e.guid=e.guid||S.guid++,i},S.holdReady=function(e){e?S.readyWait++:S.ready(!0)},S.isArray=Array.isArray,S.parseJSON=JSON.parse,S.nodeName=A,S.isFunction=m,S.isWindow=x,S.camelCase=X,S.type=w,S.now=Date.now,S.isNumeric=function(e){var t=S.type(e);return("number"===t||"string"===t)&&!isNaN(e-parseFloat(e))},S.trim=function(e){return null==e?"":(e+"").replace(Gt,"")},"function"==typeof define&&define.amd&&define("jquery",[],function(){return S});var Yt=C.jQuery,Qt=C.$;return S.noConflict=function(e){return C.$===S&&(C.$=Qt),e&&C.jQuery===S&&(C.jQuery=Yt),S},"undefined"==typeof e&&(C.jQuery=C.$=S),S});

}
var uhf_jQuery = jQuery;

if(!jQuery.fn.scaleText){

	/*
	The MIT License (MIT)

	Copyright (c) 2015 avcs06

	Permission is hereby granted, free of charge, to any person obtaining a copy
	of this software and associated documentation files (the "Software"), to deal
	in the Software without restriction, including without limitation the rights
	to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
	copies of the Software, and to permit persons to whom the Software is
	furnished to do so, subject to the following conditions:

	The above copyright notice and this permission notice shall be included in all
	copies or substantial portions of the Software.

	THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
	IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
	FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
	AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
	LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
	OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
	SOFTWARE.
	*/
	(function($) {
		var avcs = function() {
			var avcs = new Object();
			avcs.nonAuto = '';
			avcs.getSettings = function(element,settings) {
				var $element = $(element);
				
				settings.fontSize = parseFloat($element.css('font-size'));
				
				var width = $element.width();
				if($element.is('.fa,.glyphicon')) width=width||settings.fontSize;
				settings.absoluteWidth = width;

				this.nonAuto='';
				if($element.is('td,th')) this.nonAuto = $element.closest('table');
				else this.getClosestNonAuto($element,settings.container,true);

				if(this.nonAuto && !this.nonAuto.is($element)) {
					settings.parent = this.nonAuto;
					settings.fractionalWidth = width/this.nonAuto.width();
				}
				settings.fontRatio = settings.fontSize/width;
				return settings;
			};
			
			avcs.getClosestNonAuto = function($element,container,first) {
				if($element.is(container)) {
					this.nonAuto = $element
					return;
				}
				if($element.is('.fa,.glyphicon')&&$element.width()==0) {
					$element.addClass('avcsauto');
					this.getClosestNonAuto($element.parent(),container,false);
					return;
				}
				var thisFontSize = $element.get(0).style.fontSize;
				var thisWidth = $element.width();
				$element.css('font-size','1px');
				var isAuto = (thisWidth != $element.width());
				$element.css('font-size',thisFontSize);
				if(isAuto) {
					if(first) $element.addClass('avcsauto');
					this.getClosestNonAuto($element.parent(),container,false);
				}
				else {
					var paddingLeft = $element.get(0).style.paddingLeft;
					$element.css('padding-left',((parseFloat($element.css('padding-left'))||2) - 1)+'px');
					var difference = Math.abs(thisWidth-$element.width());
					isAuto = (difference!=1&&difference!=0);
					$element.css('padding-left',paddingLeft);
					if(isAuto) {
						if(first) $element.addClass('avcsauto');
						this.getClosestNonAuto($element.parent(),container,false);
					}
					else {
						this.nonAuto = $element
						return;
					}
				}
			};
			
			avcs.setFontsize = function(element) {
				var $element = $(element);
				var settings = $element.data('avcsscale');
				if(!settings.isFixedWidth) {
					var width = settings.fractionalWidth ? settings.parent.width()*settings.fractionalWidth : $element.width();
					var fontSize = width*settings.fontRatio;
					fontSize = fontSize > settings.maxFont ? settings.maxFont : fontSize < settings.minFont ? settings.minFont : fontSize;
					$element.css('font-size', fontSize + 'px');
					if(!$element.hasClass('avcsauto') && $(settings.container).width() != settings.initialWidth && settings.absoluteWidth == $element.width()) $element.css('font-size', settings.fontSize + 'px');
				}
			};
			return avcs;
		}();
		
		$.fn.scaleText = function(options) {
			options = $.extend({container : 'body',initialWidth : 1366}, options);
			var container = $(options.container);
			var containerWidth = container.get(0).style.width;
			if( container.width() != options.initialWidth ) {
				container.width(options.initialWidth);
				for(i=1;i<=12;i++){
					$('.bootscale3-'+i+',.bootscale2-'+i).addClass('bootscale');
				}
			}
			this.each(function() {
				var that = this;
				var settings = $.extend({maxFont:999 , minFont: 10}, options);
				settings = avcs.getSettings(this,settings);
				$(this).addClass('avcsscale').data('avcsscale',settings);
				$(window).resize(function() {
					avcs.setFontsize(that);
				});
			});
			container.css('width',containerWidth);
			$('.bootscale').removeClass('bootscale');
			$(window).trigger('resize');
			return this;
		};
		
		$.scaleText = function(container) {
			var scalers = container ? $(container).find('.avcsscale') : $('.avcsscale');
			scalers.each(function(){
				avcs.setFontsize(this);
			});
		}
	}(jQuery));
}


if (uhf_jQuery && (typeof uhf_jQuery.fn.modal === "undefined")){
  /*!
* Bootstrap v3.4.1 (https://getbootstrap.com/)
* Copyright 2011-2019 Twitter, Inc.
* Licensed under the MIT license
*/

if (typeof uhf_jQuery === 'undefined') {
  throw new Error('Bootstrap\'s JavaScript requires jQuery')
}

+function ($) {
  'use strict';
  var version = $.fn.jquery.split(' ')[0].split('.')
  if ((version[0] < 2 && version[1] < 9) || (version[0] == 1 && version[1] == 9 && version[2] < 1) || (version[0] > 3)) {
    throw new Error('Bootstrap\'s JavaScript requires uhf_jQuery version 1.9.1 or higher, but lower than version 4')
  }
}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: transition.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#transitions
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // CSS TRANSITION SUPPORT (Shoutout: https://modernizr.com/)
  // ============================================================

  function transitionEnd() {
    var el = document.createElement('bootstrap')

    var transEndEventNames = {
      WebkitTransition : 'webkitTransitionEnd',
      MozTransition    : 'transitionend',
      OTransition      : 'oTransitionEnd otransitionend',
      transition       : 'transitionend'
    }

    for (var name in transEndEventNames) {
      if (el.style[name] !== undefined) {
        return { end: transEndEventNames[name] }
      }
    }

    return false // explicit for ie8 (  ._.)
  }

  // https://blog.alexmaccaw.com/css-transitions
  $.fn.emulateTransitionEnd = function (duration) {
    var called = false
    var $el = this
    $(this).one('bsTransitionEnd', function () { called = true })
    var callback = function () { if (!called) $($el).trigger($.support.transition.end) }
    setTimeout(callback, duration)
    return this
  }

  $(function () {
    $.support.transition = transitionEnd()

    if (!$.support.transition) return

    $.event.special.bsTransitionEnd = {
      bindType: $.support.transition.end,
      delegateType: $.support.transition.end,
      handle: function (e) {
        if ($(e.target).is(this)) return e.handleObj.handler.apply(this, arguments)
      }
    }
  })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: alert.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#alerts
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // ALERT CLASS DEFINITION
  // ======================

  var dismiss = '[data-dismiss="alert"]'
  var Alert   = function (el) {
    $(el).on('click', dismiss, this.close)
  }

  Alert.VERSION = '3.4.1'

  Alert.TRANSITION_DURATION = 150

  Alert.prototype.close = function (e) {
    var $this    = $(this)
    var selector = $this.attr('data-target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    selector    = selector === '#' ? [] : selector
    var $parent = $(document).find(selector)

    if (e) e.preventDefault()

    if (!$parent.length) {
      $parent = $this.closest('.alert')
    }

    $parent.trigger(e = $.Event('close.bs.alert'))

    if (e.isDefaultPrevented()) return

    $parent.removeClass('in')

    function removeElement() {
      // detach from parent, fire event then clean up data
      $parent.detach().trigger('closed.bs.alert').remove()
    }

    $.support.transition && $parent.hasClass('fade') ?
      $parent
        .one('bsTransitionEnd', removeElement)
        .emulateTransitionEnd(Alert.TRANSITION_DURATION) :
      removeElement()
  }


  // ALERT PLUGIN DEFINITION
  // =======================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.alert')

      if (!data) $this.data('bs.alert', (data = new Alert(this)))
      if (typeof option == 'string') data[option].call($this)
    })
  }

  var old = $.fn.alert

  $.fn.alert             = Plugin
  $.fn.alert.Constructor = Alert


  // ALERT NO CONFLICT
  // =================

  $.fn.alert.noConflict = function () {
    $.fn.alert = old
    return this
  }


  // ALERT DATA-API
  // ==============

  $(document).on('click.bs.alert.data-api', dismiss, Alert.prototype.close)

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: button.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#buttons
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // BUTTON PUBLIC CLASS DEFINITION
  // ==============================

  var Button = function (element, options) {
    this.$element  = $(element)
    this.options   = $.extend({}, Button.DEFAULTS, options)
    this.isLoading = false
  }

  Button.VERSION  = '3.4.1'

  Button.DEFAULTS = {
    loadingText: 'loading...'
  }

  Button.prototype.setState = function (state) {
    var d    = 'disabled'
    var $el  = this.$element
    var val  = $el.is('input') ? 'val' : 'html'
    var data = $el.data()

    state += 'Text'

    if (data.resetText == null) $el.data('resetText', $el[val]())

    // push to event loop to allow forms to submit
    setTimeout($.proxy(function () {
      $el[val](data[state] == null ? this.options[state] : data[state])

      if (state == 'loadingText') {
        this.isLoading = true
        $el.addClass(d).attr(d, d).prop(d, true)
      } else if (this.isLoading) {
        this.isLoading = false
        $el.removeClass(d).removeAttr(d).prop(d, false)
      }
    }, this), 0)
  }

  Button.prototype.toggle = function () {
    var changed = true
    var $parent = this.$element.closest('[data-toggle="buttons"]')

    if ($parent.length) {
      var $input = this.$element.find('input')
      if ($input.prop('type') == 'radio') {
        if ($input.prop('checked')) changed = false
        $parent.find('.active').removeClass('active')
        this.$element.addClass('active')
      } else if ($input.prop('type') == 'checkbox') {
        if (($input.prop('checked')) !== this.$element.hasClass('active')) changed = false
        this.$element.toggleClass('active')
      }
      $input.prop('checked', this.$element.hasClass('active'))
      if (changed) $input.trigger('change')
    } else {
      this.$element.attr('aria-pressed', !this.$element.hasClass('active'))
      this.$element.toggleClass('active')
    }
  }


  // BUTTON PLUGIN DEFINITION
  // ========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.button')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.button', (data = new Button(this, options)))

      if (option == 'toggle') data.toggle()
      else if (option) data.setState(option)
    })
  }

  var old = $.fn.button

  $.fn.button             = Plugin
  $.fn.button.Constructor = Button


  // BUTTON NO CONFLICT
  // ==================

  $.fn.button.noConflict = function () {
    $.fn.button = old
    return this
  }


  // BUTTON DATA-API
  // ===============

  $(document)
    .on('click.bs.button.data-api', '[data-toggle^="button"]', function (e) {
      var $btn = $(e.target).closest('.btn')
      Plugin.call($btn, 'toggle')
      if (!($(e.target).is('input[type="radio"], input[type="checkbox"]'))) {
        // Prevent double click on radios, and the double selections (so cancellation) on checkboxes
        e.preventDefault()
        // The target component still receive the focus
        if ($btn.is('input,button')) $btn.trigger('focus')
        else $btn.find('input:visible,button:visible').first().trigger('focus')
      }
    })
    .on('focus.bs.button.data-api blur.bs.button.data-api', '[data-toggle^="button"]', function (e) {
      $(e.target).closest('.btn').toggleClass('focus', /^focus(in)?$/.test(e.type))
    })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: carousel.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#carousel
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // CAROUSEL CLASS DEFINITION
  // =========================

  var Carousel = function (element, options) {
    this.$element    = $(element)
    this.$indicators = this.$element.find('.carousel-indicators')
    this.options     = options
    this.paused      = null
    this.sliding     = null
    this.interval    = null
    this.$active     = null
    this.$items      = null

    this.options.keyboard && this.$element.on('keydown.bs.carousel', $.proxy(this.keydown, this))

    this.options.pause == 'hover' && !('ontouchstart' in document.documentElement) && this.$element
      .on('mouseenter.bs.carousel', $.proxy(this.pause, this))
      .on('mouseleave.bs.carousel', $.proxy(this.cycle, this))
  }

  Carousel.VERSION  = '3.4.1'

  Carousel.TRANSITION_DURATION = 600

  Carousel.DEFAULTS = {
    interval: 5000,
    pause: 'hover',
    wrap: true,
    keyboard: true
  }

  Carousel.prototype.keydown = function (e) {
    if (/input|textarea/i.test(e.target.tagName)) return
    switch (e.which) {
      case 37: this.prev(); break
      case 39: this.next(); break
      default: return
    }

    e.preventDefault()
  }

  Carousel.prototype.cycle = function (e) {
    e || (this.paused = false)

    this.interval && clearInterval(this.interval)

    this.options.interval
      && !this.paused
      && (this.interval = setInterval($.proxy(this.next, this), this.options.interval))

    return this
  }

  Carousel.prototype.getItemIndex = function (item) {
    this.$items = item.parent().children('.item')
    return this.$items.index(item || this.$active)
  }

  Carousel.prototype.getItemForDirection = function (direction, active) {
    var activeIndex = this.getItemIndex(active)
    var willWrap = (direction == 'prev' && activeIndex === 0)
                || (direction == 'next' && activeIndex == (this.$items.length - 1))
    if (willWrap && !this.options.wrap) return active
    var delta = direction == 'prev' ? -1 : 1
    var itemIndex = (activeIndex + delta) % this.$items.length
    return this.$items.eq(itemIndex)
  }

  Carousel.prototype.to = function (pos) {
    var that        = this
    var activeIndex = this.getItemIndex(this.$active = this.$element.find('.item.active'))

    if (pos > (this.$items.length - 1) || pos < 0) return

    if (this.sliding)       return this.$element.one('slid.bs.carousel', function () { that.to(pos) }) // yes, "slid"
    if (activeIndex == pos) return this.pause().cycle()

    return this.slide(pos > activeIndex ? 'next' : 'prev', this.$items.eq(pos))
  }

  Carousel.prototype.pause = function (e) {
    e || (this.paused = true)

    if (this.$element.find('.next, .prev').length && $.support.transition) {
      this.$element.trigger($.support.transition.end)
      this.cycle(true)
    }

    this.interval = clearInterval(this.interval)

    return this
  }

  Carousel.prototype.next = function () {
    if (this.sliding) return
    return this.slide('next')
  }

  Carousel.prototype.prev = function () {
    if (this.sliding) return
    return this.slide('prev')
  }

  Carousel.prototype.slide = function (type, next) {
    var $active   = this.$element.find('.item.active')
    var $next     = next || this.getItemForDirection(type, $active)
    var isCycling = this.interval
    var direction = type == 'next' ? 'left' : 'right'
    var that      = this

    if ($next.hasClass('active')) return (this.sliding = false)

    var relatedTarget = $next[0]
    var slideEvent = $.Event('slide.bs.carousel', {
      relatedTarget: relatedTarget,
      direction: direction
    })
    this.$element.trigger(slideEvent)
    if (slideEvent.isDefaultPrevented()) return

    this.sliding = true

    isCycling && this.pause()

    if (this.$indicators.length) {
      this.$indicators.find('.active').removeClass('active')
      var $nextIndicator = $(this.$indicators.children()[this.getItemIndex($next)])
      $nextIndicator && $nextIndicator.addClass('active')
    }

    var slidEvent = $.Event('slid.bs.carousel', { relatedTarget: relatedTarget, direction: direction }) // yes, "slid"
    if ($.support.transition && this.$element.hasClass('slide')) {
      $next.addClass(type)
      if (typeof $next === 'object' && $next.length) {
        $next[0].offsetWidth // force reflow
      }
      $active.addClass(direction)
      $next.addClass(direction)
      $active
        .one('bsTransitionEnd', function () {
          $next.removeClass([type, direction].join(' ')).addClass('active')
          $active.removeClass(['active', direction].join(' '))
          that.sliding = false
          setTimeout(function () {
            that.$element.trigger(slidEvent)
          }, 0)
        })
        .emulateTransitionEnd(Carousel.TRANSITION_DURATION)
    } else {
      $active.removeClass('active')
      $next.addClass('active')
      this.sliding = false
      this.$element.trigger(slidEvent)
    }

    isCycling && this.cycle()

    return this
  }


  // CAROUSEL PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.carousel')
      var options = $.extend({}, Carousel.DEFAULTS, $this.data(), typeof option == 'object' && option)
      var action  = typeof option == 'string' ? option : options.slide

      if (!data) $this.data('bs.carousel', (data = new Carousel(this, options)))
      if (typeof option == 'number') data.to(option)
      else if (action) data[action]()
      else if (options.interval) data.pause().cycle()
    })
  }

  var old = $.fn.carousel

  $.fn.carousel             = Plugin
  $.fn.carousel.Constructor = Carousel


  // CAROUSEL NO CONFLICT
  // ====================

  $.fn.carousel.noConflict = function () {
    $.fn.carousel = old
    return this
  }


  // CAROUSEL DATA-API
  // =================

  var clickHandler = function (e) {
    var $this   = $(this)
    var href    = $this.attr('href')
    if (href) {
      href = href.replace(/.*(?=#[^\s]+$)/, '') // strip for ie7
    }

    var target  = $this.attr('data-target') || href
    var $target = $(document).find(target)

    if (!$target.hasClass('carousel')) return

    var options = $.extend({}, $target.data(), $this.data())
    var slideIndex = $this.attr('data-slide-to')
    if (slideIndex) options.interval = false

    Plugin.call($target, options)

    if (slideIndex) {
      $target.data('bs.carousel').to(slideIndex)
    }

    e.preventDefault()
  }

  $(document)
    .on('click.bs.carousel.data-api', '[data-slide]', clickHandler)
    .on('click.bs.carousel.data-api', '[data-slide-to]', clickHandler)

  $(window).on('load', function () {
    $('[data-ride="carousel"]').each(function () {
      var $carousel = $(this)
      Plugin.call($carousel, $carousel.data())
    })
  })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: collapse.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#collapse
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */

/* jshint latedef: false */

+function ($) {
  'use strict';

  // COLLAPSE PUBLIC CLASS DEFINITION
  // ================================

  var Collapse = function (element, options) {
    this.$element      = $(element)
    this.options       = $.extend({}, Collapse.DEFAULTS, options)
    this.$trigger      = $('[data-toggle="collapse"][href="#' + element.id + '"],' +
                           '[data-toggle="collapse"][data-target="#' + element.id + '"]')
    this.transitioning = null

    if (this.options.parent) {
      this.$parent = this.getParent()
    } else {
      this.addAriaAndCollapsedClass(this.$element, this.$trigger)
    }

    if (this.options.toggle) this.toggle()
  }

  Collapse.VERSION  = '3.4.1'

  Collapse.TRANSITION_DURATION = 350

  Collapse.DEFAULTS = {
    toggle: true
  }

  Collapse.prototype.dimension = function () {
    var hasWidth = this.$element.hasClass('width')
    return hasWidth ? 'width' : 'height'
  }

  Collapse.prototype.show = function () {
    if (this.transitioning || this.$element.hasClass('in')) return

    var activesData
    var actives = this.$parent && this.$parent.children('.panel').children('.in, .collapsing')

    if (actives && actives.length) {
      activesData = actives.data('bs.collapse')
      if (activesData && activesData.transitioning) return
    }

    var startEvent = $.Event('show.bs.collapse')
    this.$element.trigger(startEvent)
    if (startEvent.isDefaultPrevented()) return

    if (actives && actives.length) {
      Plugin.call(actives, 'hide')
      activesData || actives.data('bs.collapse', null)
    }

    var dimension = this.dimension()

    this.$element
      .removeClass('collapse')
      .addClass('collapsing')[dimension](0)
      .attr('aria-expanded', true)

    this.$trigger
      .removeClass('collapsed')
      .attr('aria-expanded', true)

    this.transitioning = 1

    var complete = function () {
      this.$element
        .removeClass('collapsing')
        .addClass('collapse in')[dimension]('')
      this.transitioning = 0
      this.$element
        .trigger('shown.bs.collapse')
    }

    if (!$.support.transition) return complete.call(this)

    var scrollSize = $.camelCase(['scroll', dimension].join('-'))

    this.$element
      .one('bsTransitionEnd', $.proxy(complete, this))
      .emulateTransitionEnd(Collapse.TRANSITION_DURATION)[dimension](this.$element[0][scrollSize])
  }

  Collapse.prototype.hide = function () {
    if (this.transitioning || !this.$element.hasClass('in')) return

    var startEvent = $.Event('hide.bs.collapse')
    this.$element.trigger(startEvent)
    if (startEvent.isDefaultPrevented()) return

    var dimension = this.dimension()

    this.$element[dimension](this.$element[dimension]())[0].offsetHeight

    this.$element
      .addClass('collapsing')
      .removeClass('collapse in')
      .attr('aria-expanded', false)

    this.$trigger
      .addClass('collapsed')
      .attr('aria-expanded', false)

    this.transitioning = 1

    var complete = function () {
      this.transitioning = 0
      this.$element
        .removeClass('collapsing')
        .addClass('collapse')
        .trigger('hidden.bs.collapse')
    }

    if (!$.support.transition) return complete.call(this)

    this.$element
      [dimension](0)
      .one('bsTransitionEnd', $.proxy(complete, this))
      .emulateTransitionEnd(Collapse.TRANSITION_DURATION)
  }

  Collapse.prototype.toggle = function () {
    this[this.$element.hasClass('in') ? 'hide' : 'show']()
  }

  Collapse.prototype.getParent = function () {
    return $(document).find(this.options.parent)
      .find('[data-toggle="collapse"][data-parent="' + this.options.parent + '"]')
      .each($.proxy(function (i, element) {
        var $element = $(element)
        this.addAriaAndCollapsedClass(getTargetFromTrigger($element), $element)
      }, this))
      .end()
  }

  Collapse.prototype.addAriaAndCollapsedClass = function ($element, $trigger) {
    var isOpen = $element.hasClass('in')

    $element.attr('aria-expanded', isOpen)
    $trigger
      .toggleClass('collapsed', !isOpen)
      .attr('aria-expanded', isOpen)
  }

  function getTargetFromTrigger($trigger) {
    var href
    var target = $trigger.attr('data-target')
      || (href = $trigger.attr('href')) && href.replace(/.*(?=#[^\s]+$)/, '') // strip for ie7

    return $(document).find(target)
  }


  // COLLAPSE PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.collapse')
      var options = $.extend({}, Collapse.DEFAULTS, $this.data(), typeof option == 'object' && option)

      if (!data && options.toggle && /show|hide/.test(option)) options.toggle = false
      if (!data) $this.data('bs.collapse', (data = new Collapse(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.collapse

  $.fn.collapse             = Plugin
  $.fn.collapse.Constructor = Collapse


  // COLLAPSE NO CONFLICT
  // ====================

  $.fn.collapse.noConflict = function () {
    $.fn.collapse = old
    return this
  }


  // COLLAPSE DATA-API
  // =================

  $(document).on('click.bs.collapse.data-api', '[data-toggle="collapse"]', function (e) {
    var $this   = $(this)

    if (!$this.attr('data-target')) e.preventDefault()

    var $target = getTargetFromTrigger($this)
    var data    = $target.data('bs.collapse')
    var option  = data ? 'toggle' : $this.data()

    Plugin.call($target, option)
  })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: dropdown.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#dropdowns
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // DROPDOWN CLASS DEFINITION
  // =========================

  var backdrop = '.dropdown-backdrop'
  var toggle   = '[data-toggle="dropdown"]'
  var Dropdown = function (element) {
    $(element).on('click.bs.dropdown', this.toggle)
  }

  Dropdown.VERSION = '3.4.1'

  function getParent($this) {
    var selector = $this.attr('data-target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && /#[A-Za-z]/.test(selector) && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    var $parent = selector !== '#' ? $(document).find(selector) : null

    return $parent && $parent.length ? $parent : $this.parent()
  }

  function clearMenus(e) {
    if (e && e.which === 3) return
    $(backdrop).remove()
    $(toggle).each(function () {
      var $this         = $(this)
      var $parent       = getParent($this)
      var relatedTarget = { relatedTarget: this }

      if (!$parent.hasClass('open')) return

      if (e && e.type == 'click' && /input|textarea/i.test(e.target.tagName) && $.contains($parent[0], e.target)) return

      $parent.trigger(e = $.Event('hide.bs.dropdown', relatedTarget))

      if (e.isDefaultPrevented()) return

      $this.attr('aria-expanded', 'false')
      $parent.removeClass('open').trigger($.Event('hidden.bs.dropdown', relatedTarget))
    })
  }

  Dropdown.prototype.toggle = function (e) {
    var $this = $(this)

    if ($this.is('.disabled, :disabled')) return

    var $parent  = getParent($this)
    var isActive = $parent.hasClass('open')

    clearMenus()

    if (!isActive) {
      if ('ontouchstart' in document.documentElement && !$parent.closest('.navbar-nav').length) {
        // if mobile we use a backdrop because click events don't delegate
        $(document.createElement('div'))
          .addClass('dropdown-backdrop')
          .insertAfter($(this))
          .on('click', clearMenus)
      }

      var relatedTarget = { relatedTarget: this }
      $parent.trigger(e = $.Event('show.bs.dropdown', relatedTarget))

      if (e.isDefaultPrevented()) return

      $this
        .trigger('focus')
        .attr('aria-expanded', 'true')

      $parent
        .toggleClass('open')
        .trigger($.Event('shown.bs.dropdown', relatedTarget))
    }

    return false
  }

  Dropdown.prototype.keydown = function (e) {
    if (!/(38|40|27|32)/.test(e.which) || /input|textarea/i.test(e.target.tagName)) return

    var $this = $(this)

    e.preventDefault()
    e.stopPropagation()

    if ($this.is('.disabled, :disabled')) return

    var $parent  = getParent($this)
    var isActive = $parent.hasClass('open')

    if (!isActive && e.which != 27 || isActive && e.which == 27) {
      if (e.which == 27) $parent.find(toggle).trigger('focus')
      return $this.trigger('click')
    }

    var desc = ' li:not(.disabled):visible a'
    var $items = $parent.find('.dropdown-menu' + desc)

    if (!$items.length) return

    var index = $items.index(e.target)

    if (e.which == 38 && index > 0)                 index--         // up
    if (e.which == 40 && index < $items.length - 1) index++         // down
    if (!~index)                                    index = 0

    $items.eq(index).trigger('focus')
  }


  // DROPDOWN PLUGIN DEFINITION
  // ==========================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.dropdown')

      if (!data) $this.data('bs.dropdown', (data = new Dropdown(this)))
      if (typeof option == 'string') data[option].call($this)
    })
  }

  var old = $.fn.dropdown

  $.fn.dropdown             = Plugin
  $.fn.dropdown.Constructor = Dropdown


  // DROPDOWN NO CONFLICT
  // ====================

  $.fn.dropdown.noConflict = function () {
    $.fn.dropdown = old
    return this
  }


  // APPLY TO STANDARD DROPDOWN ELEMENTS
  // ===================================

  $(document)
    .on('click.bs.dropdown.data-api', clearMenus)
    .on('click.bs.dropdown.data-api', '.dropdown form', function (e) { e.stopPropagation() })
    .on('click.bs.dropdown.data-api', toggle, Dropdown.prototype.toggle)
    .on('keydown.bs.dropdown.data-api', toggle, Dropdown.prototype.keydown)
    .on('keydown.bs.dropdown.data-api', '.dropdown-menu', Dropdown.prototype.keydown)

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: modal.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#modals
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // MODAL CLASS DEFINITION
  // ======================

  var Modal = function (element, options) {
    this.options = options
    this.$body = $(document.body)
    this.$element = $(element)
    this.$dialog = this.$element.find('.modal-dialog')
    this.$backdrop = null
    this.isShown = null
    this.originalBodyPad = null
    this.scrollbarWidth = 0
    this.ignoreBackdropClick = false
    this.fixedContent = '.navbar-fixed-top, .navbar-fixed-bottom'

    if (this.options.remote) {
      this.$element
        .find('.modal-content')
        .load(this.options.remote, $.proxy(function () {
          this.$element.trigger('loaded.bs.modal')
        }, this))
    }
  }

  Modal.VERSION = '3.4.1'

  Modal.TRANSITION_DURATION = 300
  Modal.BACKDROP_TRANSITION_DURATION = 150

  Modal.DEFAULTS = {
    backdrop: true,
    keyboard: true,
    show: true
  }

  Modal.prototype.toggle = function (_relatedTarget) {
    return this.isShown ? this.hide() : this.show(_relatedTarget)
  }

  Modal.prototype.show = function (_relatedTarget) {
    var that = this
    var e = $.Event('show.bs.modal', { relatedTarget: _relatedTarget })

    this.$element.trigger(e)

    if (this.isShown || e.isDefaultPrevented()) return

    this.isShown = true

    this.checkScrollbar()
    this.setScrollbar()
    this.$body.addClass('modal-open')

    this.escape()
    this.resize()

    this.$element.on('click.dismiss.bs.modal', '[data-dismiss="modal"]', $.proxy(this.hide, this))

    this.$dialog.on('mousedown.dismiss.bs.modal', function () {
      that.$element.one('mouseup.dismiss.bs.modal', function (e) {
        if ($(e.target).is(that.$element)) that.ignoreBackdropClick = true
      })
    })

    this.backdrop(function () {
      var transition = $.support.transition && that.$element.hasClass('fade')

      if (!that.$element.parent().length) {
        that.$element.appendTo(that.$body) // don't move modals dom position
      }

      that.$element
        .show()
        .scrollTop(0)

      that.adjustDialog()

      if (transition) {
        that.$element[0].offsetWidth // force reflow
      }

      that.$element.addClass('in')

      that.enforceFocus()

      var e = $.Event('shown.bs.modal', { relatedTarget: _relatedTarget })

      transition ?
        that.$dialog // wait for modal to slide in
          .one('bsTransitionEnd', function () {
            that.$element.trigger('focus').trigger(e)
          })
          .emulateTransitionEnd(Modal.TRANSITION_DURATION) :
        that.$element.trigger('focus').trigger(e)
    })
  }

  Modal.prototype.hide = function (e) {
    if (e) e.preventDefault()

    e = $.Event('hide.bs.modal')

    this.$element.trigger(e)

    if (!this.isShown || e.isDefaultPrevented()) return

    this.isShown = false

    this.escape()
    this.resize()

    $(document).off('focusin.bs.modal')

    this.$element
      .removeClass('in')
      .off('click.dismiss.bs.modal')
      .off('mouseup.dismiss.bs.modal')

    this.$dialog.off('mousedown.dismiss.bs.modal')

    $.support.transition && this.$element.hasClass('fade') ?
      this.$element
        .one('bsTransitionEnd', $.proxy(this.hideModal, this))
        .emulateTransitionEnd(Modal.TRANSITION_DURATION) :
      this.hideModal()
  }

  Modal.prototype.enforceFocus = function () {
    $(document)
      .off('focusin.bs.modal') // guard against infinite focus loop
      .on('focusin.bs.modal', $.proxy(function (e) {
        if (document !== e.target &&
          this.$element[0] !== e.target &&
          !this.$element.has(e.target).length) {
          this.$element.trigger('focus')
        }
      }, this))
  }

  Modal.prototype.escape = function () {
    if (this.isShown && this.options.keyboard) {
      this.$element.on('keydown.dismiss.bs.modal', $.proxy(function (e) {
        e.which == 27 && this.hide()
      }, this))
    } else if (!this.isShown) {
      this.$element.off('keydown.dismiss.bs.modal')
    }
  }

  Modal.prototype.resize = function () {
    if (this.isShown) {
      $(window).on('resize.bs.modal', $.proxy(this.handleUpdate, this))
    } else {
      $(window).off('resize.bs.modal')
    }
  }

  Modal.prototype.hideModal = function () {
    var that = this
    this.$element.hide()
    this.backdrop(function () {
      that.$body.removeClass('modal-open')
      that.resetAdjustments()
      that.resetScrollbar()
      that.$element.trigger('hidden.bs.modal')
    })
  }

  Modal.prototype.removeBackdrop = function () {
    this.$backdrop && this.$backdrop.remove()
    this.$backdrop = null
  }

  Modal.prototype.backdrop = function (callback) {
    var that = this
    var animate = this.$element.hasClass('fade') ? 'fade' : ''

    if (this.isShown && this.options.backdrop) {
      var doAnimate = $.support.transition && animate

      this.$backdrop = $(document.createElement('div'))
        .addClass('modal-backdrop ' + animate)
        .appendTo(this.$body)

      this.$element.on('click.dismiss.bs.modal', $.proxy(function (e) {
        if (this.ignoreBackdropClick) {
          this.ignoreBackdropClick = false
          return
        }
        if (e.target !== e.currentTarget) return
        this.options.backdrop == 'static'
          ? this.$element[0].focus()
          : this.hide()
      }, this))

      if (doAnimate) this.$backdrop[0].offsetWidth // force reflow

      this.$backdrop.addClass('in')

      if (!callback) return

      doAnimate ?
        this.$backdrop
          .one('bsTransitionEnd', callback)
          .emulateTransitionEnd(Modal.BACKDROP_TRANSITION_DURATION) :
        callback()

    } else if (!this.isShown && this.$backdrop) {
      this.$backdrop.removeClass('in')

      var callbackRemove = function () {
        that.removeBackdrop()
        callback && callback()
      }
      $.support.transition && this.$element.hasClass('fade') ?
        this.$backdrop
          .one('bsTransitionEnd', callbackRemove)
          .emulateTransitionEnd(Modal.BACKDROP_TRANSITION_DURATION) :
        callbackRemove()

    } else if (callback) {
      callback()
    }
  }

  // these following methods are used to handle overflowing modals

  Modal.prototype.handleUpdate = function () {
    this.adjustDialog()
  }

  Modal.prototype.adjustDialog = function () {
    var modalIsOverflowing = this.$element[0].scrollHeight > document.documentElement.clientHeight

    this.$element.css({
      paddingLeft: !this.bodyIsOverflowing && modalIsOverflowing ? this.scrollbarWidth : '',
      paddingRight: this.bodyIsOverflowing && !modalIsOverflowing ? this.scrollbarWidth : ''
    })
  }

  Modal.prototype.resetAdjustments = function () {
    this.$element.css({
      paddingLeft: '',
      paddingRight: ''
    })
  }

  Modal.prototype.checkScrollbar = function () {
    var fullWindowWidth = window.innerWidth
    if (!fullWindowWidth) { // workaround for missing window.innerWidth in IE8
      var documentElementRect = document.documentElement.getBoundingClientRect()
      fullWindowWidth = documentElementRect.right - Math.abs(documentElementRect.left)
    }
    this.bodyIsOverflowing = document.body.clientWidth < fullWindowWidth
    this.scrollbarWidth = this.measureScrollbar()
  }

  Modal.prototype.setScrollbar = function () {
    var bodyPad = parseInt((this.$body.css('padding-right') || 0), 10)
    this.originalBodyPad = document.body.style.paddingRight || ''
    var scrollbarWidth = this.scrollbarWidth
    if (this.bodyIsOverflowing) {
      this.$body.css('padding-right', bodyPad + scrollbarWidth)
      $(this.fixedContent).each(function (index, element) {
        var actualPadding = element.style.paddingRight
        var calculatedPadding = $(element).css('padding-right')
        $(element)
          .data('padding-right', actualPadding)
          .css('padding-right', parseFloat(calculatedPadding) + scrollbarWidth + 'px')
      })
    }
  }

  Modal.prototype.resetScrollbar = function () {
    this.$body.css('padding-right', this.originalBodyPad)
    $(this.fixedContent).each(function (index, element) {
      var padding = $(element).data('padding-right')
      $(element).removeData('padding-right')
      element.style.paddingRight = padding ? padding : ''
    })
  }

  Modal.prototype.measureScrollbar = function () { // thx walsh
    var scrollDiv = document.createElement('div')
    scrollDiv.className = 'modal-scrollbar-measure'
    this.$body.append(scrollDiv)
    var scrollbarWidth = scrollDiv.offsetWidth - scrollDiv.clientWidth
    this.$body[0].removeChild(scrollDiv)
    return scrollbarWidth
  }


  // MODAL PLUGIN DEFINITION
  // =======================

  function Plugin(option, _relatedTarget) {
    return this.each(function () {
      var $this = $(this)
      var data = $this.data('bs.modal')
      var options = $.extend({}, Modal.DEFAULTS, $this.data(), typeof option == 'object' && option)

      if (!data) $this.data('bs.modal', (data = new Modal(this, options)))
      if (typeof option == 'string') data[option](_relatedTarget)
      else if (options.show) data.show(_relatedTarget)
    })
  }

  var old = $.fn.modal

  $.fn.modal = Plugin
  $.fn.modal.Constructor = Modal


  // MODAL NO CONFLICT
  // =================

  $.fn.modal.noConflict = function () {
    $.fn.modal = old
    return this
  }


  // MODAL DATA-API
  // ==============

  $(document).on('click.bs.modal.data-api', '[data-toggle="modal"]', function (e) {
    var $this = $(this)
    var href = $this.attr('href')
    var target = $this.attr('data-target') ||
      (href && href.replace(/.*(?=#[^\s]+$)/, '')) // strip for ie7

    var $target = $(document).find(target)
    var option = $target.data('bs.modal') ? 'toggle' : $.extend({ remote: !/#/.test(href) && href }, $target.data(), $this.data())

    if ($this.is('a')) e.preventDefault()

    $target.one('show.bs.modal', function (showEvent) {
      if (showEvent.isDefaultPrevented()) return // only register focus restorer if modal will actually get shown
      $target.one('hidden.bs.modal', function () {
        $this.is(':visible') && $this.trigger('focus')
      })
    })
    Plugin.call($target, option, this)
  })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: tooltip.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#tooltip
 * Inspired by the original jQuery.tipsy by Jason Frame
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */

+function ($) {
  'use strict';

  var DISALLOWED_ATTRIBUTES = ['sanitize', 'whiteList', 'sanitizeFn']

  var uriAttrs = [
    'background',
    'cite',
    'href',
    'itemtype',
    'longdesc',
    'poster',
    'src',
    'xlink:href'
  ]

  var ARIA_ATTRIBUTE_PATTERN = /^aria-[\w-]*$/i

  var DefaultWhitelist = {
    // Global attributes allowed on any supplied element below.
    '*': ['class', 'dir', 'id', 'lang', 'role', ARIA_ATTRIBUTE_PATTERN],
    a: ['target', 'href', 'title', 'rel'],
    area: [],
    b: [],
    br: [],
    col: [],
    code: [],
    div: [],
    em: [],
    hr: [],
    h1: [],
    h2: [],
    h3: [],
    h4: [],
    h5: [],
    h6: [],
    i: [],
    img: ['src', 'alt', 'title', 'width', 'height'],
    li: [],
    ol: [],
    p: [],
    pre: [],
    s: [],
    small: [],
    span: [],
    sub: [],
    sup: [],
    strong: [],
    u: [],
    ul: []
  }

  /**
   * A pattern that recognizes a commonly useful subset of URLs that are safe.
   *
   * Shoutout to Angular 7 https://github.com/angular/angular/blob/7.2.4/packages/core/src/sanitization/url_sanitizer.ts
   */
  var SAFE_URL_PATTERN = /^(?:(?:https?|mailto|ftp|tel|file):|[^&:/?#]*(?:[/?#]|$))/gi

  /**
   * A pattern that matches safe data URLs. Only matches image, video and audio types.
   *
   * Shoutout to Angular 7 https://github.com/angular/angular/blob/7.2.4/packages/core/src/sanitization/url_sanitizer.ts
   */
  var DATA_URL_PATTERN = /^data:(?:image\/(?:bmp|gif|jpeg|jpg|png|tiff|webp)|video\/(?:mpeg|mp4|ogg|webm)|audio\/(?:mp3|oga|ogg|opus));base64,[a-z0-9+/]+=*$/i

  function allowedAttribute(attr, allowedAttributeList) {
    var attrName = attr.nodeName.toLowerCase()

    if ($.inArray(attrName, allowedAttributeList) !== -1) {
      if ($.inArray(attrName, uriAttrs) !== -1) {
        return Boolean(attr.nodeValue.match(SAFE_URL_PATTERN) || attr.nodeValue.match(DATA_URL_PATTERN))
      }

      return true
    }

    var regExp = $(allowedAttributeList).filter(function (index, value) {
      return value instanceof RegExp
    })

    // Check if a regular expression validates the attribute.
    for (var i = 0, l = regExp.length; i < l; i++) {
      if (attrName.match(regExp[i])) {
        return true
      }
    }

    return false
  }

  function sanitizeHtml(unsafeHtml, whiteList, sanitizeFn) {
    if (unsafeHtml.length === 0) {
      return unsafeHtml
    }

    if (sanitizeFn && typeof sanitizeFn === 'function') {
      return sanitizeFn(unsafeHtml)
    }

    // IE 8 and below don't support createHTMLDocument
    if (!document.implementation || !document.implementation.createHTMLDocument) {
      return unsafeHtml
    }

    var createdDocument = document.implementation.createHTMLDocument('sanitization')
    createdDocument.body.innerHTML = unsafeHtml

    var whitelistKeys = $.map(whiteList, function (el, i) { return i })
    var elements = $(createdDocument.body).find('*')

    for (var i = 0, len = elements.length; i < len; i++) {
      var el = elements[i]
      var elName = el.nodeName.toLowerCase()

      if ($.inArray(elName, whitelistKeys) === -1) {
        el.parentNode.removeChild(el)

        continue
      }

      var attributeList = $.map(el.attributes, function (el) { return el })
      var whitelistedAttributes = [].concat(whiteList['*'] || [], whiteList[elName] || [])

      for (var j = 0, len2 = attributeList.length; j < len2; j++) {
        if (!allowedAttribute(attributeList[j], whitelistedAttributes)) {
          el.removeAttribute(attributeList[j].nodeName)
        }
      }
    }

    return createdDocument.body.innerHTML
  }

  // TOOLTIP PUBLIC CLASS DEFINITION
  // ===============================

  var Tooltip = function (element, options) {
    this.type       = null
    this.options    = null
    this.enabled    = null
    this.timeout    = null
    this.hoverState = null
    this.$element   = null
    this.inState    = null

    this.init('tooltip', element, options)
  }

  Tooltip.VERSION  = '3.4.1'

  Tooltip.TRANSITION_DURATION = 150

  Tooltip.DEFAULTS = {
    animation: true,
    placement: 'top',
    selector: false,
    template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
    trigger: 'hover focus',
    title: '',
    delay: 0,
    html: false,
    container: false,
    viewport: {
      selector: 'body',
      padding: 0
    },
    sanitize : true,
    sanitizeFn : null,
    whiteList : DefaultWhitelist
  }

  Tooltip.prototype.init = function (type, element, options) {
    this.enabled   = true
    this.type      = type
    this.$element  = $(element)
    this.options   = this.getOptions(options)
    this.$viewport = this.options.viewport && $(document).find($.isFunction(this.options.viewport) ? this.options.viewport.call(this, this.$element) : (this.options.viewport.selector || this.options.viewport))
    this.inState   = { click: false, hover: false, focus: false }

    if (this.$element[0] instanceof document.constructor && !this.options.selector) {
      throw new Error('`selector` option must be specified when initializing ' + this.type + ' on the window.document object!')
    }

    var triggers = this.options.trigger.split(' ')

    for (var i = triggers.length; i--;) {
      var trigger = triggers[i]

      if (trigger == 'click') {
        this.$element.on('click.' + this.type, this.options.selector, $.proxy(this.toggle, this))
      } else if (trigger != 'manual') {
        var eventIn  = trigger == 'hover' ? 'mouseenter' : 'focusin'
        var eventOut = trigger == 'hover' ? 'mouseleave' : 'focusout'

        this.$element.on(eventIn  + '.' + this.type, this.options.selector, $.proxy(this.enter, this))
        this.$element.on(eventOut + '.' + this.type, this.options.selector, $.proxy(this.leave, this))
      }
    }

    this.options.selector ?
      (this._options = $.extend({}, this.options, { trigger: 'manual', selector: '' })) :
      this.fixTitle()
  }

  Tooltip.prototype.getDefaults = function () {
    return Tooltip.DEFAULTS
  }

  Tooltip.prototype.getOptions = function (options) {
    var dataAttributes = this.$element.data()

    for (var dataAttr in dataAttributes) {
      if (dataAttributes.hasOwnProperty(dataAttr) && $.inArray(dataAttr, DISALLOWED_ATTRIBUTES) !== -1) {
        delete dataAttributes[dataAttr]
      }
    }

    options = $.extend({}, this.getDefaults(), dataAttributes, options)

    if (options.delay && typeof options.delay == 'number') {
      options.delay = {
        show: options.delay,
        hide: options.delay
      }
    }

    if (options.sanitize) {
      options.template = sanitizeHtml(options.template, options.whiteList, options.sanitizeFn)
    }

    return options
  }

  Tooltip.prototype.getDelegateOptions = function () {
    var options  = {}
    var defaults = this.getDefaults()

    this._options && $.each(this._options, function (key, value) {
      if (defaults[key] != value) options[key] = value
    })

    return options
  }

  Tooltip.prototype.enter = function (obj) {
    var self = obj instanceof this.constructor ?
      obj : $(obj.currentTarget).data('bs.' + this.type)

    if (!self) {
      self = new this.constructor(obj.currentTarget, this.getDelegateOptions())
      $(obj.currentTarget).data('bs.' + this.type, self)
    }

    if (obj instanceof $.Event) {
      self.inState[obj.type == 'focusin' ? 'focus' : 'hover'] = true
    }

    if (self.tip().hasClass('in') || self.hoverState == 'in') {
      self.hoverState = 'in'
      return
    }

    clearTimeout(self.timeout)

    self.hoverState = 'in'

    if (!self.options.delay || !self.options.delay.show) return self.show()

    self.timeout = setTimeout(function () {
      if (self.hoverState == 'in') self.show()
    }, self.options.delay.show)
  }

  Tooltip.prototype.isInStateTrue = function () {
    for (var key in this.inState) {
      if (this.inState[key]) return true
    }

    return false
  }

  Tooltip.prototype.leave = function (obj) {
    var self = obj instanceof this.constructor ?
      obj : $(obj.currentTarget).data('bs.' + this.type)

    if (!self) {
      self = new this.constructor(obj.currentTarget, this.getDelegateOptions())
      $(obj.currentTarget).data('bs.' + this.type, self)
    }

    if (obj instanceof $.Event) {
      self.inState[obj.type == 'focusout' ? 'focus' : 'hover'] = false
    }

    if (self.isInStateTrue()) return

    clearTimeout(self.timeout)

    self.hoverState = 'out'

    if (!self.options.delay || !self.options.delay.hide) return self.hide()

    self.timeout = setTimeout(function () {
      if (self.hoverState == 'out') self.hide()
    }, self.options.delay.hide)
  }

  Tooltip.prototype.show = function () {
    var e = $.Event('show.bs.' + this.type)

    if (this.hasContent() && this.enabled) {
      this.$element.trigger(e)

      var inDom = $.contains(this.$element[0].ownerDocument.documentElement, this.$element[0])
      if (e.isDefaultPrevented() || !inDom) return
      var that = this

      var $tip = this.tip()

      var tipId = this.getUID(this.type)

      this.setContent()
      $tip.attr('id', tipId)
      this.$element.attr('aria-describedby', tipId)

      if (this.options.animation) $tip.addClass('fade')

      var placement = typeof this.options.placement == 'function' ?
        this.options.placement.call(this, $tip[0], this.$element[0]) :
        this.options.placement

      var autoToken = /\s?auto?\s?/i
      var autoPlace = autoToken.test(placement)
      if (autoPlace) placement = placement.replace(autoToken, '') || 'top'

      $tip
        .detach()
        .css({ top: 0, left: 0, display: 'block' })
        .addClass(placement)
        .data('bs.' + this.type, this)

      this.options.container ? $tip.appendTo($(document).find(this.options.container)) : $tip.insertAfter(this.$element)
      this.$element.trigger('inserted.bs.' + this.type)

      var pos          = this.getPosition()
      var actualWidth  = $tip[0].offsetWidth
      var actualHeight = $tip[0].offsetHeight

      if (autoPlace) {
        var orgPlacement = placement
        var viewportDim = this.getPosition(this.$viewport)

        placement = placement == 'bottom' && pos.bottom + actualHeight > viewportDim.bottom ? 'top'    :
                    placement == 'top'    && pos.top    - actualHeight < viewportDim.top    ? 'bottom' :
                    placement == 'right'  && pos.right  + actualWidth  > viewportDim.width  ? 'left'   :
                    placement == 'left'   && pos.left   - actualWidth  < viewportDim.left   ? 'right'  :
                    placement

        $tip
          .removeClass(orgPlacement)
          .addClass(placement)
      }

      var calculatedOffset = this.getCalculatedOffset(placement, pos, actualWidth, actualHeight)

      this.applyPlacement(calculatedOffset, placement)

      var complete = function () {
        var prevHoverState = that.hoverState
        that.$element.trigger('shown.bs.' + that.type)
        that.hoverState = null

        if (prevHoverState == 'out') that.leave(that)
      }

      $.support.transition && this.$tip.hasClass('fade') ?
        $tip
          .one('bsTransitionEnd', complete)
          .emulateTransitionEnd(Tooltip.TRANSITION_DURATION) :
        complete()
    }
  }

  Tooltip.prototype.applyPlacement = function (offset, placement) {
    var $tip   = this.tip()
    var width  = $tip[0].offsetWidth
    var height = $tip[0].offsetHeight

    // manually read margins because getBoundingClientRect includes difference
    var marginTop = parseInt($tip.css('margin-top'), 10)
    var marginLeft = parseInt($tip.css('margin-left'), 10)

    // we must check for NaN for ie 8/9
    if (isNaN(marginTop))  marginTop  = 0
    if (isNaN(marginLeft)) marginLeft = 0

    offset.top  += marginTop
    offset.left += marginLeft

    // $.fn.offset doesn't round pixel values
    // so we use setOffset directly with our own function B-0
    $.offset.setOffset($tip[0], $.extend({
      using: function (props) {
        $tip.css({
          top: Math.round(props.top),
          left: Math.round(props.left)
        })
      }
    }, offset), 0)

    $tip.addClass('in')

    // check to see if placing tip in new offset caused the tip to resize itself
    var actualWidth  = $tip[0].offsetWidth
    var actualHeight = $tip[0].offsetHeight

    if (placement == 'top' && actualHeight != height) {
      offset.top = offset.top + height - actualHeight
    }

    var delta = this.getViewportAdjustedDelta(placement, offset, actualWidth, actualHeight)

    if (delta.left) offset.left += delta.left
    else offset.top += delta.top

    var isVertical          = /top|bottom/.test(placement)
    var arrowDelta          = isVertical ? delta.left * 2 - width + actualWidth : delta.top * 2 - height + actualHeight
    var arrowOffsetPosition = isVertical ? 'offsetWidth' : 'offsetHeight'

    $tip.offset(offset)
    this.replaceArrow(arrowDelta, $tip[0][arrowOffsetPosition], isVertical)
  }

  Tooltip.prototype.replaceArrow = function (delta, dimension, isVertical) {
    this.arrow()
      .css(isVertical ? 'left' : 'top', 50 * (1 - delta / dimension) + '%')
      .css(isVertical ? 'top' : 'left', '')
  }

  Tooltip.prototype.setContent = function () {
    var $tip  = this.tip()
    var title = this.getTitle()

    if (this.options.html) {
      if (this.options.sanitize) {
        title = sanitizeHtml(title, this.options.whiteList, this.options.sanitizeFn)
      }

      $tip.find('.tooltip-inner').html(title)
    } else {
      $tip.find('.tooltip-inner').text(title)
    }

    $tip.removeClass('fade in top bottom left right')
  }

  Tooltip.prototype.hide = function (callback) {
    var that = this
    var $tip = $(this.$tip)
    var e    = $.Event('hide.bs.' + this.type)

    function complete() {
      if (that.hoverState != 'in') $tip.detach()
      if (that.$element) { // TODO: Check whether guarding this code with this `if` is really necessary.
        that.$element
          .removeAttr('aria-describedby')
          .trigger('hidden.bs.' + that.type)
      }
      callback && callback()
    }

    this.$element.trigger(e)

    if (e.isDefaultPrevented()) return

    $tip.removeClass('in')

    $.support.transition && $tip.hasClass('fade') ?
      $tip
        .one('bsTransitionEnd', complete)
        .emulateTransitionEnd(Tooltip.TRANSITION_DURATION) :
      complete()

    this.hoverState = null

    return this
  }

  Tooltip.prototype.fixTitle = function () {
    var $e = this.$element
    if ($e.attr('title') || typeof $e.attr('data-original-title') != 'string') {
      $e.attr('data-original-title', $e.attr('title') || '').attr('title', '')
    }
  }

  Tooltip.prototype.hasContent = function () {
    return this.getTitle()
  }

  Tooltip.prototype.getPosition = function ($element) {
    $element   = $element || this.$element

    var el     = $element[0]
    var isBody = el.tagName == 'BODY'

    var elRect    = el.getBoundingClientRect()
    if (elRect.width == null) {
      // width and height are missing in IE8, so compute them manually; see https://github.com/twbs/bootstrap/issues/14093
      elRect = $.extend({}, elRect, { width: elRect.right - elRect.left, height: elRect.bottom - elRect.top })
    }
    var isSvg = window.SVGElement && el instanceof window.SVGElement
    // Avoid using $.offset() on SVGs since it gives incorrect results in jQuery 3.
    // See https://github.com/twbs/bootstrap/issues/20280
    var elOffset  = isBody ? { top: 0, left: 0 } : (isSvg ? null : $element.offset())
    var scroll    = { scroll: isBody ? document.documentElement.scrollTop || document.body.scrollTop : $element.scrollTop() }
    var outerDims = isBody ? { width: $(window).width(), height: $(window).height() } : null

    return $.extend({}, elRect, scroll, outerDims, elOffset)
  }

  Tooltip.prototype.getCalculatedOffset = function (placement, pos, actualWidth, actualHeight) {
    return placement == 'bottom' ? { top: pos.top + pos.height,   left: pos.left + pos.width / 2 - actualWidth / 2 } :
           placement == 'top'    ? { top: pos.top - actualHeight, left: pos.left + pos.width / 2 - actualWidth / 2 } :
           placement == 'left'   ? { top: pos.top + pos.height / 2 - actualHeight / 2, left: pos.left - actualWidth } :
        /* placement == 'right' */ { top: pos.top + pos.height / 2 - actualHeight / 2, left: pos.left + pos.width }

  }

  Tooltip.prototype.getViewportAdjustedDelta = function (placement, pos, actualWidth, actualHeight) {
    var delta = { top: 0, left: 0 }
    if (!this.$viewport) return delta

    var viewportPadding = this.options.viewport && this.options.viewport.padding || 0
    var viewportDimensions = this.getPosition(this.$viewport)

    if (/right|left/.test(placement)) {
      var topEdgeOffset    = pos.top - viewportPadding - viewportDimensions.scroll
      var bottomEdgeOffset = pos.top + viewportPadding - viewportDimensions.scroll + actualHeight
      if (topEdgeOffset < viewportDimensions.top) { // top overflow
        delta.top = viewportDimensions.top - topEdgeOffset
      } else if (bottomEdgeOffset > viewportDimensions.top + viewportDimensions.height) { // bottom overflow
        delta.top = viewportDimensions.top + viewportDimensions.height - bottomEdgeOffset
      }
    } else {
      var leftEdgeOffset  = pos.left - viewportPadding
      var rightEdgeOffset = pos.left + viewportPadding + actualWidth
      if (leftEdgeOffset < viewportDimensions.left) { // left overflow
        delta.left = viewportDimensions.left - leftEdgeOffset
      } else if (rightEdgeOffset > viewportDimensions.right) { // right overflow
        delta.left = viewportDimensions.left + viewportDimensions.width - rightEdgeOffset
      }
    }

    return delta
  }

  Tooltip.prototype.getTitle = function () {
    var title
    var $e = this.$element
    var o  = this.options

    title = $e.attr('data-original-title')
      || (typeof o.title == 'function' ? o.title.call($e[0]) :  o.title)

    return title
  }

  Tooltip.prototype.getUID = function (prefix) {
    do prefix += ~~(Math.random() * 1000000)
    while (document.getElementById(prefix))
    return prefix
  }

  Tooltip.prototype.tip = function () {
    if (!this.$tip) {
      this.$tip = $(this.options.template)
      if (this.$tip.length != 1) {
        throw new Error(this.type + ' `template` option must consist of exactly 1 top-level element!')
      }
    }
    return this.$tip
  }

  Tooltip.prototype.arrow = function () {
    return (this.$arrow = this.$arrow || this.tip().find('.tooltip-arrow'))
  }

  Tooltip.prototype.enable = function () {
    this.enabled = true
  }

  Tooltip.prototype.disable = function () {
    this.enabled = false
  }

  Tooltip.prototype.toggleEnabled = function () {
    this.enabled = !this.enabled
  }

  Tooltip.prototype.toggle = function (e) {
    var self = this
    if (e) {
      self = $(e.currentTarget).data('bs.' + this.type)
      if (!self) {
        self = new this.constructor(e.currentTarget, this.getDelegateOptions())
        $(e.currentTarget).data('bs.' + this.type, self)
      }
    }

    if (e) {
      self.inState.click = !self.inState.click
      if (self.isInStateTrue()) self.enter(self)
      else self.leave(self)
    } else {
      self.tip().hasClass('in') ? self.leave(self) : self.enter(self)
    }
  }

  Tooltip.prototype.destroy = function () {
    var that = this
    clearTimeout(this.timeout)
    this.hide(function () {
      that.$element.off('.' + that.type).removeData('bs.' + that.type)
      if (that.$tip) {
        that.$tip.detach()
      }
      that.$tip = null
      that.$arrow = null
      that.$viewport = null
      that.$element = null
    })
  }

  Tooltip.prototype.sanitizeHtml = function (unsafeHtml) {
    return sanitizeHtml(unsafeHtml, this.options.whiteList, this.options.sanitizeFn)
  }

  // TOOLTIP PLUGIN DEFINITION
  // =========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.tooltip')
      var options = typeof option == 'object' && option

      if (!data && /destroy|hide/.test(option)) return
      if (!data) $this.data('bs.tooltip', (data = new Tooltip(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.tooltip

  $.fn.tooltip             = Plugin
  $.fn.tooltip.Constructor = Tooltip


  // TOOLTIP NO CONFLICT
  // ===================

  $.fn.tooltip.noConflict = function () {
    $.fn.tooltip = old
    return this
  }

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: popover.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#popovers
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // POPOVER PUBLIC CLASS DEFINITION
  // ===============================

  var Popover = function (element, options) {
    this.init('popover', element, options)
  }

  if (!$.fn.tooltip) throw new Error('Popover requires tooltip.js')

  Popover.VERSION  = '3.4.1'

  Popover.DEFAULTS = $.extend({}, $.fn.tooltip.Constructor.DEFAULTS, {
    placement: 'right',
    trigger: 'click',
    content: '',
    template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
  })


  // NOTE: POPOVER EXTENDS tooltip.js
  // ================================

  Popover.prototype = $.extend({}, $.fn.tooltip.Constructor.prototype)

  Popover.prototype.constructor = Popover

  Popover.prototype.getDefaults = function () {
    return Popover.DEFAULTS
  }

  Popover.prototype.setContent = function () {
    var $tip    = this.tip()
    var title   = this.getTitle()
    var content = this.getContent()

    if (this.options.html) {
      var typeContent = typeof content

      if (this.options.sanitize) {
        title = this.sanitizeHtml(title)

        if (typeContent === 'string') {
          content = this.sanitizeHtml(content)
        }
      }

      $tip.find('.popover-title').html(title)
      $tip.find('.popover-content').children().detach().end()[
        typeContent === 'string' ? 'html' : 'append'
      ](content)
    } else {
      $tip.find('.popover-title').text(title)
      $tip.find('.popover-content').children().detach().end().text(content)
    }

    $tip.removeClass('fade top bottom left right in')

    // IE8 doesn't accept hiding via the `:empty` pseudo selector, we have to do
    // this manually by checking the contents.
    if (!$tip.find('.popover-title').html()) $tip.find('.popover-title').hide()
  }

  Popover.prototype.hasContent = function () {
    return this.getTitle() || this.getContent()
  }

  Popover.prototype.getContent = function () {
    var $e = this.$element
    var o  = this.options

    return $e.attr('data-content')
      || (typeof o.content == 'function' ?
        o.content.call($e[0]) :
        o.content)
  }

  Popover.prototype.arrow = function () {
    return (this.$arrow = this.$arrow || this.tip().find('.arrow'))
  }


  // POPOVER PLUGIN DEFINITION
  // =========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.popover')
      var options = typeof option == 'object' && option

      if (!data && /destroy|hide/.test(option)) return
      if (!data) $this.data('bs.popover', (data = new Popover(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.popover

  $.fn.popover             = Plugin
  $.fn.popover.Constructor = Popover


  // POPOVER NO CONFLICT
  // ===================

  $.fn.popover.noConflict = function () {
    $.fn.popover = old
    return this
  }

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: scrollspy.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#scrollspy
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // SCROLLSPY CLASS DEFINITION
  // ==========================

  function ScrollSpy(element, options) {
    this.$body          = $(document.body)
    this.$scrollElement = $(element).is(document.body) ? $(window) : $(element)
    this.options        = $.extend({}, ScrollSpy.DEFAULTS, options)
    this.selector       = (this.options.target || '') + ' .nav li > a'
    this.offsets        = []
    this.targets        = []
    this.activeTarget   = null
    this.scrollHeight   = 0

    this.$scrollElement.on('scroll.bs.scrollspy', $.proxy(this.process, this))
    this.refresh()
    this.process()
  }

  ScrollSpy.VERSION  = '3.4.1'

  ScrollSpy.DEFAULTS = {
    offset: 10
  }

  ScrollSpy.prototype.getScrollHeight = function () {
    return this.$scrollElement[0].scrollHeight || Math.max(this.$body[0].scrollHeight, document.documentElement.scrollHeight)
  }

  ScrollSpy.prototype.refresh = function () {
    var that          = this
    var offsetMethod  = 'offset'
    var offsetBase    = 0

    this.offsets      = []
    this.targets      = []
    this.scrollHeight = this.getScrollHeight()

    if (!$.isWindow(this.$scrollElement[0])) {
      offsetMethod = 'position'
      offsetBase   = this.$scrollElement.scrollTop()
    }

    this.$body
      .find(this.selector)
      .map(function () {
        var $el   = $(this)
        var href  = $el.data('target') || $el.attr('href')
        var $href = /^#./.test(href) && $(href)

        return ($href
          && $href.length
          && $href.is(':visible')
          && [[$href[offsetMethod]().top + offsetBase, href]]) || null
      })
      .sort(function (a, b) { return a[0] - b[0] })
      .each(function () {
        that.offsets.push(this[0])
        that.targets.push(this[1])
      })
  }

  ScrollSpy.prototype.process = function () {
    var scrollTop    = this.$scrollElement.scrollTop() + this.options.offset
    var scrollHeight = this.getScrollHeight()
    var maxScroll    = this.options.offset + scrollHeight - this.$scrollElement.height()
    var offsets      = this.offsets
    var targets      = this.targets
    var activeTarget = this.activeTarget
    var i

    if (this.scrollHeight != scrollHeight) {
      this.refresh()
    }

    if (scrollTop >= maxScroll) {
      return activeTarget != (i = targets[targets.length - 1]) && this.activate(i)
    }

    if (activeTarget && scrollTop < offsets[0]) {
      this.activeTarget = null
      return this.clear()
    }

    for (i = offsets.length; i--;) {
      activeTarget != targets[i]
        && scrollTop >= offsets[i]
        && (offsets[i + 1] === undefined || scrollTop < offsets[i + 1])
        && this.activate(targets[i])
    }
  }

  ScrollSpy.prototype.activate = function (target) {
    this.activeTarget = target

    this.clear()

    var selector = this.selector +
      '[data-target="' + target + '"],' +
      this.selector + '[href="' + target + '"]'

    var active = $(selector)
      .parents('li')
      .addClass('active')

    if (active.parent('.dropdown-menu').length) {
      active = active
        .closest('li.dropdown')
        .addClass('active')
    }

    active.trigger('activate.bs.scrollspy')
  }

  ScrollSpy.prototype.clear = function () {
    $(this.selector)
      .parentsUntil(this.options.target, '.active')
      .removeClass('active')
  }


  // SCROLLSPY PLUGIN DEFINITION
  // ===========================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.scrollspy')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.scrollspy', (data = new ScrollSpy(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.scrollspy

  $.fn.scrollspy             = Plugin
  $.fn.scrollspy.Constructor = ScrollSpy


  // SCROLLSPY NO CONFLICT
  // =====================

  $.fn.scrollspy.noConflict = function () {
    $.fn.scrollspy = old
    return this
  }


  // SCROLLSPY DATA-API
  // ==================

  $(window).on('load.bs.scrollspy.data-api', function () {
    $('[data-spy="scroll"]').each(function () {
      var $spy = $(this)
      Plugin.call($spy, $spy.data())
    })
  })

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: tab.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#tabs
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // TAB CLASS DEFINITION
  // ====================

  var Tab = function (element) {
    // jscs:disable requireDollarBeforejQueryAssignment
    this.element = $(element)
    // jscs:enable requireDollarBeforejQueryAssignment
  }

  Tab.VERSION = '3.4.1'

  Tab.TRANSITION_DURATION = 150

  Tab.prototype.show = function () {
    var $this    = this.element
    var $ul      = $this.closest('ul:not(.dropdown-menu)')
    var selector = $this.data('target')

    if (!selector) {
      selector = $this.attr('href')
      selector = selector && selector.replace(/.*(?=#[^\s]*$)/, '') // strip for ie7
    }

    if ($this.parent('li').hasClass('active')) return

    var $previous = $ul.find('.active:last a')
    var hideEvent = $.Event('hide.bs.tab', {
      relatedTarget: $this[0]
    })
    var showEvent = $.Event('show.bs.tab', {
      relatedTarget: $previous[0]
    })

    $previous.trigger(hideEvent)
    $this.trigger(showEvent)

    if (showEvent.isDefaultPrevented() || hideEvent.isDefaultPrevented()) return

    var $target = $(document).find(selector)

    this.activate($this.closest('li'), $ul)
    this.activate($target, $target.parent(), function () {
      $previous.trigger({
        type: 'hidden.bs.tab',
        relatedTarget: $this[0]
      })
      $this.trigger({
        type: 'shown.bs.tab',
        relatedTarget: $previous[0]
      })
    })
  }

  Tab.prototype.activate = function (element, container, callback) {
    var $active    = container.find('> .active')
    var transition = callback
      && $.support.transition
      && ($active.length && $active.hasClass('fade') || !!container.find('> .fade').length)

    function next() {
      $active
        .removeClass('active')
        .find('> .dropdown-menu > .active')
        .removeClass('active')
        .end()
        .find('[data-toggle="tab"]')
        .attr('aria-expanded', false)

      element
        .addClass('active')
        .find('[data-toggle="tab"]')
        .attr('aria-expanded', true)

      if (transition) {
        element[0].offsetWidth // reflow for transition
        element.addClass('in')
      } else {
        element.removeClass('fade')
      }

      if (element.parent('.dropdown-menu').length) {
        element
          .closest('li.dropdown')
          .addClass('active')
          .end()
          .find('[data-toggle="tab"]')
          .attr('aria-expanded', true)
      }

      callback && callback()
    }

    $active.length && transition ?
      $active
        .one('bsTransitionEnd', next)
        .emulateTransitionEnd(Tab.TRANSITION_DURATION) :
      next()

    $active.removeClass('in')
  }


  // TAB PLUGIN DEFINITION
  // =====================

  function Plugin(option) {
    return this.each(function () {
      var $this = $(this)
      var data  = $this.data('bs.tab')

      if (!data) $this.data('bs.tab', (data = new Tab(this)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.tab

  $.fn.tab             = Plugin
  $.fn.tab.Constructor = Tab


  // TAB NO CONFLICT
  // ===============

  $.fn.tab.noConflict = function () {
    $.fn.tab = old
    return this
  }


  // TAB DATA-API
  // ============

  var clickHandler = function (e) {
    e.preventDefault()
    Plugin.call($(this), 'show')
  }

  $(document)
    .on('click.bs.tab.data-api', '[data-toggle="tab"]', clickHandler)
    .on('click.bs.tab.data-api', '[data-toggle="pill"]', clickHandler)

}(uhf_jQuery);

/* ========================================================================
 * Bootstrap: affix.js v3.4.1
 * https://getbootstrap.com/docs/3.4/javascript/#affix
 * ========================================================================
 * Copyright 2011-2019 Twitter, Inc.
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/master/LICENSE)
 * ======================================================================== */


+function ($) {
  'use strict';

  // AFFIX CLASS DEFINITION
  // ======================

  var Affix = function (element, options) {
    this.options = $.extend({}, Affix.DEFAULTS, options)

    var target = this.options.target === Affix.DEFAULTS.target ? $(this.options.target) : $(document).find(this.options.target)

    this.$target = target
      .on('scroll.bs.affix.data-api', $.proxy(this.checkPosition, this))
      .on('click.bs.affix.data-api',  $.proxy(this.checkPositionWithEventLoop, this))

    this.$element     = $(element)
    this.affixed      = null
    this.unpin        = null
    this.pinnedOffset = null

    this.checkPosition()
  }

  Affix.VERSION  = '3.4.1'

  Affix.RESET    = 'affix affix-top affix-bottom'

  Affix.DEFAULTS = {
    offset: 0,
    target: window
  }

  Affix.prototype.getState = function (scrollHeight, height, offsetTop, offsetBottom) {
    var scrollTop    = this.$target.scrollTop()
    var position     = this.$element.offset()
    var targetHeight = this.$target.height()

    if (offsetTop != null && this.affixed == 'top') return scrollTop < offsetTop ? 'top' : false

    if (this.affixed == 'bottom') {
      if (offsetTop != null) return (scrollTop + this.unpin <= position.top) ? false : 'bottom'
      return (scrollTop + targetHeight <= scrollHeight - offsetBottom) ? false : 'bottom'
    }

    var initializing   = this.affixed == null
    var colliderTop    = initializing ? scrollTop : position.top
    var colliderHeight = initializing ? targetHeight : height

    if (offsetTop != null && scrollTop <= offsetTop) return 'top'
    if (offsetBottom != null && (colliderTop + colliderHeight >= scrollHeight - offsetBottom)) return 'bottom'

    return false
  }

  Affix.prototype.getPinnedOffset = function () {
    if (this.pinnedOffset) return this.pinnedOffset
    this.$element.removeClass(Affix.RESET).addClass('affix')
    var scrollTop = this.$target.scrollTop()
    var position  = this.$element.offset()
    return (this.pinnedOffset = position.top - scrollTop)
  }

  Affix.prototype.checkPositionWithEventLoop = function () {
    setTimeout($.proxy(this.checkPosition, this), 1)
  }

  Affix.prototype.checkPosition = function () {
    if (!this.$element.is(':visible')) return

    var height       = this.$element.height()
    var offset       = this.options.offset
    var offsetTop    = offset.top
    var offsetBottom = offset.bottom
    var scrollHeight = Math.max($(document).height(), $(document.body).height())

    if (typeof offset != 'object')         offsetBottom = offsetTop = offset
    if (typeof offsetTop == 'function')    offsetTop    = offset.top(this.$element)
    if (typeof offsetBottom == 'function') offsetBottom = offset.bottom(this.$element)

    var affix = this.getState(scrollHeight, height, offsetTop, offsetBottom)

    if (this.affixed != affix) {
      if (this.unpin != null) this.$element.css('top', '')

      var affixType = 'affix' + (affix ? '-' + affix : '')
      var e         = $.Event(affixType + '.bs.affix')

      this.$element.trigger(e)

      if (e.isDefaultPrevented()) return

      this.affixed = affix
      this.unpin = affix == 'bottom' ? this.getPinnedOffset() : null

      this.$element
        .removeClass(Affix.RESET)
        .addClass(affixType)
        .trigger(affixType.replace('affix', 'affixed') + '.bs.affix')
    }

    if (affix == 'bottom') {
      this.$element.offset({
        top: scrollHeight - height - offsetBottom
      })
    }
  }


  // AFFIX PLUGIN DEFINITION
  // =======================

  function Plugin(option) {
    return this.each(function () {
      var $this   = $(this)
      var data    = $this.data('bs.affix')
      var options = typeof option == 'object' && option

      if (!data) $this.data('bs.affix', (data = new Affix(this, options)))
      if (typeof option == 'string') data[option]()
    })
  }

  var old = $.fn.affix

  $.fn.affix             = Plugin
  $.fn.affix.Constructor = Affix


  // AFFIX NO CONFLICT
  // =================

  $.fn.affix.noConflict = function () {
    $.fn.affix = old
    return this
  }


  // AFFIX DATA-API
  // ==============

  $(window).on('load', function () {
    $('[data-spy="affix"]').each(function () {
      var $spy = $(this)
      var data = $spy.data()

      data.offset = data.offset || {}

      if (data.offsetBottom != null) data.offset.bottom = data.offsetBottom
      if (data.offsetTop    != null) data.offset.top    = data.offsetTop

      Plugin.call($spy, data)
    })
  })

}(uhf_jQuery);


}
/**!

 @license
 handlebars v4.7.7

Copyright (C) 2011-2019 by Yehuda Katz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
!function(a,b){"object"==typeof exports&&"object"==typeof module?module.exports=b():"function"==typeof define&&define.amd?define([],b):"object"==typeof exports?exports.Handlebars=b():a.Handlebars=b()}(this,function(){return function(a){function b(d){if(c[d])return c[d].exports;var e=c[d]={exports:{},id:d,loaded:!1};return a[d].call(e.exports,e,e.exports,b),e.loaded=!0,e.exports}var c={};return b.m=a,b.c=c,b.p="",b(0)}([function(a,b,c){"use strict";function d(){var a=r();return a.compile=function(b,c){return k.compile(b,c,a)},a.precompile=function(b,c){return k.precompile(b,c,a)},a.AST=i["default"],a.Compiler=k.Compiler,a.JavaScriptCompiler=m["default"],a.Parser=j.parser,a.parse=j.parse,a.parseWithoutProcessing=j.parseWithoutProcessing,a}var e=c(1)["default"];b.__esModule=!0;var f=c(2),g=e(f),h=c(45),i=e(h),j=c(46),k=c(51),l=c(52),m=e(l),n=c(49),o=e(n),p=c(44),q=e(p),r=g["default"].create,s=d();s.create=d,q["default"](s),s.Visitor=o["default"],s["default"]=s,b["default"]=s,a.exports=b["default"]},function(a,b){"use strict";b["default"]=function(a){return a&&a.__esModule?a:{"default":a}},b.__esModule=!0},function(a,b,c){"use strict";function d(){var a=new h.HandlebarsEnvironment;return n.extend(a,h),a.SafeString=j["default"],a.Exception=l["default"],a.Utils=n,a.escapeExpression=n.escapeExpression,a.VM=p,a.template=function(b){return p.template(b,a)},a}var e=c(3)["default"],f=c(1)["default"];b.__esModule=!0;var g=c(4),h=e(g),i=c(37),j=f(i),k=c(6),l=f(k),m=c(5),n=e(m),o=c(38),p=e(o),q=c(44),r=f(q),s=d();s.create=d,r["default"](s),s["default"]=s,b["default"]=s,a.exports=b["default"]},function(a,b){"use strict";b["default"]=function(a){if(a&&a.__esModule)return a;var b={};if(null!=a)for(var c in a)Object.prototype.hasOwnProperty.call(a,c)&&(b[c]=a[c]);return b["default"]=a,b},b.__esModule=!0},function(a,b,c){"use strict";function d(a,b,c){this.helpers=a||{},this.partials=b||{},this.decorators=c||{},i.registerDefaultHelpers(this),j.registerDefaultDecorators(this)}var e=c(1)["default"];b.__esModule=!0,b.HandlebarsEnvironment=d;var f=c(5),g=c(6),h=e(g),i=c(10),j=c(30),k=c(32),l=e(k),m=c(33),n="4.7.7";b.VERSION=n;var o=8;b.COMPILER_REVISION=o;var p=7;b.LAST_COMPATIBLE_COMPILER_REVISION=p;var q={1:"<= 1.0.rc.2",2:"== 1.0.0-rc.3",3:"== 1.0.0-rc.4",4:"== 1.x.x",5:"== 2.0.0-alpha.x",6:">= 2.0.0-beta.1",7:">= 4.0.0 <4.3.0",8:">= 4.3.0"};b.REVISION_CHANGES=q;var r="[object Object]";d.prototype={constructor:d,logger:l["default"],log:l["default"].log,registerHelper:function(a,b){if(f.toString.call(a)===r){if(b)throw new h["default"]("Arg not supported with multiple helpers");f.extend(this.helpers,a)}else this.helpers[a]=b},unregisterHelper:function(a){delete this.helpers[a]},registerPartial:function(a,b){if(f.toString.call(a)===r)f.extend(this.partials,a);else{if("undefined"==typeof b)throw new h["default"]('Attempting to register a partial called "'+a+'" as undefined');this.partials[a]=b}},unregisterPartial:function(a){delete this.partials[a]},registerDecorator:function(a,b){if(f.toString.call(a)===r){if(b)throw new h["default"]("Arg not supported with multiple decorators");f.extend(this.decorators,a)}else this.decorators[a]=b},unregisterDecorator:function(a){delete this.decorators[a]},resetLoggedPropertyAccesses:function(){m.resetLoggedProperties()}};var s=l["default"].log;b.log=s,b.createFrame=f.createFrame,b.logger=l["default"]},function(a,b){"use strict";function c(a){return k[a]}function d(a){for(var b=1;b<arguments.length;b++)for(var c in arguments[b])Object.prototype.hasOwnProperty.call(arguments[b],c)&&(a[c]=arguments[b][c]);return a}function e(a,b){for(var c=0,d=a.length;c<d;c++)if(a[c]===b)return c;return-1}function f(a){if("string"!=typeof a){if(a&&a.toHTML)return a.toHTML();if(null==a)return"";if(!a)return a+"";a=""+a}return m.test(a)?a.replace(l,c):a}function g(a){return!a&&0!==a||!(!p(a)||0!==a.length)}function h(a){var b=d({},a);return b._parent=a,b}function i(a,b){return a.path=b,a}function j(a,b){return(a?a+".":"")+b}b.__esModule=!0,b.extend=d,b.indexOf=e,b.escapeExpression=f,b.isEmpty=g,b.createFrame=h,b.blockParams=i,b.appendContextPath=j;var k={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#x27;","`":"&#x60;","=":"&#x3D;"},l=/[&<>"'`=]/g,m=/[&<>"'`=]/,n=Object.prototype.toString;b.toString=n;var o=function(a){return"function"==typeof a};o(/x/)&&(b.isFunction=o=function(a){return"function"==typeof a&&"[object Function]"===n.call(a)}),b.isFunction=o;var p=Array.isArray||function(a){return!(!a||"object"!=typeof a)&&"[object Array]"===n.call(a)};b.isArray=p},function(a,b,c){"use strict";function d(a,b){var c=b&&b.loc,g=void 0,h=void 0,i=void 0,j=void 0;c&&(g=c.start.line,h=c.end.line,i=c.start.column,j=c.end.column,a+=" - "+g+":"+i);for(var k=Error.prototype.constructor.call(this,a),l=0;l<f.length;l++)this[f[l]]=k[f[l]];Error.captureStackTrace&&Error.captureStackTrace(this,d);try{c&&(this.lineNumber=g,this.endLineNumber=h,e?(Object.defineProperty(this,"column",{value:i,enumerable:!0}),Object.defineProperty(this,"endColumn",{value:j,enumerable:!0})):(this.column=i,this.endColumn=j))}catch(m){}}var e=c(7)["default"];b.__esModule=!0;var f=["description","fileName","lineNumber","endLineNumber","message","name","number","stack"];d.prototype=new Error,b["default"]=d,a.exports=b["default"]},function(a,b,c){a.exports={"default":c(8),__esModule:!0}},function(a,b,c){var d=c(9);a.exports=function(a,b,c){return d.setDesc(a,b,c)}},function(a,b){var c=Object;a.exports={create:c.create,getProto:c.getPrototypeOf,isEnum:{}.propertyIsEnumerable,getDesc:c.getOwnPropertyDescriptor,setDesc:c.defineProperty,setDescs:c.defineProperties,getKeys:c.keys,getNames:c.getOwnPropertyNames,getSymbols:c.getOwnPropertySymbols,each:[].forEach}},function(a,b,c){"use strict";function d(a){h["default"](a),j["default"](a),l["default"](a),n["default"](a),p["default"](a),r["default"](a),t["default"](a)}function e(a,b,c){a.helpers[b]&&(a.hooks[b]=a.helpers[b],c||delete a.helpers[b])}var f=c(1)["default"];b.__esModule=!0,b.registerDefaultHelpers=d,b.moveHelperToHooks=e;var g=c(11),h=f(g),i=c(12),j=f(i),k=c(25),l=f(k),m=c(26),n=f(m),o=c(27),p=f(o),q=c(28),r=f(q),s=c(29),t=f(s)},function(a,b,c){"use strict";b.__esModule=!0;var d=c(5);b["default"]=function(a){a.registerHelper("blockHelperMissing",function(b,c){var e=c.inverse,f=c.fn;if(b===!0)return f(this);if(b===!1||null==b)return e(this);if(d.isArray(b))return b.length>0?(c.ids&&(c.ids=[c.name]),a.helpers.each(b,c)):e(this);if(c.data&&c.ids){var g=d.createFrame(c.data);g.contextPath=d.appendContextPath(c.data.contextPath,c.name),c={data:g}}return f(b,c)})},a.exports=b["default"]},function(a,b,c){(function(d){"use strict";var e=c(13)["default"],f=c(1)["default"];b.__esModule=!0;var g=c(5),h=c(6),i=f(h);b["default"]=function(a){a.registerHelper("each",function(a,b){function c(b,c,d){l&&(l.key=b,l.index=c,l.first=0===c,l.last=!!d,m&&(l.contextPath=m+b)),k+=f(a[b],{data:l,blockParams:g.blockParams([a[b],b],[m+b,null])})}if(!b)throw new i["default"]("Must pass iterator to #each");var f=b.fn,h=b.inverse,j=0,k="",l=void 0,m=void 0;if(b.data&&b.ids&&(m=g.appendContextPath(b.data.contextPath,b.ids[0])+"."),g.isFunction(a)&&(a=a.call(this)),b.data&&(l=g.createFrame(b.data)),a&&"object"==typeof a)if(g.isArray(a))for(var n=a.length;j<n;j++)j in a&&c(j,j,j===a.length-1);else if(d.Symbol&&a[d.Symbol.iterator]){for(var o=[],p=a[d.Symbol.iterator](),q=p.next();!q.done;q=p.next())o.push(q.value);a=o;for(var n=a.length;j<n;j++)c(j,j,j===a.length-1)}else!function(){var b=void 0;e(a).forEach(function(a){void 0!==b&&c(b,j-1),b=a,j++}),void 0!==b&&c(b,j-1,!0)}();return 0===j&&(k=h(this)),k})},a.exports=b["default"]}).call(b,function(){return this}())},function(a,b,c){a.exports={"default":c(14),__esModule:!0}},function(a,b,c){c(15),a.exports=c(21).Object.keys},function(a,b,c){var d=c(16);c(18)("keys",function(a){return function(b){return a(d(b))}})},function(a,b,c){var d=c(17);a.exports=function(a){return Object(d(a))}},function(a,b){a.exports=function(a){if(void 0==a)throw TypeError("Can't call method on  "+a);return a}},function(a,b,c){var d=c(19),e=c(21),f=c(24);a.exports=function(a,b){var c=(e.Object||{})[a]||Object[a],g={};g[a]=b(c),d(d.S+d.F*f(function(){c(1)}),"Object",g)}},function(a,b,c){var d=c(20),e=c(21),f=c(22),g="prototype",h=function(a,b,c){var i,j,k,l=a&h.F,m=a&h.G,n=a&h.S,o=a&h.P,p=a&h.B,q=a&h.W,r=m?e:e[b]||(e[b]={}),s=m?d:n?d[b]:(d[b]||{})[g];m&&(c=b);for(i in c)j=!l&&s&&i in s,j&&i in r||(k=j?s[i]:c[i],r[i]=m&&"function"!=typeof s[i]?c[i]:p&&j?f(k,d):q&&s[i]==k?function(a){var b=function(b){return this instanceof a?new a(b):a(b)};return b[g]=a[g],b}(k):o&&"function"==typeof k?f(Function.call,k):k,o&&((r[g]||(r[g]={}))[i]=k))};h.F=1,h.G=2,h.S=4,h.P=8,h.B=16,h.W=32,a.exports=h},function(a,b){var c=a.exports="undefined"!=typeof window&&window.Math==Math?window:"undefined"!=typeof self&&self.Math==Math?self:Function("return this")();"number"==typeof __g&&(__g=c)},function(a,b){var c=a.exports={version:"1.2.6"};"number"==typeof __e&&(__e=c)},function(a,b,c){var d=c(23);a.exports=function(a,b,c){if(d(a),void 0===b)return a;switch(c){case 1:return function(c){return a.call(b,c)};case 2:return function(c,d){return a.call(b,c,d)};case 3:return function(c,d,e){return a.call(b,c,d,e)}}return function(){return a.apply(b,arguments)}}},function(a,b){a.exports=function(a){if("function"!=typeof a)throw TypeError(a+" is not a function!");return a}},function(a,b){a.exports=function(a){try{return!!a()}catch(b){return!0}}},function(a,b,c){"use strict";var d=c(1)["default"];b.__esModule=!0;var e=c(6),f=d(e);b["default"]=function(a){a.registerHelper("helperMissing",function(){if(1!==arguments.length)throw new f["default"]('Missing helper: "'+arguments[arguments.length-1].name+'"')})},a.exports=b["default"]},function(a,b,c){"use strict";var d=c(1)["default"];b.__esModule=!0;var e=c(5),f=c(6),g=d(f);b["default"]=function(a){a.registerHelper("if",function(a,b){if(2!=arguments.length)throw new g["default"]("#if requires exactly one argument");return e.isFunction(a)&&(a=a.call(this)),!b.hash.includeZero&&!a||e.isEmpty(a)?b.inverse(this):b.fn(this)}),a.registerHelper("unless",function(b,c){if(2!=arguments.length)throw new g["default"]("#unless requires exactly one argument");return a.helpers["if"].call(this,b,{fn:c.inverse,inverse:c.fn,hash:c.hash})})},a.exports=b["default"]},function(a,b){"use strict";b.__esModule=!0,b["default"]=function(a){a.registerHelper("log",function(){for(var b=[void 0],c=arguments[arguments.length-1],d=0;d<arguments.length-1;d++)b.push(arguments[d]);var e=1;null!=c.hash.level?e=c.hash.level:c.data&&null!=c.data.level&&(e=c.data.level),b[0]=e,a.log.apply(a,b)})},a.exports=b["default"]},function(a,b){"use strict";b.__esModule=!0,b["default"]=function(a){a.registerHelper("lookup",function(a,b,c){return a?c.lookupProperty(a,b):a})},a.exports=b["default"]},function(a,b,c){"use strict";var d=c(1)["default"];b.__esModule=!0;var e=c(5),f=c(6),g=d(f);b["default"]=function(a){a.registerHelper("with",function(a,b){if(2!=arguments.length)throw new g["default"]("#with requires exactly one argument");e.isFunction(a)&&(a=a.call(this));var c=b.fn;if(e.isEmpty(a))return b.inverse(this);var d=b.data;return b.data&&b.ids&&(d=e.createFrame(b.data),d.contextPath=e.appendContextPath(b.data.contextPath,b.ids[0])),c(a,{data:d,blockParams:e.blockParams([a],[d&&d.contextPath])})})},a.exports=b["default"]},function(a,b,c){"use strict";function d(a){g["default"](a)}var e=c(1)["default"];b.__esModule=!0,b.registerDefaultDecorators=d;var f=c(31),g=e(f)},function(a,b,c){"use strict";b.__esModule=!0;var d=c(5);b["default"]=function(a){a.registerDecorator("inline",function(a,b,c,e){var f=a;return b.partials||(b.partials={},f=function(e,f){var g=c.partials;c.partials=d.extend({},g,b.partials);var h=a(e,f);return c.partials=g,h}),b.partials[e.args[0]]=e.fn,f})},a.exports=b["default"]},function(a,b,c){"use strict";b.__esModule=!0;var d=c(5),e={methodMap:["debug","info","warn","error"],level:"info",lookupLevel:function(a){if("string"==typeof a){var b=d.indexOf(e.methodMap,a.toLowerCase());a=b>=0?b:parseInt(a,10)}return a},log:function(a){if(a=e.lookupLevel(a),"undefined"!=typeof console&&e.lookupLevel(e.level)<=a){var b=e.methodMap[a];console[b]||(b="log");for(var c=arguments.length,d=Array(c>1?c-1:0),f=1;f<c;f++)d[f-1]=arguments[f];console[b].apply(console,d)}}};b["default"]=e,a.exports=b["default"]},function(a,b,c){"use strict";function d(a){var b=i(null);b.constructor=!1,b.__defineGetter__=!1,b.__defineSetter__=!1,b.__lookupGetter__=!1;var c=i(null);return c.__proto__=!1,{properties:{whitelist:l.createNewLookupObject(c,a.allowedProtoProperties),defaultValue:a.allowProtoPropertiesByDefault},methods:{whitelist:l.createNewLookupObject(b,a.allowedProtoMethods),defaultValue:a.allowProtoMethodsByDefault}}}function e(a,b,c){return"function"==typeof a?f(b.methods,c):f(b.properties,c)}function f(a,b){return void 0!==a.whitelist[b]?a.whitelist[b]===!0:void 0!==a.defaultValue?a.defaultValue:(g(b),!1)}function g(a){o[a]!==!0&&(o[a]=!0,n.log("error",'Handlebars: Access has been denied to resolve the property "'+a+'" because it is not an "own property" of its parent.\nYou can add a runtime option to disable the check or this warning:\nSee https://handlebarsjs.com/api-reference/runtime-options.html#options-to-control-prototype-access for details'))}function h(){j(o).forEach(function(a){delete o[a]})}var i=c(34)["default"],j=c(13)["default"],k=c(3)["default"];b.__esModule=!0,b.createProtoAccessControl=d,b.resultIsAllowed=e,b.resetLoggedProperties=h;var l=c(36),m=c(32),n=k(m),o=i(null)},function(a,b,c){a.exports={"default":c(35),__esModule:!0}},function(a,b,c){var d=c(9);a.exports=function(a,b){return d.create(a,b)}},function(a,b,c){"use strict";function d(){for(var a=arguments.length,b=Array(a),c=0;c<a;c++)b[c]=arguments[c];return f.extend.apply(void 0,[e(null)].concat(b))}var e=c(34)["default"];b.__esModule=!0,b.createNewLookupObject=d;var f=c(5)},function(a,b){"use strict";function c(a){this.string=a}b.__esModule=!0,c.prototype.toString=c.prototype.toHTML=function(){return""+this.string},b["default"]=c,a.exports=b["default"]},function(a,b,c){"use strict";function d(a){var b=a&&a[0]||1,c=v.COMPILER_REVISION;if(!(b>=v.LAST_COMPATIBLE_COMPILER_REVISION&&b<=v.COMPILER_REVISION)){if(b<v.LAST_COMPATIBLE_COMPILER_REVISION){var d=v.REVISION_CHANGES[c],e=v.REVISION_CHANGES[b];throw new u["default"]("Template was precompiled with an older version of Handlebars than the current runtime. Please update your precompiler to a newer version ("+d+") or downgrade your runtime to an older version ("+e+").")}throw new u["default"]("Template was precompiled with a newer version of Handlebars than the current runtime. Please update your runtime to a newer version ("+a[1]+").")}}function e(a,b){function c(c,d,e){e.hash&&(d=s.extend({},d,e.hash),e.ids&&(e.ids[0]=!0)),c=b.VM.resolvePartial.call(this,c,d,e);var f=s.extend({},e,{hooks:this.hooks,protoAccessControl:this.protoAccessControl}),g=b.VM.invokePartial.call(this,c,d,f);if(null==g&&b.compile&&(e.partials[e.name]=b.compile(c,a.compilerOptions,b),g=e.partials[e.name](d,f)),null!=g){if(e.indent){for(var h=g.split("\n"),i=0,j=h.length;i<j&&(h[i]||i+1!==j);i++)h[i]=e.indent+h[i];g=h.join("\n")}return g}throw new u["default"]("The partial "+e.name+" could not be compiled when running in runtime-only mode")}function d(b){function c(b){return""+a.main(g,b,g.helpers,g.partials,f,i,h)}var e=arguments.length<=1||void 0===arguments[1]?{}:arguments[1],f=e.data;d._setup(e),!e.partial&&a.useData&&(f=j(b,f));var h=void 0,i=a.useBlockParams?[]:void 0;return a.useDepths&&(h=e.depths?b!=e.depths[0]?[b].concat(e.depths):e.depths:[b]),(c=k(a.main,c,g,e.depths||[],f,i))(b,e)}if(!b)throw new u["default"]("No environment passed to template");if(!a||!a.main)throw new u["default"]("Unknown template object: "+typeof a);a.main.decorator=a.main_d,b.VM.checkRevision(a.compiler);var e=a.compiler&&7===a.compiler[0],g={strict:function(a,b,c){if(!(a&&b in a))throw new u["default"]('"'+b+'" not defined in '+a,{loc:c});return g.lookupProperty(a,b)},lookupProperty:function(a,b){var c=a[b];return null==c?c:Object.prototype.hasOwnProperty.call(a,b)?c:y.resultIsAllowed(c,g.protoAccessControl,b)?c:void 0},lookup:function(a,b){for(var c=a.length,d=0;d<c;d++){var e=a[d]&&g.lookupProperty(a[d],b);if(null!=e)return a[d][b]}},lambda:function(a,b){return"function"==typeof a?a.call(b):a},escapeExpression:s.escapeExpression,invokePartial:c,fn:function(b){var c=a[b];return c.decorator=a[b+"_d"],c},programs:[],program:function(a,b,c,d,e){var g=this.programs[a],h=this.fn(a);return b||e||d||c?g=f(this,a,h,b,c,d,e):g||(g=this.programs[a]=f(this,a,h)),g},data:function(a,b){for(;a&&b--;)a=a._parent;return a},mergeIfNeeded:function(a,b){var c=a||b;return a&&b&&a!==b&&(c=s.extend({},b,a)),c},nullContext:n({}),noop:b.VM.noop,compilerInfo:a.compiler};return d.isTop=!0,d._setup=function(c){if(c.partial)g.protoAccessControl=c.protoAccessControl,g.helpers=c.helpers,g.partials=c.partials,g.decorators=c.decorators,g.hooks=c.hooks;else{var d=s.extend({},b.helpers,c.helpers);l(d,g),g.helpers=d,a.usePartial&&(g.partials=g.mergeIfNeeded(c.partials,b.partials)),(a.usePartial||a.useDecorators)&&(g.decorators=s.extend({},b.decorators,c.decorators)),g.hooks={},g.protoAccessControl=y.createProtoAccessControl(c);var f=c.allowCallsToHelperMissing||e;w.moveHelperToHooks(g,"helperMissing",f),w.moveHelperToHooks(g,"blockHelperMissing",f)}},d._child=function(b,c,d,e){if(a.useBlockParams&&!d)throw new u["default"]("must pass block params");if(a.useDepths&&!e)throw new u["default"]("must pass parent depths");return f(g,b,a[b],c,0,d,e)},d}function f(a,b,c,d,e,f,g){function h(b){var e=arguments.length<=1||void 0===arguments[1]?{}:arguments[1],h=g;return!g||b==g[0]||b===a.nullContext&&null===g[0]||(h=[b].concat(g)),c(a,b,a.helpers,a.partials,e.data||d,f&&[e.blockParams].concat(f),h)}return h=k(c,h,a,g,d,f),h.program=b,h.depth=g?g.length:0,h.blockParams=e||0,h}function g(a,b,c){return a?a.call||c.name||(c.name=a,a=c.partials[a]):a="@partial-block"===c.name?c.data["partial-block"]:c.partials[c.name],a}function h(a,b,c){var d=c.data&&c.data["partial-block"];c.partial=!0,c.ids&&(c.data.contextPath=c.ids[0]||c.data.contextPath);var e=void 0;if(c.fn&&c.fn!==i&&!function(){c.data=v.createFrame(c.data);var a=c.fn;e=c.data["partial-block"]=function(b){var c=arguments.length<=1||void 0===arguments[1]?{}:arguments[1];return c.data=v.createFrame(c.data),c.data["partial-block"]=d,a(b,c)},a.partials&&(c.partials=s.extend({},c.partials,a.partials))}(),void 0===a&&e&&(a=e),void 0===a)throw new u["default"]("The partial "+c.name+" could not be found");if(a instanceof Function)return a(b,c)}function i(){return""}function j(a,b){return b&&"root"in b||(b=b?v.createFrame(b):{},b.root=a),b}function k(a,b,c,d,e,f){if(a.decorator){var g={};b=a.decorator(b,g,c,d&&d[0],e,f,d),s.extend(b,g)}return b}function l(a,b){o(a).forEach(function(c){var d=a[c];a[c]=m(d,b)})}function m(a,b){var c=b.lookupProperty;return x.wrapHelper(a,function(a){return s.extend({lookupProperty:c},a)})}var n=c(39)["default"],o=c(13)["default"],p=c(3)["default"],q=c(1)["default"];b.__esModule=!0,b.checkRevision=d,b.template=e,b.wrapProgram=f,b.resolvePartial=g,b.invokePartial=h,b.noop=i;var r=c(5),s=p(r),t=c(6),u=q(t),v=c(4),w=c(10),x=c(43),y=c(33)},function(a,b,c){a.exports={"default":c(40),__esModule:!0}},function(a,b,c){c(41),a.exports=c(21).Object.seal},function(a,b,c){var d=c(42);c(18)("seal",function(a){return function(b){return a&&d(b)?a(b):b}})},function(a,b){a.exports=function(a){return"object"==typeof a?null!==a:"function"==typeof a}},function(a,b){"use strict";function c(a,b){if("function"!=typeof a)return a;var c=function(){var c=arguments[arguments.length-1];return arguments[arguments.length-1]=b(c),a.apply(this,arguments)};return c}b.__esModule=!0,b.wrapHelper=c},function(a,b){(function(c){"use strict";b.__esModule=!0,b["default"]=function(a){var b="undefined"!=typeof c?c:window,d=b.Handlebars;a.noConflict=function(){return b.Handlebars===a&&(b.Handlebars=d),a}},a.exports=b["default"]}).call(b,function(){return this}())},function(a,b){"use strict";b.__esModule=!0;var c={helpers:{helperExpression:function(a){return"SubExpression"===a.type||("MustacheStatement"===a.type||"BlockStatement"===a.type)&&!!(a.params&&a.params.length||a.hash)},scopedId:function(a){return/^\.|this\b/.test(a.original)},simpleId:function(a){return 1===a.parts.length&&!c.helpers.scopedId(a)&&!a.depth}}};b["default"]=c,a.exports=b["default"]},function(a,b,c){"use strict";function d(a,b){if("Program"===a.type)return a;i["default"].yy=o,o.locInfo=function(a){return new o.SourceLocation(b&&b.srcName,a)};var c=i["default"].parse(a);return c}function e(a,b){var c=d(a,b),e=new k["default"](b);return e.accept(c)}var f=c(1)["default"],g=c(3)["default"];b.__esModule=!0,b.parseWithoutProcessing=d,b.parse=e;var h=c(47),i=f(h),j=c(48),k=f(j),l=c(50),m=g(l),n=c(5);b.parser=i["default"];var o={};n.extend(o,m)},function(a,b){"use strict";b.__esModule=!0;var c=function(){function a(){this.yy={}}var b={trace:function(){},yy:{},symbols_:{error:2,root:3,program:4,EOF:5,program_repetition0:6,statement:7,mustache:8,block:9,rawBlock:10,partial:11,partialBlock:12,content:13,COMMENT:14,CONTENT:15,openRawBlock:16,rawBlock_repetition0:17,END_RAW_BLOCK:18,OPEN_RAW_BLOCK:19,helperName:20,openRawBlock_repetition0:21,openRawBlock_option0:22,CLOSE_RAW_BLOCK:23,openBlock:24,block_option0:25,closeBlock:26,openInverse:27,block_option1:28,OPEN_BLOCK:29,openBlock_repetition0:30,openBlock_option0:31,openBlock_option1:32,CLOSE:33,OPEN_INVERSE:34,openInverse_repetition0:35,openInverse_option0:36,openInverse_option1:37,openInverseChain:38,OPEN_INVERSE_CHAIN:39,openInverseChain_repetition0:40,openInverseChain_option0:41,openInverseChain_option1:42,inverseAndProgram:43,INVERSE:44,inverseChain:45,inverseChain_option0:46,OPEN_ENDBLOCK:47,OPEN:48,mustache_repetition0:49,mustache_option0:50,OPEN_UNESCAPED:51,mustache_repetition1:52,mustache_option1:53,CLOSE_UNESCAPED:54,OPEN_PARTIAL:55,partialName:56,partial_repetition0:57,partial_option0:58,openPartialBlock:59,OPEN_PARTIAL_BLOCK:60,openPartialBlock_repetition0:61,openPartialBlock_option0:62,param:63,sexpr:64,OPEN_SEXPR:65,sexpr_repetition0:66,sexpr_option0:67,CLOSE_SEXPR:68,hash:69,hash_repetition_plus0:70,hashSegment:71,ID:72,EQUALS:73,blockParams:74,OPEN_BLOCK_PARAMS:75,blockParams_repetition_plus0:76,CLOSE_BLOCK_PARAMS:77,path:78,dataName:79,STRING:80,NUMBER:81,BOOLEAN:82,UNDEFINED:83,NULL:84,DATA:85,pathSegments:86,SEP:87,$accept:0,$end:1},terminals_:{2:"error",5:"EOF",14:"COMMENT",15:"CONTENT",18:"END_RAW_BLOCK",19:"OPEN_RAW_BLOCK",23:"CLOSE_RAW_BLOCK",29:"OPEN_BLOCK",33:"CLOSE",34:"OPEN_INVERSE",39:"OPEN_INVERSE_CHAIN",44:"INVERSE",47:"OPEN_ENDBLOCK",48:"OPEN",51:"OPEN_UNESCAPED",54:"CLOSE_UNESCAPED",55:"OPEN_PARTIAL",60:"OPEN_PARTIAL_BLOCK",65:"OPEN_SEXPR",68:"CLOSE_SEXPR",72:"ID",73:"EQUALS",75:"OPEN_BLOCK_PARAMS",77:"CLOSE_BLOCK_PARAMS",80:"STRING",81:"NUMBER",82:"BOOLEAN",83:"UNDEFINED",84:"NULL",85:"DATA",87:"SEP"},productions_:[0,[3,2],[4,1],[7,1],[7,1],[7,1],[7,1],[7,1],[7,1],[7,1],[13,1],[10,3],[16,5],[9,4],[9,4],[24,6],[27,6],[38,6],[43,2],[45,3],[45,1],[26,3],[8,5],[8,5],[11,5],[12,3],[59,5],[63,1],[63,1],[64,5],[69,1],[71,3],[74,3],[20,1],[20,1],[20,1],[20,1],[20,1],[20,1],[20,1],[56,1],[56,1],[79,2],[78,1],[86,3],[86,1],[6,0],[6,2],[17,0],[17,2],[21,0],[21,2],[22,0],[22,1],[25,0],[25,1],[28,0],[28,1],[30,0],[30,2],[31,0],[31,1],[32,0],[32,1],[35,0],[35,2],[36,0],[36,1],[37,0],[37,1],[40,0],[40,2],[41,0],[41,1],[42,0],[42,1],[46,0],[46,1],[49,0],[49,2],[50,0],[50,1],[52,0],[52,2],[53,0],[53,1],[57,0],[57,2],[58,0],[58,1],[61,0],[61,2],[62,0],[62,1],[66,0],[66,2],[67,0],[67,1],[70,1],[70,2],[76,1],[76,2]],performAction:function(a,b,c,d,e,f,g){var h=f.length-1;switch(e){case 1:return f[h-1];case 2:this.$=d.prepareProgram(f[h]);break;case 3:this.$=f[h];break;case 4:this.$=f[h];break;case 5:this.$=f[h];break;case 6:this.$=f[h];break;case 7:this.$=f[h];break;case 8:this.$=f[h];break;case 9:this.$={type:"CommentStatement",value:d.stripComment(f[h]),strip:d.stripFlags(f[h],f[h]),loc:d.locInfo(this._$)};break;case 10:this.$={type:"ContentStatement",original:f[h],value:f[h],loc:d.locInfo(this._$)};break;case 11:this.$=d.prepareRawBlock(f[h-2],f[h-1],f[h],this._$);break;case 12:this.$={path:f[h-3],params:f[h-2],hash:f[h-1]};break;case 13:this.$=d.prepareBlock(f[h-3],f[h-2],f[h-1],f[h],!1,this._$);break;case 14:this.$=d.prepareBlock(f[h-3],f[h-2],f[h-1],f[h],!0,this._$);break;case 15:this.$={open:f[h-5],path:f[h-4],params:f[h-3],hash:f[h-2],blockParams:f[h-1],strip:d.stripFlags(f[h-5],f[h])};break;case 16:this.$={path:f[h-4],params:f[h-3],hash:f[h-2],blockParams:f[h-1],strip:d.stripFlags(f[h-5],f[h])};break;case 17:this.$={path:f[h-4],params:f[h-3],hash:f[h-2],blockParams:f[h-1],strip:d.stripFlags(f[h-5],f[h])};break;case 18:this.$={strip:d.stripFlags(f[h-1],f[h-1]),program:f[h]};break;case 19:var i=d.prepareBlock(f[h-2],f[h-1],f[h],f[h],!1,this._$),j=d.prepareProgram([i],f[h-1].loc);j.chained=!0,this.$={strip:f[h-2].strip,program:j,chain:!0};break;case 20:this.$=f[h];break;case 21:this.$={path:f[h-1],strip:d.stripFlags(f[h-2],f[h])};break;case 22:this.$=d.prepareMustache(f[h-3],f[h-2],f[h-1],f[h-4],d.stripFlags(f[h-4],f[h]),this._$);break;case 23:this.$=d.prepareMustache(f[h-3],f[h-2],f[h-1],f[h-4],d.stripFlags(f[h-4],f[h]),this._$);break;case 24:this.$={type:"PartialStatement",name:f[h-3],params:f[h-2],hash:f[h-1],indent:"",strip:d.stripFlags(f[h-4],f[h]),loc:d.locInfo(this._$)};break;case 25:this.$=d.preparePartialBlock(f[h-2],f[h-1],f[h],this._$);break;case 26:this.$={path:f[h-3],params:f[h-2],hash:f[h-1],strip:d.stripFlags(f[h-4],f[h])};break;case 27:this.$=f[h];break;case 28:this.$=f[h];break;case 29:this.$={type:"SubExpression",path:f[h-3],params:f[h-2],hash:f[h-1],loc:d.locInfo(this._$)};break;case 30:this.$={type:"Hash",pairs:f[h],loc:d.locInfo(this._$)};break;case 31:this.$={type:"HashPair",key:d.id(f[h-2]),value:f[h],loc:d.locInfo(this._$)};break;case 32:this.$=d.id(f[h-1]);break;case 33:this.$=f[h];break;case 34:this.$=f[h];break;case 35:this.$={type:"StringLiteral",value:f[h],original:f[h],loc:d.locInfo(this._$)};break;case 36:this.$={type:"NumberLiteral",value:Number(f[h]),original:Number(f[h]),loc:d.locInfo(this._$)};break;case 37:this.$={type:"BooleanLiteral",value:"true"===f[h],original:"true"===f[h],loc:d.locInfo(this._$)};break;case 38:this.$={type:"UndefinedLiteral",original:void 0,value:void 0,loc:d.locInfo(this._$)};break;case 39:this.$={type:"NullLiteral",original:null,value:null,loc:d.locInfo(this._$)};break;case 40:this.$=f[h];break;case 41:this.$=f[h];break;case 42:this.$=d.preparePath(!0,f[h],this._$);break;case 43:this.$=d.preparePath(!1,f[h],this._$);break;case 44:f[h-2].push({part:d.id(f[h]),original:f[h],separator:f[h-1]}),this.$=f[h-2];break;case 45:this.$=[{part:d.id(f[h]),original:f[h]}];break;case 46:this.$=[];break;case 47:f[h-1].push(f[h]);break;case 48:this.$=[];break;case 49:f[h-1].push(f[h]);break;case 50:this.$=[];break;case 51:f[h-1].push(f[h]);break;case 58:this.$=[];break;case 59:f[h-1].push(f[h]);break;case 64:this.$=[];break;case 65:f[h-1].push(f[h]);break;case 70:this.$=[];break;case 71:f[h-1].push(f[h]);break;case 78:this.$=[];break;case 79:f[h-1].push(f[h]);break;case 82:this.$=[];break;case 83:f[h-1].push(f[h]);break;case 86:this.$=[];break;case 87:f[h-1].push(f[h]);break;case 90:this.$=[];break;case 91:f[h-1].push(f[h]);break;case 94:this.$=[];break;case 95:f[h-1].push(f[h]);break;case 98:this.$=[f[h]];break;case 99:f[h-1].push(f[h]);break;case 100:this.$=[f[h]];break;case 101:f[h-1].push(f[h])}},table:[{3:1,4:2,5:[2,46],6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{1:[3]},{5:[1,4]},{5:[2,2],7:5,8:6,9:7,10:8,11:9,12:10,13:11,14:[1,12],15:[1,20],16:17,19:[1,23],24:15,27:16,29:[1,21],34:[1,22],39:[2,2],44:[2,2],47:[2,2],48:[1,13],51:[1,14],55:[1,18],59:19,60:[1,24]},{1:[2,1]},{5:[2,47],14:[2,47],15:[2,47],19:[2,47],29:[2,47],34:[2,47],39:[2,47],44:[2,47],47:[2,47],48:[2,47],51:[2,47],55:[2,47],60:[2,47]},{5:[2,3],14:[2,3],15:[2,3],19:[2,3],29:[2,3],34:[2,3],39:[2,3],44:[2,3],47:[2,3],48:[2,3],51:[2,3],55:[2,3],60:[2,3]},{5:[2,4],14:[2,4],15:[2,4],19:[2,4],29:[2,4],34:[2,4],39:[2,4],44:[2,4],47:[2,4],48:[2,4],51:[2,4],55:[2,4],60:[2,4]},{5:[2,5],14:[2,5],15:[2,5],19:[2,5],29:[2,5],34:[2,5],39:[2,5],44:[2,5],47:[2,5],48:[2,5],51:[2,5],55:[2,5],60:[2,5]},{5:[2,6],14:[2,6],15:[2,6],19:[2,6],29:[2,6],34:[2,6],39:[2,6],44:[2,6],47:[2,6],48:[2,6],51:[2,6],55:[2,6],60:[2,6]},{5:[2,7],14:[2,7],15:[2,7],19:[2,7],29:[2,7],34:[2,7],39:[2,7],44:[2,7],47:[2,7],48:[2,7],51:[2,7],55:[2,7],60:[2,7]},{5:[2,8],14:[2,8],15:[2,8],19:[2,8],29:[2,8],34:[2,8],39:[2,8],44:[2,8],47:[2,8],48:[2,8],51:[2,8],55:[2,8],60:[2,8]},{5:[2,9],14:[2,9],15:[2,9],19:[2,9],29:[2,9],34:[2,9],39:[2,9],44:[2,9],47:[2,9],48:[2,9],51:[2,9],55:[2,9],60:[2,9]},{20:25,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:36,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:37,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],39:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{4:38,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{15:[2,48],17:39,18:[2,48]},{20:41,56:40,64:42,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:44,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{5:[2,10],14:[2,10],15:[2,10],18:[2,10],19:[2,10],29:[2,10],34:[2,10],39:[2,10],44:[2,10],47:[2,10],48:[2,10],51:[2,10],55:[2,10],60:[2,10]},{20:45,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:46,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:47,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:41,56:48,64:42,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[2,78],49:49,65:[2,78],72:[2,78],80:[2,78],81:[2,78],82:[2,78],83:[2,78],84:[2,78],85:[2,78]},{23:[2,33],33:[2,33],54:[2,33],65:[2,33],68:[2,33],72:[2,33],75:[2,33],80:[2,33],81:[2,33],82:[2,33],83:[2,33],84:[2,33],85:[2,33]},{23:[2,34],33:[2,34],54:[2,34],65:[2,34],68:[2,34],72:[2,34],75:[2,34],80:[2,34],81:[2,34],82:[2,34],83:[2,34],84:[2,34],85:[2,34]},{23:[2,35],33:[2,35],54:[2,35],65:[2,35],68:[2,35],72:[2,35],75:[2,35],80:[2,35],81:[2,35],82:[2,35],83:[2,35],84:[2,35],85:[2,35]},{23:[2,36],33:[2,36],54:[2,36],65:[2,36],68:[2,36],72:[2,36],75:[2,36],80:[2,36],81:[2,36],82:[2,36],83:[2,36],84:[2,36],85:[2,36]},{23:[2,37],33:[2,37],54:[2,37],65:[2,37],68:[2,37],72:[2,37],75:[2,37],80:[2,37],81:[2,37],82:[2,37],83:[2,37],84:[2,37],85:[2,37]},{23:[2,38],33:[2,38],54:[2,38],65:[2,38],68:[2,38],72:[2,38],75:[2,38],80:[2,38],81:[2,38],82:[2,38],83:[2,38],84:[2,38],85:[2,38]},{23:[2,39],33:[2,39],54:[2,39],65:[2,39],68:[2,39],72:[2,39],75:[2,39],80:[2,39],81:[2,39],82:[2,39],83:[2,39],84:[2,39],85:[2,39]},{23:[2,43],33:[2,43],54:[2,43],65:[2,43],68:[2,43],72:[2,43],75:[2,43],80:[2,43],81:[2,43],82:[2,43],83:[2,43],84:[2,43],85:[2,43],87:[1,50]},{72:[1,35],86:51},{23:[2,45],33:[2,45],54:[2,45],65:[2,45],68:[2,45],72:[2,45],75:[2,45],80:[2,45],81:[2,45],82:[2,45],83:[2,45],84:[2,45],85:[2,45],87:[2,45]},{52:52,54:[2,82],65:[2,82],72:[2,82],80:[2,82],81:[2,82],82:[2,82],83:[2,82],84:[2,82],85:[2,82]},{25:53,38:55,39:[1,57],43:56,44:[1,58],45:54,47:[2,54]},{28:59,43:60,44:[1,58],47:[2,56]},{13:62,15:[1,20],18:[1,61]},{33:[2,86],57:63,65:[2,86],72:[2,86],80:[2,86],81:[2,86],82:[2,86],83:[2,86],84:[2,86],85:[2,86]},{33:[2,40],65:[2,40],72:[2,40],80:[2,40],81:[2,40],82:[2,40],83:[2,40],84:[2,40],85:[2,40]},{
33:[2,41],65:[2,41],72:[2,41],80:[2,41],81:[2,41],82:[2,41],83:[2,41],84:[2,41],85:[2,41]},{20:64,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{26:65,47:[1,66]},{30:67,33:[2,58],65:[2,58],72:[2,58],75:[2,58],80:[2,58],81:[2,58],82:[2,58],83:[2,58],84:[2,58],85:[2,58]},{33:[2,64],35:68,65:[2,64],72:[2,64],75:[2,64],80:[2,64],81:[2,64],82:[2,64],83:[2,64],84:[2,64],85:[2,64]},{21:69,23:[2,50],65:[2,50],72:[2,50],80:[2,50],81:[2,50],82:[2,50],83:[2,50],84:[2,50],85:[2,50]},{33:[2,90],61:70,65:[2,90],72:[2,90],80:[2,90],81:[2,90],82:[2,90],83:[2,90],84:[2,90],85:[2,90]},{20:74,33:[2,80],50:71,63:72,64:75,65:[1,43],69:73,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{72:[1,79]},{23:[2,42],33:[2,42],54:[2,42],65:[2,42],68:[2,42],72:[2,42],75:[2,42],80:[2,42],81:[2,42],82:[2,42],83:[2,42],84:[2,42],85:[2,42],87:[1,50]},{20:74,53:80,54:[2,84],63:81,64:75,65:[1,43],69:82,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{26:83,47:[1,66]},{47:[2,55]},{4:84,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],39:[2,46],44:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{47:[2,20]},{20:85,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{4:86,6:3,14:[2,46],15:[2,46],19:[2,46],29:[2,46],34:[2,46],47:[2,46],48:[2,46],51:[2,46],55:[2,46],60:[2,46]},{26:87,47:[1,66]},{47:[2,57]},{5:[2,11],14:[2,11],15:[2,11],19:[2,11],29:[2,11],34:[2,11],39:[2,11],44:[2,11],47:[2,11],48:[2,11],51:[2,11],55:[2,11],60:[2,11]},{15:[2,49],18:[2,49]},{20:74,33:[2,88],58:88,63:89,64:75,65:[1,43],69:90,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{65:[2,94],66:91,68:[2,94],72:[2,94],80:[2,94],81:[2,94],82:[2,94],83:[2,94],84:[2,94],85:[2,94]},{5:[2,25],14:[2,25],15:[2,25],19:[2,25],29:[2,25],34:[2,25],39:[2,25],44:[2,25],47:[2,25],48:[2,25],51:[2,25],55:[2,25],60:[2,25]},{20:92,72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,31:93,33:[2,60],63:94,64:75,65:[1,43],69:95,70:76,71:77,72:[1,78],75:[2,60],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,33:[2,66],36:96,63:97,64:75,65:[1,43],69:98,70:76,71:77,72:[1,78],75:[2,66],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,22:99,23:[2,52],63:100,64:75,65:[1,43],69:101,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{20:74,33:[2,92],62:102,63:103,64:75,65:[1,43],69:104,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[1,105]},{33:[2,79],65:[2,79],72:[2,79],80:[2,79],81:[2,79],82:[2,79],83:[2,79],84:[2,79],85:[2,79]},{33:[2,81]},{23:[2,27],33:[2,27],54:[2,27],65:[2,27],68:[2,27],72:[2,27],75:[2,27],80:[2,27],81:[2,27],82:[2,27],83:[2,27],84:[2,27],85:[2,27]},{23:[2,28],33:[2,28],54:[2,28],65:[2,28],68:[2,28],72:[2,28],75:[2,28],80:[2,28],81:[2,28],82:[2,28],83:[2,28],84:[2,28],85:[2,28]},{23:[2,30],33:[2,30],54:[2,30],68:[2,30],71:106,72:[1,107],75:[2,30]},{23:[2,98],33:[2,98],54:[2,98],68:[2,98],72:[2,98],75:[2,98]},{23:[2,45],33:[2,45],54:[2,45],65:[2,45],68:[2,45],72:[2,45],73:[1,108],75:[2,45],80:[2,45],81:[2,45],82:[2,45],83:[2,45],84:[2,45],85:[2,45],87:[2,45]},{23:[2,44],33:[2,44],54:[2,44],65:[2,44],68:[2,44],72:[2,44],75:[2,44],80:[2,44],81:[2,44],82:[2,44],83:[2,44],84:[2,44],85:[2,44],87:[2,44]},{54:[1,109]},{54:[2,83],65:[2,83],72:[2,83],80:[2,83],81:[2,83],82:[2,83],83:[2,83],84:[2,83],85:[2,83]},{54:[2,85]},{5:[2,13],14:[2,13],15:[2,13],19:[2,13],29:[2,13],34:[2,13],39:[2,13],44:[2,13],47:[2,13],48:[2,13],51:[2,13],55:[2,13],60:[2,13]},{38:55,39:[1,57],43:56,44:[1,58],45:111,46:110,47:[2,76]},{33:[2,70],40:112,65:[2,70],72:[2,70],75:[2,70],80:[2,70],81:[2,70],82:[2,70],83:[2,70],84:[2,70],85:[2,70]},{47:[2,18]},{5:[2,14],14:[2,14],15:[2,14],19:[2,14],29:[2,14],34:[2,14],39:[2,14],44:[2,14],47:[2,14],48:[2,14],51:[2,14],55:[2,14],60:[2,14]},{33:[1,113]},{33:[2,87],65:[2,87],72:[2,87],80:[2,87],81:[2,87],82:[2,87],83:[2,87],84:[2,87],85:[2,87]},{33:[2,89]},{20:74,63:115,64:75,65:[1,43],67:114,68:[2,96],69:116,70:76,71:77,72:[1,78],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{33:[1,117]},{32:118,33:[2,62],74:119,75:[1,120]},{33:[2,59],65:[2,59],72:[2,59],75:[2,59],80:[2,59],81:[2,59],82:[2,59],83:[2,59],84:[2,59],85:[2,59]},{33:[2,61],75:[2,61]},{33:[2,68],37:121,74:122,75:[1,120]},{33:[2,65],65:[2,65],72:[2,65],75:[2,65],80:[2,65],81:[2,65],82:[2,65],83:[2,65],84:[2,65],85:[2,65]},{33:[2,67],75:[2,67]},{23:[1,123]},{23:[2,51],65:[2,51],72:[2,51],80:[2,51],81:[2,51],82:[2,51],83:[2,51],84:[2,51],85:[2,51]},{23:[2,53]},{33:[1,124]},{33:[2,91],65:[2,91],72:[2,91],80:[2,91],81:[2,91],82:[2,91],83:[2,91],84:[2,91],85:[2,91]},{33:[2,93]},{5:[2,22],14:[2,22],15:[2,22],19:[2,22],29:[2,22],34:[2,22],39:[2,22],44:[2,22],47:[2,22],48:[2,22],51:[2,22],55:[2,22],60:[2,22]},{23:[2,99],33:[2,99],54:[2,99],68:[2,99],72:[2,99],75:[2,99]},{73:[1,108]},{20:74,63:125,64:75,65:[1,43],72:[1,35],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{5:[2,23],14:[2,23],15:[2,23],19:[2,23],29:[2,23],34:[2,23],39:[2,23],44:[2,23],47:[2,23],48:[2,23],51:[2,23],55:[2,23],60:[2,23]},{47:[2,19]},{47:[2,77]},{20:74,33:[2,72],41:126,63:127,64:75,65:[1,43],69:128,70:76,71:77,72:[1,78],75:[2,72],78:26,79:27,80:[1,28],81:[1,29],82:[1,30],83:[1,31],84:[1,32],85:[1,34],86:33},{5:[2,24],14:[2,24],15:[2,24],19:[2,24],29:[2,24],34:[2,24],39:[2,24],44:[2,24],47:[2,24],48:[2,24],51:[2,24],55:[2,24],60:[2,24]},{68:[1,129]},{65:[2,95],68:[2,95],72:[2,95],80:[2,95],81:[2,95],82:[2,95],83:[2,95],84:[2,95],85:[2,95]},{68:[2,97]},{5:[2,21],14:[2,21],15:[2,21],19:[2,21],29:[2,21],34:[2,21],39:[2,21],44:[2,21],47:[2,21],48:[2,21],51:[2,21],55:[2,21],60:[2,21]},{33:[1,130]},{33:[2,63]},{72:[1,132],76:131},{33:[1,133]},{33:[2,69]},{15:[2,12],18:[2,12]},{14:[2,26],15:[2,26],19:[2,26],29:[2,26],34:[2,26],47:[2,26],48:[2,26],51:[2,26],55:[2,26],60:[2,26]},{23:[2,31],33:[2,31],54:[2,31],68:[2,31],72:[2,31],75:[2,31]},{33:[2,74],42:134,74:135,75:[1,120]},{33:[2,71],65:[2,71],72:[2,71],75:[2,71],80:[2,71],81:[2,71],82:[2,71],83:[2,71],84:[2,71],85:[2,71]},{33:[2,73],75:[2,73]},{23:[2,29],33:[2,29],54:[2,29],65:[2,29],68:[2,29],72:[2,29],75:[2,29],80:[2,29],81:[2,29],82:[2,29],83:[2,29],84:[2,29],85:[2,29]},{14:[2,15],15:[2,15],19:[2,15],29:[2,15],34:[2,15],39:[2,15],44:[2,15],47:[2,15],48:[2,15],51:[2,15],55:[2,15],60:[2,15]},{72:[1,137],77:[1,136]},{72:[2,100],77:[2,100]},{14:[2,16],15:[2,16],19:[2,16],29:[2,16],34:[2,16],44:[2,16],47:[2,16],48:[2,16],51:[2,16],55:[2,16],60:[2,16]},{33:[1,138]},{33:[2,75]},{33:[2,32]},{72:[2,101],77:[2,101]},{14:[2,17],15:[2,17],19:[2,17],29:[2,17],34:[2,17],39:[2,17],44:[2,17],47:[2,17],48:[2,17],51:[2,17],55:[2,17],60:[2,17]}],defaultActions:{4:[2,1],54:[2,55],56:[2,20],60:[2,57],73:[2,81],82:[2,85],86:[2,18],90:[2,89],101:[2,53],104:[2,93],110:[2,19],111:[2,77],116:[2,97],119:[2,63],122:[2,69],135:[2,75],136:[2,32]},parseError:function(a,b){throw new Error(a)},parse:function(a){function b(){var a;return a=c.lexer.lex()||1,"number"!=typeof a&&(a=c.symbols_[a]||a),a}var c=this,d=[0],e=[null],f=[],g=this.table,h="",i=0,j=0,k=0;this.lexer.setInput(a),this.lexer.yy=this.yy,this.yy.lexer=this.lexer,this.yy.parser=this,"undefined"==typeof this.lexer.yylloc&&(this.lexer.yylloc={});var l=this.lexer.yylloc;f.push(l);var m=this.lexer.options&&this.lexer.options.ranges;"function"==typeof this.yy.parseError&&(this.parseError=this.yy.parseError);for(var n,o,p,q,r,s,t,u,v,w={};;){if(p=d[d.length-1],this.defaultActions[p]?q=this.defaultActions[p]:(null!==n&&"undefined"!=typeof n||(n=b()),q=g[p]&&g[p][n]),"undefined"==typeof q||!q.length||!q[0]){var x="";if(!k){v=[];for(s in g[p])this.terminals_[s]&&s>2&&v.push("'"+this.terminals_[s]+"'");x=this.lexer.showPosition?"Parse error on line "+(i+1)+":\n"+this.lexer.showPosition()+"\nExpecting "+v.join(", ")+", got '"+(this.terminals_[n]||n)+"'":"Parse error on line "+(i+1)+": Unexpected "+(1==n?"end of input":"'"+(this.terminals_[n]||n)+"'"),this.parseError(x,{text:this.lexer.match,token:this.terminals_[n]||n,line:this.lexer.yylineno,loc:l,expected:v})}}if(q[0]instanceof Array&&q.length>1)throw new Error("Parse Error: multiple actions possible at state: "+p+", token: "+n);switch(q[0]){case 1:d.push(n),e.push(this.lexer.yytext),f.push(this.lexer.yylloc),d.push(q[1]),n=null,o?(n=o,o=null):(j=this.lexer.yyleng,h=this.lexer.yytext,i=this.lexer.yylineno,l=this.lexer.yylloc,k>0&&k--);break;case 2:if(t=this.productions_[q[1]][1],w.$=e[e.length-t],w._$={first_line:f[f.length-(t||1)].first_line,last_line:f[f.length-1].last_line,first_column:f[f.length-(t||1)].first_column,last_column:f[f.length-1].last_column},m&&(w._$.range=[f[f.length-(t||1)].range[0],f[f.length-1].range[1]]),r=this.performAction.call(w,h,j,i,this.yy,q[1],e,f),"undefined"!=typeof r)return r;t&&(d=d.slice(0,-1*t*2),e=e.slice(0,-1*t),f=f.slice(0,-1*t)),d.push(this.productions_[q[1]][0]),e.push(w.$),f.push(w._$),u=g[d[d.length-2]][d[d.length-1]],d.push(u);break;case 3:return!0}}return!0}},c=function(){var a={EOF:1,parseError:function(a,b){if(!this.yy.parser)throw new Error(a);this.yy.parser.parseError(a,b)},setInput:function(a){return this._input=a,this._more=this._less=this.done=!1,this.yylineno=this.yyleng=0,this.yytext=this.matched=this.match="",this.conditionStack=["INITIAL"],this.yylloc={first_line:1,first_column:0,last_line:1,last_column:0},this.options.ranges&&(this.yylloc.range=[0,0]),this.offset=0,this},input:function(){var a=this._input[0];this.yytext+=a,this.yyleng++,this.offset++,this.match+=a,this.matched+=a;var b=a.match(/(?:\r\n?|\n).*/g);return b?(this.yylineno++,this.yylloc.last_line++):this.yylloc.last_column++,this.options.ranges&&this.yylloc.range[1]++,this._input=this._input.slice(1),a},unput:function(a){var b=a.length,c=a.split(/(?:\r\n?|\n)/g);this._input=a+this._input,this.yytext=this.yytext.substr(0,this.yytext.length-b-1),this.offset-=b;var d=this.match.split(/(?:\r\n?|\n)/g);this.match=this.match.substr(0,this.match.length-1),this.matched=this.matched.substr(0,this.matched.length-1),c.length-1&&(this.yylineno-=c.length-1);var e=this.yylloc.range;return this.yylloc={first_line:this.yylloc.first_line,last_line:this.yylineno+1,first_column:this.yylloc.first_column,last_column:c?(c.length===d.length?this.yylloc.first_column:0)+d[d.length-c.length].length-c[0].length:this.yylloc.first_column-b},this.options.ranges&&(this.yylloc.range=[e[0],e[0]+this.yyleng-b]),this},more:function(){return this._more=!0,this},less:function(a){this.unput(this.match.slice(a))},pastInput:function(){var a=this.matched.substr(0,this.matched.length-this.match.length);return(a.length>20?"...":"")+a.substr(-20).replace(/\n/g,"")},upcomingInput:function(){var a=this.match;return a.length<20&&(a+=this._input.substr(0,20-a.length)),(a.substr(0,20)+(a.length>20?"...":"")).replace(/\n/g,"")},showPosition:function(){var a=this.pastInput(),b=new Array(a.length+1).join("-");return a+this.upcomingInput()+"\n"+b+"^"},next:function(){if(this.done)return this.EOF;this._input||(this.done=!0);var a,b,c,d,e;this._more||(this.yytext="",this.match="");for(var f=this._currentRules(),g=0;g<f.length&&(c=this._input.match(this.rules[f[g]]),!c||b&&!(c[0].length>b[0].length)||(b=c,d=g,this.options.flex));g++);return b?(e=b[0].match(/(?:\r\n?|\n).*/g),e&&(this.yylineno+=e.length),this.yylloc={first_line:this.yylloc.last_line,last_line:this.yylineno+1,first_column:this.yylloc.last_column,last_column:e?e[e.length-1].length-e[e.length-1].match(/\r?\n?/)[0].length:this.yylloc.last_column+b[0].length},this.yytext+=b[0],this.match+=b[0],this.matches=b,this.yyleng=this.yytext.length,this.options.ranges&&(this.yylloc.range=[this.offset,this.offset+=this.yyleng]),this._more=!1,this._input=this._input.slice(b[0].length),this.matched+=b[0],a=this.performAction.call(this,this.yy,this,f[d],this.conditionStack[this.conditionStack.length-1]),this.done&&this._input&&(this.done=!1),a?a:void 0):""===this._input?this.EOF:this.parseError("Lexical error on line "+(this.yylineno+1)+". Unrecognized text.\n"+this.showPosition(),{text:"",token:null,line:this.yylineno})},lex:function(){var a=this.next();return"undefined"!=typeof a?a:this.lex()},begin:function(a){this.conditionStack.push(a)},popState:function(){return this.conditionStack.pop()},_currentRules:function(){return this.conditions[this.conditionStack[this.conditionStack.length-1]].rules},topState:function(){return this.conditionStack[this.conditionStack.length-2]},pushState:function(a){this.begin(a)}};return a.options={},a.performAction=function(a,b,c,d){function e(a,c){return b.yytext=b.yytext.substring(a,b.yyleng-c+a)}switch(c){case 0:if("\\\\"===b.yytext.slice(-2)?(e(0,1),this.begin("mu")):"\\"===b.yytext.slice(-1)?(e(0,1),this.begin("emu")):this.begin("mu"),b.yytext)return 15;break;case 1:return 15;case 2:return this.popState(),15;case 3:return this.begin("raw"),15;case 4:return this.popState(),"raw"===this.conditionStack[this.conditionStack.length-1]?15:(e(5,9),"END_RAW_BLOCK");case 5:return 15;case 6:return this.popState(),14;case 7:return 65;case 8:return 68;case 9:return 19;case 10:return this.popState(),this.begin("raw"),23;case 11:return 55;case 12:return 60;case 13:return 29;case 14:return 47;case 15:return this.popState(),44;case 16:return this.popState(),44;case 17:return 34;case 18:return 39;case 19:return 51;case 20:return 48;case 21:this.unput(b.yytext),this.popState(),this.begin("com");break;case 22:return this.popState(),14;case 23:return 48;case 24:return 73;case 25:return 72;case 26:return 72;case 27:return 87;case 28:break;case 29:return this.popState(),54;case 30:return this.popState(),33;case 31:return b.yytext=e(1,2).replace(/\\"/g,'"'),80;case 32:return b.yytext=e(1,2).replace(/\\'/g,"'"),80;case 33:return 85;case 34:return 82;case 35:return 82;case 36:return 83;case 37:return 84;case 38:return 81;case 39:return 75;case 40:return 77;case 41:return 72;case 42:return b.yytext=b.yytext.replace(/\\([\\\]])/g,"$1"),72;case 43:return"INVALID";case 44:return 5}},a.rules=[/^(?:[^\x00]*?(?=(\{\{)))/,/^(?:[^\x00]+)/,/^(?:[^\x00]{2,}?(?=(\{\{|\\\{\{|\\\\\{\{|$)))/,/^(?:\{\{\{\{(?=[^\/]))/,/^(?:\{\{\{\{\/[^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=[=}\s\/.])\}\}\}\})/,/^(?:[^\x00]+?(?=(\{\{\{\{)))/,/^(?:[\s\S]*?--(~)?\}\})/,/^(?:\()/,/^(?:\))/,/^(?:\{\{\{\{)/,/^(?:\}\}\}\})/,/^(?:\{\{(~)?>)/,/^(?:\{\{(~)?#>)/,/^(?:\{\{(~)?#\*?)/,/^(?:\{\{(~)?\/)/,/^(?:\{\{(~)?\^\s*(~)?\}\})/,/^(?:\{\{(~)?\s*else\s*(~)?\}\})/,/^(?:\{\{(~)?\^)/,/^(?:\{\{(~)?\s*else\b)/,/^(?:\{\{(~)?\{)/,/^(?:\{\{(~)?&)/,/^(?:\{\{(~)?!--)/,/^(?:\{\{(~)?![\s\S]*?\}\})/,/^(?:\{\{(~)?\*?)/,/^(?:=)/,/^(?:\.\.)/,/^(?:\.(?=([=~}\s\/.)|])))/,/^(?:[\/.])/,/^(?:\s+)/,/^(?:\}(~)?\}\})/,/^(?:(~)?\}\})/,/^(?:"(\\["]|[^"])*")/,/^(?:'(\\[']|[^'])*')/,/^(?:@)/,/^(?:true(?=([~}\s)])))/,/^(?:false(?=([~}\s)])))/,/^(?:undefined(?=([~}\s)])))/,/^(?:null(?=([~}\s)])))/,/^(?:-?[0-9]+(?:\.[0-9]+)?(?=([~}\s)])))/,/^(?:as\s+\|)/,/^(?:\|)/,/^(?:([^\s!"#%-,\.\/;->@\[-\^`\{-~]+(?=([=~}\s\/.)|]))))/,/^(?:\[(\\\]|[^\]])*\])/,/^(?:.)/,/^(?:$)/],a.conditions={mu:{rules:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44],inclusive:!1},emu:{rules:[2],inclusive:!1},com:{rules:[6],inclusive:!1},raw:{rules:[3,4,5],inclusive:!1},INITIAL:{rules:[0,1,44],inclusive:!0}},a}();return b.lexer=c,a.prototype=b,b.Parser=a,new a}();b["default"]=c,a.exports=b["default"]},function(a,b,c){"use strict";function d(){var a=arguments.length<=0||void 0===arguments[0]?{}:arguments[0];this.options=a}function e(a,b,c){void 0===b&&(b=a.length);var d=a[b-1],e=a[b-2];return d?"ContentStatement"===d.type?(e||!c?/\r?\n\s*?$/:/(^|\r?\n)\s*?$/).test(d.original):void 0:c}function f(a,b,c){void 0===b&&(b=-1);var d=a[b+1],e=a[b+2];return d?"ContentStatement"===d.type?(e||!c?/^\s*?\r?\n/:/^\s*?(\r?\n|$)/).test(d.original):void 0:c}function g(a,b,c){var d=a[null==b?0:b+1];if(d&&"ContentStatement"===d.type&&(c||!d.rightStripped)){var e=d.value;d.value=d.value.replace(c?/^\s+/:/^[ \t]*\r?\n?/,""),d.rightStripped=d.value!==e}}function h(a,b,c){var d=a[null==b?a.length-1:b-1];if(d&&"ContentStatement"===d.type&&(c||!d.leftStripped)){var e=d.value;return d.value=d.value.replace(c?/\s+$/:/[ \t]+$/,""),d.leftStripped=d.value!==e,d.leftStripped}}var i=c(1)["default"];b.__esModule=!0;var j=c(49),k=i(j);d.prototype=new k["default"],d.prototype.Program=function(a){var b=!this.options.ignoreStandalone,c=!this.isRootSeen;this.isRootSeen=!0;for(var d=a.body,i=0,j=d.length;i<j;i++){var k=d[i],l=this.accept(k);if(l){var m=e(d,i,c),n=f(d,i,c),o=l.openStandalone&&m,p=l.closeStandalone&&n,q=l.inlineStandalone&&m&&n;l.close&&g(d,i,!0),l.open&&h(d,i,!0),b&&q&&(g(d,i),h(d,i)&&"PartialStatement"===k.type&&(k.indent=/([ \t]+$)/.exec(d[i-1].original)[1])),b&&o&&(g((k.program||k.inverse).body),h(d,i)),b&&p&&(g(d,i),h((k.inverse||k.program).body))}}return a},d.prototype.BlockStatement=d.prototype.DecoratorBlock=d.prototype.PartialBlockStatement=function(a){this.accept(a.program),this.accept(a.inverse);var b=a.program||a.inverse,c=a.program&&a.inverse,d=c,i=c;if(c&&c.chained)for(d=c.body[0].program;i.chained;)i=i.body[i.body.length-1].program;var j={open:a.openStrip.open,close:a.closeStrip.close,openStandalone:f(b.body),closeStandalone:e((d||b).body)};if(a.openStrip.close&&g(b.body,null,!0),c){var k=a.inverseStrip;k.open&&h(b.body,null,!0),k.close&&g(d.body,null,!0),a.closeStrip.open&&h(i.body,null,!0),!this.options.ignoreStandalone&&e(b.body)&&f(d.body)&&(h(b.body),g(d.body))}else a.closeStrip.open&&h(b.body,null,!0);return j},d.prototype.Decorator=d.prototype.MustacheStatement=function(a){return a.strip},d.prototype.PartialStatement=d.prototype.CommentStatement=function(a){var b=a.strip||{};return{inlineStandalone:!0,open:b.open,close:b.close}},b["default"]=d,a.exports=b["default"]},function(a,b,c){"use strict";function d(){this.parents=[]}function e(a){this.acceptRequired(a,"path"),this.acceptArray(a.params),this.acceptKey(a,"hash")}function f(a){e.call(this,a),this.acceptKey(a,"program"),this.acceptKey(a,"inverse")}function g(a){this.acceptRequired(a,"name"),this.acceptArray(a.params),this.acceptKey(a,"hash")}var h=c(1)["default"];b.__esModule=!0;var i=c(6),j=h(i);d.prototype={constructor:d,mutating:!1,acceptKey:function(a,b){var c=this.accept(a[b]);if(this.mutating){if(c&&!d.prototype[c.type])throw new j["default"]('Unexpected node type "'+c.type+'" found when accepting '+b+" on "+a.type);a[b]=c}},acceptRequired:function(a,b){if(this.acceptKey(a,b),!a[b])throw new j["default"](a.type+" requires "+b)},acceptArray:function(a){for(var b=0,c=a.length;b<c;b++)this.acceptKey(a,b),a[b]||(a.splice(b,1),b--,c--)},accept:function(a){if(a){if(!this[a.type])throw new j["default"]("Unknown type: "+a.type,a);this.current&&this.parents.unshift(this.current),this.current=a;var b=this[a.type](a);return this.current=this.parents.shift(),!this.mutating||b?b:b!==!1?a:void 0}},Program:function(a){this.acceptArray(a.body)},MustacheStatement:e,Decorator:e,BlockStatement:f,DecoratorBlock:f,PartialStatement:g,PartialBlockStatement:function(a){g.call(this,a),this.acceptKey(a,"program")},ContentStatement:function(){},CommentStatement:function(){},SubExpression:e,PathExpression:function(){},StringLiteral:function(){},NumberLiteral:function(){},BooleanLiteral:function(){},UndefinedLiteral:function(){},NullLiteral:function(){},Hash:function(a){this.acceptArray(a.pairs)},HashPair:function(a){this.acceptRequired(a,"value")}},b["default"]=d,a.exports=b["default"]},function(a,b,c){"use strict";function d(a,b){if(b=b.path?b.path.original:b,a.path.original!==b){var c={loc:a.path.loc};throw new q["default"](a.path.original+" doesn't match "+b,c)}}function e(a,b){this.source=a,this.start={line:b.first_line,column:b.first_column},this.end={line:b.last_line,column:b.last_column}}function f(a){return/^\[.*\]$/.test(a)?a.substring(1,a.length-1):a}function g(a,b){return{open:"~"===a.charAt(2),close:"~"===b.charAt(b.length-3)}}function h(a){return a.replace(/^\{\{~?!-?-?/,"").replace(/-?-?~?\}\}$/,"")}function i(a,b,c){c=this.locInfo(c);for(var d=a?"@":"",e=[],f=0,g=0,h=b.length;g<h;g++){var i=b[g].part,j=b[g].original!==i;if(d+=(b[g].separator||"")+i,j||".."!==i&&"."!==i&&"this"!==i)e.push(i);else{if(e.length>0)throw new q["default"]("Invalid path: "+d,{loc:c});".."===i&&f++}}return{type:"PathExpression",data:a,depth:f,parts:e,original:d,loc:c}}function j(a,b,c,d,e,f){var g=d.charAt(3)||d.charAt(2),h="{"!==g&&"&"!==g,i=/\*/.test(d);return{type:i?"Decorator":"MustacheStatement",path:a,params:b,hash:c,escaped:h,strip:e,loc:this.locInfo(f)}}function k(a,b,c,e){d(a,c),e=this.locInfo(e);var f={type:"Program",body:b,strip:{},loc:e};return{type:"BlockStatement",path:a.path,params:a.params,hash:a.hash,program:f,openStrip:{},inverseStrip:{},closeStrip:{},loc:e}}function l(a,b,c,e,f,g){e&&e.path&&d(a,e);var h=/\*/.test(a.open);b.blockParams=a.blockParams;var i=void 0,j=void 0;if(c){if(h)throw new q["default"]("Unexpected inverse block on decorator",c);c.chain&&(c.program.body[0].closeStrip=e.strip),j=c.strip,i=c.program}return f&&(f=i,i=b,b=f),{type:h?"DecoratorBlock":"BlockStatement",path:a.path,params:a.params,hash:a.hash,program:b,inverse:i,openStrip:a.strip,inverseStrip:j,closeStrip:e&&e.strip,loc:this.locInfo(g)}}function m(a,b){if(!b&&a.length){var c=a[0].loc,d=a[a.length-1].loc;c&&d&&(b={source:c.source,start:{line:c.start.line,column:c.start.column},end:{line:d.end.line,column:d.end.column}})}return{type:"Program",body:a,strip:{},loc:b}}function n(a,b,c,e){return d(a,c),{type:"PartialBlockStatement",name:a.path,params:a.params,hash:a.hash,program:b,openStrip:a.strip,closeStrip:c&&c.strip,loc:this.locInfo(e)}}var o=c(1)["default"];b.__esModule=!0,b.SourceLocation=e,b.id=f,b.stripFlags=g,b.stripComment=h,b.preparePath=i,b.prepareMustache=j,b.prepareRawBlock=k,b.prepareBlock=l,b.prepareProgram=m,b.preparePartialBlock=n;var p=c(6),q=o(p)},function(a,b,c){"use strict";function d(){}function e(a,b,c){if(null==a||"string"!=typeof a&&"Program"!==a.type)throw new l["default"]("You must pass a string or Handlebars AST to Handlebars.precompile. You passed "+a);b=b||{},"data"in b||(b.data=!0),b.compat&&(b.useDepths=!0);var d=c.parse(a,b),e=(new c.Compiler).compile(d,b);return(new c.JavaScriptCompiler).compile(e,b)}function f(a,b,c){function d(){var d=c.parse(a,b),e=(new c.Compiler).compile(d,b),f=(new c.JavaScriptCompiler).compile(e,b,void 0,!0);return c.template(f)}function e(a,b){return f||(f=d()),f.call(this,a,b)}if(void 0===b&&(b={}),null==a||"string"!=typeof a&&"Program"!==a.type)throw new l["default"]("You must pass a string or Handlebars AST to Handlebars.compile. You passed "+a);b=m.extend({},b),"data"in b||(b.data=!0),b.compat&&(b.useDepths=!0);var f=void 0;return e._setup=function(a){return f||(f=d()),f._setup(a)},e._child=function(a,b,c,e){return f||(f=d()),f._child(a,b,c,e)},e}function g(a,b){if(a===b)return!0;if(m.isArray(a)&&m.isArray(b)&&a.length===b.length){for(var c=0;c<a.length;c++)if(!g(a[c],b[c]))return!1;return!0}}function h(a){if(!a.path.parts){var b=a.path;a.path={type:"PathExpression",data:!1,depth:0,parts:[b.original+""],original:b.original+"",loc:b.loc}}}var i=c(34)["default"],j=c(1)["default"];b.__esModule=!0,b.Compiler=d,b.precompile=e,b.compile=f;var k=c(6),l=j(k),m=c(5),n=c(45),o=j(n),p=[].slice;d.prototype={compiler:d,equals:function(a){var b=this.opcodes.length;if(a.opcodes.length!==b)return!1;for(var c=0;c<b;c++){var d=this.opcodes[c],e=a.opcodes[c];if(d.opcode!==e.opcode||!g(d.args,e.args))return!1}b=this.children.length;for(var c=0;c<b;c++)if(!this.children[c].equals(a.children[c]))return!1;return!0},guid:0,compile:function(a,b){return this.sourceNode=[],this.opcodes=[],this.children=[],this.options=b,this.stringParams=b.stringParams,this.trackIds=b.trackIds,b.blockParams=b.blockParams||[],b.knownHelpers=m.extend(i(null),{helperMissing:!0,blockHelperMissing:!0,each:!0,"if":!0,unless:!0,"with":!0,log:!0,lookup:!0},b.knownHelpers),this.accept(a)},compileProgram:function(a){var b=new this.compiler,c=b.compile(a,this.options),d=this.guid++;return this.usePartial=this.usePartial||c.usePartial,this.children[d]=c,this.useDepths=this.useDepths||c.useDepths,d},accept:function(a){if(!this[a.type])throw new l["default"]("Unknown type: "+a.type,a);this.sourceNode.unshift(a);var b=this[a.type](a);return this.sourceNode.shift(),b},Program:function(a){this.options.blockParams.unshift(a.blockParams);for(var b=a.body,c=b.length,d=0;d<c;d++)this.accept(b[d]);return this.options.blockParams.shift(),this.isSimple=1===c,this.blockParams=a.blockParams?a.blockParams.length:0,this},BlockStatement:function(a){h(a);var b=a.program,c=a.inverse;b=b&&this.compileProgram(b),c=c&&this.compileProgram(c);var d=this.classifySexpr(a);"helper"===d?this.helperSexpr(a,b,c):"simple"===d?(this.simpleSexpr(a),this.opcode("pushProgram",b),this.opcode("pushProgram",c),this.opcode("emptyHash"),this.opcode("blockValue",a.path.original)):(this.ambiguousSexpr(a,b,c),this.opcode("pushProgram",b),this.opcode("pushProgram",c),this.opcode("emptyHash"),this.opcode("ambiguousBlockValue")),this.opcode("append")},DecoratorBlock:function(a){var b=a.program&&this.compileProgram(a.program),c=this.setupFullMustacheParams(a,b,void 0),d=a.path;this.useDecorators=!0,this.opcode("registerDecorator",c.length,d.original)},PartialStatement:function(a){this.usePartial=!0;var b=a.program;b&&(b=this.compileProgram(a.program));var c=a.params;if(c.length>1)throw new l["default"]("Unsupported number of partial arguments: "+c.length,a);c.length||(this.options.explicitPartialContext?this.opcode("pushLiteral","undefined"):c.push({type:"PathExpression",parts:[],depth:0}));var d=a.name.original,e="SubExpression"===a.name.type;e&&this.accept(a.name),this.setupFullMustacheParams(a,b,void 0,!0);var f=a.indent||"";this.options.preventIndent&&f&&(this.opcode("appendContent",f),f=""),this.opcode("invokePartial",e,d,f),this.opcode("append")},PartialBlockStatement:function(a){this.PartialStatement(a)},MustacheStatement:function(a){this.SubExpression(a),a.escaped&&!this.options.noEscape?this.opcode("appendEscaped"):this.opcode("append")},Decorator:function(a){this.DecoratorBlock(a)},ContentStatement:function(a){a.value&&this.opcode("appendContent",a.value)},CommentStatement:function(){},SubExpression:function(a){h(a);var b=this.classifySexpr(a);"simple"===b?this.simpleSexpr(a):"helper"===b?this.helperSexpr(a):this.ambiguousSexpr(a)},ambiguousSexpr:function(a,b,c){var d=a.path,e=d.parts[0],f=null!=b||null!=c;this.opcode("getContext",d.depth),this.opcode("pushProgram",b),this.opcode("pushProgram",c),d.strict=!0,this.accept(d),this.opcode("invokeAmbiguous",e,f)},simpleSexpr:function(a){var b=a.path;b.strict=!0,this.accept(b),this.opcode("resolvePossibleLambda")},helperSexpr:function(a,b,c){var d=this.setupFullMustacheParams(a,b,c),e=a.path,f=e.parts[0];if(this.options.knownHelpers[f])this.opcode("invokeKnownHelper",d.length,f);else{if(this.options.knownHelpersOnly)throw new l["default"]("You specified knownHelpersOnly, but used the unknown helper "+f,a);e.strict=!0,e.falsy=!0,this.accept(e),this.opcode("invokeHelper",d.length,e.original,o["default"].helpers.simpleId(e))}},PathExpression:function(a){this.addDepth(a.depth),this.opcode("getContext",a.depth);var b=a.parts[0],c=o["default"].helpers.scopedId(a),d=!a.depth&&!c&&this.blockParamIndex(b);d?this.opcode("lookupBlockParam",d,a.parts):b?a.data?(this.options.data=!0,this.opcode("lookupData",a.depth,a.parts,a.strict)):this.opcode("lookupOnContext",a.parts,a.falsy,a.strict,c):this.opcode("pushContext")},StringLiteral:function(a){this.opcode("pushString",a.value)},NumberLiteral:function(a){this.opcode("pushLiteral",a.value)},BooleanLiteral:function(a){this.opcode("pushLiteral",a.value)},UndefinedLiteral:function(){this.opcode("pushLiteral","undefined")},NullLiteral:function(){this.opcode("pushLiteral","null")},Hash:function(a){var b=a.pairs,c=0,d=b.length;for(this.opcode("pushHash");c<d;c++)this.pushParam(b[c].value);for(;c--;)this.opcode("assignToHash",b[c].key);this.opcode("popHash")},opcode:function(a){this.opcodes.push({opcode:a,args:p.call(arguments,1),loc:this.sourceNode[0].loc})},addDepth:function(a){a&&(this.useDepths=!0)},classifySexpr:function(a){var b=o["default"].helpers.simpleId(a.path),c=b&&!!this.blockParamIndex(a.path.parts[0]),d=!c&&o["default"].helpers.helperExpression(a),e=!c&&(d||b);if(e&&!d){var f=a.path.parts[0],g=this.options;g.knownHelpers[f]?d=!0:g.knownHelpersOnly&&(e=!1)}return d?"helper":e?"ambiguous":"simple"},pushParams:function(a){for(var b=0,c=a.length;b<c;b++)this.pushParam(a[b])},pushParam:function(a){var b=null!=a.value?a.value:a.original||"";if(this.stringParams)b.replace&&(b=b.replace(/^(\.?\.\/)*/g,"").replace(/\//g,".")),a.depth&&this.addDepth(a.depth),this.opcode("getContext",a.depth||0),this.opcode("pushStringParam",b,a.type),"SubExpression"===a.type&&this.accept(a);else{if(this.trackIds){var c=void 0;if(!a.parts||o["default"].helpers.scopedId(a)||a.depth||(c=this.blockParamIndex(a.parts[0])),c){var d=a.parts.slice(1).join(".");this.opcode("pushId","BlockParam",c,d)}else b=a.original||b,b.replace&&(b=b.replace(/^this(?:\.|$)/,"").replace(/^\.\//,"").replace(/^\.$/,"")),this.opcode("pushId",a.type,b)}this.accept(a)}},setupFullMustacheParams:function(a,b,c,d){var e=a.params;return this.pushParams(e),this.opcode("pushProgram",b),this.opcode("pushProgram",c),a.hash?this.accept(a.hash):this.opcode("emptyHash",d),e},blockParamIndex:function(a){for(var b=0,c=this.options.blockParams.length;b<c;b++){var d=this.options.blockParams[b],e=d&&m.indexOf(d,a);if(d&&e>=0)return[b,e]}}}},function(a,b,c){"use strict";function d(a){this.value=a}function e(){}function f(a,b,c,d){var e=b.popStack(),f=0,g=c.length;for(a&&g--;f<g;f++)e=b.nameLookup(e,c[f],d);return a?[b.aliasable("container.strict"),"(",e,", ",b.quotedString(c[f]),", ",JSON.stringify(b.source.currentLocation)," )"]:e}var g=c(13)["default"],h=c(1)["default"];b.__esModule=!0;var i=c(4),j=c(6),k=h(j),l=c(5),m=c(53),n=h(m);e.prototype={nameLookup:function(a,b){return this.internalNameLookup(a,b)},depthedLookup:function(a){return[this.aliasable("container.lookup"),"(depths, ",JSON.stringify(a),")"]},compilerInfo:function(){var a=i.COMPILER_REVISION,b=i.REVISION_CHANGES[a];return[a,b]},appendToBuffer:function(a,b,c){return l.isArray(a)||(a=[a]),a=this.source.wrap(a,b),this.environment.isSimple?["return ",a,";"]:c?["buffer += ",a,";"]:(a.appendToBuffer=!0,a)},initializeBuffer:function(){return this.quotedString("")},internalNameLookup:function(a,b){return this.lookupPropertyFunctionIsUsed=!0,["lookupProperty(",a,",",JSON.stringify(b),")"]},lookupPropertyFunctionIsUsed:!1,compile:function(a,b,c,d){this.environment=a,this.options=b,this.stringParams=this.options.stringParams,this.trackIds=this.options.trackIds,this.precompile=!d,this.name=this.environment.name,this.isChild=!!c,this.context=c||{decorators:[],programs:[],environments:[]},this.preamble(),this.stackSlot=0,this.stackVars=[],this.aliases={},this.registers={list:[]},this.hashes=[],this.compileStack=[],this.inlineStack=[],this.blockParams=[],this.compileChildren(a,b),this.useDepths=this.useDepths||a.useDepths||a.useDecorators||this.options.compat,this.useBlockParams=this.useBlockParams||a.useBlockParams;var e=a.opcodes,f=void 0,g=void 0,h=void 0,i=void 0;for(h=0,i=e.length;h<i;h++)f=e[h],this.source.currentLocation=f.loc,g=g||f.loc,this[f.opcode].apply(this,f.args);if(this.source.currentLocation=g,this.pushSource(""),this.stackSlot||this.inlineStack.length||this.compileStack.length)throw new k["default"]("Compile completed with content left on stack");this.decorators.isEmpty()?this.decorators=void 0:(this.useDecorators=!0,this.decorators.prepend(["var decorators = container.decorators, ",this.lookupPropertyFunctionVarDeclaration(),";\n"]),
this.decorators.push("return fn;"),d?this.decorators=Function.apply(this,["fn","props","container","depth0","data","blockParams","depths",this.decorators.merge()]):(this.decorators.prepend("function(fn, props, container, depth0, data, blockParams, depths) {\n"),this.decorators.push("}\n"),this.decorators=this.decorators.merge()));var j=this.createFunctionContext(d);if(this.isChild)return j;var l={compiler:this.compilerInfo(),main:j};this.decorators&&(l.main_d=this.decorators,l.useDecorators=!0);var m=this.context,n=m.programs,o=m.decorators;for(h=0,i=n.length;h<i;h++)n[h]&&(l[h]=n[h],o[h]&&(l[h+"_d"]=o[h],l.useDecorators=!0));return this.environment.usePartial&&(l.usePartial=!0),this.options.data&&(l.useData=!0),this.useDepths&&(l.useDepths=!0),this.useBlockParams&&(l.useBlockParams=!0),this.options.compat&&(l.compat=!0),d?l.compilerOptions=this.options:(l.compiler=JSON.stringify(l.compiler),this.source.currentLocation={start:{line:1,column:0}},l=this.objectLiteral(l),b.srcName?(l=l.toStringWithSourceMap({file:b.destName}),l.map=l.map&&l.map.toString()):l=l.toString()),l},preamble:function(){this.lastContext=0,this.source=new n["default"](this.options.srcName),this.decorators=new n["default"](this.options.srcName)},createFunctionContext:function(a){var b=this,c="",d=this.stackVars.concat(this.registers.list);d.length>0&&(c+=", "+d.join(", "));var e=0;g(this.aliases).forEach(function(a){var d=b.aliases[a];d.children&&d.referenceCount>1&&(c+=", alias"+ ++e+"="+a,d.children[0]="alias"+e)}),this.lookupPropertyFunctionIsUsed&&(c+=", "+this.lookupPropertyFunctionVarDeclaration());var f=["container","depth0","helpers","partials","data"];(this.useBlockParams||this.useDepths)&&f.push("blockParams"),this.useDepths&&f.push("depths");var h=this.mergeSource(c);return a?(f.push(h),Function.apply(this,f)):this.source.wrap(["function(",f.join(","),") {\n  ",h,"}"])},mergeSource:function(a){var b=this.environment.isSimple,c=!this.forceBuffer,d=void 0,e=void 0,f=void 0,g=void 0;return this.source.each(function(a){a.appendToBuffer?(f?a.prepend("  + "):f=a,g=a):(f&&(e?f.prepend("buffer += "):d=!0,g.add(";"),f=g=void 0),e=!0,b||(c=!1))}),c?f?(f.prepend("return "),g.add(";")):e||this.source.push('return "";'):(a+=", buffer = "+(d?"":this.initializeBuffer()),f?(f.prepend("return buffer + "),g.add(";")):this.source.push("return buffer;")),a&&this.source.prepend("var "+a.substring(2)+(d?"":";\n")),this.source.merge()},lookupPropertyFunctionVarDeclaration:function(){return"\n      lookupProperty = container.lookupProperty || function(parent, propertyName) {\n        if (Object.prototype.hasOwnProperty.call(parent, propertyName)) {\n          return parent[propertyName];\n        }\n        return undefined\n    }\n    ".trim()},blockValue:function(a){var b=this.aliasable("container.hooks.blockHelperMissing"),c=[this.contextName(0)];this.setupHelperArgs(a,0,c);var d=this.popStack();c.splice(1,0,d),this.push(this.source.functionCall(b,"call",c))},ambiguousBlockValue:function(){var a=this.aliasable("container.hooks.blockHelperMissing"),b=[this.contextName(0)];this.setupHelperArgs("",0,b,!0),this.flushInline();var c=this.topStack();b.splice(1,0,c),this.pushSource(["if (!",this.lastHelper,") { ",c," = ",this.source.functionCall(a,"call",b),"}"])},appendContent:function(a){this.pendingContent?a=this.pendingContent+a:this.pendingLocation=this.source.currentLocation,this.pendingContent=a},append:function(){if(this.isInline())this.replaceStack(function(a){return[" != null ? ",a,' : ""']}),this.pushSource(this.appendToBuffer(this.popStack()));else{var a=this.popStack();this.pushSource(["if (",a," != null) { ",this.appendToBuffer(a,void 0,!0)," }"]),this.environment.isSimple&&this.pushSource(["else { ",this.appendToBuffer("''",void 0,!0)," }"])}},appendEscaped:function(){this.pushSource(this.appendToBuffer([this.aliasable("container.escapeExpression"),"(",this.popStack(),")"]))},getContext:function(a){this.lastContext=a},pushContext:function(){this.pushStackLiteral(this.contextName(this.lastContext))},lookupOnContext:function(a,b,c,d){var e=0;d||!this.options.compat||this.lastContext?this.pushContext():this.push(this.depthedLookup(a[e++])),this.resolvePath("context",a,e,b,c)},lookupBlockParam:function(a,b){this.useBlockParams=!0,this.push(["blockParams[",a[0],"][",a[1],"]"]),this.resolvePath("context",b,1)},lookupData:function(a,b,c){a?this.pushStackLiteral("container.data(data, "+a+")"):this.pushStackLiteral("data"),this.resolvePath("data",b,0,!0,c)},resolvePath:function(a,b,c,d,e){var g=this;if(this.options.strict||this.options.assumeObjects)return void this.push(f(this.options.strict&&e,this,b,a));for(var h=b.length;c<h;c++)this.replaceStack(function(e){var f=g.nameLookup(e,b[c],a);return d?[" && ",f]:[" != null ? ",f," : ",e]})},resolvePossibleLambda:function(){this.push([this.aliasable("container.lambda"),"(",this.popStack(),", ",this.contextName(0),")"])},pushStringParam:function(a,b){this.pushContext(),this.pushString(b),"SubExpression"!==b&&("string"==typeof a?this.pushString(a):this.pushStackLiteral(a))},emptyHash:function(a){this.trackIds&&this.push("{}"),this.stringParams&&(this.push("{}"),this.push("{}")),this.pushStackLiteral(a?"undefined":"{}")},pushHash:function(){this.hash&&this.hashes.push(this.hash),this.hash={values:{},types:[],contexts:[],ids:[]}},popHash:function(){var a=this.hash;this.hash=this.hashes.pop(),this.trackIds&&this.push(this.objectLiteral(a.ids)),this.stringParams&&(this.push(this.objectLiteral(a.contexts)),this.push(this.objectLiteral(a.types))),this.push(this.objectLiteral(a.values))},pushString:function(a){this.pushStackLiteral(this.quotedString(a))},pushLiteral:function(a){this.pushStackLiteral(a)},pushProgram:function(a){null!=a?this.pushStackLiteral(this.programExpression(a)):this.pushStackLiteral(null)},registerDecorator:function(a,b){var c=this.nameLookup("decorators",b,"decorator"),d=this.setupHelperArgs(b,a);this.decorators.push(["fn = ",this.decorators.functionCall(c,"",["fn","props","container",d])," || fn;"])},invokeHelper:function(a,b,c){var d=this.popStack(),e=this.setupHelper(a,b),f=[];c&&f.push(e.name),f.push(d),this.options.strict||f.push(this.aliasable("container.hooks.helperMissing"));var g=["(",this.itemsSeparatedBy(f,"||"),")"],h=this.source.functionCall(g,"call",e.callParams);this.push(h)},itemsSeparatedBy:function(a,b){var c=[];c.push(a[0]);for(var d=1;d<a.length;d++)c.push(b,a[d]);return c},invokeKnownHelper:function(a,b){var c=this.setupHelper(a,b);this.push(this.source.functionCall(c.name,"call",c.callParams))},invokeAmbiguous:function(a,b){this.useRegister("helper");var c=this.popStack();this.emptyHash();var d=this.setupHelper(0,a,b),e=this.lastHelper=this.nameLookup("helpers",a,"helper"),f=["(","(helper = ",e," || ",c,")"];this.options.strict||(f[0]="(helper = ",f.push(" != null ? helper : ",this.aliasable("container.hooks.helperMissing"))),this.push(["(",f,d.paramsInit?["),(",d.paramsInit]:[],"),","(typeof helper === ",this.aliasable('"function"')," ? ",this.source.functionCall("helper","call",d.callParams)," : helper))"])},invokePartial:function(a,b,c){var d=[],e=this.setupParams(b,1,d);a&&(b=this.popStack(),delete e.name),c&&(e.indent=JSON.stringify(c)),e.helpers="helpers",e.partials="partials",e.decorators="container.decorators",a?d.unshift(b):d.unshift(this.nameLookup("partials",b,"partial")),this.options.compat&&(e.depths="depths"),e=this.objectLiteral(e),d.push(e),this.push(this.source.functionCall("container.invokePartial","",d))},assignToHash:function(a){var b=this.popStack(),c=void 0,d=void 0,e=void 0;this.trackIds&&(e=this.popStack()),this.stringParams&&(d=this.popStack(),c=this.popStack());var f=this.hash;c&&(f.contexts[a]=c),d&&(f.types[a]=d),e&&(f.ids[a]=e),f.values[a]=b},pushId:function(a,b,c){"BlockParam"===a?this.pushStackLiteral("blockParams["+b[0]+"].path["+b[1]+"]"+(c?" + "+JSON.stringify("."+c):"")):"PathExpression"===a?this.pushString(b):"SubExpression"===a?this.pushStackLiteral("true"):this.pushStackLiteral("null")},compiler:e,compileChildren:function(a,b){for(var c=a.children,d=void 0,e=void 0,f=0,g=c.length;f<g;f++){d=c[f],e=new this.compiler;var h=this.matchExistingProgram(d);if(null==h){this.context.programs.push("");var i=this.context.programs.length;d.index=i,d.name="program"+i,this.context.programs[i]=e.compile(d,b,this.context,!this.precompile),this.context.decorators[i]=e.decorators,this.context.environments[i]=d,this.useDepths=this.useDepths||e.useDepths,this.useBlockParams=this.useBlockParams||e.useBlockParams,d.useDepths=this.useDepths,d.useBlockParams=this.useBlockParams}else d.index=h.index,d.name="program"+h.index,this.useDepths=this.useDepths||h.useDepths,this.useBlockParams=this.useBlockParams||h.useBlockParams}},matchExistingProgram:function(a){for(var b=0,c=this.context.environments.length;b<c;b++){var d=this.context.environments[b];if(d&&d.equals(a))return d}},programExpression:function(a){var b=this.environment.children[a],c=[b.index,"data",b.blockParams];return(this.useBlockParams||this.useDepths)&&c.push("blockParams"),this.useDepths&&c.push("depths"),"container.program("+c.join(", ")+")"},useRegister:function(a){this.registers[a]||(this.registers[a]=!0,this.registers.list.push(a))},push:function(a){return a instanceof d||(a=this.source.wrap(a)),this.inlineStack.push(a),a},pushStackLiteral:function(a){this.push(new d(a))},pushSource:function(a){this.pendingContent&&(this.source.push(this.appendToBuffer(this.source.quotedString(this.pendingContent),this.pendingLocation)),this.pendingContent=void 0),a&&this.source.push(a)},replaceStack:function(a){var b=["("],c=void 0,e=void 0,f=void 0;if(!this.isInline())throw new k["default"]("replaceStack on non-inline");var g=this.popStack(!0);if(g instanceof d)c=[g.value],b=["(",c],f=!0;else{e=!0;var h=this.incrStack();b=["((",this.push(h)," = ",g,")"],c=this.topStack()}var i=a.call(this,c);f||this.popStack(),e&&this.stackSlot--,this.push(b.concat(i,")"))},incrStack:function(){return this.stackSlot++,this.stackSlot>this.stackVars.length&&this.stackVars.push("stack"+this.stackSlot),this.topStackName()},topStackName:function(){return"stack"+this.stackSlot},flushInline:function(){var a=this.inlineStack;this.inlineStack=[];for(var b=0,c=a.length;b<c;b++){var e=a[b];if(e instanceof d)this.compileStack.push(e);else{var f=this.incrStack();this.pushSource([f," = ",e,";"]),this.compileStack.push(f)}}},isInline:function(){return this.inlineStack.length},popStack:function(a){var b=this.isInline(),c=(b?this.inlineStack:this.compileStack).pop();if(!a&&c instanceof d)return c.value;if(!b){if(!this.stackSlot)throw new k["default"]("Invalid stack pop");this.stackSlot--}return c},topStack:function(){var a=this.isInline()?this.inlineStack:this.compileStack,b=a[a.length-1];return b instanceof d?b.value:b},contextName:function(a){return this.useDepths&&a?"depths["+a+"]":"depth"+a},quotedString:function(a){return this.source.quotedString(a)},objectLiteral:function(a){return this.source.objectLiteral(a)},aliasable:function(a){var b=this.aliases[a];return b?(b.referenceCount++,b):(b=this.aliases[a]=this.source.wrap(a),b.aliasable=!0,b.referenceCount=1,b)},setupHelper:function(a,b,c){var d=[],e=this.setupHelperArgs(b,a,d,c),f=this.nameLookup("helpers",b,"helper"),g=this.aliasable(this.contextName(0)+" != null ? "+this.contextName(0)+" : (container.nullContext || {})");return{params:d,paramsInit:e,name:f,callParams:[g].concat(d)}},setupParams:function(a,b,c){var d={},e=[],f=[],g=[],h=!c,i=void 0;h&&(c=[]),d.name=this.quotedString(a),d.hash=this.popStack(),this.trackIds&&(d.hashIds=this.popStack()),this.stringParams&&(d.hashTypes=this.popStack(),d.hashContexts=this.popStack());var j=this.popStack(),k=this.popStack();(k||j)&&(d.fn=k||"container.noop",d.inverse=j||"container.noop");for(var l=b;l--;)i=this.popStack(),c[l]=i,this.trackIds&&(g[l]=this.popStack()),this.stringParams&&(f[l]=this.popStack(),e[l]=this.popStack());return h&&(d.args=this.source.generateArray(c)),this.trackIds&&(d.ids=this.source.generateArray(g)),this.stringParams&&(d.types=this.source.generateArray(f),d.contexts=this.source.generateArray(e)),this.options.data&&(d.data="data"),this.useBlockParams&&(d.blockParams="blockParams"),d},setupHelperArgs:function(a,b,c,d){var e=this.setupParams(a,b,c);return e.loc=JSON.stringify(this.source.currentLocation),e=this.objectLiteral(e),d?(this.useRegister("options"),c.push("options"),["options=",e]):c?(c.push(e),""):e}},function(){for(var a="break else new var case finally return void catch for switch while continue function this with default if throw delete in try do instanceof typeof abstract enum int short boolean export interface static byte extends long super char final native synchronized class float package throws const goto private transient debugger implements protected volatile double import public let yield await null true false".split(" "),b=e.RESERVED_WORDS={},c=0,d=a.length;c<d;c++)b[a[c]]=!0}(),e.isValidJavaScriptVariableName=function(a){return!e.RESERVED_WORDS[a]&&/^[a-zA-Z_$][0-9a-zA-Z_$]*$/.test(a)},b["default"]=e,a.exports=b["default"]},function(a,b,c){"use strict";function d(a,b,c){if(g.isArray(a)){for(var d=[],e=0,f=a.length;e<f;e++)d.push(b.wrap(a[e],c));return d}return"boolean"==typeof a||"number"==typeof a?a+"":a}function e(a){this.srcFile=a,this.source=[]}var f=c(13)["default"];b.__esModule=!0;var g=c(5),h=void 0;try{}catch(i){}h||(h=function(a,b,c,d){this.src="",d&&this.add(d)},h.prototype={add:function(a){g.isArray(a)&&(a=a.join("")),this.src+=a},prepend:function(a){g.isArray(a)&&(a=a.join("")),this.src=a+this.src},toStringWithSourceMap:function(){return{code:this.toString()}},toString:function(){return this.src}}),e.prototype={isEmpty:function(){return!this.source.length},prepend:function(a,b){this.source.unshift(this.wrap(a,b))},push:function(a,b){this.source.push(this.wrap(a,b))},merge:function(){var a=this.empty();return this.each(function(b){a.add(["  ",b,"\n"])}),a},each:function(a){for(var b=0,c=this.source.length;b<c;b++)a(this.source[b])},empty:function(){var a=this.currentLocation||{start:{}};return new h(a.start.line,a.start.column,this.srcFile)},wrap:function(a){var b=arguments.length<=1||void 0===arguments[1]?this.currentLocation||{start:{}}:arguments[1];return a instanceof h?a:(a=d(a,this,b),new h(b.start.line,b.start.column,this.srcFile,a))},functionCall:function(a,b,c){return c=this.generateList(c),this.wrap([a,b?"."+b+"(":"(",c,")"])},quotedString:function(a){return'"'+(a+"").replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029")+'"'},objectLiteral:function(a){var b=this,c=[];f(a).forEach(function(e){var f=d(a[e],b);"undefined"!==f&&c.push([b.quotedString(e),":",f])});var e=this.generateList(c);return e.prepend("{"),e.add("}"),e},generateList:function(a){for(var b=this.empty(),c=0,e=a.length;c<e;c++)c&&b.add(","),b.add(d(a[c],this));return b},generateArray:function(a){var b=this.generateList(a);return b.prepend("["),b.add("]"),b}},b["default"]=e,a.exports=b["default"]}])});
/*! jquery.cookie v1.4.1 | MIT */
!function(a){"function"==typeof define&&define.amd?define(["jquery"],a):a("object"==typeof exports?require("jquery"):jQuery)}(function(a){function b(a){return h.raw?a:encodeURIComponent(a)}function c(a){return h.raw?a:decodeURIComponent(a)}function d(a){return b(h.json?JSON.stringify(a):String(a))}function e(a){0===a.indexOf('"')&&(a=a.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\"));try{return a=decodeURIComponent(a.replace(g," ")),h.json?JSON.parse(a):a}catch(b){}}function f(b,c){var d=h.raw?b:e(b);return a.isFunction(c)?c(d):d}var g=/\+/g,h=a.cookie=function(e,g,i){if(void 0!==g&&!a.isFunction(g)){if(i=a.extend({},h.defaults,i),"number"==typeof i.expires){var j=i.expires,k=i.expires=new Date;k.setTime(+k+864e5*j)}return document.cookie=[b(e),"=",d(g),i.expires?"; expires="+i.expires.toUTCString():"",i.path?"; path="+i.path:"",i.domain?"; domain="+i.domain:"",i.secure?"; secure":""].join("")}for(var l=e?void 0:{},m=document.cookie?document.cookie.split("; "):[],n=0,o=m.length;o>n;n++){var p=m[n].split("="),q=c(p.shift()),r=p.join("=");if(e&&e===q){l=f(r,g);break}e||void 0===(r=f(r))||(l[q]=r)}return l};h.defaults={},a.removeCookie=function(b,c){return void 0===a.cookie(b)?!1:(a.cookie(b,"",a.extend({},c,{expires:-1})),!a.cookie(b))}});
/*
 * jQuery idleTimer plugin
 * version 0.8.092209
 * by Paul Irish. 
 *   http://github.com/paulirish/yui-misc/tree/
 * MIT license
 
 * adapted from YUI idle timer by nzakas:
 *   http://github.com/nzakas/yui-misc/
 
 
 * Copyright (c) 2009 Nicholas C. Zakas
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */

(function($){

$.idleTimer = function f(newTimeout){

    //$.idleTimer.tId = -1     //timeout ID

    var idle    = false,        //indicates if the user is idle
        enabled = true,        //indicates if the idle timer is enabled
        timeout = 30000,        //the amount of time (ms) before the user is considered idle
        events  = 'click DOMMouseScroll mousewheel', // activity is one of these events
        //mousemove keydown DOMMouseScroll mousewheel mousedown
      //f.olddate = undefined, // olddate used for getElapsedTime. stored on the function
        
    /* (intentionally not documented)
     * Toggles the idle state and fires an appropriate event.
     * @return {void}
     */
    toggleIdleState = function(){
    
        //toggle the state
        idle = !idle;
        
        // reset timeout counter
        f.olddate = +new Date;
        
        //fire appropriate event
        $(document).trigger(  $.data(document,'idleTimer', idle ? "idle" : "active" )  + '.idleTimer');            
    },

    /**
     * Stops the idle timer. This removes appropriate event handlers
     * and cancels any pending timeouts.
     * @return {void}
     * @method stop
     * @static
     */         
    stop = function(){
    
        //set to disabled
        enabled = false;
        
        //clear any pending timeouts
        clearTimeout($.idleTimer.tId);
        
        //detach the event handlers
        $(document).unbind('.idleTimer');
    },
    
    
    /* (intentionally not documented)
     * Handles a user event indicating that the user isn't idle.
     * @param {Event} event A DOM2-normalized event object.
     * @return {void}
     */
    handleUserEvent = function(){
    
        //clear any existing timeout
        clearTimeout($.idleTimer.tId);
        
        
        
        //if the idle timer is enabled
        if (enabled){
        
          
            //if it's idle, that means the user is no longer idle
            if (idle){
                toggleIdleState();           
            } 
        
            //set a new timeout
            $.idleTimer.tId = setTimeout(toggleIdleState, timeout);
            
        }    
     };
    
      
    /**
     * Starts the idle timer. This adds appropriate event handlers
     * and starts the first timeout.
     * @param {int} newTimeout (Optional) A new value for the timeout period in ms.
     * @return {void}
     * @method $.idleTimer
     * @static
     */ 
    
    
    f.olddate = f.olddate || +new Date;
    
    //assign a new timeout if necessary
    if (typeof newTimeout == "number"){
        timeout = newTimeout;
    } else if (newTimeout === 'destroy') {
        stop();
        return this;  
    } else if (newTimeout === 'getElapsedTime'){
        return (+new Date) - f.olddate;
    }
    
    //assign appropriate event handlers
    $(document).bind($.trim((events+' ').split(' ').join('.idleTimer ')),handleUserEvent);
    
    
    //set a timeout to toggle state
    $.idleTimer.tId = setTimeout(toggleIdleState, timeout);
    
    // assume the user is active for the first x seconds.
    //  $.data(document,'idleTimer',"active");
    
}; // end of $.idleTimer()

    

})(jQuery);

/*
 * jQuery Idle Timeout 1.2
 * Copyright (c) 2011 Eric Hynds
 *
 * http://www.erichynds.com/jquery/a-new-and-improved-jquery-idle-timeout-plugin/
 *
 * Depends:
 *  - jQuery 1.4.2+
 *  - jQuery Idle Timer (by Paul Irish, http://paulirish.com/2009/jquery-idletimer-plugin/)
 *
 * Dual licensed under the MIT and GPL licenses:
 *   http://www.opensource.org/licenses/mit-license.php
 *   http://www.gnu.org/licenses/gpl.html
 *
*/

(function($, win){
	
	var idleTimeout = {
		init: function( element, resume, options ){
			var self = this, elem;

			this.warning = elem = $(element);
			this.resume = $(resume);
			this.options = options;
			this.countdownOpen = false;
			this.failedRequests = options.failedRequests;
			this._startTimer();
			
			// expose obj to data cache so peeps can call internal methods
			$.data( elem[0], 'idletimeout', this );
			
			// start the idle timer
			$.idleTimer(options.idleAfter * 1000);
			
			// once the user becomes idle
			$(document).bind("idle.idleTimer", function(){
				//Call attention by scrolling the window to the top
				scroll(0,0);
				
				// if the user is idle and a countdown isn't already running
				if( $.data(document, 'idleTimer') === 'idle' && !self.countdownOpen ){
					self._stopTimer();
					self.countdownOpen = true;
					self._idle();
				}
			});
			
			// bind continue link
			this.resume.bind("click", function(e){
				e.preventDefault();
				
				win.clearInterval(self.countdown); // stop the countdown
				self.countdownOpen = false; // stop countdown
				self._startTimer(); // start up the timer again
				self._keepAlive( false ); // ping server
				options.onResume.call( self.warning ); // call the resume callback
			});
		},
		
		_idle: function(){
			var self = this,
				options = this.options,
				warning = this.warning[0],
				counter = options.warningLength;
				
			// fire the onIdle function
			options.onIdle.call(warning);
			
			// set inital value in the countdown placeholder
			options.onCountdown.call(warning, counter);
			
			// create a timer that runs every second
			this.countdown = win.setInterval(function(){
				if(--counter === 0){
					window.clearInterval(self.countdown);
					options.onTimeout.call(warning);
				} else {
					options.onCountdown.call(warning, counter);
				}
			}, 1000);
		},
		
		_startTimer: function(){
			var self = this;

			this.timer = win.setTimeout(function(){
				self._keepAlive();
			}, this.options.pollingInterval * 1000);
		},
		
		_stopTimer: function(){
			// reset the failed requests counter
			this.failedRequests = this.options.failedRequests;
			win.clearTimeout(this.timer);
		},
		
		_keepAlive: function( recurse ){
			var self = this,
				options = this.options;
				
			// assume a startTimer/keepAlive loop unless told otherwise
			if( typeof recurse === "undefined" ){
				recurse = true;
			}
			
			// if too many requests failed, abort
			if( !this.failedRequests ){
				this._stopTimer();
				options.onAbort.call( this.warning[0] );
				return;
			}
			
			$.ajax({
				timeout: options.AJAXTimeout,
				url: options.keepAliveURL,
				error: function(){
					self.failedRequests--;
				},
				success: function(response){
					if($.trim(response) !== options.serverResponseEquals){
						self.failedRequests--;
					}
				},
				complete: function(){
					if( recurse ){
						self._startTimer();
					}
				}
			});
		}
	};
	
	// expose
	$.idleTimeout = function(element, resume, options){
		idleTimeout.init( element, resume, $.extend($.idleTimeout.options, options) );
		return this;
	};
	
	// options
	$.idleTimeout.options = {
		// number of seconds after user is idle to show the warning
		warningLength: 60,
		
		// url to call to keep the session alive while the user is active
		keepAliveURL: "",
		
		// the response from keepAliveURL must equal this text:
		serverResponseEquals: "OK",
		
		// user is considered idle after this many seconds.  10 minutes default
		idleAfter: 600,
		
		// a polling request will be sent to the server every X seconds
		pollingInterval: 60,
		
		// number of failed polling requests until we abort this script
		failedRequests: 5,
		
		// the $.ajax timeout in MILLISECONDS!
		AJAXTimeout: 30000,
		
		/*
			Callbacks
			"this" refers to the element found by the first selector passed to $.idleTimeout.
		*/
		// callback to fire when the session times out
		onTimeout: $.noop,
		
		// fires when the user becomes idle
		onIdle: $.noop,
		
		// fires during each second of warningLength
		onCountdown: $.noop,
		
		// fires when the user resumes the session
		onResume: $.noop,
		
		// callback to fire when the script is aborted due to too many failed requests
		onAbort: $.noop
	};
	
})(jQuery, window);

/*!
 * imagesLoaded PACKAGED v3.1.8
 * JavaScript is all like "You images are done yet or what?"
 * MIT License
 */

(function(){function e(){}function t(e,t){for(var n=e.length;n--;)if(e[n].listener===t)return n;return-1}function n(e){return function(){return this[e].apply(this,arguments)}}var i=e.prototype,r=this,o=r.EventEmitter;i.getListeners=function(e){var t,n,i=this._getEvents();if("object"==typeof e){t={};for(n in i)i.hasOwnProperty(n)&&e.test(n)&&(t[n]=i[n])}else t=i[e]||(i[e]=[]);return t},i.flattenListeners=function(e){var t,n=[];for(t=0;e.length>t;t+=1)n.push(e[t].listener);return n},i.getListenersAsObject=function(e){var t,n=this.getListeners(e);return n instanceof Array&&(t={},t[e]=n),t||n},i.addListener=function(e,n){var i,r=this.getListenersAsObject(e),o="object"==typeof n;for(i in r)r.hasOwnProperty(i)&&-1===t(r[i],n)&&r[i].push(o?n:{listener:n,once:!1});return this},i.on=n("addListener"),i.addOnceListener=function(e,t){return this.addListener(e,{listener:t,once:!0})},i.once=n("addOnceListener"),i.defineEvent=function(e){return this.getListeners(e),this},i.defineEvents=function(e){for(var t=0;e.length>t;t+=1)this.defineEvent(e[t]);return this},i.removeListener=function(e,n){var i,r,o=this.getListenersAsObject(e);for(r in o)o.hasOwnProperty(r)&&(i=t(o[r],n),-1!==i&&o[r].splice(i,1));return this},i.off=n("removeListener"),i.addListeners=function(e,t){return this.manipulateListeners(!1,e,t)},i.removeListeners=function(e,t){return this.manipulateListeners(!0,e,t)},i.manipulateListeners=function(e,t,n){var i,r,o=e?this.removeListener:this.addListener,s=e?this.removeListeners:this.addListeners;if("object"!=typeof t||t instanceof RegExp)for(i=n.length;i--;)o.call(this,t,n[i]);else for(i in t)t.hasOwnProperty(i)&&(r=t[i])&&("function"==typeof r?o.call(this,i,r):s.call(this,i,r));return this},i.removeEvent=function(e){var t,n=typeof e,i=this._getEvents();if("string"===n)delete i[e];else if("object"===n)for(t in i)i.hasOwnProperty(t)&&e.test(t)&&delete i[t];else delete this._events;return this},i.removeAllListeners=n("removeEvent"),i.emitEvent=function(e,t){var n,i,r,o,s=this.getListenersAsObject(e);for(r in s)if(s.hasOwnProperty(r))for(i=s[r].length;i--;)n=s[r][i],n.once===!0&&this.removeListener(e,n.listener),o=n.listener.apply(this,t||[]),o===this._getOnceReturnValue()&&this.removeListener(e,n.listener);return this},i.trigger=n("emitEvent"),i.emit=function(e){var t=Array.prototype.slice.call(arguments,1);return this.emitEvent(e,t)},i.setOnceReturnValue=function(e){return this._onceReturnValue=e,this},i._getOnceReturnValue=function(){return this.hasOwnProperty("_onceReturnValue")?this._onceReturnValue:!0},i._getEvents=function(){return this._events||(this._events={})},e.noConflict=function(){return r.EventEmitter=o,e},"function"==typeof define&&define.amd?define("eventEmitter/EventEmitter",[],function(){return e}):"object"==typeof module&&module.exports?module.exports=e:this.EventEmitter=e}).call(this),function(e){function t(t){var n=e.event;return n.target=n.target||n.srcElement||t,n}var n=document.documentElement,i=function(){};n.addEventListener?i=function(e,t,n){e.addEventListener(t,n,!1)}:n.attachEvent&&(i=function(e,n,i){e[n+i]=i.handleEvent?function(){var n=t(e);i.handleEvent.call(i,n)}:function(){var n=t(e);i.call(e,n)},e.attachEvent("on"+n,e[n+i])});var r=function(){};n.removeEventListener?r=function(e,t,n){e.removeEventListener(t,n,!1)}:n.detachEvent&&(r=function(e,t,n){e.detachEvent("on"+t,e[t+n]);try{delete e[t+n]}catch(i){e[t+n]=void 0}});var o={bind:i,unbind:r};"function"==typeof define&&define.amd?define("eventie/eventie",o):e.eventie=o}(this),function(e,t){"function"==typeof define&&define.amd?define(["eventEmitter/EventEmitter","eventie/eventie"],function(n,i){return t(e,n,i)}):"object"==typeof exports?module.exports=t(e,require("wolfy87-eventemitter"),require("eventie")):e.imagesLoaded=t(e,e.EventEmitter,e.eventie)}(window,function(e,t,n){function i(e,t){for(var n in t)e[n]=t[n];return e}function r(e){return"[object Array]"===d.call(e)}function o(e){var t=[];if(r(e))t=e;else if("number"==typeof e.length)for(var n=0,i=e.length;i>n;n++)t.push(e[n]);else t.push(e);return t}function s(e,t,n){if(!(this instanceof s))return new s(e,t);"string"==typeof e&&(e=document.querySelectorAll(e)),this.elements=o(e),this.options=i({},this.options),"function"==typeof t?n=t:i(this.options,t),n&&this.on("always",n),this.getImages(),a&&(this.jqDeferred=new a.Deferred);var r=this;setTimeout(function(){r.check()})}function f(e){this.img=e}function c(e){this.src=e,v[e]=this}var a=e.jQuery,u=e.console,h=u!==void 0,d=Object.prototype.toString;s.prototype=new t,s.prototype.options={},s.prototype.getImages=function(){this.images=[];for(var e=0,t=this.elements.length;t>e;e++){var n=this.elements[e];"IMG"===n.nodeName&&this.addImage(n);var i=n.nodeType;if(i&&(1===i||9===i||11===i))for(var r=n.querySelectorAll("img"),o=0,s=r.length;s>o;o++){var f=r[o];this.addImage(f)}}},s.prototype.addImage=function(e){var t=new f(e);this.images.push(t)},s.prototype.check=function(){function e(e,r){return t.options.debug&&h&&u.log("confirm",e,r),t.progress(e),n++,n===i&&t.complete(),!0}var t=this,n=0,i=this.images.length;if(this.hasAnyBroken=!1,!i)return this.complete(),void 0;for(var r=0;i>r;r++){var o=this.images[r];o.on("confirm",e),o.check()}},s.prototype.progress=function(e){this.hasAnyBroken=this.hasAnyBroken||!e.isLoaded;var t=this;setTimeout(function(){t.emit("progress",t,e),t.jqDeferred&&t.jqDeferred.notify&&t.jqDeferred.notify(t,e)})},s.prototype.complete=function(){var e=this.hasAnyBroken?"fail":"done";this.isComplete=!0;var t=this;setTimeout(function(){if(t.emit(e,t),t.emit("always",t),t.jqDeferred){var n=t.hasAnyBroken?"reject":"resolve";t.jqDeferred[n](t)}})},a&&(a.fn.imagesLoaded=function(e,t){var n=new s(this,e,t);return n.jqDeferred.promise(a(this))}),f.prototype=new t,f.prototype.check=function(){var e=v[this.img.src]||new c(this.img.src);if(e.isConfirmed)return this.confirm(e.isLoaded,"cached was confirmed"),void 0;if(this.img.complete&&void 0!==this.img.naturalWidth)return this.confirm(0!==this.img.naturalWidth,"naturalWidth"),void 0;var t=this;e.on("confirm",function(e,n){return t.confirm(e.isLoaded,n),!0}),e.check()},f.prototype.confirm=function(e,t){this.isLoaded=e,this.emit("confirm",this,t)};var v={};return c.prototype=new t,c.prototype.check=function(){if(!this.isChecked){var e=new Image;n.bind(e,"load",this),n.bind(e,"error",this),e.src=this.src,this.isChecked=!0}},c.prototype.handleEvent=function(e){var t="on"+e.type;this[t]&&this[t](e)},c.prototype.onload=function(e){this.confirm(!0,"onload"),this.unbindProxyEvents(e)},c.prototype.onerror=function(e){this.confirm(!1,"onerror"),this.unbindProxyEvents(e)},c.prototype.confirm=function(e,t){this.isConfirmed=!0,this.isLoaded=e,this.emit("confirm",this,t)},c.prototype.unbindProxyEvents=function(e){n.unbind(e.target,"load",this),n.unbind(e.target,"error",this)},s});
/*! jQuery sandbox - http://api.jquery.com/jQuery.noConflict/ */
/*
 * Commented so that same jquery be used in UHF as well,
 * Refer /static/uhf/vendor/js-only/js/jquery_noConflict.js
 */
/*jQuery.noConflict(true);*/

/***********************************************************************************
* Main IHG Page Object - Sole Global var - Singleton Instance - IIFE.
************************************************************************************
* Pattern: SLIM - Single Library Instance Module.
* ( as in: Please keep your code as sparse as possible, while still readable. :)
************************************************************************************/

var IHG_Page = (function ($) {

	"use strict"; /*(ES5 - jslint.com & jshint.com :)*/
	/*jslint vars: true, nomen: true, maxerr: 50, indent: 4 */
	/*exported GLOBAL_IHG_PAGE*/
	/*global window */

	var _private = { /*Private Closure, changeable only via _public at runtime...*/

		/* private vars (private vars cannot access public vars inside self...)*/
		version: "2.0.0",

		/* private functions*/
		setVersion: function (num) {
			_private.version = num;
		},

		/* logging support...*/
		_consoleLog: (window.console && window.console.log && window.console.log.bind) ? window.console.log.bind(window.console) : function () {},
		/* TODO: Change to false brefore Prod */
		debug: (window.location.search.includes('?debugMode') == true || window.location.search.includes('&debugMode') == true) ? true : false
		/*		debug: false -- Toggle to 'true' for debugging purposes... type IHG_Page.toggleLog(); in console.*/
	};

	var _public  = { /* Shared access, changeable at runtime...*/

		/* public vars*/
		desc: "IHG Page",
		legal: "Copyright \u00A92014 IHG\u00AE - InterContinental Hotels Group, PLC",
		readyState: false,

		/* public methods*/
		updateReadyState: null,

		/* public namespaces*/
		Content: {},
		Data: {},
		Header: {},
		Footer: {},
		Wallet: {},
		Util: {},

		onStartUp: {},

		/* Read-only version number.*/
		getVersion: function () {
			return _private.version;
		},

		/* Managed Console Debug Output.*/
		/* Usage: IHG_Page.consoleLog('msg') === [safe] console.log('msg')*/
		consoleLog: (_private.debug) ? _private._consoleLog : function () {},

		/* Logging for PROD errors ONLY! - Always attempt to log/display to console, if avail.*/
		consoleLog_PROD: _private._consoleLog,

		/* Turn DEV logging on/off... (No effect on PROD logging)*/
		toggleLog: function () {
			_private.debug = !_private.debug;
			_public.consoleLog = (_private.debug) ? _private._consoleLog : function () {};
			return "Logging is now "+(_private.debug ? "ON" : "OFF");
		},
		isLogging: function () {
			return "Logging is currently "+(_private.debug ? "ON" : "OFF");
		},
		getDebugState: function(){
			return _private.debug;
		}
	};

	/*
	Main init IIFE for doing anything that needs to be done BEFORE the document is ready.
	Note: Any code in this module will 'slow down' page rendering...
	Please keep this as small as possible and do not reference any DOM objects in here!
	*/
	_public.onStartUp = (function () {

		populatePageData();

	}());

	function getParameterByName(name) {
		name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
		var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
			results = regex.exec(location.search);
		return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
	}

	function populatePageData() {
		var langDir = $("#uhf_headerWrapper").attr("dir") || "ltr";

		_public.Data = {
			akamaiCountryCode : getParameterByName('akamaiCountryCode') || $.cookie("akamaiCountryCode") || "us",
			akamaiRegionCode : getParameterByName('akamaiRegionCode') || $.cookie("akamaiRegionCode") || "ga",
			pmid : getParameterByName('_PMID') || getParameterByName("icdv") || getParameterByName("_IATAno") ||  $.cookie("beFree_cookie") || "",
			brand : $("#UHF_brand").val() || "6c",
			country : $("#UHF_country").val() || "us",
			language : $("#UHF_language").val() || "en",
			direction : (langDir.toLowerCase() === "rtl") ? "rightToLeft" : "leftToRight",
			akamaiCountry : getParameterByName('akamaiCountryCode') || $.cookie("akamaiCountryCode"),
			defaultCountry: "us",
			defaultLanguage: "en",
			locale: $('#locale').val() || ($("#UHF_language").val() && $("#UHF_country").val() ? $("#UHF_language").val() + '_' + $("#UHF_country").val().toUpperCase() : 'en_US'),
			smartlingLocales: { 'ae/ar': 'ar','de/de': 'de-DE','gb/en': 'en-GB','us/es': 'es','fr/fr': 'fr-FR','id/in': 'id-ID','it/it': 'it-IT','jp/ja': 'ja-JP','kr/ko': 'ko-KR','nl/nl': 'nl-NL','pt/pt': 'pt-BR','ru/ru': 'ru-RU','th/th': 'th-TH','tr/tr': 'tr-TR','cn/zh': 'zh-CN','tw/zh': 'zh-TW'}
		};
	}

	_public.updateReadyState = function () {
		_public.readyState = true;
		_public.consoleLog('uhfIsReady: custom event triggering...');
		$("body").trigger("uhfIsReady");
	};

	return _public;
}(uhf_jQuery));


/* Alias as GLOBAL_IHG_PAGE to protect namespace... */
var GLOBAL_IHG_PAGE = IHG_Page;

//Logic to identify the domain and the environment to make gs-json calls.
var GSJSON_ENDPOINT = "https://" + location.hostname + "/gs-json/";
var PROD_APIGEE_ENDPOINT = "https://apis.ihg.com/";
var PROD_APIGEE_APIKEY_VALUE = "hsL8GAAz7drdIbEjBCejdA1Ud2MVhxoo";
var APIGEE_ENDPOINT = PROD_APIGEE_ENDPOINT;
var APIGEE_APIKEY_VALUE = PROD_APIGEE_APIKEY_VALUE;
var DEV_APIGEE_ENDPOINT = "https://dev-apis.ihg.com/channels/direct/";
var DEV_APIGEE_APIKEY_VALUE = "pYPZGcNjJwn9YUA8tGOdFwoWjNyJHKJg";
var VA_ENDPOINT = "https://ihg2.creativevirtual15.com/"; //VA 2.0 PROD ENDPOINT
var ENV = "";
var SSO_TOKEN_NAME = 'X-IHG-SSO-TOKEN';

var env=location.hostname.split('.');

function assignConstants (localParam) {

    // list of env functions which return their constant values;
    this.qap = function(cb) {
        GSJSON_ENDPOINT = "https://int-api.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://int-api.ihg.com/";
        APIGEE_APIKEY_VALUE = "Az7F28mBx20mgFDY8pUa6A9LAXsQykJg";
        VA_ENDPOINT = "https://cvihgdev1.creativevirtual15.com/";
        ENV = "qap.";
        if(cb) {
            cb();
        }
    };
    this.int = function () {
        GSJSON_ENDPOINT = "https://int-api.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://int-api.ihg.com/";
        APIGEE_APIKEY_VALUE = "Az7F28mBx20mgFDY8pUa6A9LAXsQykJg";
        VA_ENDPOINT = "https://cvihgdev1.creativevirtual15.com/";
        ENV = "qap.";
    };
    this.dev01 = function() {
        GSJSON_ENDPOINT = "https://int-api.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://int-api.ihg.com/";
        APIGEE_APIKEY_VALUE = "Az7F28mBx20mgFDY8pUa6A9LAXsQykJg";
        VA_ENDPOINT = "https://cvihgdev1.creativevirtual15.com/";
        ENV = "staging.";
    };
    this.staging  = function(cb) {
        GSJSON_ENDPOINT = "https://staging-api.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://staging-api.ihg.com/";
        APIGEE_APIKEY_VALUE = "ExHdgbPJYjeOrbo2pf7ioo4VtJycYbbD";
        VA_ENDPOINT = "https://cvihgdev3.creativevirtual16.com/";
        ENV = "staging.";
        if(cb) {
            cb();
        }
    };
    this.staging01 = function(){
        GSJSON_ENDPOINT = "https://staging-api.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://staging-api.ihg.com/";
        APIGEE_APIKEY_VALUE = "ExHdgbPJYjeOrbo2pf7ioo4VtJycYbbD";
        VA_ENDPOINT = "https://cvihgdev3.creativevirtual16.com/";
        ENV = "staging.";
    };
    this.perftest = function() {
        GSJSON_ENDPOINT = "https://perf-apis.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://perf-apis.ihg.com/";
        APIGEE_APIKEY_VALUE = "OVJjMMAjIXXDqKTViFKkyJCLqJD61pB5";
        VA_ENDPOINT = "https://cvihgdev3.creativevirtual16.com/";
        ENV = "staging.";
    };
    this.perf = function() {
        GSJSON_ENDPOINT = "https://perf-apis.ihg.com/channels/gs-json/v1/";
        APIGEE_ENDPOINT = "https://perf-apis.ihg.com/";
        APIGEE_APIKEY_VALUE = "OVJjMMAjIXXDqKTViFKkyJCLqJD61pB5";
        VA_ENDPOINT = "https://cvihgdev3.creativevirtual16.com/";
        ENV = "staging.";
    };
    try {
        this[localParam]();
    } catch (errors) {
        console.warn("This Env: " + localParam + " is not accounted to set endpoint URLs. Assignment has been skipped. Be sure to assign if necessary.");
        return;
    }
}

if(env[0]){
	assignConstants(env[0]);
}

if (window.location.host.indexOf(".com.cn") >= 0){
    GSJSON_ENDPOINT = GSJSON_ENDPOINT.replace(".com/", ".com.cn/");
    APIGEE_ENDPOINT = APIGEE_ENDPOINT.replace(".com/", ".com.cn/");
}

var APIGEE_ENDPOINT_MEMBER_STATUS =	APIGEE_ENDPOINT + "members/v2/status";
var APIGEE_ENDPOINT_MEMBER_PROFILE_2 = APIGEE_ENDPOINT + "members/v2/profiles/me?fieldset=travelProfiles";
var APIGEE_ENDPOINT_CONSENT = APIGEE_ENDPOINT + "members/v2/profiles/me/consents";

// selenium scripts set sessionStorage regardless of environment
if (sessionStorage.getItem("selenium") == "true") {
    APIGEE_ENDPOINT_MEMBER_STATUS = "https://ihg.mocklab.io/members/v2/status";
    APIGEE_ENDPOINT_MEMBER_PROFILE_2 = "https://ihg.mocklab.io/members/v2/profiles/me";
    APIGEE_ENDPOINT_CONSENT = "https://ihg.mocklab.io/members/v2/profiles/me/consents";
}

var APIGEE_ENDPOINT_CREATE_PIN = APIGEE_ENDPOINT + "members/v1/pin";
var APIGEE_ENDPOINT_CREATE_EMAIL = APIGEE_ENDPOINT + "members/v1/profiles/me/emails";
var APIGEE_ENDPOINT_LOGIN = APIGEE_ENDPOINT + "members/v1/login";
var APIGEE_ENDPOINT_LOGIN_V3 = APIGEE_ENDPOINT + "members/v3/login";
var APIGEE_ENDPOINT_WEATHER = APIGEE_ENDPOINT + "weather/v1/currentConditions/";
var APIGEE_ENDPOINT_SUGGESTION = APIGEE_ENDPOINT + "locations/v1/destinations";
var APIGEE_ENDPOINT_ADVANCED_SEARCH = APIGEE_ENDPOINT + "channels/direct/filterPreferences/v1/searchOptions";
var APIGEE_ENDPOINT_RESDIRECT_NUMBER = APIGEE_ENDPOINT + "cro/v1/callcenter";
var APIGEE_ENDPOINT_LOGOUT = APIGEE_ENDPOINT + "members/v1/logout";
var APIGEE_ENDPOINT_LOGOUT_V3 = APIGEE_ENDPOINT + "members/v3/logout";
var APIGEE_ENDPOINT_OFFERSANDRECOMMENDATIONS = APIGEE_ENDPOINT + "channels/direct/marketing/v1/channelOffers";
var APIGEE_ENDPOINT_OFFERS = APIGEE_ENDPOINT + "offers/v1";
var APIGEE_ENDPOINT_UPDATE_CONSENT = APIGEE_ENDPOINT + "members/v2/memberships/";
var APIGEE_HOTELDETAILS_ENDPOINT = APIGEE_ENDPOINT +'hotels/v3/profiles/{hotelcode}/details';
var APIGEE_MEDIA_ENDPOINT = APIGEE_ENDPOINT +'hotels/v3/profiles/{hotelcode}/media';
var APIGEE_ENDPOINT_MEMBER_PROFILE = APIGEE_ENDPOINT + "members/v1/profiles/me";
var APIGEE_ENDPOINT_MEMBER_PROFILE_3 = APIGEE_ENDPOINT + "members/v3/profiles/me";
var APIGEE_ENDPOINT_HOTEL_RESERVATIONS = APIGEE_ENDPOINT + "reservations/v2/hotels";
var APIGEE_ENDPOINT_HOTEL_PROFILE_DETAILS = APIGEE_ENDPOINT + "hotels/v3/profiles/{hotelMnemonic}/details";
var APIGEE_ENDPOINT_MEMBER_ACTIVITIES =	APIGEE_ENDPOINT + "members/v1/profiles/me/activities";
var APIGEE_ENDPOINT_TRAVEL_PROFILES = APIGEE_ENDPOINT + "members/v1/profiles/me/travelProfiles";
var APIGEE_ENDPOINT_TIER_LEVEL_THRESHOLDS = APIGEE_ENDPOINT + "members/v1/memberships/{membershipKey}/tierLevelThresholds?endYear={endYear}&startYear={startYear}";
var APIGEE_ENDPOINT_RENOVATION_FLAG = APIGEE_ENDPOINT + "hotels/v3/profiles/hotelCode/details?fieldset=renovationAlerts";
var APIGEE_ENDPOINT_REDIRECT = APIGEE_ENDPOINT + "channels/direct/redirect/v1/getRedirect";
var APIGEE_ENDPOINT_COUNTRIES = APIGEE_ENDPOINT + 'locations/v1/countries';
var APIGEE_ENDPOINT_SEND_DOWNLOAD_APP = APIGEE_ENDPOINT + 'communications/v1/sendDownloadApp';
var APIGEE_ENDPOINT_CAMPAIGNS_ELIGIBILITY = APIGEE_ENDPOINT + "campaigns/v1/campaign/%campaignCode%/eligibility?codeType=campaign_code";
var APIGEE_ENDPOINT_CAMPAIGNS_STATISTICS = APIGEE_ENDPOINT + "campaigns/v1/campaign/%campaignCode%/statistics?codeType=campaign_code";
var APIGEE_ENDPOINT_CAMPAIGNS_INFO = APIGEE_ENDPOINT + "campaigns/v1/campaign/%campaignCode%/info?codeType=campaign_code";
var APIGEE_ENDPOINT_CAMPAIGNS_REGISTRATION = APIGEE_ENDPOINT + "campaigns/v1/campaign/%promoCode%?codeType=promo_code";
var APIGEE_ENDPOINT_CAMPAIGNS_FULL_PARTICIPATION = APIGEE_ENDPOINT + "campaigns/v1/campaign/%campaignCode%?codeType=campaign_code&statistics=true";
var APIGEE_ENDPOINT_OFFER_TRACKING = APIGEE_ENDPOINT + "/members/cobrand/chase/v1/cards/offers/offerTrackingID/confirmation";
var APIGEE_ENDPOINT_CHASE_OFFERS = "/members/cobrand/chase/v1/cards/offers";
var APIGEE_ENDPOINT_GET_OFFERS = APIGEE_ENDPOINT + "marketing/v1/offers/pslots";
var APIGEE_ENDPOINT_WINDOWS = APIGEE_ENDPOINT + 'availability/v1/windows';
var VA_ENDPOINT_LIBRARY = VA_ENDPOINT + 'cv-va.js';
var VA_ENDPOINT_SETTINGS = VA_ENDPOINT + 'settings=' + GLOBAL_IHG_PAGE.Data.brand;
var APIGEE_ENDPOINT_FROM_QUERY = APIGEE_ENDPOINT + "channels/direct/redirect/v1/from-query";
var APIGEE_ENDPOINT_SWITCHES = APIGEE_ENDPOINT + "switches/v1/switches";
var APIGEE_ENDPOINT_PARTNER_CREDIT_CARDS = "/members/v2/programs/PC/members/me/partnerCreditCards";

/* UHF is an alias */
var UHF = (function ($) {
	var _public = {
		/* PULBIC VAR */
		isReady					: function(){
									return GLOBAL_IHG_PAGE.readyState;
								  },
		/* PUBLIC METHODS */
		showWallet 				: function(){
		                            IHG_Page.Header.openGigya()
								  },
		showCreatePin			: function(){
									//ToDo Check if this method is required
								},
		signInAndProceed 		: function(nextUrl){
									if (typeof nextUrl === "string"){
										GLOBAL_IHG_PAGE.Header.promptLogin(nextUrl);
									}
									else{
										GLOBAL_IHG_PAGE.Header.promptLogin();
									}
								},
		signInAndExecute 	    : function(callback){
									if (typeof callback === "function"){
										GLOBAL_IHG_PAGE.Header.promptLogin(callback);
									}
									else{
										GLOBAL_IHG_PAGE.Header.promptLogin();
									}
		},
		hideWallet				: function(){
		                                IHG_Page.Header.closeGigya(true)
								  },
		hideHeader				: function(){
									GLOBAL_IHG_PAGE.Header.hideHeader();
									},
		hideFooter				: function(){
									GLOBAL_IHG_PAGE.Header.hideFooter();
									},
        hideHeaderNavigationMenu: function(){
                                 GLOBAL_IHG_PAGE.Header.hideHeaderNavigationMenu();
                                    },
		disableCountryLanguage	: function(){
									GLOBAL_IHG_PAGE.Header.disableCountryLanguage();
								  },
		enableCountryLanguage	: function(){
									GLOBAL_IHG_PAGE.Header.enableCountryLanguage();
								  },
		signOutImplicit			: function(){
								  	GLOBAL_IHG_PAGE.Header.fnLogOut('true');
								  },
		signOutAnonymous		: function(){
								  	GLOBAL_IHG_PAGE.Header.fnLogOut('false');
								  },
		disableExitPaths		: function(){
								  	GLOBAL_IHG_PAGE.Header.disableBrandBarLink();
								  },
		showKoreanConsent		: function(){
									GLOBAL_IHG_PAGE.IHG.KoreanConsent.showAlways();
								  },
        disableSignInJoin		: function(){
									GLOBAL_IHG_PAGE.Header.disableSignInJoin();
								  },
        disableJoin				: function(){
									GLOBAL_IHG_PAGE.Header.disableJoin();
								  },
		openGigya				: function(){
							        GLOBAL_IHG_PAGE.Header.openGigya();
								  },
        closeGigya				: function(removeCallbackIfPresent){
									GLOBAL_IHG_PAGE.Header.closeGigya(removeCallbackIfPresent);
							      },
        localeGigya			    : {'us/en':'en', 'ae/ar': 'ar','de/de': 'de','gb/en': 'en','us/es': 'es','fr/fr': 'fr','id/in': 'en','it/it': 'it','jp/ja': 'ja','kr/ko': 'ko','nl/nl': 'nl','pt/pt': 'pt','ru/ru': 'ru','th/th': 'th','tr/tr': 'tr','cn/zh': 'zh-cn','tw/zh': 'zh-tw'
							      }

	};

	return _public;
}(uhf_jQuery));

/* End of ihg_page.js */

/********************************************
* IHG_Page.Util.Ajax - ajax.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Util = IHG_Page.Util || {};
	IHG_Page.Util.Ajax = (function ($, page, pgData) {

	"use strict"; /*(ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global*/

	var _private = {

		/* private vars*/
		internal: "ajax",
		codeSuccess: "SUCCESS", /* This value MUST match Java side for success...*/
		codeFailure: "FAILURE", /* This value MUST match Java side for failure...*/
		ajaxDefaults: {
			cache		: false,
			contentType	: 'application/json;charset=utf-8',
			data 		: {},
			timeout		: 30000,
			type 		: 'GET',
			dataType	: 'json',
			url 		: '',
			xhrFields   : {
				withCredentials: true
			}

		}, 

		/* private functions*/
		setInternal: function (name) {
			_private.internal = name;
		}
	};

	var _public  = {

		/* public vars*/

		/* public methods*/
		getServerJson: {}, /*Normal get json format data from server.*/
		postServerJson: {}, /*Normal server post data in json format.*/

		/* Compare values to const Java strings...*/
		isServerStatusOK: function (code) {
			return code === _private.codeSuccess;
		}
	};

	/************************************************* 
	 * Shared ajax server call for JSON data.
	 * _private.ajaxDefaults = {
			cache		: false,
			contentType	: 'application/json;charset=utf-8',
			data 		: {},
			timeOut		: _private.baseTimeOutInMillis,
			type 		: 'GET',
			dataType	: 'json',
			url 		: ''
	 * }
	 * options is merged into settings recursively by $.extend
	 * http://api.jquery.com/jquery.extend/
	 *************************************************/
	_public.remoteJson = function(options, loadingAnimation){
		var settings = $.extend({}, _private.ajaxDefaults, options),
		promise;
		/* mergin recursively */
		if ((settings.type === 'POST' || settings.type === 'PATCH' ) && !$.isEmptyObject(settings.data)){
			settings.data = JSON.stringify(settings.data);
		}
		if (settings.cache==false){
			var urlArray = settings.url.split('?'),
				cbVar = new Date().getTime();
			if(settings.type !== 'PATCH') {
				if (urlArray[1]){
					settings.url += '&_cbVar=' + cbVar;
				} else {
					settings.url += '?_cbVar=' + cbVar;
				};
			}
		};
		
		try {

			/* Call Server.*/
			promise = $.ajax(settings);

			/* Error.*/
			promise.fail(function (jqXHR, textStatus /*, errorThrown*/) {
				var msg = 'Error: _public.remoteJson() Ajax call Failed.  Url=' + url + '  Msg=' + textStatus + '  Status=' + jqXHR.status,
					$userFriendlyMsg = $('#dialog-ajaxDefaultError .errorMsg'),
					userFriendlyMsgURL = $userFriendlyMsg.find('a').attr('href')
											.replace('us', pgData.country)
											.replace('en', pgData.language);
				$userFriendlyMsg.find('a').attr('href', userFriendlyMsgURL);
				/* Adding user friendly message to jqXHF*/
				jqXHR.userFriendlyMsg = $userFriendlyMsg.html();
				page.consoleLog_PROD('url: ', options.url);
				page.consoleLog(msg, jqXHR);
				/*page.consoleLog(data);*/
			});

		} catch(e) {
			/* Try to Break the Promise.*/
			try {
				var msg = "Error: _public.remoteJson() Failed. ";
				page.consoleLog_PROD('options: ', options);
				page.consoleLog_PROD(msg + e);
				promise = $.Deferred().reject(null, msg + e.message).promise();
			} catch(err) {
				page.consoleLog_PROD(err);
			}
		}

		/* Return the promise.*/
		return promise;
	};

	/* Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page, IHG_Page.Data));
/* end of ajax.js */

/**
 * ResDirect Number - Request (async) & Render
 */

var IHG_Page = IHG_Page || {};
IHG_Page.Util = IHG_Page.Util || {};
IHG_Page.Util.ResDirect = (function resDirect($, page, pgData, ajax) {

    "use strict"; /*(ES5 - jshint.com :)*/
    /*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
    undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
    /*exported*/
    /*global*/

    var _private = {
        internal: "ResDirect",
        setInternal: function (name) {
            _private.internal = name;
        }
    };

    var _public = {
        onDocumentReady: {}
    };

    /* Main processing AFTER document is loaded and the DOM is ready.*/
    /* Note: This is the same exact thing as $(document).ready(function() {}*/
    /* Please refrain from adding any 'other' document.ready() calls.*/
    _public.onDocumentReady = $(function () {
        findAkamaiCountryCodeAndIataNumber();
    });

    /* ASYNC: Initiate the asynchronous request for the ResDirect number*/
    function initResDirect() {
        var numElemIdentifier = '[data-uhf-hook="resDirectNumber"]',
            msgElemIdentifier = '[data-uhf-hook="resDirectMessage"]',
            mobileLinkElemIdentifier = '[data-uhf-hook-two="mobileResDirectLink"]',
            noreplaceElemIdentifier = '[data-no-replace="content"]';
        if (!isAkamaiCountryCodeUSOrCAN()) {
            var emptyResdirect = {"resDirectNumber": {"message": "", "number": ""}};
            renderResDirect(emptyResdirect.resDirectNumber, numElemIdentifier, msgElemIdentifier, mobileLinkElemIdentifier, noreplaceElemIdentifier);
        }
        var ajaxOptions = {
                url: APIGEE_ENDPOINT_RESDIRECT_NUMBER,
                headers: {'X-IHG-API-KEY': APIGEE_APIKEY_VALUE},
                cache: true,
                data: {
                    /* Required parameters for Guest API ResDirect service*/
                    iataNumber: pgData.pmid,
                    countryCode: (pgData.akamaiCountryCode !== "") ? pgData.akamaiCountryCode : pgData.country,
                    brandCode: pgData.brand,
                    languageCode: pgData.language
                }
            },

            promise = ajax.remoteJson(ajaxOptions)
                .done(function (data) {
                    renderResDirect(data.callCenter, numElemIdentifier, msgElemIdentifier, mobileLinkElemIdentifier, noreplaceElemIdentifier);
                })
                .fail(function (jqXHR, textStatus) {
                    renderResDirect(null, numElemIdentifier, msgElemIdentifier, mobileLinkElemIdentifier, noreplaceElemIdentifier);
                    page.consoleLog("ResDirect request failed. Msg=" + textStatus);
                });

        return promise;
    }

    function findAkamaiCountryCodeAndIataNumber() {
        //This is a very important piece for the resdirect calls.
        //We need this dummy response to find the akamaiCountryCode if akamaiCountryCode cookie is not present.
        //This will NOT drop a cookie since backend takes care of it. This is to send aCC from client side.
        var queryString = function() {
            // This function is anonymous, is executed immediately and
            // the return value is assigned to QueryString!
            var query_string = {};
            var query = window.location.search.substring(1);
            var vars = query.split("&");
            for (var i = 0; i < vars.length; i++) {
                var pair = vars[i].split("=");
                // If first entry with this name
                if (typeof query_string[pair[0]] === "undefined") {
                    query_string[pair[0]] = decodeURIComponent(pair[1]);
                    // If second entry with this name
                } else if (typeof query_string[pair[0]] === "string") {
                    var arr = [query_string[pair[0]], decodeURIComponent(pair[1])];
                    query_string[pair[0]] = arr;
                    // If third or later entry with this name
                } else {
                    query_string[pair[0]].push(decodeURIComponent(pair[1]));
                }
            }
            return query_string;
        }();

        if (queryString !== undefined && queryString != null && queryString['qIta'] !== undefined && queryString['qIta'] !== null && queryString['qIta'] !== '') {
            pgData.pmid = queryString['qIta'];
        }

        if (!pgData.akamaiCountry) {
            var req = new XMLHttpRequest();
            req.onreadystatechange = function () {
                if (req.readyState == 4 && req.status == 200) {
                    var akamaiEdgeScape = req.getResponseHeader('X-Akamai-Edgescape');
                    if (akamaiEdgeScape != '' && akamaiEdgeScape != null && akamaiEdgeScape != undefined) {
                        akamaiEdgeScape = akamaiEdgeScape.toLowerCase();
                        var countryCodeLoc = akamaiEdgeScape.search(/country_code=/i);
                        if (countryCodeLoc >= 0) {
                            pgData.akamaiCountryCode = akamaiEdgeScape.substr(countryCodeLoc + 13, 2) || pgData.akamaiCountryCode;
                            pgData.akamaiCountry = akamaiEdgeScape.substr(countryCodeLoc + 13, 2) || pgData.akamaiCountryCode;
                            return initResDirect();
                        }
                    }

                    if (queryString !== undefined && queryString != null && queryString['akamaiCountryCode'] !== null && queryString['akamaiCountryCode'] !== '') {
                        pgData.akamaiCountryCode = queryString['akamaiCountryCode'] || pgData.akamaiCountryCode;
                        pgData.akamaiCountry = queryString['akamaiCountryCode'] || pgData.akamaiCountryCode;
                    } else {
                        pgData.akamaiCountryCode = pgData.defaultCountry || pgData.akamaiCountryCode;
                        pgData.akamaiCountry = pgData.defaultCountry || pgData.akamaiCountryCode;
                    }

                    return initResDirect();
                }
            };
            req.open('HEAD', document.location.pathname, true);
            req.send(null);
        } else {
            if (queryString !== undefined && queryString != null && queryString['akamaiCountryCode'] !== null && queryString['akamaiCountryCode'] !== undefined && queryString['akamaiCountryCode'] !== '') {
                pgData.akamaiCountryCode = queryString['akamaiCountryCode'] || pgData.akamaiCountryCode;
            } else {
                pgData.akamaiCountryCode = pgData.akamaiCountry || pgData.akamaiCountryCode;
            }
            return initResDirect();
        }
    }

    /* DOM: Update the ResDirect number instances & conditionally show the 0871 Disclaimer message*/
    function renderResDirect(xhrObj, numElemIdent, msgElemIdent, mobileLinkElemIdent, noreplaceElemIdent) {
        var phoneNumber = "";
        if (xhrObj && xhrObj.phoneNumber) {
            phoneNumber = xhrObj.phoneNumber;
        } else if (IHG_Page.Data.brand != undefined && IHG_Page.Data.brand == "ma") {
            phoneNumber = "1-877-711-TEAM";
        } else {
            if (isAkamaiCountryCodeUSOrCAN()) {
                phoneNumber = "1 877 834 3613";
            }
        }
        var trimmedPhoneNumber = phoneNumber.replace(/\s+/g, ''),
            numbers = trimmedPhoneNumber.split('(');
        var justNumber = numbers[1] || numbers[0];
        justNumber = justNumber.replace(')', '');
        var message = xhrObj ? xhrObj.message : "",
            is0871number = false;

        if (trimmedPhoneNumber.substring(0, 4) === "0871") {
            is0871number = true;
        }

        if (is0871number === true) {
            $(numElemIdent).each(function () {
                if ($(this).is($(mobileLinkElemIdent)) && ($(this).attr('data-uhftrigger') === "0871Disc")) {
                    $(this).attr("href", "#modal0871Disclaimer").attr("data-toggle", "modal").attr("data-target", "#modal0871Disclaimer");
                } else if ($(this).is($(noreplaceElemIdent))) {
                    $(this).attr("href", "tel:" + justNumber);
                } else {
                    $(this).html(phoneNumber).attr("href", "tel:" + justNumber);
                }
            });

            //prepend message to book online or call reservation section for HIEX HD
            if ($('.book-call-reservation').length > 0) {
                $(".book-call-reservation").prepend(message);
            }

            $(msgElemIdent).each(function () {
                $(this).show();
            });
            $(mobileLinkElemIdent).each(function () {
                if ($(this).attr('data-uhftrigger') === "0871Disc") {
                    $(this).attr("data-toggle", "modal");
                    $(this).attr("data-target", "#modal0871Disclaimer");
                }
            });

        } else {
            $(numElemIdent).each(function () {
                if (!($(this).is($(mobileLinkElemIdent)))) {
                    $(this).html(phoneNumber);
                }
                $(this).attr("href", "tel:" + justNumber);
            });
        }
        $(numElemIdent).css("visibility", "visible");
        $(mobileLinkElemIdent).css("visibility", "visible");

        appendAsteriskForPortugalHotels();
    }

    function isAkamaiCountryCodeUSOrCAN() {
        return pgData.akamaiCountryCode && (pgData.akamaiCountryCode.toLowerCase() === "us" || pgData.akamaiCountryCode.toLowerCase() === "ca");
    }

    function appendAsteriskForPortugalHotels() {
        var path = window.location.pathname;
        if (path.includes("hoteldetail")) {
            var countryCodeElement = document.getElementById("hotelcountrycode");
            if (
                pgData &&
                pgData.akamaiCountryCode &&
                pgData.akamaiCountryCode.toLowerCase() === "pt" &&
                countryCodeElement?.value === "PT"
            ) {
                // Handle span elements
                document.querySelectorAll('.resDirectNum-link[data-uhf-hook="resDirectNumber"]').forEach(resDirectSpan => {
                    if (!resDirectSpan.querySelector('.asterisk-marker')) {
                        var asterisk = document.createElement("span");
                        asterisk.textContent = "*";
                        asterisk.className = "asterisk-marker";
                        resDirectSpan.appendChild(asterisk);
                    }
                });

                // Handle anchor elements
                document.querySelectorAll('.resDirectNum[data-uhf-hook="resDirectNumber"]').forEach(resDirectAnchor => {
                    if (!resDirectAnchor.querySelector('.asterisk-marker')) {
                        var asterisk = document.createElement("span");
                        asterisk.textContent = "*";
                        asterisk.className = "asterisk-marker";
                        resDirectAnchor.appendChild(asterisk);

                        const i18nKey = "ihg.kernel.components.hoteldetails.portugaltollfreetext";
                        const langCodeElement = document.getElementById("language-code");
                        const languageCode = (langCodeElement && langCodeElement.value) || 
                                             (typeof Granite !== "undefined" && Granite.I18n ? Granite.I18n.LOCALE_DEFAULT : "en");
                        let localizedText = "Freephone number from Portugal";
                        if (typeof Granite !== "undefined" && Granite.I18n) {
                            Granite.I18n.setLocale(languageCode);
                            const i18nText = Granite.I18n.get(i18nKey);
                            if (i18nText && typeof i18nText === "string" && i18nText.trim() !== "" && i18nText !== i18nKey) {
                                localizedText = i18nText;
                                }
                        }
                        var tollFreeSpan = document.createElement("span");
                        tollFreeSpan.className = "portugal-tollfree-text";
                        tollFreeSpan.style.display = "block";
                        tollFreeSpan.style.fontWeight = "normal";
                        tollFreeSpan.textContent = "*" + localizedText;
                        resDirectAnchor.appendChild(tollFreeSpan);
                    }
                });
            }
        }
    }

    return _public;

}(uhf_jQuery, IHG_Page, IHG_Page.Data, IHG_Page.Util.Ajax));

/********************************************
* IHG_Page.Util.Validations - validations.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Util = IHG_Page.Util || {};
	IHG_Page.Util.Validations = (function ($, page) {

	"use strict"; /* (ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global*/

	var _private = {

		/* private vars*/
		internal: "validations",
		cssClassMessage: "errorMsg",
		cssClassInput: "errorMsgInput",
		cssClassTopMessage: "errorTopMsg",
		cssClassTopMessageText: "errorTopMsgText",
		cssClassTopInput: "errorTopMsgInput",
		cssClassMsgErrorFormPin: "errorMsgFormPin",
		selectorEmptyTopMessage: ".errorTopMsgContainer",
		selectorDefaultTopMessage: ".errorTopMsgDefault",

		/* private functions*/
		setInternal: function (name) {
			_private.internal = name;
		}

		/* private methods*/
	};

	var _public  = {

		/* public vars*/

		/* public methods*/
		validate: {},

		showError: {},
		removeError: {},
		removeErrorPin: {},

		showTopError: {},
		removeTopError: {},

		/* entry points...*/
		onDocumentReady: {},
	
	};
	
	/*
	Main processing AFTER document is loaded and the DOM is ready.
	Note: This is the same exact thing as $(document).ready(function() {}
	Please refrain from adding any 'other' document.ready() calls.
	*/
	_public.onDocumentReady = $(function () {

		bindValidations();
	});

	/********************************************/
	/* Validate all controls.*/
	_public.validate = function (/*control, msg, options*/) {
		page.consoleLog("page.Util.Validations.validate() is NOT implemented yet...");
	};

	/*********************************************/
	/* Add error message to a given control.*/
	_public.showError = function (textMsg) {


		$('.row.successContainer').hide();

		/* Attach to 'this' object.*/
		var $target = $(this);
		if ($target && $target.length) {

			/* Reset old message, if any.*/
			if ($target.hasClass(_private.cssClassInput)) {
				$target.removeError();
			}
			/*Coul clean this here adding if*/			
			$target.removeErrorPin();			
			//This will show all empty errors, next sibling in jsp
			if(textMsg === 'pinmailError'){				
				$target
				.addClass(_private.cssClassInput)			
				.next().show();
			}else if(textMsg.indexOf('rewardsClubMemberNumber')!=-1){					
				  $target.addClass(_private.cssClassInput).siblings('[id="invRewClubNum"]').show();
			      }else if(textMsg.indexOf('newPin')!=-1){			    	    
			    	       if(textMsg.indexOf('pattern')!=-1) $target.addClass(_private.cssClassInput).siblings('[id="badPatt"]').show();
			    	       if(textMsg.indexOf('short')!=-1) $target.addClass(_private.cssClassInput).siblings('[id="short"]').show();			    	  
			            }else if(textMsg.indexOf('email')!=-1){
			            	  $target.addClass(_private.cssClassInput).siblings('[id="invMail"]').show();
			               }else if(textMsg.indexOf('verifyEmail')!=-1){	
			            	     $target.addClass(_private.cssClassInput).siblings('[id="invVerMail"]').show();
				              }else if(textMsg.indexOf('password')!=-1){	
			            	     $target.addClass(_private.cssClassInput).siblings('[id="invPwdPin"]').show();
				              }else{
								/* Show the new error message.*/
								$target
									.addClass(_private.cssClassInput)
									.after('<span class="' + _private.cssClassMessage +'">' + textMsg + '</span>');
			}
		}

		return this;
	};

	/********************************************/
	/* Remove any error message for a given control.*/
	_public.removeError = function () {

		/* Attach to 'this' object.*/
		var $target = $(this);
		if ($target && $target.length) {
			$target
				.removeClass(_private.cssClassInput)
				.siblings('.' + _private.cssClassMessage).remove();
		}

		return this;
	};
	
	_public.removeErrorPin = function(){

		/* Attach to 'this' object.*/
		var $target = $(this);
		
		if ($target && $target.length) {
			//hiding all siblings with class
			$target
				.removeClass(_private.cssClassInput)									
			  	.siblings('.' + _private.cssClassMsgErrorFormPin).hide();
				
		}

		return this;
	};

	/********************************************/
	/* Add error message to top message box area.*/
	_public.showTopError = function (textMsg) {
		/*
		 * TextMsg can be either a string or the jquery object to be shown.
		 * Passing no argument will show the default error message in all wallet views
		 * 
		 * */
		
		
		if (jQuery.type( textMsg ) === "undefined"){
			/* this will show the default error message*/
			$(_private.selectorDefaultTopMessage).show();
			return;
		}
		$('.row.successContainer').hide();

		
		/* Attach to 'this' object.*/
		var $target = $(this);
		
		if (jQuery.type( textMsg ) === "string"){
			/* this will show the string in the error message container*/
			$(_private.selectorEmptyTopMessage + ' .errorTopMsgText').each(function(index,control){
				control.innerHTML = textMsg;
			});
			$(_private.selectorEmptyTopMessage).show();
		}
		else{
			/* this will show textMsg*/
			textMsg.show();
		}
		
		return this;
	};

	/********************************************/
	/* Remove any top error message box.*/
	_public.removeTopError = function () {

		/* Attach to 'this' object.*/
		var $target = $(this);
		if ($target && $target.length) {

				$('.row.' + _private.cssClassTopMessage).hide();
		}

		return this;
	};
	
	/* Default Error handling 
	 * This use bootstrap.js popover
	 * $element	: the dom element that popover is assign to
	 * errorMsg	: the message that would display
	 * options	: additional values e.g. for popover 'placement'
	 */
	_public.defaultError = function($element, errorMsg, options){
		var options		= options || {},
			defaults 	= {'placement':'bottom'},
			settings 	= (options) ? $.extend({}, defaults, options) : defaults,
			$markup 	= $('#dialog-ajaxDefaultError');

		/* mark up has default error msg  */
		if (errorMsg && errorMsg.length > 0) {
			$markup.find('.errorMsg').html(errorMsg);
		}

		settings.content = $markup.html();
		settings.html = true;
		settings.placement = function(popoverElem, triggerElem){
			$(popoverElem).css('max-width', '100%');
			var placement = options.placement || 'bottom';

			return placement;
		};

		/* Init popover on $element */
		$element.popover(settings);
		$element.popover('show');
	};

	/********************************************/
	/* Bind any/all dom elements.*/
	function bindValidations() {

		/* Add functions to jQuery namespace for control access.*/
		$.fn.validate = _public.validate;
		$.fn.showError = _public.showError;
		$.fn.removeError = _public.removeError;
		$.fn.showTopError = _public.showTopError;
		$.fn.removeTopError = _public.removeTopError;
		$.fn.removeErrorPin = _public.removeErrorPin;
	}

	/* Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page));

/* end of validations.js */

/********************************************
* IHG_Page.Util.Dialogs - dialogs.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Util = IHG_Page.Util || {};
	IHG_Page.Util.Dialogs = (function ($, page) {

	"use strict"; // (ES5 - jshint.com :)
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global BootstrapDialog*/
	
	var $systemUnavailableMsg = $('[data-topMsgError="systemUnavailable"]');
	var $blackListedPin = $('[data-topMsgError="blackListedPin"]');
	
	var _private = {

		/* private vars*/
		internal: "dialogs",

		/* private functions*/
		setInternal: function (name) {
			_private.internal = name;
		}

	};
		
	var _public  = {

		/* public vars*/

		/* public methods*/
		showPopup: {},

		/* Helpers for generic dialog forms...*/
		getFormControls: function (button) {
			return $(button).closest('form').find(':input').not(':button,:hidden');
		},

		/* Error messages...*/
		clearErrorMessages: {},
		showErrorMessages: {},
		showErrorMessagesPinMail: {},

		/*
		Clear all error messages for whole form based on element.
		aka: any siblings of the element passed in get reset.
		*/
		clearAllMessages: function (element) {
			var controls = _public.getFormControls(element);
			_public.clearErrorMessages(controls);
			return controls;
		},

		/* Busy processing...*/
		goBusy: {},
		removeBusy: {},

		/* entry points...*/
	};

	/* Bootstrap 3 Modal wrapper...*/
	_public.showPopup = function (id) {
		var $id = $(id);
		if ($id.length) {
			$id.modal({
				keyboard: true,
			});
		}
	};

	/* Clear all error message for given controls.*/
	_public.clearErrorMessages = function (controls) {
		try {
			controls.each( function(index, control) {
				if (index < 1) {
					$(control).removeTopError();
				}
				$(control).removeError();
				$(control).removeErrorPin();
			});
		} catch(e) {
			page.consoleLog('Error: Failed to clear error messages. ' + e);
		}

		return this;
	};

	/* Populate given controls with provided error messages.*/
	_public.showErrorMessages = function (controls, data) {
		var displayHtmlErrors = true;
		try {
			if (data && data.errors && data.errors.length) {
				data.errors.forEach( function(element) {
					if (element.name && element.value) {
						controls.each( function(index, control) {
							if ($(control).attr('name')) {
								/*We will follow namespacing going forward. All elements will be prefixed with uhf_ to distinguish between app and uhf input elements. We need to account for that */
								if (element.name === $(control).attr('name') || "uhf_"+element.name === $(control).attr('name')) {
									$(control).showError(element.value);
								}
							} else if (displayHtmlErrors) {
								page.consoleLog("Error: Html attribute 'name' must match server.  ID=" + $(control).attr('id'));
								page.consoleLog($(controls[index]));
							}
						});
						displayHtmlErrors = false; /*Don't loop over and over...*/
					} else if (element.value && element.value.length) {
						$(controls[0]).showTopError(element.value);
					} else {
						$(controls[0]).showTopError($systemUnavailableMsg);
					}
				});
			}
		} catch(e) {
			page.consoleLog('Error: Failed to show error messages. ' + e);
		}

		return this;
	};
	
	/* Populate given controls with provided error messages for create pin and email*/
	_public.showErrorMessagesPinMail = function (controls, data) {
		var displayHtmlErrors = true;
		var pinMailError = "pinmailError";
		try {
			if (data && data.errors && data.errors.length) {
				data.errors.forEach( function(element) {
					pinMailError = "pinmailError";					
					if (element.field ==='rewardsClubMemberNumber' && !(element.message.indexOf('empty')!=-1)) {											
						pinMailError= 'rewardsClubMemberNumber' +"-"+ element.message;						
					}
					if (element.field ==='email' && !(element.message.indexOf('empty')!=-1)) {											
						pinMailError= 'email' +"-"+ element.message;						
					}
					if (element.field ==='verifyEmail' && !(element.message.indexOf('empty')!=-1)) {											
						pinMailError= 'verifyEmail' +"-"+ element.message;						
					}
					if ((element.field ==='newPin' || element.code === 'CredentialValidation.pin') && !(element.message.indexOf('empty')!=-1)) {					
						pinMailError = 'newPin' +"-"+ element.message;	
						element.field = 'pin';
					}
					if (element.field ==='password' && !(element.message.indexOf('empty')!=-1)) {	
						pinMailError = 'password' +"-"+ element.message;	
					}
					if (element.field ==='rewardsClubMemberNumber') element.field = 'pcrNumber';
					if (element.field ==='newPin') element.field = 'pin'; 
					if (element.field && element.message) {
						controls.each( function(index, control) {
							if ($(control).attr('name')) {
								/*We will follow namespacing going forward. All elements will be prefixed with uhf_ to distinguish between app and uhf input elements. We need to account for that */
								if (element.field === $(control).attr('name') || "uhf_"+element.field === $(control).attr('name')) {
									$(control).showError(pinMailError);
								}
							} else if (displayHtmlErrors) {
								page.consoleLog("Error: Html attribute 'name' must match server.  ID=" + $(control).attr('id'));
								page.consoleLog($(controls[index]));
							}
						});
						displayHtmlErrors = false; /*Don't loop over and over...*/
					} else if (element.value && element.value.length) {
						$(controls[0]).showTopError(element.value);
					} else if (element.code === 'GUEST.PIN.BLACKLISTED') {	
						$(controls[0]).showTopError($blackListedPin);
					} else {
						$(controls[0]).showTopError($systemUnavailableMsg);
					}
				});
			}
		} catch(e) {
			page.consoleLog('Error: Failed to show error messages. ' + e);
		}

		return this;
	};
	
	/* Populate given controls with provided error messages v2.*/
	_public.showErrorMessagesV2 = function (controls, data) {
		var displayHtmlErrors = true;
		try {
			if (data && data.errors && data.errors.length) {
				data.errors.forEach( function(element) {
					if ((element.name && element.value) || (element.field && element.message)) {
						controls.each( function(index, control) {
							if ($(control).attr('name')) {
								/*We will follow namespacing going forward. All elements will be prefixed with uhf_ to distinguish between app and uhf input elements. We need to account for that */
								if ((element.name || element.field) === $(control).attr('name') || "uhf_" + (element.name || element.field) === $(control).attr('name')) {
									$(control).showError((element.value || element.message));
								}
							} else if (displayHtmlErrors) {
								page.consoleLog("Error: Html attribute 'name' must match server.  ID=" + $(control).attr('id'));
								page.consoleLog($(controls[index]));
							}
						});
						displayHtmlErrors = false; /*Don't loop over and over...*/
					} else if ((element.value && element.value.length) || (element.message && element.message.length)) {
						$(controls[0]).showTopError((element.value || element.message));
					} else {
						$(controls[0]).showTopError($systemUnavailableMsg);
					}
				});
			}
		} catch(e) {
			page.consoleLog('Error: Failed to show error messages. ' + e);
		}

		return this;
	};

	/*
	 * $busyElement: jQuery object of the dom element that need to show busy
	 * options: override options
	 */
	_public.goBusy = function ($busyElement, options) {
		page.consoleLog("Info: Busy spinner called");
		
		var tagType = '',
			$uhfSpanner = $('<div class="uhfSpanner"><img src=""/></div>'),
			defaults = {
				imgSize	: 25, /* width and height of spanner */
				position: 'right', /* img placement in relative to element */
				type	: 'uhf_circular-loader-50-black-alpha',
				/* type: image names
				 * 	 uhf_circular-loader-50-black-alpha
				 *	 uhf_circular-loader-50-white-alpha
				 *	 uhf_circular-loader-50-ighOnBlack-alpha
				 *	 uhf_circular-loader-50-ighOnWhite-alpha
				*/
				width	: 30 /* width of the container $('.uhfSpanner') */
			},
			settings = $.extend({}, defaults, options);
			settings.type = "//digital.ihg.com/is/content/ihg/" + settings.type;

		if ($busyElement){
			tagType = ($busyElement[0]) ? $busyElement[0].tagName : $busyElement.tagName;
		}

		switch(tagType){
			case 'BUTTON':
				button();
				break;
			case 'A':
				aTag();
				break;
			default: 
		}

		function button(){
			$busyElement.prop('disabled', true);
			$uhfSpanner.css({
				'height': $busyElement.outerHeight() + 'px',
				'left': $busyElement.position().left + 'px',
				'margin': $busyElement.css('margin'),
				'margin-top': $busyElement.css('margin-top'),
				'margin-right': $busyElement.css('margin-right'),
				'margin-bottom': $busyElement.css('margin-bottom'),
				'margin-left': $busyElement.css('margin-left'),
				'position': 'absolute',
				'top': '0px',
				'width': $busyElement.outerWidth() + 'px',
				'line-height': $busyElement.outerHeight() + 'px',
				'text-align': 'center'
			});
			$uhfSpanner.find('img').attr('src', settings.type).css('width', '25px');
			$busyElement.after($uhfSpanner);
		}

		function aTag(){
			$uhfSpanner.css({
				'height': $busyElement.outerHeight() + 'px',
				'margin': $busyElement.css('margin'),
				'margin-top': $busyElement.css('margin-top'),
				'margin-right': '0px',
				'margin-bottom': $busyElement.css('margin-bottom'),
				'margin-left': '0px',
				'position': 'absolute',
				'width': settings.width + 'px',
				'line-height': $busyElement.outerHeight() + 'px',
				'text-align': 'center'
			});
			$uhfSpanner.find('img').attr('src', settings.type).css('width', settings.imgSize + 'px');
			switch (settings.position){
				case 'left':
					$uhfSpanner.css({
						'left': ($busyElement.position().left - settings.width) + 'px',
						'top': '0px'
					});
					break;
				case 'right':
					$uhfSpanner.css({
						'right': ($busyElement.position().left + $busyElement.outerWidth() + settings.width) + 'px',
						'top': '0px'
					});
					break;
				case 'top':
					$uhfSpanner.css({
						'left': ($busyElement.position().left + settings.width) + 'px',
						'width': $busyElement.outerWidth() + 'px',
						'top': (0-$busyElement.outerHeight()) + 'px'
					});
					break;
				case 'bottom':
					$uhfSpanner.css({
						'left': ($busyElement.position().left + settings.width) + 'px',
						'width': $busyElement.outerWidth() + 'px',
						'top': $busyElement.outerHeight() + 'px'
					});
					break;
				case 'overlap':
					$uhfSpanner.css({
						'left': $busyElement.position().left + 'px',
						'width': $busyElement.outerWidth() + 'px',
						'top': '0px',
						'margin-right': $busyElement.css('margin-right'),
						'margin-left': $busyElement.css('margin-left')
					});
					break;
				default: break;
			}

			$busyElement.after($uhfSpanner);
		}
		
		return this;
	};
	
	/*
	 * $formElement: jQuery object of the form element need to assign keypress of enter key
	 * $busyElement: jQuery object of the dom element that need to show busy
	 * cbFunc: call back function - returns controls
	 */
	_public.enableEnterKey = function($formElement, $busyElement, cbFunc){
		$formElement.on('keypress',function(e){
			var code = (e.keyCode ? e.keyCode : e.which);

			if(code === 13){
				/* Go Busy/Reset any previous error messages...*/
				var controls = _public.goBusy($busyElement).clearAllMessages(this);

				/* disable enter key from submitting when goBusy */
				_public.disableEnterKey($formElement);
				if (typeof cbFunc === 'function'){
					cbFunc(controls);
				}
			}
		});
		
		return this;
	};
	_public.disableEnterKey = function($formElement){
		$formElement.on('keypress.disableEnterKey', function(e){
			e.preventDefault();
		});
		
		return this;
	};
	_public.reEnableEnterKey = function(){
		var $inputs = $('input');
		$inputs.off('keypress.disableEnterKey');
		
		return this;
	};
	
	/*
	 * $busyElement: jQuery object of the dom element that need to remove busy
	 */
	_public.removeBusy = function($busyElement){
		var $uhfSpanner = $('.uhfSpanner'),
			tagType = '';

		if ($busyElement){
			tagType = $busyElement[0].tagName;
		}
		
		switch(tagType){
			case 'BUTTON':
				button();
				break;
			default: 
		}
		
		function button(){
			$busyElement.prop('disabled', false);
		}

		$uhfSpanner.remove();
	};

	/*Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page));

/* end of dialogs.js */
/********************************************
* IHG_Page.Util.Helpers - helpers.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Util = IHG_Page.Util || {};
	IHG_Page.Util.Helpers = (function ($, page) {

	"use strict"; /*(ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global BootstrapDialog*/
	
	var _private = {

		/* private vars*/
		internal: "helpers",

		/* private functions*/
		setInternal: function (name) {
			_private.internal = name;
		},

	};
		
	var _public  = {

		/* public methods*/
		isIE9: {},
		isHTTP: {},
		switchToHttps: {}
		
	};
	
	_public.isIE9 = function(){
		return ( navigator.appVersion.match(/MSIE 9.0/) );
	};
	
	_public.isHTTP = function(){
		return (window.location.protocol == 'http:');
	};

	_public.switchToHttps = function(){
		window.location.href = "https:" + window.location.href.substring(window.location.protocol.length);
	};
	

	/* Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page));

/* end of helpers.js */
/********************************************
* IHG_Page.Util.Apigee - userinfo.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Util = IHG_Page.Util || {};
	IHG_Page.Util.Apigee = (function ($, page) {

	"use strict"; /*(ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global BootstrapDialog*/

	var _private = {
        localizedValue: function (data) {
            if(data) {
                let result = data.find(item => item.locale === IHG_Page.Data.locale);
                if(result) {
                    return result.value;
                }
                //If locale value not available then default to en_US
                result = data.find(item => item.locale === "en_US");
                return result ? result.value : (data[0] || {}).value;
            } else {
                return '';
            }
        }
	};

	var _public  = {
		/* public methods*/
		assambleUserInfo: {},
		ajaxHeader: {},
		ajaxHeaderNoSSOToken : {},
		code2chainname : {	'ic': 'intercontinental',	'in': 'hotelindigo',	'vn': 'evenhotels',	'cp': 'crowneplaza',
            'hi': 'holidayinn',	'ex': 'holidayinnexpress',	'rs': 'holidayinnresorts',	'cv': 'holidayinnclubvacations',
            'sb': 'staybridge',	'cw': 'candlewood',	'ma': 'armyhotels',	'6c': '',	'ul': 'hualuxe',	'ki': 'kimptonhotels',
            'va': 'avidhotels', 'vx' : 'voco', 'we' : 'atwellsuites'
        },
        membershipKey: 0,
        guest_program_map: {},
        levelTransform : {}
	};

	_public.assambleUserInfo = function (wrapper) {
		var today = new Date();
		var	userInfo = {};
		userInfo.walletActivities = {};
		userInfo.walletProfile = {};
		userInfo.walletActivities.upcomingReservations = {};
		userInfo.walletActivities.activeReservations = {};
		userInfo.walletActivities.recentActivities = {};
		userInfo.walletActivities.eliteStatusTracker = {};
		userInfo.travelProfiles = [];
		userInfo.walletActivities.upcomingReservations.data = [];
		userInfo.walletActivities.activeReservations.data = [];
		userInfo.walletActivities.recentActivities.data = [];
		userInfo.walletActivities.eliteStatusTracker.data = [];
		userInfo.errors = null;
		userInfo.ambassadorMember = false;

		// Get the SSO token for the latest PII data
		let ssoToken = _public.getSSOToken();

		if (wrapper.memberProfile && wrapper.memberProfile.errors && wrapper.memberProfile.errors.length > 0) {
			userInfo.errors = [];
			for (var i=0; i<wrapper.memberProfile.errors.length; i++) {
				var error = {};
				error.name = wrapper.memberProfile.errors[i].code;
				error.value = wrapper.memberProfile.errors[i].message;
				userInfo.errors.push(error);
			}
		}
		if (wrapper.hotelReservations && wrapper.hotelReservations.foundReservation && wrapper.hotelReservations.hotelReservations) {
			wrapper.hotelReservations.hotelReservations.sort(function(a,b) {
				if (!(a.segments && a.segments[0].checkInDate && b.segments && b.segments[0].checkInDate)){
					return -1;
				}
				return (a.segments[0].checkInDate > b.segments[0].checkInDate) ? 1 : ((b.segments[0].checkInDate > a.segments[0].checkInDate) ? -1 : 0);
			});
			for (var i=0; i<wrapper.hotelReservations.hotelReservations.length; i++) {
				if (!(wrapper.hotelReservations.hotelReservations[i].reservationIds && wrapper.hotelReservations.hotelReservations[i].userProfiles && wrapper.hotelReservations.hotelReservations[i].segments)){
					continue;
				}

				var reservation = {};
				reservation.confirmationNumber = wrapper.hotelReservations.hotelReservations[i].reservationIds.confirmationNumber;
				reservation.date = wrapper.hotelReservations.hotelReservations[i].segments[0].checkInDate;
				reservation.hotel = wrapper.hotelReservations.hotelReservations[i].segments[0].hotelMnemonic;
				reservation.lastName = wrapper.hotelReservations.hotelReservations[i].userProfiles[0].personName.surname;
				reservation.imageUrls = [];
				IHG_Page.Header.retrieveHotelProfileDetails(wrapper.hotelReservations.hotelReservations[i].segments[0].hotelMnemonic).done(function (data) {
					if (data && data.hotelContent[0] && data.hotelContent[0].profile) {
						reservation.checkInTime = data.hotelContent[0].policies.checkinTime;
						reservation.checkOutTime = data.hotelContent[0].policies.checkoutTime;
						reservation.hotelName = _private.localizedValue(data.hotelContent[0].profile.name);
						reservation.hotelUrl = '/'+IHG_Page.Util.Apigee.code2chainname[data.hotelContent[0].brandInfo.chainCode.toLowerCase()]+
							'/hotels/'+ IHG_Page.Data.locale + '/'+data.hotelContent[0].profile.seoCity+
								'/'+data.hotelContent[0].hotelCode.toLowerCase()+'/hoteldetail'
						reservation.brandCode = data.hotelContent[0].brandInfo.brandCode;
						if(data.hotelContent[0].profile.primaryImageUrl && data.hotelContent[0].profile.primaryImageUrl.formats) {
							for(var j=0; j<data.hotelContent[0].profile.primaryImageUrl.formats.length; j++) {
								var image = {};
								image.aspectWidth = data.hotelContent[0].profile.primaryImageUrl.formats[j].aspectWidth;
								image.aspectHeight = data.hotelContent[0].profile.primaryImageUrl.formats[j].aspectHeight;
								image.url = data.hotelContent[0].profile.primaryImageUrl.formats[j].url;
								reservation.imageUrls.push(image);
							}
						}

					}
				});
				reservation.checkInDate = wrapper.hotelReservations.hotelReservations[i].segments[0].checkInDate;
                reservation.checkInDate = reservation.checkInDate.indexOf('T') > 0 ? reservation.checkInDate.substring(0,reservation.checkInDate.indexOf('T')) : reservation.checkInDate;
				reservation.checkOutDate = wrapper.hotelReservations.hotelReservations[i].segments[0].checkOutDate;
                reservation.checkOutDate = reservation.checkOutDate.indexOf('T') > 0 ? reservation.checkOutDate.substring(0,reservation.checkOutDate.indexOf('T')) : reservation.checkOutDate;
				var completeCheckInTime = reservation.checkInTime != undefined ? reservation.checkInDate + "T" + reservation.checkInTime : reservation.checkInDate + "T00:00:00";
				var completeCheckOutTime = reservation.checkOutTime != undefined ? reservation.checkOutDate + "T" + reservation.checkOutTime : reservation.checkOutDate + "T00:00:00";
				if (new Date(completeCheckInTime) <= today && new Date(completeCheckOutTime) >= today) {
					userInfo.walletActivities.activeReservations.data.push(reservation);
				} else {
					userInfo.walletActivities.upcomingReservations.data.push(reservation);
				}
			}
		}
		if (wrapper.memberActivities && wrapper.memberActivities.activities) {
			for (var i=0; i<wrapper.memberActivities.activities.length; i++) {
				var activity = {};
				activity.date = wrapper.memberActivities.activities[i].activitySummary.datePosted;
				activity.description = wrapper.memberActivities.activities[i].activitySummary.description;
				activity.points = wrapper.memberActivities.activities[i].activitySummary.totalEarnedValue;
				userInfo.walletActivities.recentActivities.data.push(activity);
			}
		}
		if (wrapper.memberProfile) {
			if (wrapper.memberProfile.programs){
				for (var i=0; i<wrapper.memberProfile.programs.length; i++) {
					if (wrapper.memberProfile.programs[i].programCode === 'AMB') {
						userInfo.ambassadorMember = true;
						if (wrapper.memberProfile.programs[i].membershipExpirationDate) {
							userInfo.walletProfile.ambassadorExpiryDate = wrapper.memberProfile.programs[i].membershipExpirationDate
						} else {
							userInfo.walletProfile.ambassadorExpiryDate = wrapper.memberProfile.programs[i].levelExpirationDate;
						}
					}

					if (wrapper.memberProfile.programs[i].programCode == "PC"){
						this.membershipKey = wrapper.memberProfile.programs[i].membershipKey;
						if (!isNaN(wrapper.memberProfile.programs[i].currentPointsBalance)) {
							userInfo.walletProfile.localizedPointsBalance = wrapper.memberProfile.programs[i].currentPointsBalance;
							userInfo.walletProfile.pointsBalance = wrapper.memberProfile.programs[i].currentPointsBalance;
							userInfo.walletProfile.membershipLevel = wrapper.memberProfile.programs[i].levelDescription;
							userInfo.walletProfile.membershipLevelCode = wrapper.memberProfile.programs[i].levelCode;
							userInfo.walletProfile.memberLevelDisplay = wrapper.memberProfile.programs[i].levelDescription;
							userInfo.walletProfile.memberLevelDisplay = userInfo.walletProfile.memberLevelDisplay.toLowerCase().replace(/\b\w/g, function(l){ return l.toUpperCase() });
							userInfo.walletProfile.pointsExpirationDate = wrapper.memberProfile.programs[i].currentPointsBalanceExpirationDate;
						}
					}
					this.guest_program_map[wrapper.memberProfile.programs[i].programCode] = true;
				}
				if (this.guest_program_map["AMB"] && this.guest_program_map["AMB"] == true){
					userInfo.walletProfile.internalMemberLevel = "Ambassador";
				} else if (this.guest_program_map["BR"] && this.guest_program_map["BR"] == true){
					userInfo.walletProfile.internalMemberLevel = "BR";
				}
				if (userInfo.walletProfile.internalMemberLevel === "Ambassador"){
					userInfo.walletProfile.memberLevelDisplay = userInfo.walletProfile.memberLevelDisplay.concat(" Ambassador");
				} else if ( userInfo.walletProfile.membershipLevelCode != 'CLUB'){
					userInfo.walletProfile.memberLevelDisplay = userInfo.walletProfile.memberLevelDisplay.concat(" Elite");
				}
			}

			if (wrapper.memberProfile.name) {
				userInfo.walletProfile.firstName = ssoToken ? ssoToken.firstName : wrapper.memberProfile.name.firstName;
				userInfo.walletProfile.lastName = wrapper.memberProfile.name.lastName;
				userInfo.walletProfile.title = wrapper.memberProfile.name.title;
				userInfo.walletProfile.profileCountry = wrapper.memberProfile.name.countryCode;
			}

			userInfo.walletProfile.priorityClubNumber = ssoToken ? ssoToken['data.rcMembershipNumber'] : wrapper.memberProfile.rewardsClubMemberNumber;
		}
		if (wrapper.memberStatus) {
			userInfo.loginStatus =  wrapper.memberStatus.status;
		}
		if (wrapper.travelProfiles && (wrapper.travelProfiles.travelProfiles || wrapper.travelProfiles._embedded)) {
			if (!wrapper.travelProfiles.travelProfiles && wrapper.travelProfiles._embedded) {
				wrapper.travelProfiles.travelProfiles = wrapper.travelProfiles._embedded.travelProfiles;
			}
			for (var i=0; i<wrapper.travelProfiles.travelProfiles.length; i++) {
				var travel = {};
				travel.id = wrapper.travelProfiles.travelProfiles[i].id;
				travel.name = wrapper.travelProfiles.travelProfiles[i].name;
				travel.corpNumber = wrapper.travelProfiles.travelProfiles[i].corporateAccountRef;
				travel.iataNumber = wrapper.travelProfiles.travelProfiles[i].iataNumber;
				userInfo.travelProfiles.push(travel);
				if (wrapper.travelProfiles.travelProfiles[i]['default']) {
					userInfo.defaultTravelProfileId = travel.id.toString();
				}
			}
		}
		if (wrapper.tierLevelThresholds && wrapper.tierLevelThresholds.tierLevelThresholds) {
			for (var i=0; i<wrapper.tierLevelThresholds.tierLevelThresholds.length; i++) {
				if ((new Date()).getFullYear() == wrapper.tierLevelThresholds.tierLevelThresholds[i].year) {
					if(wrapper.tierLevelThresholds.tierLevelThresholds[i].nextLevelCode){
						userInfo.walletProfile.nextLevelDisplay = this.levelTransform(wrapper.tierLevelThresholds.tierLevelThresholds[i].nextLevelCode);
						userInfo.walletProfile.nextLevelDisplay = userInfo.walletProfile.nextLevelDisplay.toLowerCase().replace(/\b\w/g, function(l){ return l.toUpperCase() });
						if(userInfo.walletProfile.internalMemberLevel === "Ambassador") {
							userInfo.walletProfile.nextLevelDisplay = userInfo.walletProfile.nextLevelDisplay.concat(" Ambassador");
						} else {
							userInfo.walletProfile.nextLevelDisplay = userInfo.walletProfile.nextLevelDisplay.concat(" Elite");
						}
					}
					var eliteTracker = {};
					eliteTracker.currentLevel = wrapper.tierLevelThresholds.tierLevelThresholds[i].currentLevelCode;
					eliteTracker.nextLevel = this.levelTransform(wrapper.tierLevelThresholds.tierLevelThresholds[i].nextLevelCode);
					eliteTracker.nightsThreshold = {};
					eliteTracker.pointsThreshold = {};
					if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds) {
						for (var j=0; j<wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds.length; j++) {
							if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters){
								for (var x=0; x<wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters.length; x++) {
									if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].type == "NIGHTS" && wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].accumulator == "TIER_LEVEL_NIGHT") {
										eliteTracker.nightsThreshold.nightsRemainingToNextLevel = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].unitsToAchieve;
										eliteTracker.nightsThreshold.nightsEarned = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].unitsEarned;
										if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters) {
											for (var y=0; y<wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters.length; y++) {
												if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters[y].accumulator == "REWARD_NIGHT") {
													eliteTracker.nightsThreshold.rewardNights = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters[y].unitsEarned;
												}
												if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters[y].accumulator == "ROLLOVER_NIGHT") {
													eliteTracker.nightsThreshold.rolloverNights = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].subcounters[y].unitsEarned;
												}
											}
										}
									}
									if (wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].type == "POINTS" && wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].accumulator == "TOTAL_QUALIFIED") {
										eliteTracker.pointsThreshold.localizedPointsRemainingToNextLevel = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].neededToAchieve;
										eliteTracker.pointsThreshold.pointsEarned = wrapper.tierLevelThresholds.tierLevelThresholds[i].thresholds[j].counters[x].unitsEarned;
									}
								}
							}
						}
					}
					userInfo.walletActivities.eliteStatusTracker.data.push(eliteTracker);

				}
			}
		}

		if( wrapper.secureConsent && wrapper.secureConsent.length == 0 ) {
			userInfo.walletProfile.koreanConsentNeeded = true;
		}
		return userInfo;
	};

    // Gets the SSO token from the cookie saved by the login service
    _public.getSSOToken = function () {
    	let jwtToken = $.cookie(SSO_TOKEN_NAME) || '';
        if (jwtToken.indexOf('.') < 1) {
            return '';
        }
        const dataBase64 = jwtToken.split('.')[1];
        const cleanedBased64 = dataBase64.replace('-', '+').replace('_', '/');
        const dataJWT = JSON.parse(window.atob(cleanedBased64));
        return dataJWT;
    };


	_public.ajaxHeader = function () {
		var ajaxHeader 	= {'X-IHG-API-KEY':APIGEE_APIKEY_VALUE,
				'X-IHG-SSO-TOKEN' : $.cookie(SSO_TOKEN_NAME)};
		if (IHG_Page.Data.smartlingLocales[IHG_Page.Data.locale]) {
			ajaxHeader['IHG-Language'] = IHG_Page.Data.smartlingLocales[IHG_Page.Data.locale];
		}
		return ajaxHeader;
	};

	_public.ajaxHeaderNoSSOToken = function () {
		var ajaxHeader 	= {'X-IHG-API-KEY':APIGEE_APIKEY_VALUE};
		if (IHG_Page.Data.smartlingLocales[IHG_Page.Data.locale]) {
			ajaxHeader['IHG-Language'] = IHG_Page.Data.smartlingLocales[IHG_Page.Data.locale];
		}
		return ajaxHeader;
	};

	_public.levelTransform = function (level) {
		if (level === 'PLTN') {
			return 'PLATINUM';
		}
		if (level === 'SPRE'){
			return 'SPIRE';
		}
		return level;
	};

	/* Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page));

/* end of apigee.js */

/********************************************
* IHG_Page.IHG - korean-consent.js
*********************************************/


var IHG_Page = IHG_Page || {};
	IHG_Page.IHG = IHG_Page.IHG || {};
	IHG_Page.IHG.KoreanConsent = (function ($, page, pgData, ajax) {

        "use strict"; /* (ES5 - jshint.com :)*/
        /*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
        undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
        /*exported*/
        /*global*/

        /* Korean Consent */


        var _private = {

            /* private vars*/
            $modal: $('#modalKoreanConsent'),
            $parent: $('#uhf_footerWrapper'),
            $form: $('#koreanConsentForm'),
            $submit: $('#submitKoreanConsent'),
            $terms: $('#termsCheckbox'),
            $privacy: $('#privacyPolicyCheckbox'),
            $checkboxes: $('.koreanConsentCheckbox'),
            urlKoreanConsent: APIGEE_ENDPOINT_UPDATE_CONSENT,

            internal: "koreanconsent",

            /* private functions*/
            check: {},
            bindEvents: {},
            showModal: {},
            updateKoreanConsent: {},
            setInternal: function (name) {
                _private.internal = name;
            }
        };

        _private.$modal.on('hidden.bs.modal', function (e) {
            _private.$modal.removeClass('modalShown');
            _private.$parent.removeClass('zindex300');
        });


        _private.check = function () {
            return ((pgData.country == "kr") && (pgData.language == "ko"));
        };

        _private.bindEvents = function (canPersist) {
            var persist = canPersist || false;
            _private.$checkboxes.on("change", function () {
                if (_private.$terms.is(":checked") && _private.$privacy.is(":checked")) {
                    _private.$submit.prop("disabled", false);
                } else {
                    _private.$submit.prop("disabled", true);
                }
            });

            if (persist == true) {
                _private.$submit.on('click', function () {
                    if (_private.$terms.is(":checked") && _private.$privacy.is(":checked")) {
                        _private.updateKoreanConsent();
                    } else {
                    }
                });
            }
        };

        _private.showModal = function (canPersist, lockModal) {
            var persist = canPersist || false;
            var option = lockModal || true;
            if (_private.check()) {

                if (!(_private.$modal.hasClass('modalShown'))) {
                    _private.$modal.modal('show');

                    if ((option === "unlocked")) {
                        _private.$modal.find('.close').show();
                        _private.$modal.find('.modal-backdrop').click(function () {
                            _private.$modal.modal('hide');
                        });
                    }

                    _private.$modal.addClass('modalShown');
                    _private.$parent.addClass('zindex300');
                }

                if (option === "locked") {
                    _private.$modal.find('.close').hide();
                    _private.$modal.find('.modal-backdrop').off('click');
                }

                _private.bindEvents(persist);
            }

        };

        _private.updateKoreanConsent = function () {
            if (_private.check()) {
                var data_json = _private.getMembershipKey();
                var ajaxOptions = {
                    url: _private.urlKoreanConsent + data_json.responseJSON.programs[0].membershipKey,
                    type: 'PATCH',
                    data:
                        [{
                            "op": "add",
                            "path": "/consents/-",
                            "value": {
                                "countryCode": $('#UHF_country').val().toUpperCase(),
                                "consentSignInd": "true"
                            }
                        }
                        ]
                    ,
                    headers: {
                        'X-IHG-API-KEY': APIGEE_APIKEY_VALUE,
                        'X-IHG-SSO-TOKEN': $.cookie('X-IHG-SSO-TOKEN'),
                        'IHG-LANGUAGE': $('#UHF_language').val() + "-" + $('#UHF_country').val()
                    }
                };
                return ajax.remoteJson(ajaxOptions);
            }
        };

        //Get MembershipKey from SSO token.
        _private.getMembershipKey = function () {
            var ajaxOptions = {
                url: APIGEE_ENDPOINT + "members/v2/profiles/me",
                type: 'GET',
                async: false,
                data: {},
                headers: {
                    'X-IHG-API-KEY': APIGEE_APIKEY_VALUE,
                    'X-IHG-SSO-TOKEN': $.cookie('X-IHG-SSO-TOKEN')
                }
            };
            var promise = ajax.remoteJson(ajaxOptions);
            var membershipKey = promise.done(function (data) {
                return data;
            });
            return membershipKey;
        };


        var _public = {
            /* public functions */
            showIfConsentNeeded: {},
            showAlways: {}
        };

        _public.showIfConsentNeeded = function (lockedOption) {
            var option = lockedOption || "unlocked";

            if ((IHG_Page.Header.signInState === 'EXPLICIT') && (IHG_Page.Header.koreanConsentNeeded === true)) {
                _private.showModal(true, option);
                return true;
            } else {
                return false;
            }
        };

        _public.showAlways = function () {
            if (_public.showIfConsentNeeded("locked") === false) {
                _private.showModal(false, "locked");
            }
        };

        /* Return public methods.*/
        return _public;

    }(uhf_jQuery, IHG_Page, IHG_Page.Data, IHG_Page.Util.Ajax));
/* end of korean-consent.js */

/********************************************
* IHG_Page.IHG - brazil-consent.js
*********************************************/


var IHG_Page = IHG_Page || {};
	IHG_Page.IHG = IHG_Page.IHG || {};
	IHG_Page.IHG.BrazilConsent = (function ($, page, pgData) {

	"use strict"; /* (ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global*/

	/* Brazil Consent */
	
	
	var _private = {
			
		/* private vars*/
		$modal: $('#modalBrazilianConsent'),
		$trigger: $("[data-cookie-trigger='pt']"),
		$answerAffirm: "http://www.ihg.com/hotels/pt/pt/reservation",
		showingConsent: false,
		
		internal: "brazilianconsent",

		/* private functions*/
		isPTpage: {},
		bindEvents: {},
		showModal: {},
		checkForCookie: {},
		setInternal: function (name) {
			_private.internal = name;
		}
	};
	
	var _public = {}
		/* public so that header.js can skip the C/L pushdown if brazil consent is being shown */
		showingBrazilConsent: {}
	;
	
	_private.isPTpage = function(){
		/* check to see if this is a pt/pt page */
		return ( (pgData.country === "pt") && ( pgData.language === "pt") );
	};
	
	_private.bindEvents = function(){
		/*if one of the links is clicked, set the cookie*/
		_private.$trigger.on('click', function(){
			if ( _private.isPTpage() ){
				$.cookie('fromPT', "true", { path: '/' });
			}
		});
	};
	
	_private.showModal = function(){
		_private.$modal.modal('show');
	};
	
	_private.checkForCookie = function(){
		if ( ($.cookie('fromPT') === "true") && !_private.isPTpage() ){
			/* let header.js know that brazilian consent is being displayed so C/L pushdown does not have to be displayed */
			_private.showingConsent = true;
			$.removeCookie('fromPT', { path: '/' });
			_private.showModal();
			return true;
		}
		else{
			return false;
		}
	};
	
	
	_public.showingBrazilConsent = function(){
		return _private.showingConsent;
	};
	

	
	/* if the current page is a pt/pt page, prepare to set the cookie when the brandbar is clicked */
	 if (_private.isPTpage()){
		 _private.bindEvents(); 
	 }
	 /* otherwise, check to see if the user just came from a pt/pt page*/
	 else {
		 _private.checkForCookie();
	 }

	/* Return public methods */
	return _public;

}(uhf_jQuery, IHG_Page, IHG_Page.Data));
var IHG_CRO = IHG_CRO || {};
IHG_CRO.Data = (function (jQuery) {
    var _private = {
        ihg_brand: "6c",
        mapping: {
            subRegion: "akamaiSubRegion",
            pcrNumber: "pcrNumber",
            membershipStatus: "membershipStatus",
            travelType: "travelType",
            userLastName: "userLastName",
            iata: "iata",
            arrivalDate: "checkInDate",
            departureDate: "checkOutDate",
            roomNights: "roomNights",
            adultRoomNights: "adultCount",
            childrenRoomNights: "childCount",
            numRooms: "numRooms",
            destination: "destination",
            hotelCityStateCountryCode: "hotelCityStateCountryCode",
            confirmationNumber: "confirmationNumber",
            cancellationNumber: "cancellationNumber",
            hotelBrand: "hotelBrand",
            propertyCode: "propertyCode",
            rateType: "rateCodes",
            roomCode: "roomCode"},
        brands:{
            "6c": {"businessArea": "Root"},
            "hi": {"businessArea": "Root.HolidayInn"},
            "ex": {"businessArea": "Root.HolidayInnExpress"},
            "sb": {"businessArea": "Root.Staybridge"},
            "ul": {"businessArea": "Root.Hualuxe"},
            "ic": {"businessArea": "Root.InterContinental"},
            "cp": {"businessArea": "Root.CrownePlaza"},
            "cw": {"businessArea": "Root.Candlewood"},
            "in": {"businessArea": "Root.HotelIndigo"},
            "vn": {"businessArea": "Root.EvenHotels"},
            "cv": {"businessArea": "Root.HolidayInnClubVacations"},
            "rs": {"businessArea": "Root.HolidayInnResort"},
            "ki": {"businessArea": "Root.Kimpton"},
            "sp": {"businessArea": "Root.SPND"},
            "nd": {"businessArea": "Root.SPND"},
            "ct": {"businessArea": "Root.SPCT"},
            "va": {"businessArea": "Root.Avid"},
            "vx": {"businessArea": "Root.Voco"},
			"re": {"businessArea": "Root.Regent"},
            "ii": {"businessArea": "Root.MrAndMrsSmith"},
            "we": {"businessArea": "Root.AtwellSuites"},
            "lx": {"businessArea": "Root.VignetteCollection"}
        },
        init: function(){
            _private.page_data ={"brand" : _private.ihg_brand};
            _private.common_data = {
                'isJSEnabled': 1,
                'channel': "Root.Web.Responsive"
            };
            if(typeof IHG_Page !== 'undefined' && IHG_Page.Data){
                _private.page_data = IHG_Page.Data;
            }
        },
        collect: function(){
            var data = {};
            jQuery.extend(data, _private.common_data);
            jQuery.extend(data, _private.getBrandData());
            jQuery.extend(data, _private.getCustomData());
            return data;
        },
        getBrandData: function(){
            var brandCode = _private.page_data.brand || _private.ihg_brand;
            return jQuery.extend({}, _private.brands[brandCode] || _private.brands[_private.ihg_brand], {'brandcode': brandCode});
        },
        getCustomData: function(){
            var data = {};
            var tracking_data= {};
            if(_private.page_data.country){
                data["siteCountry"] = _private.page_data.country;
            }
            if(_private.page_data.language){
                data["siteLanguage"] = _private.page_data.language;
                data["language"] = _private.page_data.language;
            }
            if(_private.page_data.akamaiCountryCode){
                data["countryCode"] = _private.page_data.akamaiCountryCode;
            }

            if(typeof window.trackingJson !== "undefined"){
                tracking_data = window.trackingJson;
            }


            for (var key in _private.mapping) {
                var value = tracking_data[_private.mapping[key]];

                if(value){
                    data[key] = value;
                }
            }
            return data;
        }
    };

    var _public  = {
        collect: function(){
            return _private.collect();
        },
        onDocumentReady: jQuery(function () {
            _private.init();
        })

    };

    /* Return public methods.*/
    return _public;
}(uhf_jQuery));

/********************************************
* IHG_Page.Header - header.js
*********************************************/
var IHG_Page = IHG_Page || {};
IHG_Page.Header = (function ($, page, pgData, ajax, dialogs, validations, koreanconsent, helpers) {

		(function(){
			var showOrHideMobileHeading = function(){
				var $mobileNavHeading = $('.mobileNavInner .mobileNavHeading');
				if($mobileNavHeading && $mobileNavHeading.length > 0){
					var $mobileNavSubLinks = $mobileNavHeading.find('li');
					if($mobileNavSubLinks && $mobileNavSubLinks.length > 0){
						$mobileNavHeading.show();
						$mobileNavHeading.find('> a').show();
					}
					else{
						$mobileNavHeading.hide();
					}
				}
			};

			var setHamburgerIcon = function(){
				var hostName = window.location.hostname;
				var brandname = $('.mobileNavManuWrapper').attr('data-uhf-brandname');
				var assetDomain = hostName.indexOf('.com.cn') > -1 ? "//digital.ihg.com.cn/" : "//digital.ihg.com/";
		        if(brandname && (brandname === 'crowneplaza' || brandname === 'evenhotels'
		             || brandname === 'holidayinnclubvacations') || brandname === 'holidayinnresorts' || brandname === 'staybridge'){
					$('.mobileNavManuWrapper').find('img.fa.fa-bars').attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-gray?fmt=png-alpha");
				}
		        else if(brandname && (brandname === 'holidayinnexpress' || brandname === 'kimptonhotels'
		        || brandname === 'hotelindigo' || brandname === 'regent' || brandname === 'residences')){
		          	$('.mobileNavManuWrapper').find('img.fa.fa-bars').attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-white?fmt=png-alpha");
		        }
		        else if(brandname && (brandname === 'candlewood')){
		          	$('.mobileNavManuWrapper').find('img.fa.fa-bars').attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-blue?fmt=png-alpha");
		        }
		        else{
		          	$('.mobileNavManuWrapper').find('img.fa.fa-bars').attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav?fmt=png-alpha");
		        }
			};
			$(document).ready(function(){
				showOrHideMobileHeading();
				setHamburgerIcon();
			});
	})();


	(function(){
		$(document).ready(function() {
		  setTimeout(utilitynav_resizer,4000);
		  $(window).resize(utilitynav_resizer);
		});
		var setLoginContainerWidth = function(){
				var childElementsWidth = 26;
				var firstTwochildElementsWidth = 20;
				var secondTwochildElementsWidth = 20;
				var elePos = 0;
				$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .row:first-child .logIn.logIn-mobile .logIn-State').css('width','unset');
				$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .logIn.logIn-mobile .logIn-State').children().each(function(index){

					var eleWidth = $(this).innerWidth();
					childElementsWidth = childElementsWidth + eleWidth;
					if(eleWidth > 0)
					{
						elePos = elePos + 1;
					}
					if(elePos <= 2){
						firstTwochildElementsWidth = firstTwochildElementsWidth + eleWidth;
					}
					else{
						secondTwochildElementsWidth = secondTwochildElementsWidth+ eleWidth;
					}
				});
				var containerMaxWidth = $('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .logIn.logIn-mobile .logIn-State').css('max-width');
				if(containerMaxWidth != undefined){
					containerMaxWidth = parseInt(containerMaxWidth, 10)
				}
				if(childElementsWidth > containerMaxWidth){
					if(firstTwochildElementsWidth > secondTwochildElementsWidth){
						firstTwochildElementsWidth + firstTwochildElementsWidth + 2;
						$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .row:first-child .logIn.logIn-mobile .logIn-State').css('width',firstTwochildElementsWidth+'px');
						$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .row:first-child .logIn.logIn-mobile .logIn-State').css('text-align','center');
					}
					else {
						secondTwochildElementsWidth = secondTwochildElementsWidth + 2;
						$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .row:first-child .logIn.logIn-mobile .logIn-State').css('width',secondTwochildElementsWidth+'px');
						$('#uhf_headerWrapper .mobileNavManuWrapper .mobileNavMenuContainer .row:first-child .logIn.logIn-mobile .logIn-State').css('text-align','center');
					}

				}
		};
		var utilitynav_resizer = function() {
			if($('.logIn.logIn-mobile').length > 0){

			  /* Resize of login container width*/
			  var loginContainerWidth = $('#uhf_headerWrapper .mobileNavMenuContainer.container .row:first-of-type').width() - $('#uhf_headerWrapper .mobileNavMenuContainer.container .row:first-of-type .brandLogo').width() - 82;
			  $('.logIn.logIn-mobile .logIn-State').css('max-width',loginContainerWidth+'px');
			  var windowWidth = $(window).innerWidth();
			  $('.mobileNavMenuContainer > .row:first-of-type > *').css('line-height','unset');
			  $('.mobileNavMenuContainer > .row:first-of-type').css('min-height','unset');
			  if(windowWidth < 767){
				  /* Login Height resized*/
				  var loginSectionHeight = $('.logIn.logIn-mobile').height();
				  var mobileNavMenuContainerRowHeight = ($('.logIn.logIn-mobile').height()+ 24 );
				  $('.mobileNavMenuContainer > .row:first-of-type > *').css('line-height',loginSectionHeight+'px');
				  $('.mobileNavMenuContainer > .row:first-of-type').css('min-height',mobileNavMenuContainerRowHeight+'px');
				  setLoginContainerWidth();
			  }
			  else{
				  $('.mobileNavMenuContainer > .row:first-of-type > *').css('line-height',36+'px');
				  $('.mobileNavMenuContainer > .row:first-of-type').css('min-height',60+'px');
			  }
			}
		};
	})();

	"use strict"; /* (ES5 - jshint.com :)*/
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global*/
	/*global*/

	/* Cache jQuery objects. */
	/* General Header */
	var $uhf_Header = $('#uhf_headerWrapper');
	var $brandNav = $uhf_Header.find('.brandLogoNavWrapper');
	var $countryDropDown = $("#uhfCountrySelection");
	var $languageDropDown = $("#uhfLanguageSelection");
	var $uhfCountryLanguageImageContainer = $("#uhfCountryLanguageImageContainer");
	var $uhf_countryLanguagePushDown = $("#uhf_countryLanguagePushDown");
	var	$saveCountryLanguageForm = {};
	var	$saveCountryLanguage = {};
	var userLanguageCode = "";
	var userCountryCode = "";
	var cookieBroadcast = "";
	var $feedbackQs = $("#feedbackQs");
	var $walletToggle = $('.rc,.logIn-link-logo, .wallet .slideBtnContainer');
	var $firstName = "";

	/* Autofill Browser*/
    var autofillFlag = true;

	/* Footer */
	var $uhf_footer = $('#uhf_footerWrapper');

	var $handleCLCookieTriggers = $("#uhf_countryLanguagePushDown_yes, #uhf_countryLanguagePushDown_no, #uhf_countryLanguagePushDownClose, #handleCLYes, #handleCLNo");


		/*Constants*/
	const
      REWARDS_CLUB = 'rc',
      IHG_BRAND_CODE = '6c',
      MAX_XSVP = 767,
      EXPLICIT = 'explicit',
      ANONYMOUS = 'anonymous',
      HREF = 'href';

	const CDC_API_KEY = 'isGlobalCDCApiKey';
	var hostRegex =  /www.(.*)/;

        var _private = {

		/* private vars*/
		internal: "header",
		aemChannel: "AEM",
        statusData: null,
        loginData: null,
		walletData:	null,
		userInfoWrapper: {},
        isOnTimeOutMessage: false,
		isWalletExplicitAlreadyLoaded: false,
		urlCreatePin: APIGEE_ENDPOINT_CREATE_PIN,
        urlForgotPin: GSJSON_ENDPOINT + pgData.country + "/" + pgData.language + "/forgotPin",
		urlCreateEmail: APIGEE_ENDPOINT_CREATE_EMAIL,
		urlLogIn: APIGEE_ENDPOINT_LOGIN_V3, // ToDo Check if this login still used after Gigya implementation
        urlSessionActive: GSJSON_ENDPOINT + "sessionActive",
		urlResolveCountryLanguage: "/guestapi/v1/crowneplaza/" + pgData.country + "/" + pgData.language + "/web/resolveCountryLanguage?brandCode=" + pgData.brand + "&targetLanguage=" + pgData.language,
		/* temp value for testing */
		urlGetCountryLanguageContext: APIGEE_ENDPOINT + "channels/direct/countrylanguage/v1/getAndResolveCountryLanguageContext?brandCode=" + pgData.brand + "&locale=" + pgData.country + "_" + pgData.language,
		/* temp value for testing */
		urlGetSupportedLanguages: APIGEE_ENDPOINT + "channels/direct/countrylanguage/v1/getSupportedLanguages?brand=" + pgData.brand + "&language=" + pgData.language,
		urlHandleCountryLanguageCookies: APIGEE_ENDPOINT + "channels/direct/countrylanguage/v1/handleCookies?locale=" + pgData.country + "_" + pgData.language,
		urlChangeLanguage: APIGEE_ENDPOINT + "channels/direct/countrylanguage/v1/changeLanguage?brandCode=" + pgData.brand,
        urlJoinRewards: "/rewardsclub/" + pgData.country + "/" + pgData.language + "/join/register",
        /*urlJoinRewards: "https://qap.m.ihg.com/hotels/rewardsclub/"+ pgData.country + "/" + pgData.language + "/enrollment?successRedirectTo="+window.location.href+"&ihg-proxy=va1ihgdmob20",*/
        urlJoinKarma: "/karma/" + pgData.country + "/" + pgData.language + "/join/register",
		/*place holder for country/language selection*/
		urlCountryLanguagePopoverContent: "",
		/*need to point to the correct location in the future.*/
		urlCountryLanguagePushDownTranslation: "/static/dam/ihg/uhf/json/pushdown/pd-content.json",
		urlLanguageNotSupportedPushDownTranslation: "/static/dam/ihg/uhf/json/pushdown/pd-lang-not-supported.json",
        urlAccountManagement: "/rewardsclub/" + pgData.country + "/" + pgData.language + "/account-mgmt/home",
		previousDocumentHeight: $(document).outerHeight(),
        urlQsFeedback: "https://ihg.co1.qualtrics.com/jfe/form/SV_5d0Pj0egvNok4yp?CT_UID={{CT_UID}}&CT_REC={{CT_REC}}&CurrentURL={{CurrentURL}}&DeviceType=Mobile",

		/****************************************************
		 * This variable is set in _public.promptLogin() and read in doPostLoginLogoutAction()
		 * It is needed for the Public API ---- UHF.signInAndProceed()
		 ********************************************************/
		signInAndProceedURL: 0,
		signInAndExecuteCallback: 0,
		ihgSmartlingMapKey: pgData.country + "/" + pgData.language,

		/* private functions*/

		/************************************************************************************
		 * LOGIN/LOGOUT TO ACCOUNT - DEFAULT ACTION POST SERVER CALL
		 ***********************************************************************************/
        doPostLoginLogoutAction: function (newUserState) {
			page.consoleLog("STARTING DO-POST-LOGINLOGOUT ACTION");
			cookieUserState(newUserState);
            removeChase();

            if (!_public.reloadPage.isReloadRequired) {
                updateSignInformation();
                return;
            }

            if (newUserState === "ANONYMOUS") {
                removeSsoCookies();
            }

            if ((jQuery.type(_private.signInAndProceedURL) === "string")) {

				if (_private.signInAndProceedURL.indexOf('https') === 0) {
					window.location.assign(_private.signInAndProceedURL);
				}
                else if (_private.signInAndProceedURL.indexOf('http') === 0) {
					window.location.assign("https:" + _private.signInAndProceedURL.substring(5));
                } else {
				  //relative path case
                    window.location.assign(window.location.origin + _private.signInAndProceedURL);
				}
			}

            else {
				if (window.location.protocol !== "https:") {
					window.location.href = "https:" + window.location.href.substring(window.location.protocol.length);
				} else {
					window.location.replace(window.location.toString().replace(/#.*$/, "")); /*remove any trailing #n*/
				}
			}
			page.consoleLog("FINISHING DO-POST-LOGINLOGOUT ACTION");

		},

		setInternal: function (name) {
			_private.internal = name;
		},

        addingDPParam: function () {
			if (location.hostname.indexOf("ihg.com") == -1) {
				return "?dp=true"
			}
			return "";
		},

        setRewardsClubNavMenu: function (data) {
			var $mobileNavLinks = $uhf_Header.find(".mobileNavMenu");
			var $myAccount = $mobileNavLinks.find(".myAccount");
			var $signOut = $mobileNavLinks.find(".signOut");
			var $signIn = $mobileNavLinks.find(".signIn");
			var $bookNow = $mobileNavLinks.find(".bookNow");
			var $join = $mobileNavLinks.find(".join");

			$mobileNavLinks.find('.rc').hide();

            if (data.loginStatus.toLowerCase() !== ANONYMOUS) {
                if (data.loginStatus.toLowerCase() === EXPLICIT) {
					$myAccount.show();
					$signOut.show();
					$bookNow.show();
					$myAccount.attr(HREF, _private.urlAccountManagement);
                } else {
					$signIn.show().css('display','inline-block');
					$join.show().css('display','inline-block');
                    $myAccount.on('click', function (evt) {
                        evt.preventDefault();
						_public.promptLogin(_private.urlAccountManagement);
					});
				}
            } else {
				$signIn.show().css('display','inline-block');
				$join.show().css('display','inline-block');
			}

            $signOut.on('click', function (event) {
                event.preventDefault();
				var rememberMe = $uhf_Header.attr('data-uhf-rememberMe') || 'cookie';
                _public.fnLogOut(rememberMe, $uhf_Header, event);
			});
		}

	};

	var _public  = {
		/* public vars*/

		walletProfile: {},

		signInState: "",
		korenConsentNeeded: false,
        isApigeeOn: true,
        isOffersOn: true,
        isCampaignOn: false,
        isGuestPaymentInfoOn: false,
        reloadPage: { isReloadRequired: true, applicationType: "" },
        isSignEventFromApp: false,
		/* public security.*/
		doLogOut: {}, /*Main logout */

		/* public methods*/
		doOpen: {}, /* Opens wallet.*/
		doClose: {}, /* Closes the wallet.*/
		doToggle: {}, /* Toggle open/close.*/
		disableCountryLanguage: {}, /* disable country dropdown */
		hideHeader: {},
        hideFooter: {},
        hideHeaderNavigationMenu: {},
        isChinaDomain: {},
        isMainlandChina: {},
        handleUrlDomain: {},
        goToAccountManagement: {},
		getAbsoluteHost: {},

		/* public wallet actions*/
		openGigya: {}, /*Invoke Gigya.*/
		closeGigya: {}, /*Close Gigya.*/
		openLogin: {}, /*Close Gigya.*/
		promptLogin: {},

		/* entry points...*/
		onStartUp: {},
		onDocumentReady: {},

		footerPadding: 0,
		previousPageHeight: 0,
		previousWalletHeight: 0,

		/*public funtions*/
        fnLogOut: function (rememberMe, $busyElement, evt /*, options*/) {
			/*
			 * *********** IMPORTANT! ********
			 * **** IF ANY CHANGES ARE MADE TO THIS FUNCTION, MAKE SURE
			 * **** THEY ARE REPLICATED IN SESSION TIMEOUT. OTHERWISE, SESSION TIMEOUT MAY NOT
			 * **** LOG THE USER OUT.
			 * *******************************
			 */
			var rememberMeFlag = true,
				busyElement = $busyElement || $uhf_Header;

            if (rememberMe === 'false') {
                rememberMeFlag = false;
            } else if (rememberMe === 'cookie') {
                rememberMeFlag = ($.cookie(SSO_TOKEN_NAME)) ? true : false;
            }
            var newUserState = (rememberMeFlag) ? 'IMPLICIT' : 'ANONYMOUS';
            if (typeof evt != 'undefined') evt.preventDefault();
			/* CAll server */
            _public.doLogOut(rememberMeFlag).done(function (data) {

                /*
                 * *********** IMPORTANT! ********
                 * **** IF ANY CHANGES ARE MADE TO THIS FUNCTION, MAKE SURE
                 * **** THEY ARE REPLICATED IN SESSION TIMEOUT. OTHERWISE, SESSION TIMEOUT MAY NOT
                 * **** LOG THE USER OUT.
                 * *******************************
                 */
				// Ignore ssoImageTags on successfull logout and proceed further
                createSsoCookie(data.token);
				_private.doPostLoginLogoutAction(newUserState);
            })
			/* Server Error.
			 * Force remove sso cookie and reload page
			 * doing so will abandon the session
			 */
			.fail(function (jqXHR, textStatus /*, errorThrown*/) {
				dialogs.removeBusy($busyElement);
                    $.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com', path: '/' });
					$.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com.cn', path: '/' });
				_private.doPostLoginLogoutAction(newUserState);
			});
		}
	};

	/**
	 * Main init IIFE for doing anything that needs to be done BEFORE the document is ready.
	 * Note: Any code in this module will 'slow down' page rendering...
	 * Please keep this as small as possible and do not reference any DOM objects in here!
	 */


	_public.onStartUp = $(function () {
        requestFeatureToggle();
        getRedirectInterceptor();
	}());

	/**
	 * Main processing AFTER document is loaded and the DOM is ready.
	 * Note: This is the same exact thing as $(document).ready(function() {}
	 * Please refrain from adding any 'other' document.ready() calls.
	 */
	 _public.onDocumentReady = $(function () {
        $.urlParam = function (name) {
             var results = new RegExp('[\?&]' + name + '=([^&#]*)').exec(window.location.href);
            if (results == null) {
                return null;
             }
             else {
                return decodeURI(results[1]) || 0;
             }
         }



         var removeuhf = $.urlParam('removeuhf');
         var mobileApp = $.urlParam('mobileApp');
        if (removeuhf) {
            if (mobileApp) {
             $('.mobileNavManuWrapper').hide();
             }
            else {
             $('.mobileNavManuWrapper').show();
             }
         }
         else {
            $('.mobileNavManuWrapper').show();
         }
        _private.urlAccountManagement = "https://" + _public.getAbsoluteHost() + _private.urlAccountManagement;
        setupUHF();
		bindHeader();
		bindWallet();
		bindCountryLanguage();
		defaultInitializer();
       // requestLoginState();
        //Raise AEMTrackingJsonReady
        requestLoginState().then(() => {
        if (typeof window.isPageServedFromAEM !== "undefined"  && window.isPageServedFromAEM) {
                doAEMTrackingJsonReadyEvent();
             }
        });


        loadGigyaScript();
        handleChaseOffer();
        updateMobileLogoLinkToHDHomeWhenUsingNavComp();
        hideBookingModuleForMobileApp();
		feedbackQs();
		setApplicationWrapperZindex();

        if ($.cookie('sessionTimedOut') === 'true') {
            showSessionTimedOutMessage();
		}
	});

    /**
     *
     */
    function showSessionTimedOutMessage() {
        $.removeCookie("sessionTimedOut", { path: "/", domain: window.location.host });
        page.consoleLog("sessionTimedOut cookie was removed..." + $.cookie('sessionTimedOut'));
        $("#uhf_headerWrapper .error_message.notificationBar").slideDown("slow");
    }

    _public.promptLogin = function (nextStep) {
		/* switch to promptLogin view (but only if state is anon or implicit */
        if ((_public.signInState === "ANONYMOUS") || (_public.signInState === "IMPLICIT")) {
            if (typeof nextStep === "string") {
				_private.signInAndProceedURL = nextStep;
            } else if (typeof nextStep === "function") {
				_private.signInAndExecuteCallback = nextStep;
			}
			dialogs.clearAllMessages($('.form-dark-row'));
			/*page.consoleLog('switching to prompt view');*/
			_public.openLogin();

			/* start checking for any changes in header or footer height */
			monitorBodyHeight('on');
		}
	};
        //================= Handle Sign Asynchronous ==================

        /**
         *
         */
    function updateSignInformation() {
            $.idleTimer('destroy');
            requestLoginState();
            dialogs.reEnableEnterKey();
        if ($.cookie('sessionTimedOut') === 'true') {
                showSessionTimedOutMessage();
            }
            dialogs.removeBusy($uhf_Header);
        }


        /**
         * Set the option to reload the site after login/loguot
         * @param optionValue
         */
    _public.setReloadPageOptions = function (isReloadRequired, applicationType) {
        _public.reloadPage.isReloadRequired = isReloadRequired;
            _public.reloadPage.applicationType = applicationType;
        };

        /**
         * Trigger to event for the Sign State
         * @param newValue
         */
        function triggerChangeSignStateEvent(newValue) {
            $.event.trigger({
                type: "changeSignState.uhf",
                newValue: newValue
            });
        }

        /**
         *
         */
        Object.defineProperty(_public, "signInState", {
        set: function (val) {
                var oldValue = _public.signInState;
            if ((!oldValue && val) || (oldValue.toUpperCase() !== val.toUpperCase())) {
                    triggerChangeSignStateEvent(val);
                if (!_public.isSignEventFromApp) {
                        triggerChangeSignStateEvent(val);
                    }
                    _public.isSignEventFromApp = false;
                    this._signInState = val.toUpperCase();
                }
            },
        get: function () {
                return this._signInState;
            }
        });

        /**
         *
         */
        function changeSignStateHostedApp() {
            _public.isSignEventFromApp = true;
			_public.closeGigya(false);
            updateSignInformation();
        if (((typeof IHG_Constants != "undefined") ? IHG_Constants.IS_AEM_CONTENT : false)) {
                window.location.replace(window.location.toString().replace(/#.*$/, ""));
            }
        }

        $(document).on("changeSignState.hostedApp", changeSignStateHostedApp);

        //adding  trigger for gidya as they do not use jquery
        document.addEventListener("changeSignState.hostedApp", changeSignStateHostedApp);

        //==================================================================

        function changeModalSizeImplicitToAnonymus() {
        $(".login_modal .login_modal_container.show .login_modal_content").css("maxWidth", "1200px");
            updateSignInformation();
        }

        $(document).on("changeModalSize.implicitToAnonymus", changeModalSizeImplicitToAnonymus);
        document.addEventListener("changeModalSize.implicitToAnonymus", changeModalSizeImplicitToAnonymus);

        //==================================================================

    $(document).on('bodyHeightHasChanged', function () {
		var brandNavH = $brandNav.outerHeight();
		var headerH = $uhf_Header.outerHeight();
		var footerH = $uhf_footer.outerHeight();

        var darknessHeight = ($('body').outerHeight() - headerH + brandNavH - footerH);

        $('.darkenContent').css('top', headerH - brandNavH).css('height', darknessHeight);
	});

    function monitorBodyHeight(onOrOff) {
		$(document).trigger('bodyHeightHasChanged');
		var monitor = onOrOff || "";

        if (monitor == "on") {
			var previousBodyHeight = $('body').outerHeight();

            self.measureBodyInterval = setInterval(function () {
				var bodyHeight = $('body').outerHeight();
                if (Math.abs(previousBodyHeight - bodyHeight) > 0.5) {
						/*previousBodyHeight = bodyHeight;*/
						$(document).trigger('bodyHeightHasChanged');
					}
			}, 500);
		}
        else if (monitor == "off") {
			clearInterval(self.measureBodyInterval);
		}
	}


	function getParameterByName(name) {
		name = name.replace(/[\[]/, "\\[").replace(/[\]]/, "\\]");
		var regex = new RegExp("[\\?&]" + name + "=([^&#]*)"),
			results = regex.exec(location.search);
		return results === null ? "" : decodeURIComponent(results[1].replace(/\+/g, " "));
	}


    /**
     *
     */
    function setupUHF() {
        var hideUHFParam = (window.location.search.includes("?hideUHF") || window.location.search.includes("&hideUHF"))
        if (hideUHFParam && hideUHFParam === true) {
            _public.hideHeader();
            _public.hideFooter();
            $(".breadcrumb-container, .breadcrumb").hide();
        }
    }

    /**
     *
     */
    function hideBookingModuleForMobileApp() {
        if (window.location.search.indexOf('mobileApp=true') > -1) {
            // hide BCS/old resmod
            $(".booking-component, #reservation").hide();
        }
    }

    /**
     *
     */
	function requestFeatureToggle() {
        var cookieApigee = $.cookie("enableApigeeRedirect");
        var cookieOffersAndRecom = (getParameterByName("isOffersToogleOn")) ? getParameterByName("isOffersToogleOn") : $.cookie("isOffersToogleOn");
        var cookieCampaignOn = $.cookie("isCampaignToggleOn");

        if (cookieApigee) {
            _public.isApigeeOn = cookieApigee === "true";
        }

        if (cookieOffersAndRecom) {
        	_public.isOffersOn = cookieOffersAndRecom === "true";
        }

        if (cookieCampaignOn) {
        	_public.isCampaignOn = cookieCampaignOn === "true";
        }

        loadPolyfillGigyaScript();
	}


    /**
     *
     */
    function getRedirectInterceptor() {
        XMLHttpRequest.prototype.open = (function (open) {
            return function (method, url, async) {
                if (url.indexOf("/channels/direct/redirect/v1/getRedirect") > -1 && typeof pageType !== 'undefined' && pageType === "hoteldetail") {
                    var shouldUseCRRCookie = $.cookie("shouldUseCRR");
                    if (shouldUseCRRCookie && arguments[1] && arguments[1].indexOf("http") > -1) {
                        arguments[1] = url + "&shouldUseCRR=" + shouldUseCRRCookie;
                    }
                }
                open.apply(this, arguments);
            };
        })(XMLHttpRequest.prototype.open);
    }

	/************************************************************************************
	 * CREATE USER STATE COOKIE
	 ***********************************************************************************/
    function cookieUserState(userState) {
		page.consoleLog("COOKIE USER STATE");
		page.consoleLog("...USER STATE WILL NOW BE: " + userState);
		$.cookie('uhf_userstate', userState, { path: '/' });
	}

	/* Attach events to header elements...*/
	function bindHeader() {
		/* TODO:
		 * Where should we put this...*/
		$(function () {
			  $('[data-toggle="tooltip"]').tooltip();
			  $('[data-toggle="popover"]').popover();
		});
		/* TODO: REFACTOR
		 * 1. Close wallet before opening menu
		 * 2. Close menu before opening wallet anything else
		 */

        var $menuBtn = $('.menuCTA', '.mobileNavManuWrapper'),
            $innerNav = $('.mobileNavInner');

        var toggleMobileMenu = function (event) {
            $innerNav.stop();
            $($menuBtn).toggleClass('open');
            $('.menuCTA').parents('.mobileNavManuWrapper').toggleClass('open');
            $('i', $menuBtn).toggleClass('fa-bars').toggleClass('fa-close');
            $innerNav.slideToggle(300, function () {
                $innerNav.toggleClass('mobileNav-visible').toggleClass('mobileNav-hidden');
			});
        };

		    $(document).on('toggleIcon', function(g) {
		    var hostName = window.location.hostname;
			var brandname = $('.mobileNavManuWrapper').attr('data-uhf-brandname');
			var assetDomain = hostName.indexOf('.com.cn') > -1 ? "//digital.ihg.com.cn/" : "//digital.ihg.com/"
		        var b = $(".menuCTA", ".mobileNavManuWrapper");
		        if ($(b).children("img").hasClass("fa-close")) {
		            $(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav?fmt=png-alpha");
		            $(b).children("img").attr("alt", "Open");
		            $(b).children("img").attr("class", "fa fa-bars fa-2x");
		            if(brandname && (brandname === 'crowneplaza' || brandname === 'evenhotels'
		             || brandname === 'holidayinnclubvacations') || brandname === 'holidayinnresorts' || brandname === 'staybridge'){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-gray?fmt=png-alpha");
		            }
		            else if(brandname && (brandname === 'holidayinnexpress' || brandname === 'kimptonhotels'
		            || brandname === 'hotelindigo' || brandname === 'regent' || brandname === 'residences')){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-white?fmt=png-alpha");
		            }
		            else if(brandname && (brandname === 'candlewood')){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav-blue?fmt=png-alpha");
		            }
		            else{
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav?fmt=png-alpha");
		            }
		        } else if ($(b).children("img").hasClass("fa-bars")){
		            $(b).children("img").css("filter", "grayscale(1)");
		            $(b).children("img").attr("alt", "Close");
		            $(b).children("img").attr("class", "fa fa-close fa-2x");
		            if(brandname && (brandname === 'crowneplaza' || brandname === 'evenhotels'
		             || brandname === 'holidayinnclubvacations') || brandname === 'holidayinnresorts' || brandname === 'staybridge'){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-global-close-gray?fmt=png-alpha");
		            }
		            else if(brandname && (brandname === 'holidayinnexpress' || brandname === 'kimptonhotels'
		            || brandname === 'hotelindigo' || brandname === 'regent' || brandname === 'residences')){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-global-close-white?fmt=png-alpha");
		            }
		            else if(brandname && (brandname === 'candlewood')){
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-global-close-blue?fmt=png-alpha");
		            }
		            else{
		            	$(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-global-close?fmt=png-alpha");
		            }
		        }
		    });

        $(document).on('toggleMobileMenu', function (event) {
            toggleMobileMenu(event);
            $(document).trigger('toggleMobileHeaders');
			$(document).trigger('toggleIcon');
		});

        $menuBtn.on('click', function (evt) {
            $(document).trigger('toggleMobileMenu', evt);
        });

        // close when you click outside of the menu
		$(document).on('click', function (e) {

            if (!$(e.target).closest('.mobileNavInner, .menuCTA').length) {
                if ($innerNav.hasClass("mobileNav-visible")) {
                    $(document).trigger('toggleMobileMenu', e);
				}
			}
		});
	}

    /**
     * Method to show login modal
     */
    function showLoginModal(event) {
        if (event.detail.context.channelID && _private.aemChannel.toLowerCase() === event.detail.context.channelID.toLowerCase()) {
            var loginModalContainer = "#uhf_headerWrapper .login_modal .login_modal_container";
            var loginModalContainerContent = ".uhf_headerFooter .login_modal_container.show .login_modal_content";
            var loginModalContent = ".login_modal_content";
            var loginModalClose = ".login_modal_close";

            $("#uhf_headerWrapper .login_modal_background").addClass("show");
            $(loginModalContainer).addClass("show");

            if (_public.signInState === "IMPLICIT" || _public.signInState === "EXPLICIT") {
                $(loginModalContent).css("maxWidth", "600px");
                $(loginModalContainerContent).addClass("implicit_container");
            } else {
                $(loginModalContent).css("maxWidth", "1200px");
                $(loginModalContainerContent).removeClass("implicit_container");
            }
            if (_public.isChinaDomain()) {
                $(loginModalClose).addClass('login_modal_close_bg_china');
            } else {
                $(loginModalClose).addClass('login_modal_close_bg');
            }
            $("html").css('overflow', 'hidden');

            var brand = "6c";
            if (pgData.brand) {
                brand = pgData.brand;
                if (brand === "re" || brand === "ki") {
                    $(loginModalContainer).addClass("luxory_styles");
                }
            }
        }
    }

    // Event to listen when the Gigya login modal is ready to show
    document.addEventListener("ihgGigyaOnAfterScreenLoad", showLoginModal);


    /************************************************************************************
     * OPEN GIGYA - SERVER CALL
     ***********************************************************************************/
    _public.openLogin = function () {
        _public.openGigya();
    };


	/************************************************************************************
	 * OPEN GIGYA - SERVER CALL
	 ***********************************************************************************/
    _public.openGigya = function () {
		$("#uhf_headerWrapper .error_message.notificationBar").slideUp();
        if (!$("#uhf_headerWrapper .login_modal_background").hasClass("show") && !$.cookie("sessionTimedOut") && typeof gigya != 'undefined') {
            window.dispatchEvent(new CustomEvent("gigya-modal-open"));
            gigya.accounts.showScreenSet({
                screenSet: 'IHG-Login',
                startScreen: 'gigya-login-screen', //Specify the registration start screen, rather that the login one.
                containerID: 'gigyaLoginModalScreen',
                lang: UHF.localeGigya[$('#locale').val()],
                context: { channelID: 'AEM', brand: pgData.brand, domain: document.location.hostname }
            });
        } else {
            $(".error_message .errorSessiontTimeOut").show();
        }
	};

	/************************************************************************************
	 * CLOSE GIGYA - SERVER CALL
	 ***********************************************************************************/
    _public.closeGigya = function (removeCallbackIfPresent) {
		if (removeCallbackIfPresent && _private.signInAndExecuteCallback && typeof _private.signInAndExecuteCallback === 'function') {
            _private.signInAndExecuteCallback = null;
        }
        var brand = "6c";
        if (pgData.brand) {
            brand = pgData.brand;
        }
        $("#uhf_headerWrapper .login_modal_background").removeClass("show");
		$("#uhf_headerWrapper .login_modal .login_modal_container").removeClass("show");
		if (typeof gigya != 'undefined'){
		window.dispatchEvent(new CustomEvent("gigya-modal-close"));
        gigya.accounts.hideScreenSet({
            screenSet: 'IHG-Login',
            startScreen: 'gigya-login-screen', //Specify the registration start screen, rather that the login one.
            containerID: 'gigyaLoginModalScreen',
            context: { channelID: 'AEM', brand: brand, domain: document.location.hostname }
		});
	}
        $("html").css('overflow', 'visible');
    };

	/************************************************************************************
	 * Suppress header and footer for one-off uses of uhf
	 ***********************************************************************************/
    _public.hideHeader = function () {
	    $('.header-brandBarWrapper').removeClass('visible-sm visible-md visible-lg');
		$('.header-brandBarWrapper').hide();
		$('.utilityNavWrapper').removeClass('visible-sm visible-md visible-lg');
		$('.utilityNavWrapper').hide();
		$('#primary-nav').removeClass('visible-sm visible-md visible-lg');
		$('.mobileNavManuWrapper').addClass('hidden-xs');
		$('#primary-nav').hide();
	};

    _public.hideFooter = function () {
        $('footer#uhf_footerWrapper').hide();
	};

    _public.hideHeaderNavigationMenu = function () {

        $('.brandNav').hide();
	};

    /************************************************************************************
     * Go to Account Management
     ***********************************************************************************/
    _public.goToAccountManagement = function (fwDest, target) {
        fwDest = fwDest || "";
        target = target || "_self";
        var ssoToken = $.cookie(SSO_TOKEN_NAME);
        var host = _public.getAbsoluteHost();
        var urlAccountManagementLogin = "//" + host + "/rewardsclub/" + pgData.country + "/" + pgData.language + "/account-mgmt/login";
        if(ssoToken == "undefined" || ssoToken == undefined || ssoToken == "" || ssoToken == null){
        var form = $('<form action="' + urlAccountManagementLogin + '" method="post" target="' + target + '">' +
            '<input type="hidden" name="removeuhf" value="false">' +
            '<input type="hidden" name="ensightenEnabled" value="true">' +
            '<input type="hidden" name="fwdest" value="' + fwDest + '">' +
            '</form>');
        }
        else{
        	var form = $('<form action="' + urlAccountManagementLogin + '" method="post" target="' + target + '">' +
                    '<input type="hidden" name="ssoTokenHeader" value="' + ssoToken + '">' +
                    '<input type="hidden" name="removeuhf" value="false">' +
                    '<input type="hidden" name="ensightenEnabled" value="true">' +
                    '<input type="hidden" name="fwdest" value="' + fwDest + '">' +
                    '</form>');
        }
        $('body').append(form);
        form.submit();
    };


    /************************************************************************************
     * Go to Account Management
     ***********************************************************************************/
    _public.isChinaDomain = function () {
        return window.location.host.indexOf('.com.cn') > -1;
    };

	_public.isMainlandChina = function () {
        return pgData.akamaiCountryCode.toUpperCase() === 'CN';
    };

	/************************************************************************************
	 * Check if the URL should change to China domain
	 ***********************************************************************************/
    _public.handleUrlDomain = function (url) {
        if (_public.isChinaDomain() && url) {
            url = url.replace(".com/", ".com.cn/");
        }
        return url;
    };


    /************************************************************************************
     * Get ihg.com or ihg.com.cn base on the current host
     ***********************************************************************************/
    _public.getAbsoluteHost = function () {
        var host = ENV + "www.ihg.com";
        if (_public.isChinaDomain()) {
            host = host + ".cn";
        }
        return host;
    };


        /************************************************************************************
	 * Disable/Enable Exit Path in Header/Footer Brand Bars
	 ***********************************************************************************/
    _public.disableBrandBarLink = function () {
		 var $brandBarLinks = $('#uhf_headerWrapper .brandBar-link');
		 $brandBarLinks.removeAttr(HREF).removeAttr("title");
	 };

    /************************************************************************************
	 * Disable SignIn and Join buttons in Header Brand Bar in both, desktop and mobile
	 ***********************************************************************************/
    _public.disableSignInJoin = function () {
        function applyCss(el) {
            el.css("pointerEvents", "none");
            el.css("opacity", 0.45);
            el.parent().find("span").css("opacity", 0.45);
                }
                $('[data-uhf-hook="signInToggle"]').unbind();
        $('[data-uhf-hook="joinRewardsClub"]').on('click', function (e) {
                    e.stopPropagation();
                    e.preventDefault();
                });

                applyCss($('[data-uhf-hook="signInToggle"]'));
                applyCss($('[data-uhf-hook="joinRewardsClub"]'));
                applyCss($('.logIn.logIn-mobile .logIn-anonymous.logIn-State .logIn-link'));
      };

    /************************************************************************************
	 * Disable Join button in Header Brand Bar in both, desktop and mobile
	 ***********************************************************************************/
    _public.disableJoin = function () {
        function applyCss(el) {
            el.css("pointerEvents", "none");
            el.css("opacity", 0.45);
            el.parent().find("span").css("opacity", 0.45);
                }
        $('[data-uhf-hook="joinRewardsClub"]').on('click', function (e) {
                    e.stopPropagation();
                    e.preventDefault();
                });
                applyCss($('[data-uhf-hook="joinRewardsClub"]'));
				applyCss($('.logIn.logIn-mobile .logIn-anonymous.logIn-State .logIn-link:not([data-uhf-hook="signInToggle"])'));
      };

	/************************************************************************************
	 * Disable Country Language Dropdown
	 * disable popover on desktop and click event on mobile
	 * remove both font awesome 'fa-angle-up/down' and add only 'fa-angle-down'
	 ***********************************************************************************/
    _public.disableCountryLanguage = function () {
		$('#uhfCountryLanguageLink i.fa, #uhfCountryLanguageMobileLink i.fa').removeClass('fa-angle-up').removeClass('fa-angle-down').addClass('fa-angle-down');
		$('#uhfCountryLanguageLink').off('click.countryLanguagePopover')
		$('#uhfCountryLanguageMobileLink, #uhfCountryLanguageLink').addClass('disableCountryLanguage');
		$('#uhfCountryLanguageMobileContainer').hide();
	};
	/************************************************************************************
	 * Enable Country Language Dropdown
	 * Re-enable popover on desktop and click event on mobile
	 ***********************************************************************************/
	_public.enableCountryLanguage = function () {
		$('#uhfCountryLanguageMobileLink, #uhfCountryLanguageLink').removeClass('disableCountryLanguage');
		$('#uhfCountryLanguageLink').on('click.countryLanguagePopover', function () {
			$('#uhfCountryLanguageLink').popover('toggle');
		});
	};
	var logoutCalled = false;
	/************************************************************************************
	 * LOGOUT OF ACCOUNT - SERVER CALL
	 ***********************************************************************************/
	_public.doLogOut = function (rememberMe) {
		if (logoutCalled) {
            console.warn("Logout already called. Skipping duplicate request.");
            return;
        }
		logoutCalled = true; // Set the flag to true to prevent future calls
        if ((_public.signInState === "IMPLICIT")) {
            removeSsoCookies();
            $('#UHF_username').val("");
        }
		gigya.accounts.logout({callback:removeGltCookies});

        var ajaxOptions = {
            url: APIGEE_ENDPOINT_LOGOUT_V3,
            type: "POST",
            headers: {
                'X-IHG-API-KEY': APIGEE_APIKEY_VALUE,
                'X-IHG-SSO-TOKEN': $.cookie(SSO_TOKEN_NAME),
                'X-CDC-API-KEY': _private.getGigyaKey()
            },
			async: false,
			timeout: 3000
		};

		/* Ajax call to server... this returns the "promise" from the $.Deferred().*/
		if(logoutCalled) {
		return ajax.remoteJson(ajaxOptions);
		}
	};

	function loadGigyaScript() {
        var hostname =  window.location.hostname;
        if ( hostname.indexOf('.com') === -1) return;

        try {

            var userAgent = window.navigator.userAgent.toLowerCase();

            if(userAgent.indexOf("micromessenger") > -1){
                $.cookie('enableGigyaModal', false, { path: '/' });
                return;
            }

            var hostRegexMatch = hostRegex.exec(window.location.hostname);
            var hostDomain = hostRegexMatch[1];
            var gigyaDomain = "https://identity." + hostDomain + "/js/gigya.js?apikey=";
            var gigyaKey = _private.getGigyaKey();
            var gigyaScript = document.createElement("script");
            gigyaScript.type = "text/javascript";
            gigyaScript.setAttribute("async", "true");


            gigyaScript.setAttribute("src", gigyaDomain + gigyaKey + "&lang=" + pgData.language + "-" + pgData.country);

            window.__gigyaConf = { storageDomainOverride: 'identity.' + hostDomain };

            document.getElementsByTagName('head')[0].appendChild(gigyaScript);
        } catch (errorMsg) {
            console.log('Error within LoadGigyaScript():', errorMsg);
        }
    }

    _private.getGigyaKey = function () {
	    return $('#gigyaLoginModalScreen').data('gigyaGlobalKey');
    };

	/************************************************************************************
	 * ENRICH HEADER WITH USER INFO - SERVER CALL
	 ***********************************************************************************/
	_private.retrieveGuestInfo = function (action) {
			var methodArray = [];
        switch (action) {
				case 'status':
					methodArray = [this.retrieveMemberStatus()];
					return Promise.all(methodArray).then(function (data) {
						if (data && data.length > 0) {
							_private.userInfoWrapper.memberStatus = data[0];
							_private.statusData =  IHG_Page.Util.Apigee.assambleUserInfo(_private.userInfoWrapper);
						}
					});
				case 'login':
					methodArray = [this.retrieveMemberProfile(), this.retrieveSecureConsent()];
					return Promise.all(methodArray).then(function (data) {
						if (data && data.length > 0) {
							_private.userInfoWrapper.memberProfile = data[0];
							_private.userInfoWrapper.secureConsent = data[1];
							_private.loginData =  IHG_Page.Util.Apigee.assambleUserInfo(_private.userInfoWrapper);
                            $firstName = data[0].name.firstName;
                            // new chase integration to replace interact
                            beaconLogin(data[0]);
                            // tracking json data start
                            // var eID =  data[0].enterpriseId;
                             updateTrackingJson('eID', data[0].enterpriseId);
                             updateTrackingJson('pcrTravelType', data[0].travelProfiles[0].name.toUpperCase());
                             updateTrackingJson('pcrNumber', data[0].rewardsClubMemberNumber);
                             updateTrackingJson('membershipStatus', data[0].programs[0].levelDescription);
                             var profileProgram =  data[0].programs;
                             for(let i =0;i< profileProgram.length ; i++){
                             try {
                                    if (profileProgram[i].levelCode === "KAR" && window.trackingJson){
                                         if (!window.trackingJson.reservation) {
                                            return;
                                         }
                                          window.trackingJson.reservation.karmaMember = true;
                                    }
                                }catch (error) {
                                 }
                             }
                             let travelProfile;
                             if (data && data[0] && data[0].travelProfiles) {
                                 travelProfile =  data[0].travelProfiles;
                             }
                             if(undefined !== travelProfile){
                                 for(let j =0;j< travelProfile.length ; j++){
                                    if (travelProfile[j].default){
                                        updateTrackingJson('pcrTravelType', travelProfile[j].name.toUpperCase());
                                        break;
                                    }
                                 }
                             }
                            // tracking json data end
						}
					});
				case 'wallet':
				/*Guest Wifi requires the upcoming hotel reservations*/
				var urlValidation = window.location.href;
                if (urlValidation) {
                    if (urlValidation.indexOf("/guestwifi/") > -1) {
						return $.when(this.retrieveHotelReservations(), this.retrieveTierLevelThresholds()).always(function (resultHotelReservations, resultTierLevel) {
							if (resultHotelReservations && resultHotelReservations[1] && resultHotelReservations[1] === "success") {
									_private.userInfoWrapper.hotelReservations = resultHotelReservations[0];
								}

							if (resultTierLevel && resultTierLevel[1] && resultTierLevel[1] === "success") {
									_private.userInfoWrapper.tierLevelThresholds = resultTierLevel[0];
								}

								_private.walletData = IHG_Page.Util.Apigee.assambleUserInfo(_private.userInfoWrapper);

								var dataW = _private.walletData;
								if (dataW) {
									dataW.loginStatus = "EXPLICIT";
									handleExplicitState(dataW);
								}
							});
					} else {
						return $.when(this.retrieveTierLevelThresholds()).always(function (resultTierLevel) {
							_private.userInfoWrapper.hotelReservations = {};//Initializing it as empty object to avoid errors

							if (resultTierLevel && resultTierLevel[1] && resultTierLevel[1] === "success") {
									_private.userInfoWrapper.tierLevelThresholds = resultTierLevel[0];
								}

								_private.walletData = IHG_Page.Util.Apigee.assambleUserInfo(_private.userInfoWrapper);

								var dataW = _private.walletData;
								if (dataW) {
									dataW.loginStatus = "EXPLICIT";
									handleExplicitState(dataW);
								}
							});
					}
				}
				default:
                methodArray = [this.retrieveMemberProfile(),
						             this.retrieveMemberActivities(), this.retrieveMemberStatus(),
                this.retrieveTravelProfiles(), this.retrieveTierLevelThresholds()];
					return Promise.all(methodArray).then(function (data) {
						if (data && data.length > 0) {
							_private.userInfoWrapper.memberProfile = data[0];
							// tracking json data start
                            // var eID =  data[0].enterpriseId;
                             updateTrackingJson('eID', data[0].enterpriseId);
                             var profileProgram =  data[0].programs;
                             for(let i =0;i< profileProgram.length ; i++){
                                try {
                                    if (profileProgram[i].levelCode === "KAR" && window.trackingJson){
                                         if (!window.trackingJson.reservation) {
                                            return;
                                         }
                                          window.trackingJson.reservation.karmaMember = true;
                                    }
                                }catch (error) {
                                 }
                             }
                             let travelProfile;
                             if (data && data[0] && data[0].travelProfiles) {
                                  travelProfile =  data[0].travelProfiles;
                             }
                             if(undefined !== travelProfile){
                                  for(let j =0;j< travelProfile.length ; j++){
                                     if (travelProfile[j].default){
                                         updateTrackingJson('pcrTravelType', travelProfile[j].name.toUpperCase());
                                         break;
                                     }
                                  }
                             }
                            // tracking json data end
							//_private.userInfoWrapper.hotelReservations = data[1];
							_private.userInfoWrapper.memberActivities = data[1];
							_private.userInfoWrapper.memberStatus = data[2];
							_private.userInfoWrapper.travelProfiles = data[3];
							_private.userInfoWrapper.tierLevelThresholds = data[4];
							IHG_Page.Util.Apigee.assambleUserInfo(_private.userInfoWrapper);
						}
					});
			}
	};

	_private.retrieveSecureConsent = function () {

		var ajaxOptions = {
            url: APIGEE_ENDPOINT_CONSENT,
            headers: IHG_Page.Util.Apigee.ajaxHeader()
		};

		return ajax.remoteJson(ajaxOptions);

	};

    /**
     *
     * @returns {*|{always, promise, state, then}}
     */
	_private.retrieveMemberProfile = function () {
        var ajaxOptions = {
            url: APIGEE_ENDPOINT_MEMBER_PROFILE_2,
			headers: IHG_Page.Util.Apigee.ajaxHeader(),
			error: function() {
				let data = {};
                data.walletProfile = {}
                data.walletProfile.firstName = IHG_Page.Util.Apigee.getSSOToken().firstName;
				data.loginStatus = _private.statusData.loginStatus;
				utilNavLogin(data);

            }
		};
		return ajax.remoteJson(ajaxOptions);
	};

	_private.retrieveHotelReservations = function () {

		var ajaxOptions = {
            url: APIGEE_ENDPOINT_HOTEL_RESERVATIONS,
            headers: IHG_Page.Util.Apigee.ajaxHeader(),
			timeout: 3000
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_public.retrieveHotelProfileDetails = function (hotelMnemonic) {

        var endPoint = APIGEE_ENDPOINT_HOTEL_PROFILE_DETAILS.replace('{hotelMnemonic}', hotelMnemonic);
		var ajaxOptions = {
            url: endPoint,
            async: false,
            headers: IHG_Page.Util.Apigee.ajaxHeader()
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_private.retrieveMemberActivities = function () {

		var ajaxOptions = {
            url: APIGEE_ENDPOINT_MEMBER_ACTIVITIES,
            headers: IHG_Page.Util.Apigee.ajaxHeader()
		};
		ajaxOptions.url = _private.addingCustomParam(ajaxOptions.url, 'duration', 300);

		return ajax.remoteJson(ajaxOptions);
	};

	_private.retrieveMemberStatus = function () {
        var ajaxHeader = IHG_Page.Util.Apigee.ajaxHeader()
		ajaxHeader['X-CDC-API-KEY'] = _private.getGigyaKey();
		var ajaxOptions = {
            url: APIGEE_ENDPOINT_MEMBER_STATUS,
            headers: ajaxHeader
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_private.retrieveTravelProfiles = function () {

		var ajaxOptions = {
            url: APIGEE_ENDPOINT_TRAVEL_PROFILES,
            headers: IHG_Page.Util.Apigee.ajaxHeader()
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_private.retrieveTierLevelThresholds = function () {
		var currentYear = (new Date()).getFullYear();
        var endPoint = APIGEE_ENDPOINT_TIER_LEVEL_THRESHOLDS.replace('{membershipKey}', IHG_Page.Util.Apigee.membershipKey).
							replace('{endYear}', currentYear).replace('{startYear}', currentYear);
		var ajaxOptions = {
            url: endPoint,
            headers: IHG_Page.Util.Apigee.ajaxHeader()
			};

			return ajax.remoteJson(ajaxOptions);
	};


	_public.getCountryLanguagePushDownTranslation = function (pushDownType) {

		var pushDownURL = pushDownType === "CONFLICT" ? _private.urlCountryLanguagePushDownTranslation : _private.urlLanguageNotSupportedPushDownTranslation;

		page.consoleLog("getCountryLanguagePushDownTranslation url is " + pushDownURL);

		var ajaxOptions = {
			cache: true,
            url: pushDownURL
		};

		return ajax.remoteJson(ajaxOptions);
	};


	_public.getCountryLanguageContext = function () {
		var url = _private.urlGetCountryLanguageContext;
		page.consoleLog("country language context url is " + url);

		var ajaxOptions = {
            url: url,
            cache: false,
            headers: { 'X-IHG-API-KEY': APIGEE_APIKEY_VALUE, 'X-IHG-COUNTRYLANGUAGE': $.cookie("country_language") }
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_public.resolveCountryLanguage = function () {
		page.consoleLog("resolve country langage url is " + _private.urlResolveCountryLanguage);

		var ajaxOptions = {
            url: _private.urlResolveCountryLanguage
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_public.getSupportedLanguages = function (countryCode) {
		var url = _private.urlGetSupportedLanguages + "&targetCountry=" + countryCode;
		page.consoleLog("getSupportedLanguages url is " + url);

		var ajaxOptions = {
            url: url,
            cache: true,
            headers: { 'X-IHG-API-KEY': APIGEE_APIKEY_VALUE }
		};

		return ajax.remoteJson(ajaxOptions);
	};

	_public.handleCountryLanguageCookies = function (actionEvent) {
        var url = _private.urlHandleCountryLanguageCookies + "&actionEvent=" + actionEvent;
		page.consoleLog("handle country language cookies url is " + url);

		var ajaxOptions = {
            url: url,
            cache: true,
            headers: {
                'X-IHG-API-KEY': APIGEE_APIKEY_VALUE
            }
		};

		return ajax.remoteJson(ajaxOptions);
	};

    _public.clearPrivateInputVals = function () {
        if (!autofillFlag) {
		$('#UHF_password').val('');
		}
		$('#UHF_pinNumber').val('');
		$('#UHF_verifyPin').val('');
	};

	/************************************************************************************
	 * MAIN FUNCTIONS / EVENT BINDINGS
	 ***********************************************************************************/
	function bindCountryLanguage() {
        /** RETURNED DATA: returns all countries
         * {
         * 	countries: Array[248],	note: array of countries
         * 	imageTags: "", NOTE: images of C/L cookies drops. should only return only when cookieBroadcast is truen from _public.resolveCountryLanguage()
         * 	pushDownData: {
         * 		pushDownType: "",
         * 		redirectUrl: "https://www.ihg.com/hotels/us/en/reservation",
         * 		showLightBox: "false",
         * 		showPushDown: "false",	NOTE: returns "true" if URL and user C/L preference not match
         * 	}
         * }
         */
        _public.getCountryLanguageContext()
            .done(function (data) {
                var countryLanguageCookie = data.cookiesResponse.cookies[0].value;
                userCountryCode = countryLanguageCookie.split("$:")[0];
                userLanguageCode = countryLanguageCookie.split("$:")[1];
                cookieBroadcast = data.cookieBroadcast || 'false';
                $.cookie("country_language", countryLanguageCookie, { path: '/' });

                if (data && data.countries.length > 0) {
                    populateCountryDropdown(data);

                    if (data.pushDownData && data.pushDownData.showPushDown && data.pushDownData.showPushDown === "true" && !IHG_Page.IHG.BrazilConsent.showingBrazilConsent()) {
                        translateCountryLanguagePushDown(userLanguageCode, data.pushDownData.pushDownType, data.pushDownData.redirectUrl);
                    }

                    if (data.imageTags && data.imageTags !== "" && cookieBroadcast === "true") {
                        $uhfCountryLanguageImageContainer.append(data.imageTags);
                    }

                    /**
                     * UHF is ready, updates flag and triggers custom event.
                     * Once UHF is ready. Call following function which resides in ihg_page.js (IHG_Page.updateReadyState)
                     */
                    page.updateReadyState();

                } else {
                    page.consoleLog("data retrieved but status not OK in getting country language context");
                }
            })
            .fail(function (jqXHR, textStatus) {
                page.consoleLog('Unexpected server error in getting country language context  Msg=' + textStatus);
            });


		function matchCountryFlagToCookie() {
			var userCountryCode = ($.cookie('country_language')) ? $.cookie('country_language').split('$:')[0] : 'us';
			$('#uhfCountryLanguageLink img.language-icon, #uhfCountryLanguageMobileLink img.language-icon')
                .attr('src', _public.handleUrlDomain('//digital.ihg.com/is/image/ihg/uhf_' + userCountryCode + '?fmt=png-alpha'));
			$('#uhfCountryLanguageLink').css('display', 'block');
		}

        function createCountryLanguageCookies(data) {
            var arrayCookies = data.cookiesResponse.cookies;
            if (arrayCookies != null) {
                for (var i = 0; i < arrayCookies.length; i++) {
                    $.cookie(arrayCookies[i].name, arrayCookies[i].value, { path: '/' });
                }
            }
        }

		function populateCountryDropdown(data) {
			matchCountryFlagToCookie();

			for (var index = 0; index < data.countries.length; index++) {
				var currentCountry = data.countries[index];
				var option = $('<option/>').attr("value", currentCountry.gdsCode).text(currentCountry.name);

                if (index === 0) {
					option.attr("selected", "selected");
					populateLanguageDropdown(currentCountry.languages, 'onLoad');
				}

				$countryDropDown.append(option);
			}
		}

		 /**
		  * types: onChange, onLoad
		  * allow function to determine if request is coming from onLoad which loads cookie language
		  * else loads default language of the selected country
		  */
		 function populateLanguageDropdown(languages, type) {
			 var countryLanguageCookie;
			 if ($.cookie('country_language')) {
				 countryLanguageCookie = $.cookie('country_language').split('$:');
			 } else {
				 countryLanguageCookie = "us$:en".split('$:');
			 }
			 var userLanguage = (type === 'onLoad') ? countryLanguageCookie[2] : '';

			 var chosenLanguageIndex = 0;
            for (var index = 0; index < languages.length; index++) {
                if (languages[index].redirectLocale.toLowerCase() === countryLanguageCookie[2].toLowerCase()) {
					 chosenLanguageIndex = index;
 				 }
			 }

			 if (type === 'onLoad') {
				 $('#uhfCountryLanguageLink span.language-text, #uhfCountryLanguageMobileLink span.language-text')
					 .text(languages[chosenLanguageIndex].language);
			 }

			for (var index = 0; index < languages.length; index++) {
				var currentLanguage = languages[index];
				var languageDisplayString = "";
				var option = $('<option/>').attr("value", currentLanguage.redirectLocale);

                if (currentLanguage.translatedLanguage && currentLanguage.translatedLanguage !== '') {
					languageDisplayString = currentLanguage.translatedLanguage + " / ";
				}

				languageDisplayString += currentLanguage.language;
				option.text(languageDisplayString);
				$languageDropDown.append(option);

                if (currentLanguage.redirectLocale.toLowerCase() === userLanguage.toLowerCase()) {
					option.attr("selected", "selected");
				}
			}
		}

		/**
		 * take user's language code (cookie) and get the translated text/copy for the push-down than slide it down.
		 * Need to be rework with the translation service for future.
		 */
        function translateCountryLanguagePushDown(userLanguageCode, pushDownType, pushDownURL) {
			_public.getCountryLanguagePushDownTranslation(pushDownType).done(function (data) {
				var $currentLanguage = $('#UHF_language').val();
				var $uhf_clpdc = $('#uhf_countryLanguagePushDownContainer');

                if (data && data.pdContent && data.pdContent[userLanguageCode + '-' + $currentLanguage]) {
					var pdTranslated = data.pdContent[userLanguageCode + '-' + $currentLanguage];
					$uhf_clpdc.find('[data-uhf-clp="description"]').text(pdTranslated.description);
					$uhf_clpdc.find('[data-uhf-clp="subDescription"]').text(pdTranslated.subDescription);
					$uhf_clpdc.find('[data-uhf-clp="pdYes"]').text(pdTranslated.pdYes);
					$uhf_clpdc.find('[data-uhf-clp="pdNo"]').text(pdTranslated.pdNo);
                    if (pushDownType !== "CONFLICT") {
						$uhf_clpdc.find('[data-uhf-clp="pdYes"]').attr('onclick', "location.href= '" + pushDownURL + "'");
						$('#uhf_langNotSupported_yes').show();
						$('#uhf_countryLanguagePushDown_yes').hide();
					}
				}
				/*Guest Wifi should not show 'Default Language' Message*/
				var urlValidation = window.location.href;
                if (urlValidation) {
                    if (urlValidation.indexOf("/guestwifi/") > -1) {
						console.log('Guest Wifi site');
					} else {
						$uhf_countryLanguagePushDown.slideDown();
					}
				} else {
					$uhf_countryLanguagePushDown.slideDown();
				}


			});
		}

        $handleCLCookieTriggers.on("click.clPushDown", function (e) {
		    var clPushDownAction = $(this).val();
            _public.handleCountryLanguageCookies(clPushDownAction)
                .done(function (data) {
                    if (data && data.imageTags && data.imageTags !== "") {
                        $uhfCountryLanguageImageContainer.append(data.imageTags);
                    }
                    if (clPushDownAction.toLowerCase() === "yes") {
                        $.cookie("country_language", data.cookiesResponse.cookies[0].value, { path: '/' });
                        matchCountryFlagToCookie();
                    }
                    if ($uhf_countryLanguagePushDown.is(':visible')) {
                        $uhf_countryLanguagePushDown.slideUp();
                    }
                })
                .fail(function (jqXHR, textStatus) {
                    page.consoleLog('Unexpected server error in handling country language cookies  Msg=' + textStatus);
                });
		});

		/**
		 * Country/Lagunage Show Hide logic
		 */

		/* mobile view logic */
        $('#uhfCountryLanguageMobileLink').not('.disableCountryLanguage').on('click.countryLanguage', function () {
			/* re-declear following dom elements since it's been  moved by bs.popover*/
			var $uhfCountryLanguageMobileContainer = $('#uhfCountryLanguageMobileContainer'),
				$uhfLocaleSelection = $('#uhfLocaleSelection'),
				$uhfCountryLanguageMobileLink = $('#uhfCountryLanguageMobileLink');

            if (!$uhfCountryLanguageMobileLink.hasClass('disableCountryLanguage')) {
				/* if content was destroyed - pull it back in from _private.urlCountryLanguagePopoverContent */
                if ($uhfLocaleSelection.html() == '' && _private.urlCountryLanguagePopoverContent) {
					$uhfLocaleSelection.html(_private.urlCountryLanguagePopoverContent);
					sharedEventsHandler();
				}
				/* toggle country langualge */
                $uhfCountryLanguageMobileContainer.slideToggle(function () {
                    /* toggle class to indicate open/close state */
                    $uhfCountryLanguageMobileLink.find('i.fa').toggleClass('fa-angle-down fa-angle-up');
                });
            }
        });

        /* desktop popover logic */
        $('#uhfCountryLanguageLink').not('.disableCountryLanguage').popover({
            html: true,
            sanitize: false,
            trigger: 'manual',
            content: function () {
				/**
				 * pull content from #uhfLocaleSelection and assign to _private.urlCountryLanguagePopoverContent
				 * destory #uhfLocaleSelection innerHTML so only one copy of markup exist
				*/
				var $uhfLocaleSelection = $('#uhfLocaleSelection'),
					$uhfCountryLanguageLink = $('#uhfCountryLanguageLink');
				if (!_private.urlCountryLanguagePopoverContent) {
					_private.urlCountryLanguagePopoverContent = $uhfLocaleSelection.html();
					$uhfLocaleSelection.html('');
				}
				$uhfCountryLanguageLink.find('i.fa-angle-down').removeClass('fa-angle-down').addClass('fa-angle-up');
				return _private.urlCountryLanguagePopoverContent;
			}
        }).on('shown.bs.popover', function () {
			sharedEventsHandler();
			var $uhfCountryLanguageLink = $('#uhfCountryLanguageLink');

			/* create event to allow closing of popover when click outside of the popover */
			$('body').on('click.countryLanguageBodyPopover', function (e) {
				/* check to make sure the clicked target is not inside of the popover and not #uhfCountryLanguageLink */
				if (($('.popover').has(e.target).length == 0) && !$(e.target).is('#uhfCountryLanguageLink')) {
					e.stopPropagation();
					$uhfCountryLanguageLink.popover('hide');
				}
			});

			/* init a close function for the close button when popover is shown */
            $('#uhfCountryLanguageCTA > i.fa-times').on('click keydown', function (e) {
                if (e.type === 'click' || (e.type === 'keydown' && (e.key === 'Enter' || e.keyCode === 13))) {
                    e.stopPropagation();
                    $uhfCountryLanguageLink.popover('hide');
                }
            });
        }).on('hide.bs.popover', function () {
			var $uhfCountryLanguageLink = $('#uhfCountryLanguageLink');
			/* remove click from body when country language is close */
			$('body').off('click.countryLanguageBodyPopover');
			/* toggle class to indicate open/close state */
			$uhfCountryLanguageLink.find('i.fa-angle-up').toggleClass('fa-angle-down fa-angle-up');
        }).on('click.countryLanguagePopover', function (e) {
			var $uhfCountryLanguageLink = $('#uhfCountryLanguageLink');
			$uhfCountryLanguageLink.popover('toggle');
		});

		/* shared events handler between desktop & mobile */
		sharedEventsHandler();
        function sharedEventsHandler() {
			/* re-declear following dom elements since it's been  moved by bs.popover*/
			$countryDropDown = $("#uhfCountrySelection");
			$languageDropDown = $("#uhfLanguageSelection");
			$saveCountryLanguageForm = $("#uhfLocaleSelectionForm");
			$saveCountryLanguage = $("#uhfCountryLanguageCTA .buttonSave");
			$uhfCountryLanguageImageContainer = $("#uhfCountryLanguageImageContainer");

			/*
			 * When a new country is selected, clear previous language selection and populate new languages
			 */
            $countryDropDown.on("change", function () {
				_public.getSupportedLanguages($countryDropDown.find(":selected").val())
					.done(function (data) {
						$languageDropDown.empty();
						populateLanguageDropdown(data, 'onChange');
					})
					.fail(function (jqXHR, textStatus) {
						page.consoleLog('Unexpected server error in getting languages  Msg=' + textStatus);
					});
				showSave();
			});

            $languageDropDown.on("change", function () {
				showSave();
			});

			/**
			 * When save button is clicked after new country and language selection is made, make the ajax call to persist information.This call does a 302 redirect to the new url with country language replaced with the country-lang the user chooses.
			 */
            $saveCountryLanguage.on("click", function () {
                var redirectLocale = $languageDropDown.val() || "us_EN";
				var targetCountry = $countryDropDown.val() || pgData.defaultCountry;
				var targetLanguage = redirectLocale.split("_")[1] || pgData.defaultLanguage;

              	const metaTag = document.querySelector('meta[name="exploreData"]');

				if (metaTag) {
					var selector = `link[hreflang="${targetLanguage.toLowerCase()}"]`;
					if (targetCountry === 'ES' && targetLanguage === 'ES' ) {
						selecteor = `link[hreflang="${targetLanguage.toLowerCase()}"]`
					}

					if (targetCountry !== 'ES' && targetLanguage === 'ES' ) {
						selecteor = 'link[hreflang="es-US"]';
					}

					if (targetCountry === 'PT' && targetLanguage === 'PT' ) {
						selecteor = `link[hreflang="${targetLanguage.toLowerCase()}"]`
					}

					if (targetCountry === 'BR' && targetLanguage === 'PT' ) {
						selecteor = 'link[hreflang="pt-BR"]';
					}

					if (targetCountry === 'TW' && targetLanguage === 'ZH' ) {
						selecteor = 'link[hreflang="zh-tw"]';
					}

					if (targetCountry !== 'TW' && targetLanguage === 'ZH' ) {
						selecteor = `link[hreflang="${targetLanguage.toLowerCase()}"]`
					}

					const linkElement = document.querySelector(selector);
					if (linkElement) {
						const href = linkElement.getAttribute('href');
						if (href) {
							window.location.href = href;
						}

					}
				} else {
                	var actionUrl = _private.urlChangeLanguage
                                    + "&redirectLocale=" + redirectLocale
                					+ "&targetCountry=" + targetCountry
                					+ "&targetLanguage=" + targetLanguage
                					+ "&currentUrl=" + encodeURIComponent(window.location.href);
                  page.consoleLog("save country language url is : " + actionUrl);
                  var ajaxOptions = {
                      url: actionUrl,
                      type: 'GET',
                      async: false,
                      dataType: 'json',
                      headers: {
                           'X-IHG-API-KEY': APIGEE_APIKEY_VALUE
                      }
                  };

                   ajax.remoteJson(ajaxOptions)
                      .done(function (data) {
                          createCountryLanguageCookies(data);
                          window.location.href = data.url;
                      })
                   .fail(function (jqXHR, textStatus) {
                      page.consoleLog('Unexpected server error callng change language  Msg=' + textStatus);
                   });
                }

            });

            function showSave() {
				$('#uhfCountryLanguageCTA > .buttonSave').slideDown();
			}
		}
	}

	function bindWallet() {

	 	/***********************************************************************************
		 * Toggle Wallet Visibility... Slide IN/OUT...
		 ***********************************************************************************/

		  $walletToggle.on('click', function (evt) {
            if ((_public.signInState.toLowerCase() === EXPLICIT) && (!$(this).hasClass('signOut'))) {
				$walletToggle.attr(HREF, _private.urlAccountManagement);
            } else {
                //Commented below line to avoid the issue with links in small viewport
                //evt.preventDefault();
                _public.openLogin();
            }
		});

		/***********************************************************************************
		 * Sign In Visibility... Slide IN/OUT...
		 ***********************************************************************************/
        $('.login_modal_container').on('click', function (event) {
            if ($(event.target).is(".login_modal_close") || $(event.target).is(".login_modal_container.show")) {
        		_public.closeGigya(true);
            }
		});


        $('[data-uhf-hook="signInToggle"]').on('click', function () {
            _public.openLogin();
		});

		/**
		 * Check and see if this is the best way to assign even to future element.
		 * reason: .wallet-explicit.wallet-view a.logOut does not exist till logged-in and/or wallet is called out.
		 */
        $uhf_Header.on('click', 'a.logOut', function (evt) {
			var rememberMe = $(this).attr('data-uhf-rememberMe') || 'cookie';
            evt.preventDefault();

            dialogs.goBusy($(this), {
                imgSize: 20,
                container: $uhf_Header,
                position: 'overlap',
                type: 'uhf_circular-loader-50-black-alpha',
                width: 25
			});
			_public.fnLogOut(rememberMe, $(this), evt);
		});


	 	/***********************************************************************************
		 * IMPLICIT VIEW - JOIN NOW ACTION
	 	 ***********************************************************************************/
		$('.uhf_headerFooter .joinNow').on('click', function () {

			/* Launch external webpage for Join Now */
            if (pgData.brand !== 'ki') {
                window.location = "//" + IHG_Page.Header.getAbsoluteHost() + _private.urlJoinRewards;
            } else {
                window.location = "//" + IHG_Page.Header.getAbsoluteHost() + _private.urlJoinKarma;
            }
		});


	} /* END - bindWallet() */

	function requestLoginState() {
		/* Ajax request to get user info and populate the view based upon the login state */
        _public.userInfoPromise = _private.retrieveMemberStatus();
      return _private.retrieveGuestInfo('status').then(function () {
			var data = _private.statusData;
			if (data && data.loginStatus) {
                if (data.loginStatus === "ANONYMOUS") {
                 updateTrackingJson('loginType', 'ANONYMOUS');
					doForAllStates(data);
   					$.removeCookie('uhf_implicit_user', { path: '/' });
                    handleAnonymousState(data);
                    autofillFlag = false;
                } else if (data.loginStatus === "IMPLICIT") {
                    updateTrackingJson('loginType', 'IMPLICIT');
					data = JSON.parse($.cookie('uhf_implicit_user'));
					data.loginStatus = "IMPLICIT";
					$.cookie('uhf_implicit_user', JSON.stringify(data), { path: '/' });
	                doForAllStates(data);
                    handleImplicitState(data);
                } else if (data.loginStatus === "EXPLICIT") {
                    updateTrackingJson('loginType', 'EXPLICIT');
                   return _private.retrieveGuestInfo('login').then(function () {
						data = _private.loginData;
						$.cookie('uhf_implicit_user', JSON.stringify(data), { path: '/' });
                        beginSessionTimeOut(_private.urlSessionActive + _private.addingDPParam(), 600, 120, 300, '#numMinutesLeft', '#numSecondsLeft');
						doForAllStates(data);
						if (_private.signInAndExecuteCallback && typeof _private.signInAndExecuteCallback === 'function') {
                            _private.signInAndExecuteCallback();
                            _private.signInAndExecuteCallback = null;
                        }
					return _private.retrieveGuestInfo('wallet');
					});
                }
			} else {
					page.consoleLog("data retrieved but status not OK in retrieveGuestInfo");
			}
		});
	  }

    /**
     *
     */
    function removeSsoCookies() {
        if (window.location.host.indexOf('.ihg.com.cn') > -1) {
            $.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com.cn', path: '/' });
            if (_public.signInState === "IMPLICIT" || (window.location.href.indexOf('guestwifi') > -1)) {
                $.removeCookie('X-IHG-WEB-TOKEN', { domain: '.ihg.com.cn', path: '/' });
            }
        } else {
            if (window.location.host.indexOf('.ihg.com') > -1) {
                $.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com', path: '/' });
                if (_public.signInState === "IMPLICIT" || (window.location.href.indexOf('guestwifi') > -1)) {
                    $.removeCookie('X-IHG-WEB-TOKEN', { domain: '.ihg.com', path: '/' });
                }
            }
            else {
                $.removeCookie(SSO_TOKEN_NAME, { path: '/' });

                if (_public.signInState === "IMPLICIT" || (window.location.href.indexOf('guestwifi') > -1)) {
                    $.removeCookie('X-IHG-WEB-TOKEN', { path: '/' });
                }
            }
        }
    }

    function createSsoCookie(token) {
        if (token) {
			// Remove the current SSO Token in order to create a new one.
			removeSsoCookies();

            if (window.location.host.indexOf('.ihg.com.cn') > -1) {
                $.cookie(SSO_TOKEN_NAME, token, { domain: '.ihg.com.cn', path: '/' });
            }
            else {
                if (window.location.host.indexOf('.ihg.com') > -1) {
                    $.cookie(SSO_TOKEN_NAME, token, { domain: '.ihg.com', path: '/' });
                }
                else {
                    $.cookie(SSO_TOKEN_NAME, token, { path: '/' });
                }
            }
		}

	}

    /**
     *  This will remove the glt cookies
     */
	function removeGltCookies(){
        var cookieName = 'glt_3_soTo1VyehLDEhp6Wed4EzcKJlFU-lluR8CeSRZx06NhSJdSsvY37Xy_lS7kSmzxk';
        var domainName1 =   window.location.host;
        var domainName2 =  domainName1.substr(domainName1.split('.', 2).join('.').length);
        $.removeCookie(cookieName, { domain: '.'+ domainName1, path: '/' });
        $.removeCookie(cookieName, { domain: domainName2, path: '/' });
    }


    function loadPolyfillGigyaScript() {
        if (navigator.userAgent.match(/Trident\/7\./)) {
            if (typeof isPageServedFromAEM !== "undefined"  && typeof Symbol !== "function" && typeof Symbol.iterator !== "function") {
                var scriptTag = document.createElement('script');
                scriptTag.src = '//polyfill.io/v3/polyfill.js?features=Symbol%2CSymbol.iterator';
                scriptTag.async = false;
                document.getElementsByTagName('head')[0].appendChild(scriptTag);
            }
        }
    }

    $("#uhf_headerWrapper .logIn-explicit.logIn-State .logIn-link.logIn-block, .uhf_headerFooter .manageAccount .btnWallet, .wallet-head .titleFont.memberName, .walletSlot .walletSlotLink").click(function (event) {
        event.preventDefault();
        event.stopImmediatePropagation();
        _public.goToAccountManagement();
	});

    function feedbackQs() {
        if ($feedbackQs.length) {
            $feedbackQs.on('click', function (evt) {
                var ct_uid = window.localStorage.getItem("CT_UID") ? localStorage.getItem("CT_UID") : "";
                var ct_rec = !!(window.ClickTaleIsRecording && ClickTaleIsRecording());
                var currentUrl = encodeURIComponent(window.location.href);
                var feedbackURL = _private.urlQsFeedback
                    .replace('{{CT_UID}}', ct_uid)
                    .replace('{{CT_REC}}', ct_rec)
                    .replace('{{CurrentURL}}', currentUrl);
                $feedbackQs.attr(HREF, feedbackURL);
            });
        }
	}

    function utilNavLogin(data) {
		/* TODO: Remove redundant 'success' status check and create cached local variables for reuse */
		var $utilNavLogin = $uhf_Header.find('.logIn');
		var $currentState = $utilNavLogin.find('.logIn-' + data.loginStatus.toLowerCase());

		$utilNavLogin.find('.logIn-State').css('display', 'none');

        if (data.loginStatus.toLowerCase() != 'anonymous') {
            var wp = data.walletProfile, firstName = '', lastName = '', pointsBalance = '', memberLevelDisplay = '', priorityClubNumber = '';
            $(".logIn-link.logIn-link-logo").hide();
            // console.log('wp: ', wp);
            if (wp != null) {
                firstName = $firstName === "" ? wp.firstName : $firstName;
                lastName = wp.lastName;
                pointsBalance = wp.localizedPointsBalance;
                memberLevelDisplay = wp.memberLevelDisplay;
				priorityClubNumber = wp.priorityClubNumber;
				if (wp.localizedPointsBalance != undefined || wp.localizedPointsBalance != null) {
					$(".logIn-link.logIn-link-logo").show();
				}
			}

			$currentState.find('.user-first-name').text(firstName);
            $currentState.find(".user-first-name").closest('a').attr('aria-label' , 'Account Home');
			/* TODO move text points into markup so it can be translated. */
			$currentState.find('.user-points').text(pointsBalance);
			if(pointsBalance && typeof pointsBalance === 'number' && pointsBalance > 0){
				var formattedPointsBalance = new Intl.NumberFormat().format(pointsBalance);
				$currentState.find('.user-points').text(formattedPointsBalance);
			}
			if (pointsBalance == undefined && $currentState.find(".user-points")) {
			    $currentState.find(".user-points").parent().css('display', 'none');
			}
			$('.wallet-head a.memberName').text(firstName + ' ' + lastName);
			$('.wallet-head div.memberNumber span').eq(1).text(priorityClubNumber);
			$('.memberLevel span').text(memberLevelDisplay);
			$('.pie_progress__number').text(pointsBalance);


            if (data.loginStatus.toLowerCase() == EXPLICIT) {
				$('div.logIn-explicit a.logIn-link.logIn-block').attr(HREF, _private.urlAccountManagement);
			}
		}

		$currentState.css('display', 'inline-block');
	}

    function doForAllStates(data) {

		/*set walletState*/
		_public.signInState = data.loginStatus;
		_public.walletProfile = data.walletProfile
		/*set korean consent state*/
        if (data.walletProfile) {
			_public.koreanConsentNeeded = data.walletProfile.koreanConsentNeeded;
		}

		cookieUserState(data.loginStatus);

		utilNavLogin(data);
        /*if (pgData.brand === IHG_BRAND_CODE) {*/
        _private.setRewardsClubNavMenu(data);
        /*}*/
    }

	/*Anonymous state as default*/
	function defaultInitializer() {
        doForAllStates({ loginStatus: 'anonymous' });
	}

	function handleAnonymousState(data) {
        // remove chase session
        removeChase();

        $(document).trigger("uhf:anonymousStateEvent", data);
	}

	function handleImplicitState(data) {
		var wp = data.walletProfile,
			firstName = "",
			lastName = "",
			memNum = "";

		if (wp != null && typeof wp.firstName !== "undefined") {
			firstName = wp.firstName;
		}
		if (wp != null && typeof wp.lastName !== "undefined") {
			lastName = wp.lastName;
		}
		if (wp != null && typeof wp.priorityClubNumber !== "undefined") {
			memNum = wp.priorityClubNumber;
		}

		$('#UHF_username').val(memNum);
		$('.user-first-name').text(firstName);
		$('.user-first-name').closest('a').attr('aria-label' , 'Account Home');

        // remove chase session
        removeChase();

        $(document).trigger("uhf:implicitStateEvent", data);
	}

    function beaconLogin(data) {
        var loginData = data;
       // if session storage has the chaseCardHolder then skip offers call.
       if (window.sessionStorage.getItem("chaseCardHolder") == null) {
           $.ajax({
                   url: APIGEE_ENDPOINT + APIGEE_ENDPOINT_PARTNER_CREDIT_CARDS,
                   headers: {
                       'Content-Type': 'application/json',
                       'X-IHG-API-KEY': APIGEE_APIKEY_VALUE,
                       'X-IHG-SSO-TOKEN': $.cookie(SSO_TOKEN_NAME)
                   },
                   type: 'GET',
                   dataType: 'json',
                   async: false,
                   cache: true,
                   xhrFields: {
                       withCredentials: true
                   }
               })
               .done(function(data) {
                   console.log("partnerCreditCards call is success");
                   if (data.partnerCreditCards.length > 0) {
                        data.partnerCreditCards.forEach(function(partnerCreditCard){
                            console.log('partnerCreditCard is:: '+partnerCreditCard.cardProduct.productName);
                              if (partnerCreditCard.cardProduct.productName.toLowerCase().indexOf("chase") != -1){
                                   window.sessionStorage.setItem('chaseCardHolder', true);
                                    return;
                              } else {
                                     $(document).trigger('uhf:chaseEnable', loginData);
                              }
                        });
                   } else {
                        $(document).trigger('uhf:chaseEnable', loginData);
                   }


               })
               .fail(function(jqXHR, textStatus, errorThrown) {
                   console.log("Error occurred while calling 'partnerCreditCards' endpoint - HTTP STATUS: " + jqXHR.status + " MESSAGE: " + jqXHR.responseText);
               });

            }
            var evt = new CustomEvent("uhf:login", {detail:data});
            window.dispatchEvent(evt);
    }

    function removeChase() {
            $(document).trigger('uhf:chaseRemove');
    }

	function handleExplicitState(data) {
		var wp = data.walletProfile,
			ptsBal = wp.pointsBalance,
			ptsMax = wp.pointsForTopLevel,
			eliteStatusTracker = data.walletActivities.eliteStatusTracker,
			ebaData,
			template = {},
			renderedMarkup = {};
		if (ptsBal === 0) {
            setTimeout(function () {
				$(".dynamicMessaging.zeroPoints").show();
            }, 250);
		}

		if (eliteStatusTracker !== null) {
			/* If there are more than one objects in array use 2nd one else use 1st;
			 * the second object aheres to qualifying points requirements. Should never have more than 2
			 * data:[{object}], use the data[0]
			 * data:[{object},{object}], use the data[1]
			 */
			page.consoleLog('eliteStatusTracker:');
			page.consoleLog(JSON.stringify(eliteStatusTracker.data));
			var lenOfData =  eliteStatusTracker.data.length || 1;
			switch (lenOfData) {
                case 2:
					ebaData = eliteStatusTracker.data[1];
					break;
                default:
					ebaData = eliteStatusTracker.data[0];
			}
		}

		function isMaxed() {
			return (ptsBal > ptsMax);
		}

        Handlebars.registerHelper('cardart', function (mlc, iml, mpc) {
            var cardartPath = _public.handleUrlDomain("//digital.ihg.com/is/image/ihg/"),
				cardartName = "uhf_cardart-",
				cardartFormat = "?fmt=png-alpha",
				memLevelCode = mlc,
				memLevel = iml,
				memCountry = mpc;

			switch (memLevelCode) {

			/* RC 2.0 Change - Start */
			case "SPIRE":
				if (memLevel === "Royal Ambassador") {
					cardartName += "ambassador-royal";
				} else if (memLevel === "Ambassador") {
					cardartName += "ambassador-spire";
				} else if (memLevel === "BR") {
                        if (memCountry === "CN") {
						cardartName += "rc-spire";
					} else {
						cardartName += "rc-spire";
					}
				} else if (memLevel === "DR") {
                        if (memCountry === "CN") {
						cardartName += "rc-spire";
					} else {
						cardartName += "rc-spire";
					}
				} else {
					cardartName += "rc-spire";
				}
				break;
				/* RC 2.0 Change - End */

				case "PLATINUM":
					if (memLevel === "Royal Ambassador") {
						cardartName += "ambassador-royal";
					} else if (memLevel === "Ambassador") {
						cardartName += "ambassador-platinum";
					} else if (memLevel === "BR") {
                        if (memCountry === "CN") {
							cardartName += "br-platinum-zh";
						} else {
							cardartName += "br-platinum";
						}
					} else if (memLevel === "DR") {
                        if (memCountry === "CN") {
							cardartName += "dr-platinum-zh";
						} else {
							cardartName += "dr-platinum";
						}
					} else {
						cardartName += "rc-platinum";
					}
					break;

				case "GOLD":
					if (memLevel === "Royal Ambassador") {
						cardartName += "ambassador-royal";
					} else if (memLevel === "Ambassador") {
						cardartName += "ambassador-gold";
					} else if (memLevel === "BR") {
                        if (memCountry === "CN") {
							cardartName += "br-gold-zh";
						} else {
							cardartName += "br-gold";
						}
					} else if (memLevel === "DR") {
                        if (memCountry === "CN") {
							cardartName += "dr-gold-zh";
						} else {
							cardartName += "dr-gold";
						}
					} else {
						cardartName += "rc-gold";
					}
					break;

				case "CLUB":
					if (memLevel === "Royal Ambassador") {
						cardartName += "ambassador-royal";
					} else if (memLevel === "BR") {
                        if (memCountry === "CN") {
							cardartName += "br-club-zh";
						} else {
							cardartName += "br-club";
						}
					} else {
						cardartName += "rc-club";
					}
					break;

				default:
					cardartName += "rc-club";
			}

			return cardartPath + cardartName + cardartFormat;
		});

        Handlebars.registerHelper('trackerColor', function (mlc) {
			var memLevelCode = mlc,
				progressTrackerColor = "";

			switch (memLevelCode) {

				/* START : RC 2.0 */
				case "SPIRE":
					progressTrackerColor = "#b1181e";
					break;
				/* END : RC 2.0 */

				case "PLATINUM":
					progressTrackerColor = "#808c1d";
					break;

				case "GOLD":
					progressTrackerColor = "#00bbe7";
					break;

				case "CLUB":
					progressTrackerColor = "#d96930";
					break;

				default:
					progressTrackerColor = "#d96930";
			}

			return progressTrackerColor;
		});

        Handlebars.registerHelper('pbAnim', function (pb, pbMax) {
			if (isMaxed()) {
				return pbMax;
			} else {
				return pb;
			}
		});



		var $walletHead = $("#walletHead-template");
        if ($walletHead.length) {
			template = Handlebars.compile($walletHead.html());
			renderedMarkup = template(data);
			$walletHead.parent().html(renderedMarkup);
		}

		var $walletMemLevel = $("#walletMemLevel-template");
        if ($walletMemLevel.length) {
			template = Handlebars.compile($walletMemLevel.html());
			renderedMarkup = template(data);
			$walletMemLevel.parent().html(renderedMarkup);
		}

		var $walletPointsBal = $("#walletPointsBal-template");
        if ($walletPointsBal.length) {
			template = Handlebars.compile($walletPointsBal.html());
			var walletPointsBalContext = {
					data: data
			};
			renderedMarkup = template(walletPointsBalContext);
			$walletPointsBal.parent().html(renderedMarkup);
		}


		/* show Points Tracker message based on level */
        if (data.walletProfile.pointsBalance == 0) {
			$(".message-zeroPoints").show();
		}
        else if (data.walletProfile.membershipLevelCode == "CLUB") {
			$(".message-club").show();
		}
        else if (data.walletProfile.membershipLevelCode == "GOLD") {
			$(".message-gold").show();
		}
        else if (data.walletProfile.membershipLevelCode == "PLATINUM") {
			$(".message-platinum").show();
		}
		/* Start RC 2.0 Change */
        else if (data.walletProfile.membershipLevelCode == "SPIRE") {
			$(".message-spire").show();
		}
		/* End RC 2.0 Change */
		var $walletEBA = $("#walletEBA-template");
		if ($walletEBA.length && ebaData !== undefined) {
			template = Handlebars.compile($walletEBA.html());

			var ebaTemplateContext = {
					nextLevel: "",
					pointsRemainingToNextLevel: "",
					nightsToNextLevel: "",
					brandsToNextLevel: "",
					brandsThresholdNightsToNextLevel: "",
					nextLevelCircle: ""
				},
				ebaDataPT = ebaData.pointsThreshold,
				ebaDataNT = ebaData.nightsThreshold,
				ebaDataNL = ebaData.nextLevel,
				ebaDataBT = ebaData.brandsThreshold;

			var isRendereable = false;
			if (wp && wp.nextLevelDisplay) {
				ebaTemplateContext.nextLevel = wp.nextLevelDisplay;
				isRendereable = true;
			}
			if (ebaDataPT && ebaDataPT.localizedPointsRemainingToNextLevel) {
				ebaTemplateContext.pointsRemainingToNextLevel = ebaDataPT.localizedPointsRemainingToNextLevel;
				isRendereable = true;
			}
			if (ebaDataNT && ebaDataNT.nightsRemainingToNextLevel) {
				ebaTemplateContext.nightsToNextLevel = ebaDataNT.nightsRemainingToNextLevel;
				isRendereable = true;
			}
			if (ebaDataBT) {
				ebaTemplateContext.brandsToNextLevel = ebaDataBT.chainsRemainingToNextLevel;
				ebaTemplateContext.brandsThresholdNightsToNextLevel = ebaDataBT.nightsRemainingToNextLevel;
				isRendereable = true;
			}
			if (ebaDataNL) {
				ebaTemplateContext.nextLevelCircle = ebaDataNL.toLowerCase();
				isRendereable = true;
			}
			if (isRendereable) {
				renderedMarkup = template(ebaTemplateContext);
				$walletEBA.parent().html(renderedMarkup).show();
			}
		}
		/* Upcoming reservation */
		var $upComingResTmpl = $("#upComingRes-template");

        if ($upComingResTmpl.length) {
			var ResData = data.walletActivities.upcomingReservations.data[0] || false;

            if (ResData) {
				var hotelImg;

				/* TODO: Should there be a default image */
                if (ResData.imageUrls && ResData.imageUrls[0]) {
					hotelImg = ResData.imageUrls[0].url + '?wid=350';
				}

				var upComingResData = {
                    'upComingResURL': '/rewardsclub/' + pgData.country + '/' + pgData.language + '/account-mgmt/staysevents',
                    'hotelImg': hotelImg,
                    'hotelURL': ResData.hotelUrl,
                    'hotelName': ResData.hotelName,
                    'propertyLogo': _public.handleUrlDomain('//digital.ihg.com/is/image/ihg/uhf_' + ResData.brandCode.toLowerCase() + '?fmt=png-alpha'),
                    'checkInDate': ResData.checkInDate,
                    'checkInTime': ResData.checkInTime,
                    'checkOutDate': ResData.checkOutDate,
                    'checkOutTime': ResData.checkOutTime
				};

				/* TODO: if check-in/check-out time are not available don't display */
				template = Handlebars.compile($upComingResTmpl.html());
				renderedMarkup = template(upComingResData);
				var $upComingResContainer = $('#upComingResContainer');
				$upComingResContainer.html(renderedMarkup);
				var $upComingRes = $upComingResContainer.find('.upComingRes'),
					$hotelImg = $upComingResContainer.find('.hotelImg'),
					$hotelName = $upComingResContainer.find('.hotelName');
				var upComingResUrl = $upComingRes.attr('data-uhf-url'),
					hotelUrl = $hotelImg.attr('data-uhf-url');

				upComingResClickFunc($upComingRes, upComingResUrl);
				upComingResClickFunc($hotelImg, hotelUrl);
				upComingResClickFunc($hotelName, hotelUrl);
			}
		}

        function upComingResClickFunc($elem, url) {
            $elem.on('click', function (e) {
				e.stopPropagation();
				window.location.href = url;
			});
		}

		/*korean consent*/
		koreanconsent.showIfConsentNeeded("locked");

		//START  -  QC#7771
 		/*erased the loading bar part*/
		$(".pie_progress__number").text($(".pie_progress").attr("data-goallocalized"));

        let explicitStateEvent = new Event("explicitStateEvent");
        document.dispatchEvent(explicitStateEvent);

		$(document).trigger("uhf:explicitStateEvent", data);

        let explicitStateRegisterEvent = new Event("explicitStateRegisterEvent");
        document.dispatchEvent(explicitStateRegisterEvent);
	}

	/*session timeout*/
    function beginSessionTimeOut(sessionActiveURL, timeBeforeIdle, pollingInterval, countDownFrom) {
		 /*jquery timer bootstrap code*/
		 var minSelector = '#numMinutesLeft',
		     secSelector = '#numSecondsLeft',
			 idleTime = window.location.search.includes('?setIdleTime') || '',
			 countdownTime = window.location.search.includes('?countdownTime') || '',
		 	 singularSecondsSelector = "#singSec",
			 pluralSecondsSelector = "#pluralSec",
			 singularMinutesSelector = "#singMin",
			 pluralMinutesSelector = "#pluralMin";
		 /* For Automation testing only */
		 timeBeforeIdle = (page.getDebugState() && idleTime.length > 0) ? idleTime : timeBeforeIdle;
		 countDownFrom = (page.getDebugState() && countdownTime.length > 0) ? countdownTime : countDownFrom;
		 /* For Automation testing only */

		 $.idleTimeout('#sessionTimeoutCounter', '#staySignedInLink', {
				/*number of seconds before the countdown starts*/
			 	idleAfter: timeBeforeIdle,
				pollingInterval: pollingInterval,
				failedRequests: 5, /*After 5 attempts to keep session active fail (meaning a response does not come back with string OK), it stops pinging the server*/
            keepAliveURL: "", /*Removing the URL as it is no longer required*/
				serverResponseEquals: 'OK', /*The string server sends back as response*/
            onTimeout: function () {
					page.consoleLog('Time is out!');
					$(this).slideUp();

                var $busyElement = $uhf_Header,
                    rememberMeFlag = false;
                if (!(jQuery.type($.cookie(SSO_TOKEN_NAME)) === "undefined")) {
                    rememberMeFlag = ($.cookie(SSO_TOKEN_NAME)) ? true : false;
                } else {
						rememberMeFlag = false;
					}
					var	newUserState = (rememberMeFlag) ? 'IMPLICIT' : 'ANONYMOUS';
                $.cookie('sessionTimedOut', 'true', { path: '/', domain: window.location.host });
					/* CAll server */
                _public.doLogOut(rememberMeFlag).done(function (data) {
                    createSsoCookie(data.token);
						_private.doPostLoginLogoutAction(newUserState);
                })
					/* Server Error.
					 * Force remove sso cookie and reload page
					 * doing so will abandon the session
					 */
					.fail(function (jqXHR, textStatus /*, errorThrown*/) {
						dialogs.removeBusy($busyElement);
						$.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com', path: '/' });
						$.removeCookie(SSO_TOKEN_NAME, { domain: '.ihg.com.cn', path: '/' });
						_private.doPostLoginLogoutAction(newUserState);
					});
				},
            onIdle: function () {
					$(this).slideDown(); /* show the warning bar*/
					page.consoleLog('You are Idle...');
				},
            onCountdown: function (counter) {
					var minutes = Math.floor(counter / 60);
					var seconds = counter - minutes * 60;

                if ((minutes === 1) && (seconds === 59)) {
						$(this).find(pluralMinutesSelector).hide();
						$(this).find(singularMinutesSelector).show();
					}
					else if ((minutes === 0) && (seconds === 59)) {
						$(this).find(singularMinutesSelector).hide();
						$(this).find(pluralMinutesSelector).show();
					}
                if (seconds === 1) {
						$(this).find(pluralSecondsSelector).hide();
						$(this).find(singularSecondsSelector).show();
					}
					else if ((seconds === 59) || (seconds === 0)) {
						$(this).find(singularSecondsSelector).hide();
						$(this).find(pluralSecondsSelector).show();
					}

					 /* update the minutes */
                $(this).find(minSelector).html(minutes); /*update the seconds*/
                $(this).find(secSelector).html(seconds); /*update the seconds*/
					page.consoleLog('Counting Down the seconds .... .... ');
				},
            onResume: function () {
					$(this).slideUp(); /* hide the warning bar */
					page.consoleLog('Resuming Session Timer');
				},
				/* start the countdown from this many seconds */
				warningLength: countDownFrom
			});
		 page.consoleLog('Timeout Setup is done');
	}


    function handleChaseOffer() {

        $(document).on('click', "a[href*='creditcards.chase.com'],a[href*='creditcardsccstage.f9dev.com']", function(event) {

            event.preventDefault();

            // Save current page url to local storage to return from chase.
            window.localStorage.setItem('ihg_chase_offer_url', JSON.stringify(location.href));

            // Append ihgid parameter to Chase url with the value of s_ecid cookie
            var s_ecid = $.cookie('s_ecid');
            var href = $(this).attr('href');
            var queryParamPrefix = href.indexOf('?') == -1 ? "?" : "&";
            if (s_ecid != undefined || s_ecid != '') {
                if (href.indexOf('ihgid') == -1) {
                    href = href + queryParamPrefix + "ihgid=" + s_ecid;
                }
            }
            $(this).attr('href', href);

            var target = $(this).attr('target');
            if (target != null && target === '_blank') {
            	window.open(href);
            	return;
            }

            window.location.assign(href);

        });
	}

	function updateMobileLogoLinkToHDHomeWhenUsingNavComp() {
		// When using Navigation component in the AEM pages, the mobile logo link in uhf needs
		// to point to HD home as the navigation component wont have a way to link to HD Home.
		// This also means that there is no way for the user to get to brand home while in that
		// situation

		// The assumption is that the container that houses the logo, nav component and Book Now,
		// has an id that ends with "-header" eg #avid-header, #vignette-header
		var xfNavigation = $("div.cmp-experiencefragment[id*='-header']");
		var isPageHotelDetailOrSubpage = window.location.href.indexOf('hoteldetail') > -1;
		var isMobile = $(window).width() <= 767;
		if (xfNavigation.length > 0 && isPageHotelDetailOrSubpage && isMobile) {
			var hdHomeHref = $(xfNavigation).find("a.cmp-image__link").attr("href");
			$(".mobileNavMenuContainer .brandLogo-link").attr("href", hdHomeHref);
		}
	}


    //Set the z-index of applicationWrapper div only for AEM pages.
    function setApplicationWrapperZindex() {
        console.log("Here to set Z-index for applicationWrapper. Checking if isPageServedFromAEM:", window.isPageServedFromAEM);
        if (typeof window.isPageServedFromAEM !== "undefined"  && window.isPageServedFromAEM) {
            console.log("Setting Z-index");
            $("#applicationWrapper").css("z-index", "10");
        }
    }


	/* Return public methods.*/
	return _public;

}(uhf_jQuery, IHG_Page, IHG_Page.Data, IHG_Page.Util.Ajax, IHG_Page.Util.Dialogs, IHG_Page.Util.Validations, IHG_Page.IHG.KoreanConsent, IHG_Page.Util.Helpers));

/* Adding Hotel Detail Class to body tag*/
(function(){
		if(location.href.indexOf('hoteldetail') > 0){
			var addhdclass = function() {
				var $bodytag = $('body');
				if($bodytag != undefined && (!$bodytag.hasClass('hoteldetail'))){
					$bodytag.addClass('hoteldetail');
				}
			};
			addhdclass();
			$(document).ready(addhdclass);
		}
		else{
			var addnonhdclass = function() {
				var $bodytag = $('body');
				if($bodytag != undefined && (!$bodytag.hasClass('non-hd'))){
					$bodytag.addClass('non-hd');
				}
			};
			addnonhdclass();
			$(document).ready(addnonhdclass);
		}

})();
/* End of Adding Hotel Detail Class to body tag*/

/* Blocking meeting url links for china domain */
(function(){
	$(document).ready(function(){
		var hostName = window.location.hostname;
		var isChinaDomain = window.location.host.indexOf('.com.cn') > -1;
		if(isChinaDomain == true){
			$('a').each(function(){
				var hrefVal = $(this).attr('href');
				if(hrefVal && hrefVal.indexOf('http') > -1){
					var domain;
						try {
							domain = (new URL(hrefVal));
							domain = domain.hostname;
							if(domain.indexOf('meetings.ihg.com') > -1  || domain.indexOf('instantgroupbooking.ihg.com') > -1) {
								var siblingVal = $(this)[0].nextSibling.wholeText;
								if(siblingVal && siblingVal.indexOf(' >') == 0 || siblingVal.indexOf('>') == 0){
									$(this)[0].nextSibling.remove();
								}
								$(this).remove();
							}
						}
						catch(err) {

						}
				}
			});
		}
	});
})();

function updateTrackingJson(key, value) {
    try {
        if (window.trackingJson && typeof window.trackingJson === 'object') {
            window.trackingJson[key] = value;
            console.log('trackingJson["' + key + '"] updated to:', value);
        } else {
            console.warn('trackingJson is not available. "' + key + '" was not set.');
        }
    } catch (error) {
        console.error('Error updating trackingJson:', error);
    }
}

function doAEMTrackingJsonReadyEvent() {
  console.log("requestLoginState completed — running doAEMTrackingJsonReadyEvent");
  const event = new Event("AEMTrackingJsonReady");
  window.dispatchEvent(event);

  console.log("AEMTrackingJsonReady event dispatched");
}
/* end of Blocking meeting url links for china domain */
/* scroll to top of the search view in CRR and associated Pages - commented*/
/*
(function(){
	$(document).ready(function(){
		if($('#topOfPage') != undefined && $('#topOfPage').length > 0){
			document.getElementById('topOfPage').scrollIntoView();
		}
		else {
			if(location.href.indexOf('/payments') > 0){
				if($('#applicationWrapper') != undefined && $('#applicationWrapper').length > 0){
					document.getElementById('applicationWrapper').scrollIntoView();
				}
			}
		}
	});
})();
*/
/* End of scroll to top of the search view in CRR and associated Pages*/
/* end of header.js */

(function($, UHF) {
	var $primaryNav = $(".primary-nav");
	var UHF_brand = $("#UHF_brand").val();
	var exemptedBrands = ['re'];

	function isExempted(brand) {
		return (exemptedBrands.indexOf(brand) > -1) ? true : false;
	}
    
	function brandBar_sticky() {
		var scrollYValue = $(this).scrollTop();
		if (scrollYValue > fixPosition) {
			$primaryNav.addClass("UHF_sticky");
			$applicationWrapper.css("margin-top", $primaryNav.outerHeight(true) + 'px');
		} else {
			removeStickyBehavior();
		}
	};

	UHF.brandBar_nonSticky = function() {
		if(!isExempted(UHF_brand)){
			$(document).off('scroll', brandBar_sticky);
			removeStickyBehavior();
		}
	};

	var removeStickyBehavior = function() {
		$primaryNav.removeClass("UHF_sticky");
		$applicationWrapper.css("margin-top", 0);
	}

	if($primaryNav.length !== 0){
		var $applicationWrapper = $("#applicationWrapper"), fixPosition = $primaryNav.offset().top;
		if(!isExempted(UHF_brand)){
			$(document).on("scroll", brandBar_sticky);
		}
	}

})(uhf_jQuery, UHF = UHF || {});
/********************************************
* IHG_Page.Footer - footer.js
*********************************************/

var IHG_Page = IHG_Page || {};
	IHG_Page.Footer = (function ($, page, pgData) {

	"use strict"; // (ES5 - jshint.com :)
	/*jshint forin:true, noarg:true, noempty:true, eqeqeq:true, bitwise:true, strict:true,
	undef:true, unused:true, curly:true, browser:true, jquery:true, indent:4, maxerr:50 */
	/*exported*/
	/*global*/

	var _private = {

		/* private vars*/
		internal: "footer",

		/* private functions*/
		setInternal: function (name) {
			_private.internal = name;
		}
	};

	/* TODO: Refactor EU Cookie to follow the defined pattern */
	var _euModal = {
			timeout : 1,
			showEUModal: function () {
			var modal_timeout = 20;
			var defaultLanguage = pgData.defaultLanguage;
			var euCookieCountries = ["GB", "NO", "CZ", "DK", "EE", "FI", "HU", "IE", "PL", "RO", "AT", "BE", "BG", "CY", "FR", "DE", "GR", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES", "SE"];
			var akamai_country_pop = pgData.akamaiCountry;
			var country_pop = pgData.country || $('#UHF_country').val().toUpperCase();
			var language = pgData.language || $('#UHF_language').val();

			if ( akamai_country_pop ==""  && typeof  IHG != 'undefined' && typeof  IHG.Headers!= 'undefined' && typeof  IHG.Headers.AKAMAI_COUNTRY != 'undefined' ){
				akamai_country_pop = IHG.Headers.AKAMAI_COUNTRY.toUpperCase();
			}

			$("#dialog-euCookie").hide();

			if ( typeof jQuery.cookie('eu_cookie') === 'undefined' &&
				$.inArray(akamai_country_pop, euCookieCountries) > -1) {
				_euModal.launchEUCookieModal(modal_timeout);	/*duration(seconds)*/
			}

			if ($.cookie("eu_cookie") && ((akamai_country_pop && akamai_country_pop !== '' && $.inArray(akamai_country_pop.toUpperCase(), euCookieCountries) > -1) || (country_pop == "gb" && language == defaultLanguage))){
				$("#dialog-euCookie").show();
			}
			else{
				$("#dialog-euCookie").hide();
			}

			$(".euCookieCloseIcon").on("click", function(){
				$("#dialog-euCookie").hide();
				$.cookie("eu_cookie", "", {
                    path: "/"
                });
			});

			$("#dialog-euCookie").hover(
				function(){ clearTimeout(_euModal.timeout); },
				function(){ _euModal.timedModalClose(modal_timeout); }
			);
		},

		launchEUCookieModal: function (duration) {
			$("#dialog-euCookie").slideToggle(1000);
			$.cookie('eu_cookie', 'y', { path: '/' });
			_euModal.timedModalClose(duration);
		},

		timedModalClose: function (duration) {
			_euModal.timeout = setTimeout('jQuery("#dialog-euCookie").hide(); jQuery.cookie("eu_cookie", "", { path: "/" });', 1000 * duration);
		}

	};


var _public  = {

		/* public vars*/

		/* public methods*/

		/* entry points...*/
		onDocumentReady: {},
	};

	/* Main processing AFTER document is loaded and the DOM is ready.*/
	/* Note: This is the same exact thing as $(document).ready(function() {}*/
	/* Please refrain from adding any 'other' document.ready() calls.*/
	_public.onDocumentReady = $(function () {

		bindFooter();
        setupChina();
        disclaimerChina();
        clickListenerForFeedBack();
        clickListenerForFeedBackLink();
        replaceClass();
        keyBoardFocus()
	});

	/* how to use drawer:
	 *
	 * <span class="drawer-toggle" data-target="#sampleDrawer" data-toggle="drawer">Click here to open the drawer</span>
	 *
	 * <div id="sampleDrawer" class="drawer">
		 * <div class="drawer-outer">
			 * <div class="drawer-content">
			 * 		<span class="drawer-close" data-dismiss="drawer" aria-label="Close">X</span>
			 * 		<p>This is what's inside the drawer</p>
			 * </div>
		 * </div>
	 * </div>
	 *
	 */
	var uhfDrawer = {
		closeDrawer: function( $myDrawer ){
			var $drawer = $myDrawer.find('.drawer-outer');
			var $drawerContent = $myDrawer.find('.drawer-content');
			$drawer.animate({
					height:0
				}, {
					duration: 1000,
					start: function() {
						$drawerContent.css( "position", "absolute" );
						$drawer.removeClass('drawerOpen');
					},
			});
		},
		openDrawer: function( $myDrawer ){
			var $drawer = $myDrawer.find('.drawer-outer');
			var $drawerContent = $myDrawer.find('.drawer-content');
			$('html, body').animate({scrollTop : $('.drawer-toggle').offset().top },800);
			$drawer.animate({
					height:$drawerContent.outerHeight()
				}, {
					duration: 1000,
					start: function() {
						$drawer.addClass( "drawerOpen" );
					},
				complete: function(){
					$drawerContent.css( "position", "relative" );
					$drawer.css("height", "auto");
				}
			});
		},
		toggleDrawer: function( $myDrawer ){
			var $drawer = $myDrawer.find('.drawer-outer');
			var $drawerContent = $myDrawer.find('.drawer-content');
			$drawer.stop();
			if ( $drawer.hasClass( "drawerOpen" ) ){
				uhfDrawer.closeDrawer( $myDrawer );
			}
			else{
				uhfDrawer.openDrawer( $myDrawer );
			}
		},
		drawer: function(){
			$( "[data-toggle='drawer']" ).click( function(){
				var $drawer = $($( "[data-toggle='drawer']" ).attr("data-target"));
				uhfDrawer.toggleDrawer( $drawer );
			});

			$("[data-dismiss='drawer']").click( function(){
				var $drawer = $("[data-dismiss='drawer']").closest('.drawer');
				uhfDrawer.closeDrawer( $drawer );
			});
		}

	};

	// Attach events to footer elements...
	function bindFooter() {

		uhfDrawer.drawer();

		$("#destinationsList").hide();
		$("#topDestinationsIcon").addClass("topDestinationsIcon fa fa-plus-circle");

		$("#destinationsToggle").click(function() {
			$("#destinationsList").slideToggle("slow", function() {
				$("#topDestinationsIcon").toggleClass("fa-plus-circle");
				$("#topDestinationsIcon").toggleClass("fa-minus-circle");
			});
		});
	}

	// Attach events to feedback link...
    	function clickListenerForFeedBack() {
            $("#feedback").click(function() {
                console.log("looking for feedback element")
    			var feedbackElement = document.querySelector('div[class*="QSI"] div[id*="slider-control"],.QSIFeedbackButton button');
    			if(feedbackElement){
    			    console.log("click trigger")
    			    feedbackElement.click();
    			}else{
    			    console.log("feedbackElement not found")
    			}
    		});
    	}
        function keyBoardFocus() {
            var bpgDiv = document.querySelector('#uhf_footerWrapper .footerWrap .stackingModule.BPGstackingModule .drawer-toggle');
            var topDestDiv = document.querySelector('#uhf_footerWrapper .footerWrap .stackingModule .destinationsToggle');
            if (bpgDiv) {
                bpgDiv.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter') {
                        bpgDiv.click();
                        var BPGClose = document.querySelector('#uhf_footerWrapper #BPGdrawer .BPGdrawerOuter.drawer-outer.drawerOpen .BPGdrawer-close');
                        BPGClose.setAttribute('tabindex', '0');
                        var drawerBPGItems = document.querySelectorAll('#uhf_footerWrapper #BPGdrawer .BPGdrawerOuter.drawer-outer .BPGdrawer-item a');
                        drawerBPGItems.forEach(drawerBPGItem => {
                           drawerBPGItem.setAttribute('tabindex', '0');
                        });
                    }
                });
            }
            if (topDestDiv) {
                topDestDiv.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter') {
                        topDestDiv.click();
                    }
                });
            }
        }

    //Feedback" Option to XSVP/SVP Footer
        function clickListenerForFeedBackLink() {
            $("#feedbackLink").click(function() {
                var feedbackLinkElement = document.querySelector('a[class*="mobileNavLink"][id*="feedbackQs"]');
                if(feedbackLinkElement){
                    feedbackLinkElement.click();
                }
            });
        }

        function replaceClass() {
        	var windowWidth = $(window).innerWidth();
        	var feedbackID = document.getElementById('feedback');
        	var feedbackLinkID = document.getElementById('feedbackLink');
        	if (windowWidth < 767 && feedbackID && feedbackLinkID) {
        		var feedbackSpan = feedbackID.closest('.brandNav__navItem.feedback');
        		var feedbackLinkSpan = feedbackLinkID.closest('.brandNav__navItem.feedbackLink');
        		if(feedbackSpan && feedbackLinkSpan){
        			var firstXs = feedbackSpan.classList.contains('first-xs');
        			var secondSX = feedbackSpan.classList.contains('second-xs');
        			if(firstXs){
        				feedbackLinkSpan.classList.replace('second-xs','first-xs');
        			} else if(secondSX){
        				feedbackLinkSpan.classList.replace('first-xs','second-xs');
        			}
        		}
        	}
        }

        function setupChina(){
            if(typeof pgData === "object" && pgData !== null && typeof pgData.akamaiCountryCode === "string" && pgData.akamaiCountryCode.toUpperCase() === "CN"){
                $("#uhf_footerWrapper .uhf_twitter, #uhf_footerWrapper .uhf_facebook, #uhf_footerWrapper .uhf_instagram, #uhf_footerWrapper .uhf_pinterest, #uhf_footerWrapper .uhf_linkedin, #uhf_footerWrapper .uhf_youtube ").parent().remove();
            }
        }

        function disclaimerChina() {
            window.onload = (function () {
                if (IHG_Page.Header.isChinaDomain()) {
                    $('.footer-copyrightBlock .footer-copyrightText.cn-com-domain').show();
                    $('.footer-copyrightBlock .footer-copyrightText.com-domain').hide();
					$('.footer-disclaimerBlock .footer-disclaimerText com-domain').hide();
                } else {
                    $('.footer-copyrightBlock .footer-copyrightText.com-domain').show();
                    $('.footer-copyrightBlock .footer-copyrightText.cn-com-domain').hide();
					$('.footer-disclaimerBlock .footer-disclaimerText com-domain').show();
                }
            })(uhf_jQuery, IHG_Page);
        }

	// Return public methods.
	return _public;

}(uhf_jQuery, IHG_Page, IHG_Page.Data));
/* end of footer.js */

(function($, IHG_Page, pgData){
    try {
        if (typeof IHG_Page === 'undefined' || typeof pgData === 'undefined') throw 'Guard::IHG_Page is not available';
        /***********************************************************************************
         * Chase call
         ************************************************************************************
         * Headers :Context-type,X-IHG-API-Key
         * Query Params
         * Behaviour :Ajax call using jquery, returns json
         ************************************************************************************/
        var makeOffersCall = function makeOffersCall(user) {
            $.ajax({
                url: APIGEE_ENDPOINT + APIGEE_ENDPOINT_CHASE_OFFERS,
                data: JSON.stringify(user),
                headers: {
                    'Content-Type': 'application/json',
                    'X-IHG-API-KEY': APIGEE_APIKEY_VALUE
                },
                type: 'POST',
                dataType: 'json',
                async: false,
                cache: true,
                xhrFields: {
                    withCredentials: true
                }
            })
                .done(function (data) {
                    storeChase('acquisitionChaseSourceCodes', data.acquisitionSourceCodes.join(','));
                    storeChase( 'chaseOfferIdentifier', data.offerIdentifier);
                })
                .fail(function (jqXHR, textStatus, errorThrown) {
                    console.log("Error occurred while calling 'chaseoffers' endpoint - HTTP STATUS: " + jqXHR.status + " MESSAGE: " + jqXHR.responseText);
                });
        };

        // listens for the event to be fired from UHF
        $(document).on("uhf:chaseEnable", function ($document, data) {
            // console.log("uhf:chaseEnableData -> ", data);

            // formatting specific to expected object to be passed to endpoint
            var obj = {
                "name": {
                    "firstName": data.name.firstName,
                    "lastName": data.name.lastName
                },
                "address": {
                    "countryCode" : data.preferredAddress.countryCode,
                    "addressCityName" : data.preferredAddress.locality1 || '',
                    "addressStateCode" : data.preferredAddress.region1 || '',
                    "addressPostalCode" : data.preferredAddress.postalCode || '',
                    "addressLine1Text" : data.preferredAddress.line1 || '',
                    "addressLine2Text" : data.preferredAddress.line2 || ''
                },
                "partnerMemberIdentifier": data.rewardsClubMemberNumber
            };

            // data checking to make sure data.preferredAddress.countryCode is valid
            var dataCountryCode = data.preferredAddress.countryCode;

            if( pgData.akamaiCountryCode.toLowerCase() === "us" && undefined !== dataCountryCode && dataCountryCode.toLowerCase() === "us" && window.sessionStorage && window.sessionStorage.getItem("chaseOfferIdentifier") == null && window.location.pathname.indexOf('hoteldetail') == -1 && window.location.pathname.indexOf('us/en') > 1) {
                makeOffersCall(obj);
            }

        });

        $(document).on("uhf:chaseRemove", function(){
            sessionStorage.removeItem( 'acquisitionChaseSourceCodes' );
            sessionStorage.removeItem( 'chaseOfferIdentifier' );
            sessionStorage.removeItem( 'chaseCardHolder' );
        });

        var storeChase = function storeChase(name, data) {
            sessionStorage.setItem(name, JSON.stringify(data) );
        };
    } catch(e) {
        console.log("Error with UHF-ChaseV3 code: ", e);
    }
})(uhf_jQuery, IHG_Page, IHG_Page.Data);

(function ($){
	$(document).ready(function() {
        if (typeof IHG_Page !== 'undefined' && IHG_Page != null && typeof IHG_Page.Header !== 'undefined' && IHG_Page.Header != null && typeof IHG_Page.Header.isChinaDomain === 'function') {
            if (IHG_Page.Header.isChinaDomain()) {
                if ($(".brandNav__navItem.hideChinaLink").length){
                    $(".brandNav__navItem.hideChinaLink").remove();
                    $(".brandNav__navItem").removeClass("first-xs second-xs");
                    $(".brandNav__navItem:even").addClass("first-xs");
                    $(".brandNav__navItem:odd").addClass("second-xs");
                }
			}
            if (IHG_Page.Header.isMainlandChina()) {
                $("a.site-int-link[href*='hotel-packages'], a.site-int-link[href*='hotel-offers']").parent().hide();
            }
		}
	});
})(uhf_jQuery);
(function ($) {

    // variable declarations
    var pageType = window.location.href && window.location.href.indexOf('hoteldetail') > -1 ? 'hoteldetail' : 'brand';
	var hostName = window.location.hostname;
	var assetDomain = hostName.indexOf('.com.cn') > -1 ? "//digital.ihg.com.cn/" : "//digital.ihg.com/"

    /*menu handler*/
    if (hostName.search("ihg") === -1) {
        hostName = hostName.replace("evenhotels", "ihg");
        hostName = hostName + "/evenhotels";
    }

    var UHFwindowPath = "//" + hostName + window.location.pathname;

    if (UHFwindowPath !== undefined && UHFwindowPath !== "" && UHFwindowPath !== null) {
        $('.brandNav-list a[href="' + UHFwindowPath + '"]').parent().addClass("active");
        $('.mobileNavMenu-list-item a[href="' + UHFwindowPath + '"]').parent().addClass("active");
    }

    if ($('div.mobileNavManuWrapper.wrapper-UBE').length) {
        $('#uhf_headerWrapper').addClass('wrapper-UBE');
    } else if ($('div.mobileNavManuWrapper.wrapper-NON-UBE').length) {
        $('#uhf_headerWrapper').addClass('wrapper-NON-UBE');
    }
    /* For ana page*/
    if(window.location.href.indexOf("/japan/") > -1) {
       if($('body').hasClass("ana-page")) {
        $('.brandLogo-link').attr("href","https://www.ihg.com/japan/content/jp/ja/japan");
        }
    }

    $("li.brandNav-list-item").on("mouseover", function () {
        var anchWidth = $(this).find('a').width(),
            anchHalfWidth = parseInt(anchWidth / 2),
            subMenuObj = $(this).find("ul.UHF_menuSub"),
            subMenuObjHalfWidth = parseInt(subMenuObj.width() / 2),
            paddingRight = parseInt($(this).find('a').css("paddingRight")),
            paddingHalfRight = parseInt(paddingRight / 2),
            subMenuLeftVal = -(subMenuObjHalfWidth - (anchHalfWidth + paddingHalfRight));

        subMenuObj.css("left", subMenuLeftVal);
    });

    /*Toggle effect for mobile nav*/
    $(document).on('toggleMobileHeaders', function (e) {
        //? if hotel details
        if (typeof (pageType) !== "undefined" && pageType !== 'brand') {
            return false;
        }

        $(".mobileNavHeading")
            .find("ul")
            .slideToggle('fast', function () {
                $(".mobileNavHeading").toggleClass("open current")
            });
    });

    // Hamburger and Close Icon fix
    /*$(document).on('toggleIcon', function(g) {
        var b = $(".menuCTA", ".mobileNavManuWrapper");
        if ($(b).children("img").hasClass("fa-close")) {
            $(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-hamburger-nav?fmt=png-alpha");
            $(b).children("img").attr("alt", "Open");
            $(b).children("img").attr("class", "fa fa-bars fa-2x");
        } else if ($(b).children("img").hasClass("fa-bars")){
            $(b).children("img").attr("src", assetDomain + "is/image/ihg/xsvp-global-close?fmt=png-alpha");
            $(b).children("img").css("filter", "grayscale(1)");
            $(b).children("img").attr("alt", "Close");
            $(b).children("img").attr("class", "fa fa-close fa-2x");
        }
    });*/


    // ? active class assignment
    $("li.brandNav-list-item, li.mobileNavMenu-list-item").on("click", function (e) {
        $("li.brandNav-list-item, li.mobileNavMenu-list-item").removeClass("active");
        $(this).addClass("active");
    });

    $(document).ready(function(index) {
        $('.mobileNavMenu-subList').children('li').each(function () {
            var url=$(this).find('a').attr('href');
            if(url !="#") {
           	 if(!$(this).find('a').hasClass('uhfpopup')) {
                 $(this).find('a').unbind("click");
                 $(this).find('a').click(function(){
                 window.location.href=url;
                         })
 							}
                }
        })
        $('a[href^="#"]').each(function(){
                if($(this).hasClass('signIn')){
                    var oldUrl = $(this).attr("href");
                    var newUrl = oldUrl.replace("#", "javascript:void(0);");
                    $(this).attr("href", newUrl);
            }
        });
    });

})(uhf_jQuery);

