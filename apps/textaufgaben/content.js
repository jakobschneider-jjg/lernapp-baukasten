/* AUTOMATISCH ERZEUGT aus frei/rough.js, frei/kreide.js, src/fig_lw.js, src/zeichnungen.js, src/app.js – nicht von Hand ändern (zusammensetzen.py) */
var rough=function(){"use strict";function t(t,e,s){if(t&&t.length){const[n,o]=e,a=Math.PI/180*s,h=Math.cos(a),r=Math.sin(a);for(const e of t){const[t,s]=e;e[0]=(t-n)*h-(s-o)*r+n,e[1]=(t-n)*r+(s-o)*h+o}}}function e(t,e){return t[0]===e[0]&&t[1]===e[1]}function s(s,n,o,a=1){const h=o,r=Math.max(n,.1),i=s[0]&&s[0][0]&&"number"==typeof s[0][0]?[s]:s,c=[0,0];if(h)for(const e of i)t(e,c,h);const l=function(t,s,n){const o=[];for(const s of t){const t=[...s];e(t[0],t[t.length-1])||t.push([t[0][0],t[0][1]]),t.length>2&&o.push(t)}const a=[];s=Math.max(s,.1);const h=[];for(const t of o)for(let e=0;e<t.length-1;e++){const s=t[e],n=t[e+1];if(s[1]!==n[1]){const t=Math.min(s[1],n[1]);h.push({ymin:t,ymax:Math.max(s[1],n[1]),x:t===s[1]?s[0]:n[0],islope:(n[0]-s[0])/(n[1]-s[1])})}}if(h.sort(((t,e)=>t.ymin<e.ymin?-1:t.ymin>e.ymin?1:t.x<e.x?-1:t.x>e.x?1:t.ymax===e.ymax?0:(t.ymax-e.ymax)/Math.abs(t.ymax-e.ymax))),!h.length)return a;let r=[],i=h[0].ymin,c=0;for(;r.length||h.length;){if(h.length){let t=-1;for(let e=0;e<h.length&&!(h[e].ymin>i);e++)t=e;h.splice(0,t+1).forEach((t=>{r.push({s:i,edge:t})}))}if(r=r.filter((t=>!(t.edge.ymax<=i))),r.sort(((t,e)=>t.edge.x===e.edge.x?0:(t.edge.x-e.edge.x)/Math.abs(t.edge.x-e.edge.x))),(1!==n||c%s==0)&&r.length>1)for(let t=0;t<r.length;t+=2){const e=t+1;if(e>=r.length)break;const s=r[t].edge,n=r[e].edge;a.push([[Math.round(s.x),i],[Math.round(n.x),i]])}i+=n,r.forEach((t=>{t.edge.x=t.edge.x+n*t.edge.islope})),c++}return a}(i,r,a);if(h){for(const e of i)t(e,c,-h);!function(e,s,n){const o=[];e.forEach((t=>o.push(...t))),t(o,s,n)}(l,c,-h)}return l}function n(t,e){var n;const o=e.hachureAngle+90;let a=e.hachureGap;a<0&&(a=4*e.strokeWidth),a=Math.round(Math.max(a,.1));let h=1;return e.roughness>=1&&((null===(n=e.randomizer)||void 0===n?void 0:n.next())||Math.random())>.7&&(h=a),s(t,a,o,h||1)}class o{constructor(t){this.helper=t}fillPolygons(t,e){return this._fillPolygons(t,e)}_fillPolygons(t,e){const s=n(t,e);return{type:"fillSketch",ops:this.renderLines(s,e)}}renderLines(t,e){const s=[];for(const n of t)s.push(...this.helper.doubleLineOps(n[0][0],n[0][1],n[1][0],n[1][1],e));return s}}function a(t){const e=t[0],s=t[1];return Math.sqrt(Math.pow(e[0]-s[0],2)+Math.pow(e[1]-s[1],2))}class h extends o{fillPolygons(t,e){let s=e.hachureGap;s<0&&(s=4*e.strokeWidth),s=Math.max(s,.1);const o=n(t,Object.assign({},e,{hachureGap:s})),h=Math.PI/180*e.hachureAngle,r=[],i=.5*s*Math.cos(h),c=.5*s*Math.sin(h);for(const[t,e]of o)a([t,e])&&r.push([[t[0]-i,t[1]+c],[...e]],[[t[0]+i,t[1]-c],[...e]]);return{type:"fillSketch",ops:this.renderLines(r,e)}}}class r extends o{fillPolygons(t,e){const s=this._fillPolygons(t,e),n=Object.assign({},e,{hachureAngle:e.hachureAngle+90}),o=this._fillPolygons(t,n);return s.ops=s.ops.concat(o.ops),s}}class i{constructor(t){this.helper=t}fillPolygons(t,e){const s=n(t,e=Object.assign({},e,{hachureAngle:0}));return this.dotsOnLines(s,e)}dotsOnLines(t,e){const s=[];let n=e.hachureGap;n<0&&(n=4*e.strokeWidth),n=Math.max(n,.1);let o=e.fillWeight;o<0&&(o=e.strokeWidth/2);const h=n/4;for(const r of t){const t=a(r),i=t/n,c=Math.ceil(i)-1,l=t-c*n,u=(r[0][0]+r[1][0])/2-n/4,p=Math.min(r[0][1],r[1][1]);for(let t=0;t<c;t++){const a=p+l+t*n,r=u-h+2*Math.random()*h,i=a-h+2*Math.random()*h,c=this.helper.ellipse(r,i,o,o,e);s.push(...c.ops)}}return{type:"fillSketch",ops:s}}}class c{constructor(t){this.helper=t}fillPolygons(t,e){const s=n(t,e);return{type:"fillSketch",ops:this.dashedLine(s,e)}}dashedLine(t,e){const s=e.dashOffset<0?e.hachureGap<0?4*e.strokeWidth:e.hachureGap:e.dashOffset,n=e.dashGap<0?e.hachureGap<0?4*e.strokeWidth:e.hachureGap:e.dashGap,o=[];return t.forEach((t=>{const h=a(t),r=Math.floor(h/(s+n)),i=(h+n-r*(s+n))/2;let c=t[0],l=t[1];c[0]>l[0]&&(c=t[1],l=t[0]);const u=Math.atan((l[1]-c[1])/(l[0]-c[0]));for(let t=0;t<r;t++){const a=t*(s+n),h=a+s,r=[c[0]+a*Math.cos(u)+i*Math.cos(u),c[1]+a*Math.sin(u)+i*Math.sin(u)],l=[c[0]+h*Math.cos(u)+i*Math.cos(u),c[1]+h*Math.sin(u)+i*Math.sin(u)];o.push(...this.helper.doubleLineOps(r[0],r[1],l[0],l[1],e))}})),o}}class l{constructor(t){this.helper=t}fillPolygons(t,e){const s=e.hachureGap<0?4*e.strokeWidth:e.hachureGap,o=e.zigzagOffset<0?s:e.zigzagOffset,a=n(t,e=Object.assign({},e,{hachureGap:s+o}));return{type:"fillSketch",ops:this.zigzagLines(a,o,e)}}zigzagLines(t,e,s){const n=[];return t.forEach((t=>{const o=a(t),h=Math.round(o/(2*e));let r=t[0],i=t[1];r[0]>i[0]&&(r=t[1],i=t[0]);const c=Math.atan((i[1]-r[1])/(i[0]-r[0]));for(let t=0;t<h;t++){const o=2*t*e,a=2*(t+1)*e,h=Math.sqrt(2*Math.pow(e,2)),i=[r[0]+o*Math.cos(c),r[1]+o*Math.sin(c)],l=[r[0]+a*Math.cos(c),r[1]+a*Math.sin(c)],u=[i[0]+h*Math.cos(c+Math.PI/4),i[1]+h*Math.sin(c+Math.PI/4)];n.push(...this.helper.doubleLineOps(i[0],i[1],u[0],u[1],s),...this.helper.doubleLineOps(u[0],u[1],l[0],l[1],s))}})),n}}const u={};class p{constructor(t){this.seed=t}next(){return this.seed?(2**31-1&(this.seed=Math.imul(48271,this.seed)))/2**31:Math.random()}}const f=0,d=1,g=2,M={A:7,a:7,C:6,c:6,H:1,h:1,L:2,l:2,M:2,m:2,Q:4,q:4,S:4,s:4,T:2,t:2,V:1,v:1,Z:0,z:0};function k(t,e){return t.type===e}function b(t){const e=[],s=function(t){const e=new Array;for(;""!==t;)if(t.match(/^([ \t\r\n,]+)/))t=t.substr(RegExp.$1.length);else if(t.match(/^([aAcChHlLmMqQsStTvVzZ])/))e[e.length]={type:f,text:RegExp.$1},t=t.substr(RegExp.$1.length);else{if(!t.match(/^(([-+]?[0-9]+(\.[0-9]*)?|[-+]?\.[0-9]+)([eE][-+]?[0-9]+)?)/))return[];e[e.length]={type:d,text:`${parseFloat(RegExp.$1)}`},t=t.substr(RegExp.$1.length)}return e[e.length]={type:g,text:""},e}(t);let n="BOD",o=0,a=s[o];for(;!k(a,g);){let h=0;const r=[];if("BOD"===n){if("M"!==a.text&&"m"!==a.text)return b("M0,0"+t);o++,h=M[a.text],n=a.text}else k(a,d)?h=M[n]:(o++,h=M[a.text],n=a.text);if(!(o+h<s.length))throw new Error("Path data ended short");for(let t=o;t<o+h;t++){const e=s[t];if(!k(e,d))throw new Error("Param not a number: "+n+","+e.text);r[r.length]=+e.text}if("number"!=typeof M[n])throw new Error("Bad segment: "+n);{const t={key:n,data:r};e.push(t),o+=h,a=s[o],"M"===n&&(n="L"),"m"===n&&(n="l")}}return e}function y(t){let e=0,s=0,n=0,o=0;const a=[];for(const{key:h,data:r}of t)switch(h){case"M":a.push({key:"M",data:[...r]}),[e,s]=r,[n,o]=r;break;case"m":e+=r[0],s+=r[1],a.push({key:"M",data:[e,s]}),n=e,o=s;break;case"L":a.push({key:"L",data:[...r]}),[e,s]=r;break;case"l":e+=r[0],s+=r[1],a.push({key:"L",data:[e,s]});break;case"C":a.push({key:"C",data:[...r]}),e=r[4],s=r[5];break;case"c":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"C",data:t}),e=t[4],s=t[5];break}case"Q":a.push({key:"Q",data:[...r]}),e=r[2],s=r[3];break;case"q":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"Q",data:t}),e=t[2],s=t[3];break}case"A":a.push({key:"A",data:[...r]}),e=r[5],s=r[6];break;case"a":e+=r[5],s+=r[6],a.push({key:"A",data:[r[0],r[1],r[2],r[3],r[4],e,s]});break;case"H":a.push({key:"H",data:[...r]}),e=r[0];break;case"h":e+=r[0],a.push({key:"H",data:[e]});break;case"V":a.push({key:"V",data:[...r]}),s=r[0];break;case"v":s+=r[0],a.push({key:"V",data:[s]});break;case"S":a.push({key:"S",data:[...r]}),e=r[2],s=r[3];break;case"s":{const t=r.map(((t,n)=>n%2?t+s:t+e));a.push({key:"S",data:t}),e=t[2],s=t[3];break}case"T":a.push({key:"T",data:[...r]}),e=r[0],s=r[1];break;case"t":e+=r[0],s+=r[1],a.push({key:"T",data:[e,s]});break;case"Z":case"z":a.push({key:"Z",data:[]}),e=n,s=o}return a}function m(t){const e=[];let s="",n=0,o=0,a=0,h=0,r=0,i=0;for(const{key:c,data:l}of t){switch(c){case"M":e.push({key:"M",data:[...l]}),[n,o]=l,[a,h]=l;break;case"C":e.push({key:"C",data:[...l]}),n=l[4],o=l[5],r=l[2],i=l[3];break;case"L":e.push({key:"L",data:[...l]}),[n,o]=l;break;case"H":n=l[0],e.push({key:"L",data:[n,o]});break;case"V":o=l[0],e.push({key:"L",data:[n,o]});break;case"S":{let t=0,a=0;"C"===s||"S"===s?(t=n+(n-r),a=o+(o-i)):(t=n,a=o),e.push({key:"C",data:[t,a,...l]}),r=l[0],i=l[1],n=l[2],o=l[3];break}case"T":{const[t,a]=l;let h=0,c=0;"Q"===s||"T"===s?(h=n+(n-r),c=o+(o-i)):(h=n,c=o);const u=n+2*(h-n)/3,p=o+2*(c-o)/3,f=t+2*(h-t)/3,d=a+2*(c-a)/3;e.push({key:"C",data:[u,p,f,d,t,a]}),r=h,i=c,n=t,o=a;break}case"Q":{const[t,s,a,h]=l,c=n+2*(t-n)/3,u=o+2*(s-o)/3,p=a+2*(t-a)/3,f=h+2*(s-h)/3;e.push({key:"C",data:[c,u,p,f,a,h]}),r=t,i=s,n=a,o=h;break}case"A":{const t=Math.abs(l[0]),s=Math.abs(l[1]),a=l[2],h=l[3],r=l[4],i=l[5],c=l[6];if(0===t||0===s)e.push({key:"C",data:[n,o,i,c,i,c]}),n=i,o=c;else if(n!==i||o!==c){x(n,o,i,c,t,s,a,h,r).forEach((function(t){e.push({key:"C",data:t})})),n=i,o=c}break}case"Z":e.push({key:"Z",data:[]}),n=a,o=h}s=c}return e}function w(t,e,s){return[t*Math.cos(s)-e*Math.sin(s),t*Math.sin(s)+e*Math.cos(s)]}function x(t,e,s,n,o,a,h,r,i,c){const l=(u=h,Math.PI*u/180);var u;let p=[],f=0,d=0,g=0,M=0;if(c)[f,d,g,M]=c;else{[t,e]=w(t,e,-l),[s,n]=w(s,n,-l);const h=(t-s)/2,c=(e-n)/2;let u=h*h/(o*o)+c*c/(a*a);u>1&&(u=Math.sqrt(u),o*=u,a*=u);const p=o*o,k=a*a,b=p*k-p*c*c-k*h*h,y=p*c*c+k*h*h,m=(r===i?-1:1)*Math.sqrt(Math.abs(b/y));g=m*o*c/a+(t+s)/2,M=m*-a*h/o+(e+n)/2,f=Math.asin(parseFloat(((e-M)/a).toFixed(9))),d=Math.asin(parseFloat(((n-M)/a).toFixed(9))),t<g&&(f=Math.PI-f),s<g&&(d=Math.PI-d),f<0&&(f=2*Math.PI+f),d<0&&(d=2*Math.PI+d),i&&f>d&&(f-=2*Math.PI),!i&&d>f&&(d-=2*Math.PI)}let k=d-f;if(Math.abs(k)>120*Math.PI/180){const t=d,e=s,r=n;d=i&&d>f?f+120*Math.PI/180*1:f+120*Math.PI/180*-1,p=x(s=g+o*Math.cos(d),n=M+a*Math.sin(d),e,r,o,a,h,0,i,[d,t,g,M])}k=d-f;const b=Math.cos(f),y=Math.sin(f),m=Math.cos(d),P=Math.sin(d),v=Math.tan(k/4),S=4/3*o*v,O=4/3*a*v,L=[t,e],T=[t+S*y,e-O*b],D=[s+S*P,n-O*m],A=[s,n];if(T[0]=2*L[0]-T[0],T[1]=2*L[1]-T[1],c)return[T,D,A].concat(p);{p=[T,D,A].concat(p);const t=[];for(let e=0;e<p.length;e+=3){const s=w(p[e][0],p[e][1],l),n=w(p[e+1][0],p[e+1][1],l),o=w(p[e+2][0],p[e+2][1],l);t.push([s[0],s[1],n[0],n[1],o[0],o[1]])}return t}}const P={randOffset:function(t,e){return G(t,e)},randOffsetWithRange:function(t,e,s){return E(t,e,s)},ellipse:function(t,e,s,n,o){const a=T(s,n,o);return D(t,e,o,a).opset},doubleLineOps:function(t,e,s,n,o){return $(t,e,s,n,o,!0)}};function v(t,e,s,n,o){return{type:"path",ops:$(t,e,s,n,o)}}function S(t,e,s){const n=(t||[]).length;if(n>2){const o=[];for(let e=0;e<n-1;e++)o.push(...$(t[e][0],t[e][1],t[e+1][0],t[e+1][1],s));return e&&o.push(...$(t[n-1][0],t[n-1][1],t[0][0],t[0][1],s)),{type:"path",ops:o}}return 2===n?v(t[0][0],t[0][1],t[1][0],t[1][1],s):{type:"path",ops:[]}}function O(t,e,s,n,o){return function(t,e){return S(t,!0,e)}([[t,e],[t+s,e],[t+s,e+n],[t,e+n]],o)}function L(t,e){if(t.length){const s="number"==typeof t[0][0]?[t]:t,n=j(s[0],1*(1+.2*e.roughness),e),o=e.disableMultiStroke?[]:j(s[0],1.5*(1+.22*e.roughness),z(e));for(let t=1;t<s.length;t++){const a=s[t];if(a.length){const t=j(a,1*(1+.2*e.roughness),e),s=e.disableMultiStroke?[]:j(a,1.5*(1+.22*e.roughness),z(e));for(const e of t)"move"!==e.op&&n.push(e);for(const t of s)"move"!==t.op&&o.push(t)}}return{type:"path",ops:n.concat(o)}}return{type:"path",ops:[]}}function T(t,e,s){const n=Math.sqrt(2*Math.PI*Math.sqrt((Math.pow(t/2,2)+Math.pow(e/2,2))/2)),o=Math.ceil(Math.max(s.curveStepCount,s.curveStepCount/Math.sqrt(200)*n)),a=2*Math.PI/o;let h=Math.abs(t/2),r=Math.abs(e/2);const i=1-s.curveFitting;return h+=G(h*i,s),r+=G(r*i,s),{increment:a,rx:h,ry:r}}function D(t,e,s,n){const[o,a]=F(n.increment,t,e,n.rx,n.ry,1,n.increment*E(.1,E(.4,1,s),s),s);let h=q(o,null,s);if(!s.disableMultiStroke&&0!==s.roughness){const[o]=F(n.increment,t,e,n.rx,n.ry,1.5,0,s),a=q(o,null,s);h=h.concat(a)}return{estimatedPoints:a,opset:{type:"path",ops:h}}}function A(t,e,s,n,o,a,h,r,i){const c=t,l=e;let u=Math.abs(s/2),p=Math.abs(n/2);u+=G(.01*u,i),p+=G(.01*p,i);let f=o,d=a;for(;f<0;)f+=2*Math.PI,d+=2*Math.PI;d-f>2*Math.PI&&(f=0,d=2*Math.PI);const g=2*Math.PI/i.curveStepCount,M=Math.min(g/2,(d-f)/2),k=V(M,c,l,u,p,f,d,1,i);if(!i.disableMultiStroke){const t=V(M,c,l,u,p,f,d,1.5,i);k.push(...t)}return h&&(r?k.push(...$(c,l,c+u*Math.cos(f),l+p*Math.sin(f),i),...$(c,l,c+u*Math.cos(d),l+p*Math.sin(d),i)):k.push({op:"lineTo",data:[c,l]},{op:"lineTo",data:[c+u*Math.cos(f),l+p*Math.sin(f)]})),{type:"path",ops:k}}function _(t,e){const s=m(y(b(t))),n=[];let o=[0,0],a=[0,0];for(const{key:t,data:h}of s)switch(t){case"M":a=[h[0],h[1]],o=[h[0],h[1]];break;case"L":n.push(...$(a[0],a[1],h[0],h[1],e)),a=[h[0],h[1]];break;case"C":{const[t,s,o,r,i,c]=h;n.push(...Z(t,s,o,r,i,c,a,e)),a=[i,c];break}case"Z":n.push(...$(a[0],a[1],o[0],o[1],e)),a=[o[0],o[1]]}return{type:"path",ops:n}}function I(t,e){const s=[];for(const n of t)if(n.length){const t=e.maxRandomnessOffset||0,o=n.length;if(o>2){s.push({op:"move",data:[n[0][0]+G(t,e),n[0][1]+G(t,e)]});for(let a=1;a<o;a++)s.push({op:"lineTo",data:[n[a][0]+G(t,e),n[a][1]+G(t,e)]})}}return{type:"fillPath",ops:s}}function C(t,e){return function(t,e){let s=t.fillStyle||"hachure";if(!u[s])switch(s){case"zigzag":u[s]||(u[s]=new h(e));break;case"cross-hatch":u[s]||(u[s]=new r(e));break;case"dots":u[s]||(u[s]=new i(e));break;case"dashed":u[s]||(u[s]=new c(e));break;case"zigzag-line":u[s]||(u[s]=new l(e));break;default:s="hachure",u[s]||(u[s]=new o(e))}return u[s]}(e,P).fillPolygons(t,e)}function z(t){const e=Object.assign({},t);return e.randomizer=void 0,t.seed&&(e.seed=t.seed+1),e}function W(t){return t.randomizer||(t.randomizer=new p(t.seed||0)),t.randomizer.next()}function E(t,e,s,n=1){return s.roughness*n*(W(s)*(e-t)+t)}function G(t,e,s=1){return E(-t,t,e,s)}function $(t,e,s,n,o,a=!1){const h=a?o.disableMultiStrokeFill:o.disableMultiStroke,r=R(t,e,s,n,o,!0,!1);if(h)return r;const i=R(t,e,s,n,o,!0,!0);return r.concat(i)}function R(t,e,s,n,o,a,h){const r=Math.pow(t-s,2)+Math.pow(e-n,2),i=Math.sqrt(r);let c=1;c=i<200?1:i>500?.4:-.0016668*i+1.233334;let l=o.maxRandomnessOffset||0;l*l*100>r&&(l=i/10);const u=l/2,p=.2+.2*W(o);let f=o.bowing*o.maxRandomnessOffset*(n-e)/200,d=o.bowing*o.maxRandomnessOffset*(t-s)/200;f=G(f,o,c),d=G(d,o,c);const g=[],M=()=>G(u,o,c),k=()=>G(l,o,c),b=o.preserveVertices;return a&&(h?g.push({op:"move",data:[t+(b?0:M()),e+(b?0:M())]}):g.push({op:"move",data:[t+(b?0:G(l,o,c)),e+(b?0:G(l,o,c))]})),h?g.push({op:"bcurveTo",data:[f+t+(s-t)*p+M(),d+e+(n-e)*p+M(),f+t+2*(s-t)*p+M(),d+e+2*(n-e)*p+M(),s+(b?0:M()),n+(b?0:M())]}):g.push({op:"bcurveTo",data:[f+t+(s-t)*p+k(),d+e+(n-e)*p+k(),f+t+2*(s-t)*p+k(),d+e+2*(n-e)*p+k(),s+(b?0:k()),n+(b?0:k())]}),g}function j(t,e,s){if(!t.length)return[];const n=[];n.push([t[0][0]+G(e,s),t[0][1]+G(e,s)]),n.push([t[0][0]+G(e,s),t[0][1]+G(e,s)]);for(let o=1;o<t.length;o++)n.push([t[o][0]+G(e,s),t[o][1]+G(e,s)]),o===t.length-1&&n.push([t[o][0]+G(e,s),t[o][1]+G(e,s)]);return q(n,null,s)}function q(t,e,s){const n=t.length,o=[];if(n>3){const a=[],h=1-s.curveTightness;o.push({op:"move",data:[t[1][0],t[1][1]]});for(let e=1;e+2<n;e++){const s=t[e];a[0]=[s[0],s[1]],a[1]=[s[0]+(h*t[e+1][0]-h*t[e-1][0])/6,s[1]+(h*t[e+1][1]-h*t[e-1][1])/6],a[2]=[t[e+1][0]+(h*t[e][0]-h*t[e+2][0])/6,t[e+1][1]+(h*t[e][1]-h*t[e+2][1])/6],a[3]=[t[e+1][0],t[e+1][1]],o.push({op:"bcurveTo",data:[a[1][0],a[1][1],a[2][0],a[2][1],a[3][0],a[3][1]]})}if(e&&2===e.length){const t=s.maxRandomnessOffset;o.push({op:"lineTo",data:[e[0]+G(t,s),e[1]+G(t,s)]})}}else 3===n?(o.push({op:"move",data:[t[1][0],t[1][1]]}),o.push({op:"bcurveTo",data:[t[1][0],t[1][1],t[2][0],t[2][1],t[2][0],t[2][1]]})):2===n&&o.push(...R(t[0][0],t[0][1],t[1][0],t[1][1],s,!0,!0));return o}function F(t,e,s,n,o,a,h,r){const i=[],c=[];if(0===r.roughness){t/=4,c.push([e+n*Math.cos(-t),s+o*Math.sin(-t)]);for(let a=0;a<=2*Math.PI;a+=t){const t=[e+n*Math.cos(a),s+o*Math.sin(a)];i.push(t),c.push(t)}c.push([e+n*Math.cos(0),s+o*Math.sin(0)]),c.push([e+n*Math.cos(t),s+o*Math.sin(t)])}else{const l=G(.5,r)-Math.PI/2;c.push([G(a,r)+e+.9*n*Math.cos(l-t),G(a,r)+s+.9*o*Math.sin(l-t)]);const u=2*Math.PI+l-.01;for(let h=l;h<u;h+=t){const t=[G(a,r)+e+n*Math.cos(h),G(a,r)+s+o*Math.sin(h)];i.push(t),c.push(t)}c.push([G(a,r)+e+n*Math.cos(l+2*Math.PI+.5*h),G(a,r)+s+o*Math.sin(l+2*Math.PI+.5*h)]),c.push([G(a,r)+e+.98*n*Math.cos(l+h),G(a,r)+s+.98*o*Math.sin(l+h)]),c.push([G(a,r)+e+.9*n*Math.cos(l+.5*h),G(a,r)+s+.9*o*Math.sin(l+.5*h)])}return[c,i]}function V(t,e,s,n,o,a,h,r,i){const c=a+G(.1,i),l=[];l.push([G(r,i)+e+.9*n*Math.cos(c-t),G(r,i)+s+.9*o*Math.sin(c-t)]);for(let a=c;a<=h;a+=t)l.push([G(r,i)+e+n*Math.cos(a),G(r,i)+s+o*Math.sin(a)]);return l.push([e+n*Math.cos(h),s+o*Math.sin(h)]),l.push([e+n*Math.cos(h),s+o*Math.sin(h)]),q(l,null,i)}function Z(t,e,s,n,o,a,h,r){const i=[],c=[r.maxRandomnessOffset||1,(r.maxRandomnessOffset||1)+.3];let l=[0,0];const u=r.disableMultiStroke?1:2,p=r.preserveVertices;for(let f=0;f<u;f++)0===f?i.push({op:"move",data:[h[0],h[1]]}):i.push({op:"move",data:[h[0]+(p?0:G(c[0],r)),h[1]+(p?0:G(c[0],r))]}),l=p?[o,a]:[o+G(c[f],r),a+G(c[f],r)],i.push({op:"bcurveTo",data:[t+G(c[f],r),e+G(c[f],r),s+G(c[f],r),n+G(c[f],r),l[0],l[1]]});return i}function Q(t){return[...t]}function H(t,e=0){const s=t.length;if(s<3)throw new Error("A curve must have at least three points.");const n=[];if(3===s)n.push(Q(t[0]),Q(t[1]),Q(t[2]),Q(t[2]));else{const s=[];s.push(t[0],t[0]);for(let e=1;e<t.length;e++)s.push(t[e]),e===t.length-1&&s.push(t[e]);const o=[],a=1-e;n.push(Q(s[0]));for(let t=1;t+2<s.length;t++){const e=s[t];o[0]=[e[0],e[1]],o[1]=[e[0]+(a*s[t+1][0]-a*s[t-1][0])/6,e[1]+(a*s[t+1][1]-a*s[t-1][1])/6],o[2]=[s[t+1][0]+(a*s[t][0]-a*s[t+2][0])/6,s[t+1][1]+(a*s[t][1]-a*s[t+2][1])/6],o[3]=[s[t+1][0],s[t+1][1]],n.push(o[1],o[2],o[3])}}return n}function N(t,e){return Math.pow(t[0]-e[0],2)+Math.pow(t[1]-e[1],2)}function B(t,e,s){const n=N(e,s);if(0===n)return N(t,e);let o=((t[0]-e[0])*(s[0]-e[0])+(t[1]-e[1])*(s[1]-e[1]))/n;return o=Math.max(0,Math.min(1,o)),N(t,J(e,s,o))}function J(t,e,s){return[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s]}function K(t,e,s,n){const o=n||[];if(function(t,e){const s=t[e+0],n=t[e+1],o=t[e+2],a=t[e+3];let h=3*n[0]-2*s[0]-a[0];h*=h;let r=3*n[1]-2*s[1]-a[1];r*=r;let i=3*o[0]-2*a[0]-s[0];i*=i;let c=3*o[1]-2*a[1]-s[1];return c*=c,h<i&&(h=i),r<c&&(r=c),h+r}(t,e)<s){const s=t[e+0];if(o.length){(a=o[o.length-1],h=s,Math.sqrt(N(a,h)))>1&&o.push(s)}else o.push(s);o.push(t[e+3])}else{const n=.5,a=t[e+0],h=t[e+1],r=t[e+2],i=t[e+3],c=J(a,h,n),l=J(h,r,n),u=J(r,i,n),p=J(c,l,n),f=J(l,u,n),d=J(p,f,n);K([a,c,p,d],0,s,o),K([d,f,u,i],0,s,o)}var a,h;return o}function U(t,e){return X(t,0,t.length,e)}function X(t,e,s,n,o){const a=o||[],h=t[e],r=t[s-1];let i=0,c=1;for(let n=e+1;n<s-1;++n){const e=B(t[n],h,r);e>i&&(i=e,c=n)}return Math.sqrt(i)>n?(X(t,e,c+1,n,a),X(t,c,s,n,a)):(a.length||a.push(h),a.push(r)),a}function Y(t,e=.15,s){const n=[],o=(t.length-1)/3;for(let s=0;s<o;s++){K(t,3*s,e,n)}return s&&s>0?X(n,0,n.length,s):n}const tt="none";class et{constructor(t){this.defaultOptions={maxRandomnessOffset:2,roughness:1,bowing:1,stroke:"#000",strokeWidth:1,curveTightness:0,curveFitting:.95,curveStepCount:9,fillStyle:"hachure",fillWeight:-1,hachureAngle:-41,hachureGap:-1,dashOffset:-1,dashGap:-1,zigzagOffset:-1,seed:0,disableMultiStroke:!1,disableMultiStrokeFill:!1,preserveVertices:!1,fillShapeRoughnessGain:.8},this.config=t||{},this.config.options&&(this.defaultOptions=this._o(this.config.options))}static newSeed(){return Math.floor(Math.random()*2**31)}_o(t){return t?Object.assign({},this.defaultOptions,t):this.defaultOptions}_d(t,e,s){return{shape:t,sets:e||[],options:s||this.defaultOptions}}line(t,e,s,n,o){const a=this._o(o);return this._d("line",[v(t,e,s,n,a)],a)}rectangle(t,e,s,n,o){const a=this._o(o),h=[],r=O(t,e,s,n,a);if(a.fill){const o=[[t,e],[t+s,e],[t+s,e+n],[t,e+n]];"solid"===a.fillStyle?h.push(I([o],a)):h.push(C([o],a))}return a.stroke!==tt&&h.push(r),this._d("rectangle",h,a)}ellipse(t,e,s,n,o){const a=this._o(o),h=[],r=T(s,n,a),i=D(t,e,a,r);if(a.fill)if("solid"===a.fillStyle){const s=D(t,e,a,r).opset;s.type="fillPath",h.push(s)}else h.push(C([i.estimatedPoints],a));return a.stroke!==tt&&h.push(i.opset),this._d("ellipse",h,a)}circle(t,e,s,n){const o=this.ellipse(t,e,s,s,n);return o.shape="circle",o}linearPath(t,e){const s=this._o(e);return this._d("linearPath",[S(t,!1,s)],s)}arc(t,e,s,n,o,a,h=!1,r){const i=this._o(r),c=[],l=A(t,e,s,n,o,a,h,!0,i);if(h&&i.fill)if("solid"===i.fillStyle){const h=Object.assign({},i);h.disableMultiStroke=!0;const r=A(t,e,s,n,o,a,!0,!1,h);r.type="fillPath",c.push(r)}else c.push(function(t,e,s,n,o,a,h){const r=t,i=e;let c=Math.abs(s/2),l=Math.abs(n/2);c+=G(.01*c,h),l+=G(.01*l,h);let u=o,p=a;for(;u<0;)u+=2*Math.PI,p+=2*Math.PI;p-u>2*Math.PI&&(u=0,p=2*Math.PI);const f=(p-u)/h.curveStepCount,d=[];for(let t=u;t<=p;t+=f)d.push([r+c*Math.cos(t),i+l*Math.sin(t)]);return d.push([r+c*Math.cos(p),i+l*Math.sin(p)]),d.push([r,i]),C([d],h)}(t,e,s,n,o,a,i));return i.stroke!==tt&&c.push(l),this._d("arc",c,i)}curve(t,e){const s=this._o(e),n=[],o=L(t,s);if(s.fill&&s.fill!==tt)if("solid"===s.fillStyle){const e=L(t,Object.assign(Object.assign({},s),{disableMultiStroke:!0,roughness:s.roughness?s.roughness+s.fillShapeRoughnessGain:0}));n.push({type:"fillPath",ops:this._mergedShape(e.ops)})}else{const e=[],o=t;if(o.length){const t="number"==typeof o[0][0]?[o]:o;for(const n of t)n.length<3?e.push(...n):3===n.length?e.push(...Y(H([n[0],n[0],n[1],n[2]]),10,(1+s.roughness)/2)):e.push(...Y(H(n),10,(1+s.roughness)/2))}e.length&&n.push(C([e],s))}return s.stroke!==tt&&n.push(o),this._d("curve",n,s)}polygon(t,e){const s=this._o(e),n=[],o=S(t,!0,s);return s.fill&&("solid"===s.fillStyle?n.push(I([t],s)):n.push(C([t],s))),s.stroke!==tt&&n.push(o),this._d("polygon",n,s)}path(t,e){const s=this._o(e),n=[];if(!t)return this._d("path",n,s);t=(t||"").replace(/\n/g," ").replace(/(-\s)/g,"-").replace("/(ss)/g"," ");const o=s.fill&&"transparent"!==s.fill&&s.fill!==tt,a=s.stroke!==tt,h=!!(s.simplification&&s.simplification<1),r=function(t,e,s){const n=m(y(b(t))),o=[];let a=[],h=[0,0],r=[];const i=()=>{r.length>=4&&a.push(...Y(r,e)),r=[]},c=()=>{i(),a.length&&(o.push(a),a=[])};for(const{key:t,data:e}of n)switch(t){case"M":c(),h=[e[0],e[1]],a.push(h);break;case"L":i(),a.push([e[0],e[1]]);break;case"C":if(!r.length){const t=a.length?a[a.length-1]:h;r.push([t[0],t[1]])}r.push([e[0],e[1]]),r.push([e[2],e[3]]),r.push([e[4],e[5]]);break;case"Z":i(),a.push([h[0],h[1]])}if(c(),!s)return o;const l=[];for(const t of o){const e=U(t,s);e.length&&l.push(e)}return l}(t,1,h?4-4*(s.simplification||1):(1+s.roughness)/2),i=_(t,s);if(o)if("solid"===s.fillStyle)if(1===r.length){const e=_(t,Object.assign(Object.assign({},s),{disableMultiStroke:!0,roughness:s.roughness?s.roughness+s.fillShapeRoughnessGain:0}));n.push({type:"fillPath",ops:this._mergedShape(e.ops)})}else n.push(I(r,s));else n.push(C(r,s));return a&&(h?r.forEach((t=>{n.push(S(t,!1,s))})):n.push(i)),this._d("path",n,s)}opsToPath(t,e){let s="";for(const n of t.ops){const t="number"==typeof e&&e>=0?n.data.map((t=>+t.toFixed(e))):n.data;switch(n.op){case"move":s+=`M${t[0]} ${t[1]} `;break;case"bcurveTo":s+=`C${t[0]} ${t[1]}, ${t[2]} ${t[3]}, ${t[4]} ${t[5]} `;break;case"lineTo":s+=`L${t[0]} ${t[1]} `}}return s.trim()}toPaths(t){const e=t.sets||[],s=t.options||this.defaultOptions,n=[];for(const t of e){let e=null;switch(t.type){case"path":e={d:this.opsToPath(t),stroke:s.stroke,strokeWidth:s.strokeWidth,fill:tt};break;case"fillPath":e={d:this.opsToPath(t),stroke:tt,strokeWidth:0,fill:s.fill||tt};break;case"fillSketch":e=this.fillSketch(t,s)}e&&n.push(e)}return n}fillSketch(t,e){let s=e.fillWeight;return s<0&&(s=e.strokeWidth/2),{d:this.opsToPath(t),stroke:e.fill||tt,strokeWidth:s,fill:tt}}_mergedShape(t){return t.filter(((t,e)=>0===e||"move"!==t.op))}}class st{constructor(t,e){this.canvas=t,this.ctx=this.canvas.getContext("2d"),this.gen=new et(e)}draw(t){const e=t.sets||[],s=t.options||this.getDefaultOptions(),n=this.ctx,o=t.options.fixedDecimalPlaceDigits;for(const a of e)switch(a.type){case"path":n.save(),n.strokeStyle="none"===s.stroke?"transparent":s.stroke,n.lineWidth=s.strokeWidth,s.strokeLineDash&&n.setLineDash(s.strokeLineDash),s.strokeLineDashOffset&&(n.lineDashOffset=s.strokeLineDashOffset),this._drawToContext(n,a,o),n.restore();break;case"fillPath":{n.save(),n.fillStyle=s.fill||"";const e="curve"===t.shape||"polygon"===t.shape||"path"===t.shape?"evenodd":"nonzero";this._drawToContext(n,a,o,e),n.restore();break}case"fillSketch":this.fillSketch(n,a,s)}}fillSketch(t,e,s){let n=s.fillWeight;n<0&&(n=s.strokeWidth/2),t.save(),s.fillLineDash&&t.setLineDash(s.fillLineDash),s.fillLineDashOffset&&(t.lineDashOffset=s.fillLineDashOffset),t.strokeStyle=s.fill||"",t.lineWidth=n,this._drawToContext(t,e,s.fixedDecimalPlaceDigits),t.restore()}_drawToContext(t,e,s,n="nonzero"){t.beginPath();for(const n of e.ops){const e="number"==typeof s&&s>=0?n.data.map((t=>+t.toFixed(s))):n.data;switch(n.op){case"move":t.moveTo(e[0],e[1]);break;case"bcurveTo":t.bezierCurveTo(e[0],e[1],e[2],e[3],e[4],e[5]);break;case"lineTo":t.lineTo(e[0],e[1])}}"fillPath"===e.type?t.fill(n):t.stroke()}get generator(){return this.gen}getDefaultOptions(){return this.gen.defaultOptions}line(t,e,s,n,o){const a=this.gen.line(t,e,s,n,o);return this.draw(a),a}rectangle(t,e,s,n,o){const a=this.gen.rectangle(t,e,s,n,o);return this.draw(a),a}ellipse(t,e,s,n,o){const a=this.gen.ellipse(t,e,s,n,o);return this.draw(a),a}circle(t,e,s,n){const o=this.gen.circle(t,e,s,n);return this.draw(o),o}linearPath(t,e){const s=this.gen.linearPath(t,e);return this.draw(s),s}polygon(t,e){const s=this.gen.polygon(t,e);return this.draw(s),s}arc(t,e,s,n,o,a,h=!1,r){const i=this.gen.arc(t,e,s,n,o,a,h,r);return this.draw(i),i}curve(t,e){const s=this.gen.curve(t,e);return this.draw(s),s}path(t,e){const s=this.gen.path(t,e);return this.draw(s),s}}const nt="http://www.w3.org/2000/svg";class ot{constructor(t,e){this.svg=t,this.gen=new et(e)}draw(t){const e=t.sets||[],s=t.options||this.getDefaultOptions(),n=this.svg.ownerDocument||window.document,o=n.createElementNS(nt,"g"),a=t.options.fixedDecimalPlaceDigits;for(const h of e){let e=null;switch(h.type){case"path":e=n.createElementNS(nt,"path"),e.setAttribute("d",this.opsToPath(h,a)),e.setAttribute("stroke",s.stroke),e.setAttribute("stroke-width",s.strokeWidth+""),e.setAttribute("fill","none"),s.strokeLineDash&&e.setAttribute("stroke-dasharray",s.strokeLineDash.join(" ").trim()),s.strokeLineDashOffset&&e.setAttribute("stroke-dashoffset",`${s.strokeLineDashOffset}`);break;case"fillPath":e=n.createElementNS(nt,"path"),e.setAttribute("d",this.opsToPath(h,a)),e.setAttribute("stroke","none"),e.setAttribute("stroke-width","0"),e.setAttribute("fill",s.fill||""),"curve"!==t.shape&&"polygon"!==t.shape||e.setAttribute("fill-rule","evenodd");break;case"fillSketch":e=this.fillSketch(n,h,s)}e&&o.appendChild(e)}return o}fillSketch(t,e,s){let n=s.fillWeight;n<0&&(n=s.strokeWidth/2);const o=t.createElementNS(nt,"path");return o.setAttribute("d",this.opsToPath(e,s.fixedDecimalPlaceDigits)),o.setAttribute("stroke",s.fill||""),o.setAttribute("stroke-width",n+""),o.setAttribute("fill","none"),s.fillLineDash&&o.setAttribute("stroke-dasharray",s.fillLineDash.join(" ").trim()),s.fillLineDashOffset&&o.setAttribute("stroke-dashoffset",`${s.fillLineDashOffset}`),o}get generator(){return this.gen}getDefaultOptions(){return this.gen.defaultOptions}opsToPath(t,e){return this.gen.opsToPath(t,e)}line(t,e,s,n,o){const a=this.gen.line(t,e,s,n,o);return this.draw(a)}rectangle(t,e,s,n,o){const a=this.gen.rectangle(t,e,s,n,o);return this.draw(a)}ellipse(t,e,s,n,o){const a=this.gen.ellipse(t,e,s,n,o);return this.draw(a)}circle(t,e,s,n){const o=this.gen.circle(t,e,s,n);return this.draw(o)}linearPath(t,e){const s=this.gen.linearPath(t,e);return this.draw(s)}polygon(t,e){const s=this.gen.polygon(t,e);return this.draw(s)}arc(t,e,s,n,o,a,h=!1,r){const i=this.gen.arc(t,e,s,n,o,a,h,r);return this.draw(i)}curve(t,e){const s=this.gen.curve(t,e);return this.draw(s)}path(t,e){const s=this.gen.path(t,e);return this.draw(s)}}return{canvas:(t,e)=>new st(t,e),svg:(t,e)=>new ot(t,e),generator:t=>new et(t),newSeed:()=>et.newSeed()}}();

/* ==========================================================================
   Kreide-Zeichnungen (gemeinsam für Kalender-App und Escape Room)
   Stil: Kinderzeichnung mit Wachsmalkreide. Gezeichnet mit rough.js (MIT, © Preet Shihn).
   Alle Figuren sind eigene Zeichnungen. Koordinaten: x,y = Fußpunkt (Mitte unten), k = Maßstab.
   ========================================================================== */
/* Wachsmalkreide-Farben */
const C = {
  nacht: "#13203f", nacht2: "#1d2f5a", nacht3: "#2a3f72", schnee: "#eef3fb", schnee2: "#c9d6ec", schneeS: "#9fb3d6",
  holz: "#7a4a26", holz2: "#a5682f", holzD: "#4b2b14", dach: "#5a3018", gelb: "#ffd257", orange: "#f39a2b", rot: "#d8432f",
  blau: "#3d6fb8", blauD: "#24477e", haut: "#f2c39b", braun: "#8a5530", tanne: "#2f6b45", tanne2: "#3f8a58", grau: "#6f7686",
  schaf: "#f6f1e6", schafS: "#2b2b33", kuh: "#b45f2e", kuhF: "#f5e9d4", pferd: "#9b5b2c", maehne: "#f0d39a", huhn: "#c8cfdb", stroh: "#e7bd45", ink: "#1b1b24"
};

/* gleichbleibende Zufallszahlen, damit jede Zeichnung bei jedem Laden gleich aussieht */
let SEED = 7;
function rnd() { SEED = (SEED * 16807) % 2147483647; return (SEED - 1) / 2147483646; }
function r(a, b) { return a + rnd() * (b - a); }

/* Papierkorn: Sprenkel, die aus den Kreidestrichen herausgenommen werden */
let GRAIN = null;
function grain() {
  if (GRAIN) return GRAIN;
  const c = document.createElement("canvas"); c.width = c.height = 220; const x = c.getContext("2d");
  for (let i = 0; i < 2600; i++) { x.fillStyle = "rgba(0,0,0," + r(.15, .9).toFixed(2) + ")"; const s = r(.6, 2.2); x.fillRect(r(0, 220), r(0, 220), s, s * r(.5, 1.6)); }
  GRAIN = c; return c;
}

/* Hilfsfunktionen für das Zeichnen mit rough.js */
function Z(ctx) {
  const rc = rough.canvas(ctx.canvas);
  const base = { roughness: 1.9, bowing: 1.6, strokeWidth: 3, stroke: C.ink, fillStyle: "hachure", hachureGap: 5, fillWeight: 2.6, hachureAngle: -41 };
  const o = (opt) => Object.assign({ seed: Math.floor(rnd() * 1e6) + 1 }, base, opt || {});
  return {
    ctx,
    rect: (x, y, w, h, opt) => rc.rectangle(x, y, w, h, o(opt)),
    ell: (x, y, w, h, opt) => rc.ellipse(x, y, w, h, o(opt)),
    circ: (x, y, d, opt) => rc.circle(x, y, d, o(opt)),
    poly: (pts, opt) => rc.polygon(pts, o(opt)),
    line: (x1, y1, x2, y2, opt) => rc.line(x1, y1, x2, y2, o(opt)),
    curve: (pts, opt) => rc.curve(pts, o(opt)),
    path: (d, opt) => rc.path(d, o(opt)),
    /* Fläche „ausmalen“: zwei Schraffur-Durchgänge in leicht verschiedenen Tönen = Wachsmalkreide */
    mal: (shape, args, farben, opt) => {
      farben.forEach((f, i) => rc[shape](...args, o(Object.assign({ stroke: "none", fill: f, hachureAngle: (i % 2 ? 48 : -38) + r(-8, 8), hachureGap: (opt && opt.gap || 5) + i * 1.5, fillWeight: (opt && opt.fw || 3) - i * .4, roughness: 2.4 }, opt))));
    }
  };
}
/* Wachskreide-Korn über eine fertige Ebene legen */
function korn(ctx, staerke) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = "destination-out"; ctx.globalAlpha = staerke || .28;
  ctx.fillStyle = ctx.createPattern(grain(), "repeat"); ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore();
}
function gesicht(z, x, y, d, o) {
  o = o || {};
  z.circ(x, y, d, { fill: C.haut, fillStyle: "solid", strokeWidth: 2.6 });
  z.mal("circle", [x, y, d * .9], ["#e9a983"], { gap: 7, fw: 1.6 });
  const e = d * .17;
  if (o.zu) { z.path("M" + (x - e - 5) + " " + (y - 2) + " q5 5 10 0", { strokeWidth: 2.4 }); z.path("M" + (x + e - 5) + " " + (y - 2) + " q5 5 10 0", { strokeWidth: 2.4 }); }
  else { z.circ(x - e, y - 3, 5, { fill: C.ink, fillStyle: "solid", strokeWidth: 1 }); z.circ(x + e, y - 3, 5, { fill: C.ink, fillStyle: "solid", strokeWidth: 1 }); }
  z.path("M" + (x - d * .15) + " " + (y + d * .18) + " q" + d * .15 + " " + d * .1 + " " + d * .3 + " 0", { strokeWidth: 2.4 });
  z.circ(x - d * .28, y + d * .1, d * .14, { fill: "#f08f86", fillStyle: "solid", stroke: "none" });
  z.circ(x + d * .28, y + d * .1, d * .14, { fill: "#f08f86", fillStyle: "solid", stroke: "none" });
}

/* ---------- Figuren und Tiere (Kinderzeichnung) ---------- */
const FIG = {
  frau(z, x, y, s) {   /* x,y = Fußpunkt */
    const k = s || 1;
    z.poly([[x - 34 * k, y], [x + 34 * k, y], [x + 18 * k, y - 120 * k], [x - 18 * k, y - 120 * k]], { fill: "#5a4a7a" });
    z.mal("polygon", [[[x - 30 * k, y - 4], [x + 30 * k, y - 4], [x + 16 * k, y - 116 * k], [x - 16 * k, y - 116 * k]]], ["#6b5a92", "#4a3c68"]);
    z.poly([[x - 40 * k, y - 96 * k], [x + 40 * k, y - 96 * k], [x, y - 150 * k]], { fill: "#e6e1d2", fillStyle: "solid" });
    z.mal("polygon", [[[x - 36 * k, y - 98 * k], [x + 36 * k, y - 98 * k], [x, y - 146 * k]]], ["#d2ccb8"]);
    z.ell(x, y - 154 * k, 66 * k, 70 * k, { fill: "#e6e1d2", fillStyle: "solid", strokeWidth: 2.8 });   /* Kopftuch hinter dem Gesicht */
    z.mal("ellipse", [x, y - 154 * k, 60 * k, 64 * k], ["#d2ccb8"], { gap: 6 });
    gesicht(z, x, y - 148 * k, 44 * k);
  },
  mann(z, x, y, s) {
    const k = s || 1;
    z.line(x - 14 * k, y - 50 * k, x - 18 * k, y, { strokeWidth: 9, stroke: C.braun }); z.line(x + 14 * k, y - 50 * k, x + 18 * k, y, { strokeWidth: 9, stroke: C.braun });
    z.ell(x - 22 * k, y + 2, 26 * k, 12 * k, { fill: C.ink, fillStyle: "solid" }); z.ell(x + 22 * k, y + 2, 26 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
    z.poly([[x - 30 * k, y - 46 * k], [x + 30 * k, y - 46 * k], [x + 26 * k, y - 132 * k], [x - 26 * k, y - 132 * k]], { fill: C.blau });
    z.mal("polygon", [[[x - 26 * k, y - 50 * k], [x + 26 * k, y - 50 * k], [x + 22 * k, y - 128 * k], [x - 22 * k, y - 128 * k]]], [C.blau, C.blauD]);
    z.line(x + 24 * k, y - 120 * k, x + 62 * k, y - 96 * k, { strokeWidth: 10, stroke: C.blauD });   /* Arm zur Laterne */
    gesicht(z, x, y - 158 * k, 50 * k);
    z.path("M" + (x - 27 * k) + " " + (y - 164 * k) + " Q" + x + " " + (y - 206 * k) + " " + (x + 27 * k) + " " + (y - 164 * k) + " Z", { fill: C.blauD, fillStyle: "solid" });
    z.circ(x, y - 192 * k, 14 * k, { fill: C.rot, fillStyle: "solid" });
  },
  laterne(z, x, y, s) {   /* x,y = Griff oben */
    const k = s || 1;
    z.path("M" + (x - 12 * k) + " " + (y + 14 * k) + " Q" + x + " " + (y - 8 * k) + " " + (x + 12 * k) + " " + (y + 14 * k), { strokeWidth: 3 });
    z.poly([[x - 18 * k, y + 26 * k], [x + 18 * k, y + 26 * k], [x + 12 * k, y + 12 * k], [x - 12 * k, y + 12 * k]], { fill: C.holzD, fillStyle: "solid" });
    z.rect(x - 16 * k, y + 26 * k, 32 * k, 40 * k, { fill: "#ffe48a", fillStyle: "solid" });
    z.ell(x, y + 48 * k, 12 * k, 22 * k, { fill: C.orange, fillStyle: "solid", stroke: "#c4621a", strokeWidth: 1.5 });
    z.rect(x - 20 * k, y + 64 * k, 40 * k, 9 * k, { fill: C.holzD, fillStyle: "solid" });
  },
  pferd(z, x, y, s, zu) {   /* x,y = Mitte unten */
    const k = s || 1;
    [-60, -38, 34, 56].forEach(d => z.line(x + d * k, y - 60 * k, x + d * k + r(-4, 4), y, { strokeWidth: 11, stroke: "#7d4520" }));
    z.ell(x, y - 88 * k, 170 * k, 86 * k, { fill: C.pferd, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 88 * k, 160 * k, 76 * k], [C.pferd, "#7d4520"]);
    z.poly([[x + 52 * k, y - 112 * k], [x + 92 * k, y - 190 * k], [x + 118 * k, y - 172 * k], [x + 84 * k, y - 96 * k]], { fill: C.pferd, fillStyle: "solid" });
    z.ell(x + 120 * k, y - 182 * k, 74 * k, 40 * k, { fill: C.pferd, fillStyle: "solid" });
    z.poly([[x + 98 * k, y - 206 * k], [x + 104 * k, y - 230 * k], [x + 114 * k, y - 202 * k]], { fill: C.pferd, fillStyle: "solid" });
    z.path("M" + (x + 86 * k) + " " + (y - 196 * k) + " q-14 30 -6 50 q-12 26 -2 46", { stroke: C.maehne, strokeWidth: 12 });
    z.path("M" + (x - 82 * k) + " " + (y - 100 * k) + " q-30 20 -18 70", { stroke: C.maehne, strokeWidth: 11 });
    if (zu) z.path("M" + (x + 116 * k) + " " + (y - 190 * k) + " q6 6 12 0", { strokeWidth: 2.6 }); else z.circ(x + 122 * k, y - 190 * k, 7 * k, { fill: C.ink, fillStyle: "solid" });
  },
  kuh(z, x, y, s, zu) {
    const k = s || 1;
    [-58, -36, 32, 54].forEach(d => z.line(x + d * k, y - 56 * k, x + d * k + r(-4, 4), y, { strokeWidth: 11, stroke: "#8f4a22" }));
    z.ell(x, y - 84 * k, 176 * k, 92 * k, { fill: C.kuh, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 84 * k, 166 * k, 82 * k], [C.kuh, "#94481f"]);
    z.ell(x - 30 * k, y - 96 * k, 50 * k, 32 * k, { fill: C.kuhF, fillStyle: "solid", stroke: "none" }); z.ell(x + 28 * k, y - 70 * k, 36 * k, 24 * k, { fill: C.kuhF, fillStyle: "solid", stroke: "none" });
    z.ell(x + 104 * k, y - 112 * k, 66 * k, 74 * k, { fill: C.kuh, fillStyle: "solid" });
    z.ell(x + 108 * k, y - 86 * k, 50 * k, 30 * k, { fill: "#f1b1a2", fillStyle: "solid" });
    z.path("M" + (x + 80 * k) + " " + (y - 140 * k) + " q-14 -18 -4 -30", { strokeWidth: 5, stroke: C.kuhF });
    z.path("M" + (x + 128 * k) + " " + (y - 140 * k) + " q14 -18 4 -30", { strokeWidth: 5, stroke: C.kuhF });
    if (zu) { z.path("M" + (x + 88 * k) + " " + (y - 120 * k) + " q5 5 10 0", { strokeWidth: 2.6 }); z.path("M" + (x + 112 * k) + " " + (y - 120 * k) + " q5 5 10 0", { strokeWidth: 2.6 }); }
    else { z.circ(x + 92 * k, y - 120 * k, 7 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 118 * k, y - 120 * k, 7 * k, { fill: C.ink, fillStyle: "solid" }); }
  },
  huhn(z, x, y, s, zu) {
    const k = s || 1;
    z.line(x - 8 * k, y - 22 * k, x - 12 * k, y, { strokeWidth: 4, stroke: C.orange }); z.line(x + 8 * k, y - 22 * k, x + 12 * k, y, { strokeWidth: 4, stroke: C.orange });
    z.poly([[x - 40 * k, y - 52 * k], [x - 74 * k, y - 82 * k], [x - 66 * k, y - 34 * k]], { fill: "#9aa5bb", fillStyle: "solid" });
    z.ell(x, y - 46 * k, 90 * k, 64 * k, { fill: C.huhn, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 46 * k, 80 * k, 54 * k], ["#aeb7c9"]);
    z.circ(x + 38 * k, y - 82 * k, 40 * k, { fill: C.huhn, fillStyle: "solid" });
    z.path("M" + (x + 28 * k) + " " + (y - 100 * k) + " q4 -16 10 -2 q6 -16 10 0", { fill: C.rot, fillStyle: "solid", strokeWidth: 2 });
    z.poly([[x + 56 * k, y - 86 * k], [x + 74 * k, y - 80 * k], [x + 56 * k, y - 74 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2 });
    if (zu) z.path("M" + (x + 38 * k) + " " + (y - 86 * k) + " q4 4 8 0", { strokeWidth: 2.4 }); else z.circ(x + 42 * k, y - 86 * k, 6 * k, { fill: C.ink, fillStyle: "solid" });
  },
  schaf(z, x, y, s, zu, spiegel) {
    const k = s || 1, m = spiegel ? -1 : 1;
    [-26, -10, 12, 28].forEach(d => z.line(x + d * k, y - 26 * k, x + d * k, y, { strokeWidth: 8, stroke: C.schafS }));
    [[-30, -44, 50], [-8, -60, 54], [18, -58, 52], [34, -40, 46], [-14, -32, 50], [12, -30, 50]].forEach(c => z.circ(x + c[0] * k, y + c[1] * k, c[2] * k, { fill: C.schaf, fillStyle: "solid", strokeWidth: 2.4 }));
    z.ell(x + m * 50 * k, y - 50 * k, 34 * k, 42 * k, { fill: C.schafS, fillStyle: "solid" });
    z.ell(x + m * 34 * k, y - 64 * k, 18 * k, 10 * k, { fill: C.schafS, fillStyle: "solid" });
    if (zu) z.path("M" + (x + m * 50 * k - 6) + " " + (y - 54 * k) + " q6 5 12 0", { stroke: "#fff", strokeWidth: 2.6 }); else z.circ(x + m * 54 * k, y - 54 * k, 6 * k, { fill: "#fff", fillStyle: "solid", stroke: "none" });
  },
  maus(z, x, y, s) {
    const k = s || 1;
    z.ell(x, y - 12 * k, 40 * k, 24 * k, { fill: C.grau, fillStyle: "solid" }); z.circ(x + 18 * k, y - 22 * k, 16 * k, { fill: C.grau, fillStyle: "solid" });
    z.path("M" + (x - 20 * k) + " " + (y - 10 * k) + " q-20 10 -30 -6", { strokeWidth: 2.4 }); z.circ(x + 22 * k, y - 18 * k, 4 * k, { fill: C.ink, fillStyle: "solid" });
  },
  tanne(z, x, y, s) {
    const k = s || 1;
    z.rect(x - 8 * k, y - 30 * k, 16 * k, 30 * k, { fill: C.holz, fillStyle: "solid" });
    for (let i = 0; i < 3; i++) { const b = y - (30 + i * 42) * k, w = (150 - i * 38) * k; z.poly([[x - w / 2, b], [x + w / 2, b], [x, b - 84 * k]], { fill: i % 2 ? C.tanne2 : C.tanne, fillStyle: "hachure", hachureGap: 4 }); }
    z.path("M" + (x - 40 * k) + " " + (y - 70 * k) + " q40 -12 80 0", { stroke: C.schnee, strokeWidth: 7 });
    z.path("M" + (x - 28 * k) + " " + (y - 110 * k) + " q28 -10 56 0", { stroke: C.schnee, strokeWidth: 6 });
  },
  baum(z, x, y, s) {
    const k = s || 1;
    z.line(x, y, x + r(-6, 6), y - 230 * k, { strokeWidth: 12, stroke: "#3b2a22" });
    for (let i = 0; i < 7; i++) {
      const yy = y - (80 + i * 22) * k, d = (i % 2 ? 1 : -1), l = (90 - i * 9) * k;
      z.line(x, yy, x + d * l, yy - l * .8, { strokeWidth: 6 - i * .5, stroke: "#3b2a22" });
      z.line(x + d * l * .6, yy - l * .48, x + d * l * .9, yy - l * .9, { strokeWidth: 3, stroke: "#3b2a22" });
      z.line(x + d * l * .3, yy - l * .3 - 6, x + d * l * .95, yy - l * .82 - 6, { strokeWidth: 3, stroke: C.schnee2 });
    }
  },
  haus(z, x, y, s) {
    const k = s || 1;
    z.rect(x - 50 * k, y - 60 * k, 100 * k, 60 * k, { fill: "#3d3550", fillStyle: "solid" });
    z.poly([[x - 64 * k, y - 58 * k], [x + 64 * k, y - 58 * k], [x, y - 110 * k]], { fill: C.schnee, fillStyle: "solid" });
    z.rect(x - 16 * k, y - 44 * k, 30 * k, 26 * k, { fill: "#1b1830", fillStyle: "solid" });
    z.line(x - 1, y - 44 * k, x - 1, y - 18 * k, { strokeWidth: 2 });
  }
};

/* ---------- weitere Figuren (Kalender und Escape Room) ---------- */
function sternPunkte(cx, cy, ra, ri, n) { const p = []; for (let i = 0; i < 2 * (n || 5); i++) { const a = i * Math.PI / (n || 5) - Math.PI / 2, q = i % 2 ? ri : ra; p.push([cx + q * Math.cos(a), cy + q * Math.sin(a)]); } return p; }
function glanz(ctx, x, y, rad, farbe, staerke) {   /* weiches Licht (Laterne, Stern, Fenster) */
  const g = ctx.createRadialGradient(x, y, 0, x, y, rad); const f = farbe || "255,214,120";
  g.addColorStop(0, "rgba(" + f + "," + (staerke || .55) + ")"); g.addColorStop(.45, "rgba(" + f + "," + ((staerke || .55) * .4) + ")"); g.addColorStop(1, "rgba(" + f + ",0)");
  ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.3); ctx.fill(); ctx.restore();
}
Object.assign(FIG, {
  frauMit(z, x, y, k, o) {   /* Frau mit Zusatz: arm (Hand nach rechts), becher, baby (im Arm) */
    o = o || {}; const m = o.links ? -1 : 1;
    if (o.arm) { z.line(x + m * 22 * k, y - 112 * k, x + m * 78 * k, y - 128 * k, { strokeWidth: 12 * k + 2, stroke: "#4a3c68" }); z.circ(x + m * 84 * k, y - 130 * k, 18 * k, { fill: C.haut, fillStyle: "solid" }); }
    FIG.frau(z, x, y, k);
    if (o.becher) { z.line(x + m * 16 * k, y - 104 * k, x + m * 34 * k, y - 140 * k, { strokeWidth: 12 * k + 2, stroke: "#4a3c68" }); z.poly([[x + m * 26 * k, y - 172 * k], [x + m * 58 * k, y - 172 * k], [x + m * 54 * k, y - 140 * k], [x + m * 30 * k, y - 140 * k]], { fill: "#fff", fillStyle: "solid" }); }
    if (o.baby) FIG.baby(z, x + 2 * k, y - 82 * k, k * .62);
  },
  frauLiegt(z, x, y, k) {   /* schlafend im Stroh, x,y = Mitte unten */
    z.poly([[x - 110 * k, y - 8 * k], [x + 60 * k, y - 4 * k], [x + 60 * k, y - 56 * k], [x - 100 * k, y - 60 * k]], { fill: "#5a4a7a" });
    z.mal("polygon", [[[x - 104 * k, y - 12 * k], [x + 56 * k, y - 8 * k], [x + 56 * k, y - 52 * k], [x - 96 * k, y - 56 * k]]], ["#6b5a92", "#4a3c68"]);
    z.ell(x + 92 * k, y - 34 * k, 70 * k, 64 * k, { fill: "#e6e1d2", fillStyle: "solid" });
    gesicht(z, x + 96 * k, y - 32 * k, 42 * k, { zu: true });
  },
  mannMitLaterne(z, x, y, k) { FIG.mann(z, x, y, k); FIG.laterne(z, x + 66 * k, y - 112 * k, k); },
  mutter(z, x, y, k) {
    z.poly([[x - 40 * k, y], [x + 40 * k, y], [x + 22 * k, y - 124 * k], [x - 22 * k, y - 124 * k]], { fill: "#c9463d", fillStyle: "solid" });
    z.mal("polygon", [[[x - 36 * k, y - 4], [x + 36 * k, y - 4], [x + 20 * k, y - 120 * k], [x - 20 * k, y - 120 * k]]], ["#d8564a", "#a8352e"]);
    z.circ(x, y - 182 * k, 30 * k, { fill: "#7a4a22", fillStyle: "solid" });
    z.ell(x, y - 150 * k, 58 * k, 62 * k, { fill: "#7a4a22", fillStyle: "solid" });
    gesicht(z, x, y - 146 * k, 46 * k);
  },
  kind(z, x, y, k) {
    z.line(x - 12 * k, y - 46 * k, x - 14 * k, y, { strokeWidth: 9 * k + 1, stroke: "#44506a" }); z.line(x + 12 * k, y - 46 * k, x + 14 * k, y, { strokeWidth: 9 * k + 1, stroke: "#44506a" });
    z.poly([[x - 26 * k, y - 44 * k], [x + 26 * k, y - 44 * k], [x + 24 * k, y - 108 * k], [x - 24 * k, y - 108 * k]], { fill: "#3f8fd4" });
    z.mal("polygon", [[[x - 22 * k, y - 48 * k], [x + 22 * k, y - 48 * k], [x + 20 * k, y - 104 * k], [x - 20 * k, y - 104 * k]]], ["#3f8fd4", "#2f6fae"]);
    gesicht(z, x, y - 138 * k, 54 * k);
    z.path("M" + (x - 28 * k) + " " + (y - 146 * k) + " Q" + (x - 20 * k) + " " + (y - 176 * k) + " " + x + " " + (y - 170 * k) + " Q" + (x + 24 * k) + " " + (y - 178 * k) + " " + (x + 28 * k) + " " + (y - 146 * k) + " Q" + x + " " + (y - 158 * k) + " " + (x - 28 * k) + " " + (y - 146 * k), { fill: "#f2c84b", fillStyle: "solid" });
  },
  baby(z, x, y, k) {   /* x,y = Mitte */
    z.ell(x + 14 * k, y, 120 * k, 66 * k, { fill: "#fbf7ee", fillStyle: "solid" });
    z.mal("ellipse", [x + 14 * k, y, 110 * k, 56 * k], ["#e4dccb"], { gap: 7 });
    z.path("M" + (x - 10 * k) + " " + (y - 26 * k) + " q30 24 70 -6", { strokeWidth: 2.4, stroke: "#c8bfa8" });
    gesicht(z, x - 40 * k, y - 4 * k, 46 * k, { zu: true });
  },
  hirte(z, x, y, k, o) {
    o = o || {}; const c = o.c || "#8b6a45";
    z.line(x + 34 * k, y, x + 36 * k, y - 210 * k, { strokeWidth: 8, stroke: "#6b4a2a" });
    z.path("M" + (x + 36 * k) + " " + (y - 210 * k) + " q14 -26 -6 -30", { strokeWidth: 8, stroke: "#6b4a2a" });
    z.line(x - 12 * k, y - 46 * k, x - 16 * k, y, { strokeWidth: 10 * k + 1, stroke: "#4a3b2c" }); z.line(x + 12 * k, y - 46 * k, x + 16 * k, y, { strokeWidth: 10 * k + 1, stroke: "#4a3b2c" });
    z.poly([[x - 32 * k, y - 40 * k], [x + 32 * k, y - 40 * k], [x + 24 * k, y - 132 * k], [x - 24 * k, y - 132 * k]], { fill: c });
    z.mal("polygon", [[[x - 28 * k, y - 44 * k], [x + 28 * k, y - 44 * k], [x + 20 * k, y - 128 * k], [x - 20 * k, y - 128 * k]]], [c, "#5a4632"]);
    z.line(x + 22 * k, y - 116 * k, x + 34 * k, y - 96 * k, { strokeWidth: 10 * k + 1, stroke: c });
    if (o.zeigt) z.line(x - 22 * k, y - 118 * k, x - 82 * k, y - 160 * k, { strokeWidth: 10 * k + 1, stroke: c });
    gesicht(z, x, y - 156 * k, 50 * k);
    z.ell(x, y - 176 * k, 84 * k, 18 * k, { fill: "#4a3b2c", fillStyle: "solid" }); z.path("M" + (x - 24 * k) + " " + (y - 178 * k) + " Q" + x + " " + (y - 226 * k) + " " + (x + 24 * k) + " " + (y - 178 * k) + " Z", { fill: "#4a3b2c", fillStyle: "solid" });
  },
  hund(z, x, y, k) {
    z.path("M" + (x - 50 * k) + " " + (y - 50 * k) + " q-26 -10 -24 -40", { strokeWidth: 8, stroke: C.ink });
    [-34, -18, 16, 32].forEach(d => z.line(x + d * k, y - 30 * k, x + d * k, y, { strokeWidth: 9 * k + 1, stroke: "#2b2b33" }));
    z.ell(x, y - 46 * k, 110 * k, 50 * k, { fill: "#2b2b33", fillStyle: "solid" }); z.ell(x + 22 * k, y - 38 * k, 34 * k, 24 * k, { fill: "#fff", fillStyle: "solid", stroke: "none" });
    z.circ(x + 56 * k, y - 82 * k, 50 * k, { fill: "#2b2b33", fillStyle: "solid" }); z.poly([[x + 40 * k, y - 100 * k], [x + 46 * k, y - 132 * k], [x + 62 * k, y - 104 * k]], { fill: "#2b2b33", fillStyle: "solid" });
    z.ell(x + 76 * k, y - 74 * k, 30 * k, 20 * k, { fill: "#fff", fillStyle: "solid" }); z.circ(x + 88 * k, y - 78 * k, 8 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 58 * k, y - 88 * k, 7 * k, { fill: "#fff", fillStyle: "solid", stroke: "none" });
  },
  krippe(z, x, y, k, baby) {
    z.line(x - 70 * k, y - 60 * k, x - 40 * k, y, { strokeWidth: 9, stroke: "#6b4a2a" }); z.line(x + 70 * k, y - 60 * k, x + 40 * k, y, { strokeWidth: 9, stroke: "#6b4a2a" });
    z.line(x - 54 * k, y - 4 * k, x + 54 * k, y - 60 * k, { strokeWidth: 8, stroke: "#6b4a2a" }); z.line(x + 54 * k, y - 4 * k, x - 54 * k, y - 60 * k, { strokeWidth: 8, stroke: "#6b4a2a" });
    z.poly([[x - 100 * k, y - 126 * k], [x + 100 * k, y - 126 * k], [x + 76 * k, y - 54 * k], [x - 76 * k, y - 54 * k]], { fill: C.holz2 });
    z.mal("polygon", [[[x - 94 * k, y - 122 * k], [x + 94 * k, y - 122 * k], [x + 72 * k, y - 58 * k], [x - 72 * k, y - 58 * k]]], [C.holz2, C.holz]);
    z.path("M" + (x - 100 * k) + " " + (y - 126 * k) + " q14 -26 32 -8 q14 -28 34 -6 q18 -26 34 -4 q18 -26 34 -2 q16 -22 30 8 Z", { fill: C.stroh, fillStyle: "solid" });
    if (baby) FIG.baby(z, x + 4 * k, y - 150 * k, k * .9);
  },
  stroh(z, x, y, k) {
    z.path("M" + (x - 130 * k) + " " + y + " Q" + (x - 90 * k) + " " + (y - 80 * k) + " " + (x - 10 * k) + " " + (y - 70 * k) + " Q" + (x + 60 * k) + " " + (y - 96 * k) + " " + (x + 130 * k) + " " + y + " Z", { fill: C.stroh, fillStyle: "solid" });
    z.mal("polygon", [[[x - 110 * k, y - 6], [x - 20 * k, y - 66 * k], [x + 110 * k, y - 6]]], ["#d9a83a", "#f0cd5e"], { gap: 5 });
    for (let i = 0; i < 9; i++) { const xx = x + r(-110, 110) * k, yy = y - r(8, 50) * k; z.line(xx, yy, xx + r(-24, 24) * k, yy - r(6, 18) * k, { strokeWidth: 2.4, stroke: "#a87a1c" }); }
  },
  eimer(z, x, y, k) {
    z.path("M" + (x - 36 * k) + " " + (y - 74 * k) + " Q" + x + " " + (y - 130 * k) + " " + (x + 36 * k) + " " + (y - 74 * k), { strokeWidth: 4 });
    z.poly([[x - 40 * k, y - 76 * k], [x + 40 * k, y - 76 * k], [x + 30 * k, y], [x - 30 * k, y]], { fill: "#b9c2cf", fillStyle: "solid" });
    z.mal("polygon", [[[x - 36 * k, y - 72 * k], [x + 36 * k, y - 72 * k], [x + 28 * k, y - 4], [x - 28 * k, y - 4]]], ["#9aa5b5"], { gap: 7 });
    z.ell(x, y - 76 * k, 80 * k, 22 * k, { fill: "#fffdf6", fillStyle: "solid" });
  },
  stern(z, x, y, k, glow) {   /* x,y = Mitte */
    if (glow) glanz(z.ctx, x, y, 170 * k, "255,236,160", .5);
    const p = sternPunkte(x, y, 70 * k, 30 * k, 5);
    z.poly(p, { fill: C.gelb, fillStyle: "solid", strokeWidth: 4 }); z.mal("polygon", [p], ["#f2b52c", "#ffe27a"], { gap: 6 });
  },
  sternchen(z, x, y, k) { z.poly(sternPunkte(x, y, 14 * k, 6 * k, 5), { fill: "#fff3b0", fillStyle: "solid", strokeWidth: 1.6, stroke: "#c9a83a" }); },
  mond(z, x, y, k) { const a = 60 * k, b = 48 * k; z.path("M" + (x + 10 * k) + " " + (y - 60 * k) + " A" + a + " " + a + " 0 1 0 " + (x + 60 * k) + " " + (y + 40 * k) + " A" + b + " " + b + " 0 1 1 " + (x + 10 * k) + " " + (y - 60 * k) + " Z", { fill: "#ffe58a", fillStyle: "solid", strokeWidth: 3 }); },
  hand(z, x, y, k) {
    [[-46, -70, 62], [-20, -98, 92], [6, -92, 86], [32, -66, 60]].forEach(f => z.rect(x + f[0] * k, y + f[1] * k, 22 * k, f[2] * k, { fill: C.haut, fillStyle: "solid" }));
    z.line(x - 54 * k, y + 14 * k, x - 88 * k, y - 22 * k, { strokeWidth: 22 * k, stroke: C.haut }); z.rect(x - 52 * k, y - 14 * k, 106 * k, 80 * k, { fill: C.haut, fillStyle: "solid" });
    z.mal("rectangle", [x - 48 * k, y - 10 * k, 98 * k, 72 * k], ["#e9a983"], { gap: 8 });
  },
  herz(z, x, y, k) { z.path("M" + x + " " + (y + 40 * k) + " C" + (x - 70 * k) + " " + (y - 10 * k) + " " + (x - 40 * k) + " " + (y - 70 * k) + " " + x + " " + (y - 30 * k) + " C" + (x + 40 * k) + " " + (y - 70 * k) + " " + (x + 70 * k) + " " + (y - 10 * k) + " " + x + " " + (y + 40 * k) + " Z", { fill: "#e2546b", fillStyle: "solid", strokeWidth: 3 }); },
  kueken(z, x, y, k) { z.circ(x, y - 22 * k, 44 * k, { fill: "#f7d54a", fillStyle: "solid" }); z.circ(x + 20 * k, y - 50 * k, 30 * k, { fill: "#f7d54a", fillStyle: "solid" }); z.poly([[x + 32 * k, y - 52 * k], [x + 46 * k, y - 48 * k], [x + 32 * k, y - 44 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 1.6 }); z.circ(x + 24 * k, y - 54 * k, 5 * k, { fill: C.ink, fillStyle: "solid" }); },
  tuer(z, x, y, k, offen) {
    z.rect(x - 66 * k, y - 196 * k, 132 * k, 196 * k, { fill: offen ? "#ffd57a" : C.holzD, fillStyle: "solid" });
    if (!offen) { z.mal("rectangle", [x - 62 * k, y - 192 * k, 124 * k, 188 * k], [C.holz2, "#8a5226"], { gap: 5 }); z.line(x - 22 * k, y - 192 * k, x - 22 * k, y - 4, { strokeWidth: 2.4, stroke: C.holzD }); z.line(x + 22 * k, y - 192 * k, x + 22 * k, y - 4, { strokeWidth: 2.4, stroke: C.holzD }); z.circ(x + 40 * k, y - 96 * k, 14 * k, { fill: "#e3a920", fillStyle: "solid" }); }
  },
  stall(z, x, y, k, o) {   /* Stall von außen; x,y = Mitte unten. o.offen: Tür offen + Licht; o.licht: Fenster hell */
    o = o || {}; const X = v => x + (v - 840) * k, Y = v => y + (v - 804) * k;
    if (o.offen) glanz(z.ctx, X(740), Y(700), 260 * k, "255,200,110", .6);
    z.rect(X(600), Y(520), 480 * k, 284 * k, { fill: C.holz, fillStyle: "solid" });
    z.mal("rectangle", [X(604), Y(524), 472 * k, 276 * k], [C.holz2, C.holz], { gap: 5, fw: 3.4 });
    for (let v = 560; v < 800; v += 40) z.line(X(604), Y(v) + r(-3, 3), X(1076), Y(v) + r(-3, 3), { strokeWidth: 2, stroke: C.holzD });
    z.poly([[X(566), Y(528)], [X(1114), Y(528)], [X(840), Y(330)]], { fill: C.dach, fillStyle: "solid" });
    z.mal("polygon", [[[X(580), Y(524)], [X(1100), Y(524)], [X(840), Y(340)]]], ["#6d3c1c", C.dach], { gap: 6 });
    z.path("M" + X(556) + " " + Y(534) + " Q" + X(700) + " " + Y(420) + " " + X(840) + " " + Y(318) + " Q" + X(980) + " " + Y(420) + " " + X(1124) + " " + Y(534) + " Q" + X(1110) + " " + Y(552) + " " + X(1090) + " " + Y(536) + " Q" + X(980) + " " + Y(450) + " " + X(840) + " " + Y(352) + " Q" + X(700) + " " + Y(450) + " " + X(590) + " " + Y(540) + " Q" + X(568) + " " + Y(552) + " " + X(556) + " " + Y(534) + " Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 });
    FIG.tuer(z, X(740), Y(804), k * 1.06, o.offen);
    z.rect(X(900), Y(596), 112 * k, 90 * k, { fill: o.licht || o.offen ? "#ffd57a" : "#1e2340", fillStyle: "solid", strokeWidth: 4 });
    z.line(X(956), Y(598), X(956), Y(684), { strokeWidth: 4, stroke: C.holzD }); z.line(X(902), Y(641), X(1010), Y(641), { strokeWidth: 4, stroke: C.holzD });
    z.path("M" + X(890) + " " + Y(594) + " q" + 66 * k + " " + (-18 * k) + " " + 132 * k + " 0", { stroke: C.schnee, strokeWidth: 8 });
  }
});

/* ==========================================================================
   Winter-Figuren aus der Lesewerkstatt (eigene Zeichnungen von J. Schneider/Claude, rough.js).
   Unverändert übernommen; Raster 400 × 400, x,y = Fußpunkt. Nutzt FIG, Z(), glanz() aus frei/kreide.js.
   ========================================================================== */
const FIG_LW = {
  /* ---------- Winter ---------- */
  schneemann(z, x, y, k) {
    z.circ(x, y - 70 * k, 140 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 70 * k, 130 * k], [C.schnee2], { gap: 9, fw: 1.6 });
    z.circ(x, y - 180 * k, 104 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 180 * k, 96 * k], [C.schnee2], { gap: 9, fw: 1.6 });
    z.circ(x, y - 268 * k, 80 * k, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 });
    z.line(x - 50 * k, y - 190 * k, x - 120 * k, y - 240 * k, { strokeWidth: 6, stroke: "#6b4a2a" }); z.line(x + 50 * k, y - 190 * k, x + 120 * k, y - 240 * k, { strokeWidth: 6, stroke: "#6b4a2a" });
    [-160, -195, -225].forEach(d => z.circ(x, y + d * k, 11 * k, { fill: C.ink, fillStyle: "solid" }));
    z.circ(x - 16 * k, y - 280 * k, 10 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 16 * k, y - 280 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
    z.poly([[x - 4 * k, y - 266 * k], [x + 50 * k, y - 258 * k], [x - 4 * k, y - 252 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2 });
    z.rect(x - 34 * k, y - 360 * k, 68 * k, 50 * k, { fill: C.ink, fillStyle: "solid" }); z.rect(x - 54 * k, y - 314 * k, 108 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
  },
  muetze(z, x, y, k) {
    const f = "#d8432f";
    z.path("M" + (x - 110 * k) + " " + (y - 40 * k) + " Q" + (x - 110 * k) + " " + (y - 230 * k) + " " + x + " " + (y - 230 * k) + " Q" + (x + 110 * k) + " " + (y - 230 * k) + " " + (x + 110 * k) + " " + (y - 40 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 130 * k, 190 * k, 170 * k], [f, "#a8352e"]);
    z.rect(x - 124 * k, y - 60 * k, 248 * k, 56 * k, { fill: C.schnee, fillStyle: "solid" });
    for (let i = -5; i <= 5; i++) z.line(x + i * 21 * k, y - 56 * k, x + i * 21 * k, y - 8 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
    z.circ(x, y - 250 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" }); z.mal("circle", [x, y - 250 * k, 60 * k], [C.schnee2], { gap: 6 });
  },
  schal(z, x, y, k) {
    const f = "#3d6fb8", g = "#ffd257";
    z.path("M" + (x - 150 * k) + " " + (y - 260 * k) + " Q" + x + " " + (y - 330 * k) + " " + (x + 150 * k) + " " + (y - 260 * k) + " L" + (x + 130 * k) + " " + (y - 210 * k)
      + " Q" + x + " " + (y - 270 * k) + " " + (x - 130 * k) + " " + (y - 210 * k) + " Z", { fill: f, fillStyle: "solid" });   /* um den Hals */
    z.poly([[x + 40 * k, y - 240 * k], [x + 100 * k, y - 250 * k], [x + 110 * k, y - 50 * k], [x + 50 * k, y - 40 * k]], { fill: f, fillStyle: "solid" });   /* hängendes Ende */
    [-200, -150, -100].forEach(d => z.line(x + 44 * k, y + (d + 2) * k, x + 106 * k, y + (d - 6) * k, { strokeWidth: 12, stroke: g }));
    for (let i = 0; i < 5; i++) z.line(x + (54 + i * 12) * k, y - 42 * k, x + (52 + i * 12) * k, y - 6 * k, { strokeWidth: 4, stroke: f });   /* Fransen */
  },
  handschuh(z, x, y, k) {   /* Fäustling */
    const f = "#3f8a58";
    z.path("M" + (x - 70 * k) + " " + (y - 70 * k) + " L" + (x - 80 * k) + " " + (y - 230 * k) + " Q" + (x - 70 * k) + " " + (y - 330 * k) + " " + (x + 10 * k) + " " + (y - 330 * k)
      + " Q" + (x + 80 * k) + " " + (y - 330 * k) + " " + (x + 80 * k) + " " + (y - 230 * k) + " L" + (x + 74 * k) + " " + (y - 70 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 200 * k, 140 * k, 220 * k], [f, "#2f6b45"]);
    z.path("M" + (x - 76 * k) + " " + (y - 190 * k) + " Q" + (x - 150 * k) + " " + (y - 210 * k) + " " + (x - 140 * k) + " " + (y - 260 * k) + " Q" + (x - 120 * k) + " " + (y - 290 * k) + " " + (x - 80 * k) + " " + (y - 250 * k), { fill: f, fillStyle: "solid" });   /* Daumen */
    z.rect(x - 84 * k, y - 80 * k, 166 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" });
    for (let i = -3; i <= 3; i++) z.line(x + i * 22 * k, y - 76 * k, x + i * 22 * k, y - 14 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
  },
  stiefel(z, x, y, k) {
    const f = "#6b4a2a";
    z.path("M" + (x - 90 * k) + " " + (y - 300 * k) + " L" + (x + 10 * k) + " " + (y - 300 * k) + " L" + (x + 20 * k) + " " + (y - 110 * k) + " Q" + (x + 140 * k) + " " + (y - 100 * k) + " " + (x + 150 * k) + " " + (y - 40 * k)
      + " L" + (x + 150 * k) + " " + (y - 10 * k) + " L" + (x - 100 * k) + " " + (y - 10 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("polygon", [[[x - 84 * k, y - 290 * k], [x + 4 * k, y - 290 * k], [x + 14 * k, y - 100 * k], [x + 140 * k, y - 40 * k], [x - 94 * k, y - 20 * k]]], [f, "#4b2b14"]);
    z.rect(x - 104 * k, y - 26 * k, 260 * k, 24 * k, { fill: C.ink, fillStyle: "solid" });   /* Sohle */
    z.ell(x - 40 * k, y - 300 * k, 130 * k, 44 * k, { fill: "#f0e6cf", fillStyle: "solid" }); z.mal("ellipse", [x - 40 * k, y - 300 * k, 120 * k, 36 * k], ["#d9cba8"], { gap: 5 });   /* Fell */
  },
  schlitten(z, x, y, k) {
    const h = "#a5682f";
    z.path("M" + (x - 160 * k) + " " + (y - 20 * k) + " L" + (x + 120 * k) + " " + (y - 20 * k) + " Q" + (x + 180 * k) + " " + (y - 20 * k) + " " + (x + 170 * k) + " " + (y - 80 * k), { strokeWidth: 9, stroke: C.ink });   /* Kufe */
    [-120, -40, 40, 110].forEach(d => z.line(x + d * k, y - 20 * k, x + d * k, y - 90 * k, { strokeWidth: 9, stroke: h }));
    z.rect(x - 150 * k, y - 120 * k, 290 * k, 34 * k, { fill: h, fillStyle: "solid" }); z.mal("rectangle", [x - 146 * k, y - 116 * k, 282 * k, 26 * k], [h, C.holz]);
    z.path("M" + (x + 140 * k) + " " + (y - 100 * k) + " q60 -20 40 -80", { strokeWidth: 4, stroke: C.rot });   /* Seil */
  },
  /* ---------- Weihnachten ---------- */
  kerze(z, x, y, k) {
    glanz(z.ctx, x, y - 300 * k, 120 * k, "255,214,120", .5);
    z.ell(x, y - 20 * k, 220 * k, 40 * k, { fill: C.gelb, fillStyle: "solid" });
    z.rect(x - 44 * k, y - 250 * k, 88 * k, 230 * k, { fill: "#fbf3d9", fillStyle: "solid" }); z.mal("rectangle", [x - 40 * k, y - 246 * k, 80 * k, 222 * k], ["#e9dcb8"], { gap: 7 });
    z.line(x, y - 250 * k, x, y - 270 * k, { strokeWidth: 3 });
    z.path("M" + x + " " + (y - 340 * k) + " Q" + (x + 30 * k) + " " + (y - 290 * k) + " " + x + " " + (y - 266 * k) + " Q" + (x - 30 * k) + " " + (y - 290 * k) + " " + x + " " + (y - 340 * k) + " Z", { fill: C.orange, fillStyle: "solid", stroke: "#c4621a", strokeWidth: 2 });
    z.ell(x, y - 290 * k, 14 * k, 30 * k, { fill: "#ffe48a", fillStyle: "solid", stroke: "none" });
  },
  geschenk(z, x, y, k) {
    const f = "#3d6fb8", b = "#d8432f";
    z.rect(x - 130 * k, y - 200 * k, 260 * k, 190 * k, { fill: f, fillStyle: "solid" }); z.mal("rectangle", [x - 126 * k, y - 196 * k, 252 * k, 182 * k], [f, C.blauD]);
    z.rect(x - 140 * k, y - 236 * k, 280 * k, 44 * k, { fill: f, fillStyle: "solid" });
    z.rect(x - 18 * k, y - 236 * k, 36 * k, 226 * k, { fill: b, fillStyle: "solid" });
    z.ell(x - 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" }); z.ell(x + 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x, y - 252 * k, 30 * k, { fill: b, fillStyle: "solid" });
  },
  keks(z, x, y, k) {
    const f = "#d9a35a";
    z.circ(x, y - 150 * k, 280 * k, { fill: f, fillStyle: "solid", strokeWidth: 3 }); z.mal("circle", [x, y - 150 * k, 266 * k], [f, "#b9813e"], { gap: 7 });
    [[-60, -60], [40, -90], [70, 10], [-20, 40], [-80, 40], [10, -20], [80, -50]].forEach(([a, b]) => z.ell(x + a * k, y - 150 * k + b * k, 26 * k, 20 * k, { fill: "#4b2b14", fillStyle: "solid", strokeWidth: 1.6 }));
  },
  weihnachtsmann(z, x, y, k) {
    const r = "#d8432f";
    z.line(x - 26 * k, y - 60 * k, x - 30 * k, y, { strokeWidth: 16, stroke: C.ink }); z.line(x + 26 * k, y - 60 * k, x + 30 * k, y, { strokeWidth: 16, stroke: C.ink });
    z.poly([[x - 90 * k, y - 50 * k], [x + 90 * k, y - 50 * k], [x + 70 * k, y - 210 * k], [x - 70 * k, y - 210 * k]], { fill: r, fillStyle: "solid" });
    z.mal("polygon", [[[x - 84 * k, y - 54 * k], [x + 84 * k, y - 54 * k], [x + 66 * k, y - 206 * k], [x - 66 * k, y - 206 * k]]], [r, "#a8352e"]);
    z.rect(x - 86 * k, y - 120 * k, 172 * k, 24 * k, { fill: C.ink, fillStyle: "solid" }); z.rect(x - 16 * k, y - 124 * k, 32 * k, 32 * k, { fill: C.gelb, fillStyle: "solid", strokeWidth: 2 });
    z.rect(x - 92 * k, y - 60 * k, 184 * k, 18 * k, { fill: C.schnee, fillStyle: "solid" });
    gesicht(z, x, y - 260 * k, 84 * k);
    z.path("M" + (x - 46 * k) + " " + (y - 250 * k) + " Q" + (x - 50 * k) + " " + (y - 160 * k) + " " + x + " " + (y - 150 * k) + " Q" + (x + 50 * k) + " " + (y - 160 * k) + " " + (x + 46 * k) + " " + (y - 250 * k)
      + " Q" + x + " " + (y - 226 * k) + " " + (x - 46 * k) + " " + (y - 250 * k) + " Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 2.4 });   /* Bart */
    z.path("M" + (x - 50 * k) + " " + (y - 290 * k) + " Q" + (x + 10 * k) + " " + (y - 380 * k) + " " + (x + 90 * k) + " " + (y - 330 * k) + " L" + (x + 50 * k) + " " + (y - 290 * k) + " Z", { fill: r, fillStyle: "solid" });   /* Mütze */
    z.rect(x - 56 * k, y - 302 * k, 112 * k, 20 * k, { fill: C.schnee, fillStyle: "solid" }); z.circ(x + 92 * k, y - 330 * k, 30 * k, { fill: C.schnee, fillStyle: "solid" });
  },
  esel(z, x, y, k) {   /* grau, lange Ohren */
    const f = "#9a9aa4", d = "#6f6f7a";
    [-58, -36, 34, 56].forEach(e => z.line(x + e * k, y - 56 * k, x + e * k + r(-4, 4), y, { strokeWidth: 11, stroke: d }));
    z.ell(x, y - 84 * k, 166 * k, 82 * k, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [x, y - 84 * k, 156 * k, 72 * k], [f, d]);
    z.path("M" + (x - 80 * k) + " " + (y - 96 * k) + " q-20 30 -10 60", { strokeWidth: 5, stroke: d });
    z.poly([[x + 50 * k, y - 104 * k], [x + 84 * k, y - 170 * k], [x + 110 * k, y - 156 * k], [x + 84 * k, y - 92 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x + 116 * k, y - 160 * k, 70 * k, 42 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 140 * k, y - 152 * k, 28 * k, 26 * k, { fill: "#cfcfd6", fillStyle: "solid" });
    z.ell(x + 84 * k, y - 210 * k, 18 * k, 80 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 104 * k, y - 206 * k, 18 * k, 80 * k, { fill: f, fillStyle: "solid" });
    z.circ(x + 112 * k, y - 168 * k, 7 * k, { fill: C.ink, fillStyle: "solid" });
  },
  maus(z, x, y, k) {   /* Seitenansicht: große runde Ohren, spitze Nase, Schnurrhaare, langer Schwanz */
    const f = "#9aa1ad", d = "#7b8290";
    z.path("M" + (x - 80 * k) + " " + (y - 40 * k) + " q-60 10 -80 -30 q-14 -30 10 -50", { strokeWidth: 6, stroke: "#e8a0a8" });   /* Schwanz */
    [-40, -10, 30, 56].forEach(e => z.line(x + e * k, y - 20 * k, x + e * k + 4, y, { strokeWidth: 6, stroke: "#e8a0a8" }));
    z.path("M" + (x - 90 * k) + " " + (y - 30 * k) + " Q" + (x - 80 * k) + " " + (y - 130 * k) + " " + (x + 20 * k) + " " + (y - 120 * k)
      + " Q" + (x + 110 * k) + " " + (y - 110 * k) + " " + (x + 140 * k) + " " + (y - 50 * k) + " Q" + (x + 60 * k) + " " + (y - 14 * k) + " " + (x - 90 * k) + " " + (y - 30 * k) + " Z", { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x - 4 * k, y - 66 * k, 170 * k, 70 * k], [f, d]);
    z.circ(x + 46 * k, y - 132 * k, 74 * k, { fill: f, fillStyle: "solid" }); z.circ(x + 46 * k, y - 132 * k, 44 * k, { fill: "#f4b6c0", fillStyle: "solid", stroke: "none" });   /* Ohr */
    z.circ(x + 140 * k, y - 52 * k, 16 * k, { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });   /* Nase */
    z.circ(x + 92 * k, y - 82 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
    [[-10, -8], [0, 0], [10, 8]].forEach(([a, b]) => { z.line(x + 128 * k, y - 50 * k + a * k, x + 190 * k, y - 62 * k + b * 2 * k, { strokeWidth: 2 }); });
  },
  hund(z, x, y, k) {   /* hellbraun, Schlappohr, lange Schnauze, Zunge, Halsband, Schwanz hoch */
    const f = "#c98a4b", d = "#9a6230";
    z.path("M" + (x - 80 * k) + " " + (y - 80 * k) + " q-30 -40 -10 -90", { strokeWidth: 12, stroke: d });   /* Schwanz */
    [-60, -34, 30, 56].forEach(e => z.line(x + e * k, y - 50 * k, x + e * k, y, { strokeWidth: 14, stroke: d }));
    z.ell(x, y - 80 * k, 180 * k, 84 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 80 * k, 170 * k, 74 * k], [f, d]);
    z.ell(x + 96 * k, y - 140 * k, 92 * k, 84 * k, { fill: f, fillStyle: "solid" });   /* Kopf */
    z.ell(x + 150 * k, y - 124 * k, 74 * k, 44 * k, { fill: "#e0b483", fillStyle: "solid" });   /* Schnauze */
    z.circ(x + 184 * k, y - 132 * k, 20 * k, { fill: C.ink, fillStyle: "solid" });   /* Nase */
    z.path("M" + (x + 150 * k) + " " + (y - 104 * k) + " q8 30 22 0", { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2.4 });   /* Zunge */
    z.ell(x + 70 * k, y - 120 * k, 36 * k, 78 * k, { fill: "#6b3f1c", fillStyle: "solid" });   /* Schlappohr */
    z.circ(x + 108 * k, y - 156 * k, 12 * k, { fill: C.ink, fillStyle: "solid" });
    z.line(x + 56 * k, y - 96 * k, x + 104 * k, y - 92 * k, { strokeWidth: 9, stroke: "#d8432f" });   /* Halsband */
  },
  katze(z, x, y, k) {
    const f = "#e8913a", d = "#b9661f";
    z.path("M" + (x - 70 * k) + " " + (y - 40 * k) + " q-60 -10 -50 -90 q4 -24 18 -10", { strokeWidth: 12, stroke: d });   /* Schwanz */
    [-50, -26, 26, 50].forEach(e => z.line(x + e * k, y - 40 * k, x + e * k, y, { strokeWidth: 12, stroke: d }));
    z.ell(x, y - 62 * k, 160 * k, 80 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 62 * k, 150 * k, 70 * k], [f, d]);
    z.circ(x + 78 * k, y - 120 * k, 86 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 44 * k, y - 140 * k], [x + 50 * k, y - 196 * k], [x + 80 * k, y - 158 * k]], { fill: f, fillStyle: "solid" });
    z.poly([[x + 112 * k, y - 140 * k], [x + 108 * k, y - 196 * k], [x + 80 * k, y - 158 * k]], { fill: f, fillStyle: "solid" });
    z.circ(x + 62 * k, y - 126 * k, 12 * k, { fill: "#3d7a3a", fillStyle: "solid" }); z.circ(x + 96 * k, y - 126 * k, 12 * k, { fill: "#3d7a3a", fillStyle: "solid" });
    z.poly([[x + 72 * k, y - 110 * k], [x + 86 * k, y - 110 * k], [x + 79 * k, y - 101 * k]], { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });
    [[-1, -6], [-1, 4], [1, -6], [1, 4]].forEach(([s, dy]) => z.line(x + 79 * k + s * 12 * k, y - 104 * k + dy * k, x + 79 * k + s * 64 * k, y - 112 * k + dy * 2 * k, { strokeWidth: 2.2 }));
  },
  schwein(z, x, y, k) {
    const f = "#f4a9b8", d = "#e0849a";
    [-56, -30, 28, 54].forEach(e => z.line(x + e * k, y - 40 * k, x + e * k, y, { strokeWidth: 14, stroke: d }));
    z.path("M" + (x - 92 * k) + " " + (y - 80 * k) + " q-26 -6 -18 -26 q14 -10 16 10", { strokeWidth: 5, stroke: d });   /* Ringelschwanz */
    z.ell(x, y - 74 * k, 190 * k, 100 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 74 * k, 180 * k, 90 * k], [f, d]);
    z.circ(x + 96 * k, y - 100 * k, 84 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 70 * k, y - 134 * k], [x + 66 * k, y - 170 * k], [x + 92 * k, y - 140 * k]], { fill: d, fillStyle: "solid" });
    z.poly([[x + 104 * k, y - 140 * k], [x + 124 * k, y - 170 * k], [x + 122 * k, y - 132 * k]], { fill: d, fillStyle: "solid" });
    z.ell(x + 130 * k, y - 94 * k, 40 * k, 30 * k, { fill: "#f7c3cd", fillStyle: "solid" });
    z.circ(x + 124 * k, y - 94 * k, 6 * k, { fill: C.ink, fillStyle: "solid" }); z.circ(x + 138 * k, y - 94 * k, 6 * k, { fill: C.ink, fillStyle: "solid" });
    z.circ(x + 96 * k, y - 116 * k, 9 * k, { fill: C.ink, fillStyle: "solid" });
  },
  ente(z, x, y, k) {
    const f = "#f6f1e6", g = "#3f8a58";
    z.path("M" + (x - 150 * k) + " " + (y - 6 * k) + " q40 -18 80 0 q40 18 80 0 q40 -18 80 0 q40 18 80 0", { strokeWidth: 6, stroke: C.blau });   /* Wasser */
    z.ell(x - 10 * k, y - 58 * k, 180 * k, 90 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x - 10 * k, y - 58 * k, 170 * k, 80 * k], ["#ddd6c6"], { gap: 7 });
    z.ell(x - 20 * k, y - 66 * k, 90 * k, 44 * k, { fill: "#cfc5b0", fillStyle: "solid" });   /* Flügel */
    z.circ(x + 64 * k, y - 120 * k, 74 * k, { fill: g, fillStyle: "solid" });
    z.poly([[x + 94 * k, y - 126 * k], [x + 142 * k, y - 116 * k], [x + 94 * k, y - 104 * k]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 72 * k, y - 130 * k, 9 * k, { fill: C.ink, fillStyle: "solid" });
    z.line(x + 40 * k, y - 86 * k, x + 84 * k, y - 86 * k, { strokeWidth: 5, stroke: "#fff" });
  },
  fisch(z, x, y, k) {
    const f = "#f39a2b", d = "#d8432f";
    z.poly([[x - 90 * k, y - 90 * k], [x - 150 * k, y - 140 * k], [x - 140 * k, y - 40 * k]], { fill: d, fillStyle: "solid" });
    z.ell(x, y - 90 * k, 200 * k, 110 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 90 * k, 190 * k, 100 * k], [f, "#e07f1c"]);
    z.poly([[x - 20 * k, y - 140 * k], [x + 10 * k, y - 176 * k], [x + 30 * k, y - 140 * k]], { fill: d, fillStyle: "solid" });
    z.path("M" + (x + 40 * k) + " " + (y - 130 * k) + " q-20 40 0 80", { strokeWidth: 3 });
    z.circ(x + 66 * k, y - 104 * k, 22 * k, { fill: "#fff", fillStyle: "solid" }); z.circ(x + 70 * k, y - 104 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
    [[150, -170], [176, -210], [140, -230]].forEach(([dx, dy], i) => z.circ(x + dx * k, y + dy * k, (14 - i * 3) * k, { stroke: C.blau, strokeWidth: 2.6 }));
  },
  vogel(z, x, y, k) {
    const f = "#3d6fb8", b = "#e2546b";
    z.line(x - 150 * k, y - 20 * k, x + 150 * k, y - 34 * k, { strokeWidth: 12, stroke: "#6b4a2a" });   /* Ast */
    z.line(x - 10 * k, y - 56 * k, x - 14 * k, y - 26 * k, { strokeWidth: 4, stroke: C.orange }); z.line(x + 14 * k, y - 56 * k, x + 12 * k, y - 28 * k, { strokeWidth: 4, stroke: C.orange });
    z.poly([[x - 60 * k, y - 100 * k], [x - 130 * k, y - 120 * k], [x - 120 * k, y - 80 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x, y - 100 * k, 130 * k, 96 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 100 * k, 120 * k, 86 * k], [f, C.blauD]);
    z.ell(x + 10 * k, y - 86 * k, 70 * k, 50 * k, { fill: b, fillStyle: "solid" });   /* Brust */
    z.circ(x + 50 * k, y - 160 * k, 76 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 82 * k, y - 166 * k], [x + 116 * k, y - 158 * k], [x + 82 * k, y - 148 * k]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 62 * k, y - 170 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
  },
  hase(z, x, y, k) {
    const f = "#b9a58c", d = "#8f7a60";
    z.ell(x - 40 * k, y - 34 * k, 90 * k, 50 * k, { fill: f, fillStyle: "solid" });   /* Hinterbein */
    z.ell(x, y - 70 * k, 150 * k, 110 * k, { fill: f, fillStyle: "solid" });
    z.mal("ellipse", [x, y - 70 * k, 140 * k, 100 * k], [f, d]);
    z.circ(x - 78 * k, y - 76 * k, 36 * k, { fill: "#fbf7ee", fillStyle: "solid" });   /* Puschelschwanz */
    z.ell(x + 46 * k, y - 236 * k, 34 * k, 120 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 46 * k, y - 236 * k, 14 * k, 90 * k, { fill: "#f1b1a2", fillStyle: "solid", stroke: "none" });
    z.ell(x + 84 * k, y - 230 * k, 34 * k, 120 * k, { fill: f, fillStyle: "solid" }); z.ell(x + 84 * k, y - 230 * k, 14 * k, 90 * k, { fill: "#f1b1a2", fillStyle: "solid", stroke: "none" });
    z.circ(x + 66 * k, y - 140 * k, 90 * k, { fill: f, fillStyle: "solid" });
    z.circ(x + 84 * k, y - 150 * k, 11 * k, { fill: C.ink, fillStyle: "solid" });
    z.circ(x + 108 * k, y - 128 * k, 12 * k, { fill: "#e2546b", fillStyle: "solid", strokeWidth: 2 });
    z.ell(x + 30 * k, y - 8 * k, 50 * k, 18 * k, { fill: f, fillStyle: "solid" });
  }
};

function flocke(z, x, y, k, c) { const s = 26 * k; [[0, -s, 0, s], [-s * .87, -s / 2, s * .87, s / 2], [-s * .87, s / 2, s * .87, -s / 2]].forEach(l => z.line(x + l[0], y + l[1], x + l[2], y + l[3], { strokeWidth: 6, stroke: c || "#4f8fd0" })); }

/* ==========================================================================
   Textaufgaben-Trainer: Zeichnungen im Kreide-Stil (eigene Zeichnungen, rough.js)
   - Dinge: Raster 400 × 400, Fußpunkt (200, 390), als Bild zwischengespeichert (dingURL)
   - Hintergründe: 640 × 440 je Szene (grundURL)
   - Szenen: SVG mit Hintergrund + Dingen in Reihen (Fünfer-Gruppen), antippbar für die Zählhilfe
   Nutzt Z(), korn(), sternPunkte(), glanz(), FIG aus frei/kreide.js und FIG_LW aus der Lesewerkstatt.
   ========================================================================== */
const TX_FARBE = { teig: "#e3a64a", teigD: "#b9792e", rot: "#d8432f", rotD: "#a8352e", gruen: "#3f8a58", gruenD: "#2f6b45", blau: "#3d6fb8", blauD: "#24477e", gold: "#ffd257", grauBlau: "#9aa5bb", holz: "#a5682f", holzD: "#6b4a2a" };

/* ---------- eigene Dinge ---------- */
const DING_TX = {
  stern(z) {
    z.poly(sternPunkte(200, 230, 170, 78, 5), { fill: "#f2c14e", fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("polygon", [sternPunkte(200, 230, 154, 70, 5)], ["#e8a93a", "#f5cf63"]);
    [[170, 205], [230, 215], [200, 260], [185, 240]].forEach(([x, y]) => z.circ(x, y, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }));
  },
  herz(z) {
    const d = "M200 370 C60 270 40 120 140 100 C175 92 195 115 200 140 C205 115 225 92 260 100 C360 120 340 270 200 370 Z";
    z.path(d, { fill: TX_FARBE.rot, fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("path", [d], [TX_FARBE.rot, TX_FARBE.rotD]);
    z.path("M120 170 q20 -30 50 -20", { stroke: "#fff7dc", strokeWidth: 7 });
  },
  keks(z) { FIG_LW.keks(z, 200, 380, 1.15); },
  kruemel(z) {   /* aufgegessen: nur noch Krümel */
    [[120, 350, 70, 44], [210, 365, 56, 38], [290, 345, 64, 42], [170, 310, 40, 28], [250, 300, 36, 26], [100, 300, 30, 22], [320, 300, 28, 20], [200, 255, 26, 20]]
      .forEach(([x, y, w, h]) => z.ell(x, y, w, h, { fill: "#e8a93a", fillStyle: "solid", strokeWidth: 3 }));
  },
  kerze(z) { FIG_LW.kerze(z, 200, 390, 1); },
  kerzeAus(z) {   /* ausgeblasen: kein Licht, Rauchfaden */
    z.ell(200, 370, 220, 40, { fill: C.gelb, fillStyle: "solid" });
    z.rect(156, 140, 88, 230, { fill: "#fbf3d9", fillStyle: "solid" }); z.mal("rectangle", [160, 144, 80, 222], ["#e9dcb8"], { gap: 7 });
    z.line(200, 140, 200, 118, { strokeWidth: 3 });
    z.path("M200 112 q-26 -26 0 -50 q26 -24 0 -50", { stroke: "#8f98a8", strokeWidth: 6 });
  },
  vogel(z) {   /* wie in der Lesewerkstatt, ohne Ast */
    const f = TX_FARBE.blau, b = "#e2546b", x = 190, y = 380, k = 1.45;
    z.line(x - 10 * k, y - 56 * k, x - 14 * k, y - 26 * k, { strokeWidth: 5, stroke: C.orange }); z.line(x + 14 * k, y - 56 * k, x + 12 * k, y - 28 * k, { strokeWidth: 5, stroke: C.orange });
    z.poly([[x - 60 * k, y - 100 * k], [x - 130 * k, y - 120 * k], [x - 120 * k, y - 80 * k]], { fill: f, fillStyle: "solid" });
    z.ell(x, y - 100 * k, 130 * k, 96 * k, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [x, y - 100 * k, 120 * k, 86 * k], [f, C.blauD]);
    z.ell(x + 10 * k, y - 86 * k, 70 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x + 50 * k, y - 160 * k, 76 * k, { fill: f, fillStyle: "solid" });
    z.poly([[x + 82 * k, y - 166 * k], [x + 116 * k, y - 158 * k], [x + 82 * k, y - 148 * k]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(x + 62 * k, y - 170 * k, 10 * k, { fill: C.ink, fillStyle: "solid" });
  },
  vogelFlug(z) {   /* fliegt: Flügel oben, keine Beine */
    const f = TX_FARBE.blau, b = "#e2546b";
    z.poly([[170, 250], [90, 110], [150, 120], [215, 235]], { fill: C.blauD, fillStyle: "solid" });
    z.poly([[210, 250], [300, 120], [320, 170], [245, 255]], { fill: C.blauD, fillStyle: "solid" });
    z.poly([[110, 280], [40, 250], [55, 300]], { fill: f, fillStyle: "solid" });
    z.ell(190, 280, 190, 120, { fill: f, fillStyle: "solid" }); z.mal("ellipse", [190, 280, 176, 108], [f, C.blauD]);
    z.ell(205, 300, 100, 60, { fill: b, fillStyle: "solid" });
    z.circ(285, 240, 96, { fill: f, fillStyle: "solid" });
    z.poly([[328, 232], [372, 244], [328, 256]], { fill: C.gelb, fillStyle: "solid", strokeWidth: 2.4 });
    z.circ(300, 228, 13, { fill: C.ink, fillStyle: "solid" });
  },
  schneemann(z) { FIG_LW.schneemann(z, 200, 392, 1.02); },
  pfuetze(z) {   /* geschmolzen: Pfütze mit Möhre, Hut und Kohle */
    z.ell(200, 350, 340, 90, { fill: "#cfe3f5", fillStyle: "solid", strokeWidth: 3 }); z.mal("ellipse", [200, 350, 320, 76], ["#a9c9ea"], { gap: 8 });
    z.poly([[140, 344], [210, 330], [142, 362]], { fill: C.orange, fillStyle: "solid", strokeWidth: 2.4 });
    z.rect(232, 300, 70, 42, { fill: C.ink, fillStyle: "solid" }); z.rect(214, 336, 106, 12, { fill: C.ink, fillStyle: "solid" });
    [[110, 360], [180, 372], [270, 370]].forEach(([x, y]) => z.circ(x, y, 18, { fill: C.ink, fillStyle: "solid" }));
  },
  schneeball(z) {
    z.circ(200, 270, 230, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3.4 });
    z.mal("circle", [200, 270, 214], [C.schnee2], { gap: 9, fw: 1.8 });
    z.path("M130 230 q30 -40 70 -36", { stroke: "#ffffff", strokeWidth: 9 });
  },
  platsch(z) {   /* zerplatzt */
    const p = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? 70 : 150; p.push([200 + q * Math.cos(a), 280 + q * .7 * Math.sin(a)]); }
    z.poly(p, { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 }); z.mal("polygon", [p], [C.schnee2], { gap: 9, fw: 1.6 });
    [[60, 190, 22], [340, 200, 18], [90, 370, 16], [330, 360, 20], [200, 130, 16]].forEach(([x, y, d]) => z.circ(x, y, d, { fill: C.schnee, fillStyle: "solid", strokeWidth: 2 }));
  },
  geschenk(z) { FIG_LW.geschenk(z, 200, 388, 1.2); },
  geschenkGruen(z) {
    const f = TX_FARBE.gruen, b = C.gelb, x = 200, y = 388, k = 1.2;
    z.rect(x - 130 * k, y - 200 * k, 260 * k, 190 * k, { fill: f, fillStyle: "solid" }); z.mal("rectangle", [x - 126 * k, y - 196 * k, 252 * k, 182 * k], [f, TX_FARBE.gruenD]);
    z.rect(x - 140 * k, y - 236 * k, 280 * k, 44 * k, { fill: f, fillStyle: "solid" });
    z.rect(x - 18 * k, y - 236 * k, 36 * k, 226 * k, { fill: b, fillStyle: "solid" });
    z.ell(x - 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" }); z.ell(x + 50 * k, y - 262 * k, 90 * k, 50 * k, { fill: b, fillStyle: "solid" });
    z.circ(x, y - 252 * k, 30 * k, { fill: b, fillStyle: "solid" });
  },
  papier(z) {   /* ausgepackt: offene Schachtel, Papier und Schleife daneben */
    z.poly([[100, 380], [300, 380], [300, 250], [100, 250]], { fill: "#d9b98a", fillStyle: "solid" });
    z.poly([[100, 250], [60, 190], [150, 215]], { fill: "#e7cfa6", fillStyle: "solid" }); z.poly([[300, 250], [345, 192], [258, 214]], { fill: "#e7cfa6", fillStyle: "solid" });
    z.path("M40 385 q20 -60 70 -30 q30 -40 60 10 q-40 30 -130 20 Z", { fill: TX_FARBE.blau, fillStyle: "solid", strokeWidth: 2.4 });
    z.path("M260 388 q30 -50 80 -20 q20 30 -10 22 Z", { fill: TX_FARBE.blau, fillStyle: "solid", strokeWidth: 2.4 });
    z.path("M300 300 q50 -10 60 30 q-30 10 -60 -30", { stroke: TX_FARBE.rot, strokeWidth: 8 });
  },
  kugelRot(z) { tx_kugel(z, TX_FARBE.rot, TX_FARBE.rotD); },
  kugelBlau(z) { tx_kugel(z, TX_FARBE.blau, TX_FARBE.blauD); },
  muetzeRot(z) { tx_muetze(z, TX_FARBE.rot, TX_FARBE.rotD); },
  muetzeGruen(z) { tx_muetze(z, TX_FARBE.gruen, TX_FARBE.gruenD); },
  handschuh(z) { FIG_LW.handschuh(z, 200, 380, 1.05); },
  lebkuchen(z) { tx_lebkuchen(z, false); },
  lebkuchenBiss(z) { tx_lebkuchen(z, true); },
  tanne(z) { FIG.tanne(z, 200, 392, 1.65); },
  dose(z) {
    z.ell(200, 360, 280, 60, { fill: TX_FARBE.rotD, fillStyle: "solid" });
    z.rect(60, 170, 280, 190, { fill: TX_FARBE.rot, fillStyle: "solid" }); z.mal("rectangle", [64, 174, 272, 182], [TX_FARBE.rot, TX_FARBE.rotD]);
    z.rect(60, 240, 280, 40, { fill: C.gelb, fillStyle: "solid" });
    z.ell(200, 170, 290, 64, { fill: "#e8b84a", fillStyle: "solid", strokeWidth: 3 });
    z.poly(sternPunkte(200, 262, 30, 13, 5), { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 2 });
  },
  schlitten(z) { FIG_LW.schlitten(z, 205, 320, 1.05); }
};
function tx_kugel(z, f, d) {
  z.path("M200 70 q-30 -40 0 -50 q30 10 0 50", { strokeWidth: 3 });
  z.rect(172, 76, 56, 40, { fill: "#e8b84a", fillStyle: "solid" });
  z.circ(200, 250, 270, { fill: f, fillStyle: "solid", strokeWidth: 3.4 }); z.mal("circle", [200, 250, 256], [f, d]);
  z.path("M120 200 q30 -60 90 -66", { stroke: "#ffffff", strokeWidth: 12 });
}
function tx_muetze(z, f, d) {   /* wie die Mütze der Lesewerkstatt, mit wählbarer Farbe */
  const x = 200, y = 360, k = 1.05;
  z.path("M" + (x - 110 * k) + " " + (y - 40 * k) + " Q" + (x - 110 * k) + " " + (y - 230 * k) + " " + x + " " + (y - 230 * k) + " Q" + (x + 110 * k) + " " + (y - 230 * k) + " " + (x + 110 * k) + " " + (y - 40 * k) + " Z", { fill: f, fillStyle: "solid" });
  z.mal("ellipse", [x, y - 130 * k, 190 * k, 170 * k], [f, d]);
  z.rect(x - 124 * k, y - 60 * k, 248 * k, 56 * k, { fill: C.schnee, fillStyle: "solid" });
  for (let i = -5; i <= 5; i++) z.line(x + i * 21 * k, y - 56 * k, x + i * 21 * k, y - 8 * k, { strokeWidth: 2.4, stroke: C.schnee2 });
  z.circ(x, y - 250 * k, 70 * k, { fill: C.schnee, fillStyle: "solid" }); z.mal("circle", [x, y - 250 * k, 60 * k], [C.schnee2], { gap: 6 });
}
function tx_lebkuchen(z, biss) {
  const f = "#b5733a", d = "#8a5530";
  z.ell(140, 360, 70, 80, { fill: f, fillStyle: "solid" }); z.ell(260, 360, 70, 80, { fill: f, fillStyle: "solid" });
  z.ell(200, 260, 150, 170, { fill: f, fillStyle: "solid", strokeWidth: 3.2 }); z.mal("ellipse", [200, 260, 136, 156], [f, d]);
  z.ell(100, 230, 110, 56, { fill: f, fillStyle: "solid" }); z.ell(300, 230, 110, 56, { fill: f, fillStyle: "solid" });
  if (!biss) {
    z.circ(200, 120, 120, { fill: f, fillStyle: "solid", strokeWidth: 3.2 }); z.mal("circle", [200, 120, 108], [f, d]);
    z.circ(180, 112, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }); z.circ(220, 112, 12, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 });
    z.path("M176 140 q24 18 48 0", { stroke: "#fff7dc", strokeWidth: 6 });
  } else {
    z.path("M150 175 q10 -30 25 -10 q12 -26 25 -4 q12 -24 26 2 q14 -18 24 12", { strokeWidth: 3.4 });   /* Bissstelle */
  }
  [230, 268, 306].forEach(y => z.circ(200, y, 16, { fill: "#fff7dc", fillStyle: "solid", strokeWidth: 1.4 }));
  z.path("M66 230 q8 -12 16 0 q8 12 16 0", { stroke: "#fff7dc", strokeWidth: 5 }); z.path("M302 230 q8 -12 16 0 q8 12 16 0", { stroke: "#fff7dc", strokeWidth: 5 });
}
const DING_DRAW = Object.assign({}, DING_TX, { schneemannKlein: DING_TX.schneemann });

const DING_CACHE = {};
function dingURL(key) {
  if (DING_CACHE[key]) return DING_CACHE[key];
  const c = document.createElement("canvas"); c.width = c.height = 300; const ctx = c.getContext("2d");
  ctx.setTransform(.75, 0, 0, .75, 0, 0); ctx.lineCap = "round"; ctx.lineJoin = "round";
  SEED = 500 + key.length * 17 + key.charCodeAt(0) * 3; DING_DRAW[key](Z(ctx)); korn(ctx, .14);
  return (DING_CACHE[key] = c.toDataURL("image/png"));
}

/* ---------- Hintergründe (640 × 440) ---------- */
const GRUND = {
  blech(z) { z.rect(40, 70, 560, 340, { fill: TX_FARBE.grauBlau, fillStyle: "solid", strokeWidth: 4 }); z.mal("rectangle", [48, 78, 544, 324], ["#b7c0d2", "#c9d0de"], { gap: 9, fw: 1.6 }); },
  teller(z) { z.ell(320, 300, 620, 260, { fill: "#ffffff", fillStyle: "solid", strokeWidth: 4 }); z.ell(320, 300, 500, 190, { stroke: "#c9d6ec", strokeWidth: 3 }); },
  tisch(z) {
    z.rect(30, 228, 580, 16, { fill: TX_FARBE.holz, fillStyle: "solid" });   /* Regal */
    z.rect(0, 380, 640, 30, { fill: TX_FARBE.holz, fillStyle: "solid", strokeWidth: 3.4 }); z.mal("rectangle", [4, 384, 632, 22], [TX_FARBE.holz, TX_FARBE.holzD]);
    z.line(60, 410, 60, 440, { strokeWidth: 12, stroke: TX_FARBE.holzD }); z.line(580, 410, 580, 440, { strokeWidth: 12, stroke: TX_FARBE.holzD });
  },
  hof(z) {
    z.path("M0 300 Q160 260 320 290 Q480 320 640 280 L640 440 L0 440 Z", { fill: C.schnee, fillStyle: "solid", strokeWidth: 3 });
    z.mal("rectangle", [0, 310, 640, 130], [C.schnee2], { gap: 12, fw: 1.4 });
    flocke(z, 60, 60, .7, "#9fb3d6"); flocke(z, 580, 50, .6, "#9fb3d6"); flocke(z, 330, 34, .5, "#9fb3d6");
  },
  futterhaus(z) {
    [205, 335].forEach(y => { z.line(0, y + 4, 640, y - 6, { strokeWidth: 12, stroke: TX_FARBE.holzD }); z.line(0, y - 4, 640, y - 14, { strokeWidth: 5, stroke: C.schnee }); });
    z.line(600, 440, 600, 360, { strokeWidth: 10, stroke: TX_FARBE.holzD });
  },
  mauer(z) {
    z.rect(0, 260, 640, 180, { fill: "#b45f2e", fillStyle: "solid", strokeWidth: 3.4 }); z.mal("rectangle", [4, 264, 632, 172], ["#b45f2e", "#94481f"], { gap: 7 });
    for (let row = 0; row < 4; row++) { const y = 305 + row * 45; z.line(0, y, 640, y, { strokeWidth: 3, stroke: "#f1d7c2" }); for (let x = (row % 2 ? 40 : 0); x < 640; x += 80) z.line(x, y - 45, x, y, { strokeWidth: 3, stroke: "#f1d7c2" }); }
    z.rect(0, 250, 640, 16, { fill: C.schnee, fillStyle: "solid", strokeWidth: 2.4 });
  },
  boden(z) {
    z.rect(0, 410, 640, 30, { fill: "#d9b98a", fillStyle: "solid", strokeWidth: 3 });
    z.rect(30, 282, 580, 14, { fill: TX_FARBE.holz, fillStyle: "solid" });
  },
  zweige(z) {
    [40, 180, 320].forEach(y => {
      z.line(0, y, 640, y + 8, { strokeWidth: 9, stroke: TX_FARBE.holzD });
      for (let x = 10; x < 640; x += 26) { z.line(x, y + 2, x + 22, y - 22, { strokeWidth: 5, stroke: C.tanne }); z.line(x + 8, y + 4, x + 30, y + 22, { strokeWidth: 5, stroke: C.tanne2 }); }
    });
  },
  haken(z) {
    [40, 230].forEach(y => { z.rect(20, y - 16, 600, 26, { fill: TX_FARBE.holz, fillStyle: "solid" }); z.mal("rectangle", [24, y - 12, 592, 18], [TX_FARBE.holz, TX_FARBE.holzD]); });
  },
  heizung(z) {
    z.rect(40, 200, 560, 160, { fill: "#eef3fb", fillStyle: "solid", strokeWidth: 4 });
    for (let x = 80; x < 600; x += 40) z.line(x, 212, x, 348, { strokeWidth: 5, stroke: "#c9d6ec" });
    z.line(90, 360, 90, 410, { strokeWidth: 8, stroke: "#9aa5bb" }); z.line(550, 360, 550, 410, { strokeWidth: 8, stroke: "#9aa5bb" });
    z.rect(0, 410, 640, 30, { fill: "#d9b98a", fillStyle: "solid", strokeWidth: 3 });
  }
};
const GRUND_CACHE = {};
function grundURL(key) {
  if (GRUND_CACHE[key]) return GRUND_CACHE[key];
  const c = document.createElement("canvas"); c.width = 640; c.height = 440; const ctx = c.getContext("2d");
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  SEED = 900 + key.length * 29 + key.charCodeAt(0); GRUND[key](Z(ctx)); korn(ctx, .12);
  return (GRUND_CACHE[key] = c.toDataURL("image/png"));
}

/* ---------- Szenen ----------
   reihen: Linien (y) für die Dinge; haengen: true = Dinge hängen unter der Linie, sonst stehen sie darauf.
   s: größte Dinggröße, x0..x1: Breite; max: höchste Anzahl in einem Bild. */
const SZENE = {
  plaetzchen:   { grund: "blech", reihen: [180, 290, 400], s: 100, x0: 60, x1: 580, max: 18, ding: "stern", ding2: "herz", weg: "kruemel" },
  lebkuchen:    { grund: "teller", reihen: [270, 380], s: 105, x0: 60, x1: 580, max: 10, ding: "lebkuchen", weg: "lebkuchenBiss", xmas: true },
  kerzen:       { grund: "tisch", reihen: [228, 382], s: 120, x0: 30, x1: 610, max: 12, ding: "kerze", weg: "kerzeAus" },
  schneemaenner:{ grund: "hof", reihen: [250, 430], s: 160, x0: 20, x1: 620, max: 8, ding: "schneemann", ding2: "schneemannKlein", weg: "pfuetze" },
  voegel:       { grund: "futterhaus", reihen: [203, 333], s: 110, x0: 20, x1: 580, max: 12, ding: "vogel", weg: "vogelFlug", wegFliegt: true },
  schneebaelle: { grund: "mauer", reihen: [252, 168], s: 84, x0: 20, x1: 620, max: 14, ding: "schneeball", weg: "platsch" },
  geschenke:    { grund: "boden", reihen: [282, 410], s: 110, x0: 30, x1: 610, max: 10, ding: "geschenk", ding2: "geschenkGruen", weg: "papier", xmas: true },
  kugeln:       { grund: "zweige", reihen: [44, 184, 324], s: 96, x0: 20, x1: 620, max: 15, ding: "kugelRot", ding2: "kugelBlau", haengen: true, xmas: true },
  muetzen:      { grund: "haken", reihen: [44, 234], s: 120, x0: 30, x1: 610, max: 10, ding: "muetzeRot", ding2: "muetzeGruen", haengen: true },
  handschuhe:   { grund: "heizung", reihen: [200], s: 100, x0: 50, x1: 590, max: 8, ding: "handschuh", weg: "handschuh", wegBoden: true }
};

/* Plätze für n Dinge in Reihen, Fünfer-Gruppen mit Lücke; gleiche Plätze in beiden Bildern einer Bildfolge */
function plaetze(sz, n) {
  const W = sz.x1 - sz.x0, passt = Math.max(1, Math.floor(W / (sz.s * 1.09)));
  return plaetzePer(sz, n, Math.min(n, 10, Math.max(Math.ceil(n / sz.reihen.length), passt)));
}
function plaetzePer(sz, n, per) {
  const W = sz.x1 - sz.x0, s = Math.min(sz.s, W / (per * 1.02 + Math.floor((per - 1) / 5) * .35));
  const out = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / per), col = i % per, gap = Math.floor(col / 5) * s * .35;
    out.push({ x: sz.x0 + col * s * 1.02 + gap, y: sz.reihen[Math.min(row, sz.reihen.length - 1)] - (sz.haengen ? 0 : s), s });
  }
  return out;
}

/* Bild einer Szene als SVG-Gruppe (ohne <svg>): dinge = [{key, weg, neu}], tap = Zählhilfe-Punkte, geist = Umriss leerer Plätze */
function szeneG(name, dinge, o) {
  o = o || {}; const sz = SZENE[name], n = dinge.length, P = o.P || plaetze(sz, o.plaetze || n);
  let h = '<image href="' + grundURL(sz.grund) + '" x="0" y="0" width="640" height="440"/>';
  dinge.forEach((d, i) => {
    let p = P[i]; if (!p) return;
    if (d.fliegt) p = { x: 420 + (i % 3) * 70, y: 20 + (i % 2) * 50 + Math.floor(i / 3) * 10, s: 80 };
    if (d.boden) p = { x: 130 + (i % 6) * 80, y: 345, s: 68 };
    if (d.leer) { if (o.geist) h += '<rect x="' + (p.x + 4) + '" y="' + (p.y + 4) + '" width="' + (p.s - 8) + '" height="' + (p.s - 8) + '" rx="14" fill="none" stroke="#c9245a" stroke-width="5" stroke-dasharray="10 8"/>'; return; }
    const img = '<image href="' + dingURL(d.key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"' + (d.klein ? ' transform="translate(' + (p.x + p.s / 2) + ' ' + (p.y + p.s) + ') scale(.68) translate(' + (-p.x - p.s / 2) + ' ' + (-p.y - p.s) + ')"' : '') + '/>';
    const mark = o.neuMarke && d.neu ? '<rect x="' + (p.x + 2) + '" y="' + (p.y + 2) + '" width="' + (p.s - 4) + '" height="' + (p.s - 4) + '" rx="14" fill="none" stroke="#157a44" stroke-width="6"/>' : "";
    if (o.tap) h += '<g class="tp" data-k="' + (d.k || "a") + '" data-i="' + i + '">' + mark + img + '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '" fill="transparent"/><circle class="mk" cx="' + (p.x + p.s - 12) + '" cy="' + (p.y + 14) + '" r="13" fill="#fff" fill-opacity=".85" stroke="#c9245a" stroke-width="4"/></g>';
    else h += mark + img;
  });
  return h;
}
/* Pfeil (Symbol dazu/weg) im 100er-Raster */
function pfeilSym(art, farbe) {
  const c = farbe || "#1b1b24";
  return art === "dazu"
    ? '<rect x="44" y="30" width="48" height="52" rx="8" fill="#fffdf6" stroke="' + c + '" stroke-width="6"/><path d="M6 56h44m-14-14l14 14-14 14" fill="none" stroke="#157a44" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>'
    : '<rect x="8" y="30" width="48" height="52" rx="8" fill="#fffdf6" stroke="' + c + '" stroke-width="6"/><path d="M50 56h44m-14-14l14 14-14 14" fill="none" stroke="#c9245a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>';
}
function symSVG(art, cls) { return '<svg class="' + (cls || "sym") + '" viewBox="0 0 100 100">' + pfeilSym(art) + '</svg>'; }

/* Bildfolge: zwei Bilder nebeneinander, dazwischen ein Pfeil (Zeitfolge) */
function bildfolgeSVG(f, o) {
  o = o || {}; const a = f.a, b = f.b, dazu = f.art === "dazu", sz = SZENE[f.szene], end = dazu ? a + b : a - b, n = Math.max(a, end);
  const eins = [], zwei = [];
  for (let i = 0; i < n; i++) {
    eins.push(i < a ? { key: sz.ding, k: "a" } : { leer: true });
    zwei.push(i < end ? { key: sz.ding, k: i < a ? "a" : "b", neu: i >= a } : { leer: true });
  }
  const G1 = szeneG(f.szene, eins, { tap: o.tap, plaetze: n, geist: o.geist && dazu }), G2 = szeneG(f.szene, zwei, { tap: o.tap, plaetze: n, geist: o.geist && !dazu, neuMarke: o.geist && dazu });
  return '<svg class="vis folge" viewBox="0 0 1400 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)" data-p="1">' + G1 + '</g>'
    + '<path d="M672 230h50m-20-22l22 22-22 22" fill="none" stroke="#1b1b24" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<rect x="744" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(750 10)" data-p="2">' + G2 + '</g></svg>';
}

/* Ein Bild mit Veränderung (B3) oder zwei Sorten (B4) */
function einBildSVG(f, o) {
  o = o || {}; const sz = SZENE[f.szene], d = [];
  if (f.art === "sorten") {
    for (let i = 0; i < f.a; i++) d.push({ key: sz.ding, k: "a" });
    const P0 = plaetze(sz, f.a + f.b), per = P0.filter(p => p.y === P0[0].y).length, rest = f.a % per;   /* zweite Sorte in neuer Reihe, wenn Platz */
    if (rest && Math.ceil(f.a / per) + Math.ceil(f.b / per) <= sz.reihen.length) for (let i = rest; i < per; i++) d.push({ leer: true });
    for (let i = 0; i < f.b; i++) d.push(sz.ding2 === "schneemannKlein" ? { key: "schneemann", klein: true, k: "b" } : { key: sz.ding2, k: "b" });
    return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + szeneG(f.szene, d, { tap: o.tap, P: plaetzePer(sz, d.length, per) }) + '</g></svg>';
  }
  if (f.art === "weg") {
    for (let i = 0; i < f.a; i++) {
      const w = i >= f.a - f.b;
      if (w && sz.wegFliegt) d.push({ key: sz.weg, fliegt: true, k: "b" });
      else if (w && sz.wegBoden) d.push({ key: sz.weg, boden: true, k: "b" });
      else d.push({ key: w ? sz.weg : sz.ding, k: w ? "b" : "a" });
    }
    let pf = "";
    if (sz.wegFliegt) pf = '<path d="M520 150 q60 -60 110 -90" fill="none" stroke="#c9245a" stroke-width="9" stroke-linecap="round" stroke-dasharray="4 16"/>';
    return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + szeneG(f.szene, d, { tap: o.tap }) + pf + '</g></svg>';
  }
  /* dazu in einem Bild: neue Dinge rechts in einem gestrichelten Feld, Pfeil zur Gruppe */
  for (let i = 0; i < f.a; i++) d.push({ key: sz.ding, k: "a" });
  const sz2 = Object.assign({}, sz, { x1: sz.x1 - 170 }), P = plaetze(sz2, f.a);
  let h = '<image href="' + grundURL(sz.grund) + '" x="0" y="0" width="640" height="440"/>';
  d.forEach((x, i) => { const p = P[i]; h += tapDing(x, p, o.tap); });
  const s2 = Math.min(78, 300 / f.b), bx = 500, by = 70;
  h += '<rect x="' + (bx - 12) + '" y="' + (by - 14) + '" width="' + 140 + '" height="' + (f.b * (s2 + 4) + 24) + '" rx="16" fill="#fffdf6" fill-opacity=".8" stroke="#157a44" stroke-width="5" stroke-dasharray="12 9"/>';
  for (let i = 0; i < f.b; i++) h += tapDing({ key: sz.ding === "schneemann" ? "schneemann" : (sz.ding === "vogel" ? "vogelFlug" : sz.ding), k: "b" }, { x: bx + 18, y: by + i * (s2 + 4), s: s2 }, o.tap);
  h += '<path d="M482 ' + (by + 50) + 'h-62m22 -22l-22 22 22 22" fill="none" stroke="#157a44" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg class="vis bild" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + h + '</g></svg>';
}
function tapDing(d, p, tap) {
  const img = '<image href="' + dingURL(d.key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"/>';
  if (!tap) return img;
  return '<g class="tp" data-k="' + (d.k || "a") + '">' + img + '<rect x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '" fill="transparent"/><circle class="mk" cx="' + (p.x + p.s - 10) + '" cy="' + (p.y + 12) + '" r="12" fill="#fff" fill-opacity=".85" stroke="#c9245a" stroke-width="4"/></g>';
}
/* einzelnes Ding als Bild (Wortkarten, Startseite) */
function dingIMG(key, cls) { return '<img class="' + (cls || "tb") + '" src="' + dingURL(key) + '" alt="">'; }
/* Ding in Anzahl n auf leerem Grund (Satz → Bild) */
function mengeSVG(key, n) {
  const sz = { reihen: [210, 430], s: 180, x0: 20, x1: 620, haengen: false }, P = plaetze(sz, n);
  let h = ""; P.forEach(p => { h += '<image href="' + dingURL(key) + '" x="' + p.x + '" y="' + p.y + '" width="' + p.s + '" height="' + p.s + '"/>'; });
  return '<svg class="vis menge" viewBox="0 0 660 460"><rect x="4" y="4" width="652" height="452" rx="22" fill="#fffdf6" stroke="#1b1b24" stroke-width="5"/><g transform="translate(10 10)">' + h + '</g></svg>';
}

/* ==========================================================================
   Textaufgaben-Trainer · Version 1: Grundkurs, Bausteine A–C (EP2, Winter/Weihnachten)
   A Handlung verstehen · B Rechnung legen · C Wörter und Sätze
   Konzept: „Konzept: Textaufgaben-Trainer (Sachrechnen EP1 bis Kl. 4)“ (Claude Docs).
   Fehlertypen: R = Rechenart/Handlung, Z = Zahl/verzählt, W = Wort verwechselt.
   ========================================================================== */

/* ---------- kleine Helfer ---------- */
const TX = { ready: false };
const rint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const NAMEN = ["Mia", "Tom", "Lea", "Ali"];
const MINUS = "−";
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

/* ---------- Vorlesen (Sprachausgabe des Geräts) ---------- */
const SAY_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="#1b1b24" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="#ffd257"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
const ttsOk = () => !S.ttsOff && typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
function sayBtn(text, klein) { return '<span class="say' + (klein ? " klein" : "") + '" role="button" aria-label="Vorlesen" data-say="' + esc(text) + '">' + SAY_ICON + '</span>'; }
function say(text) {
  if (!ttsOk()) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/−/g, " minus ").replace(/\+/g, " plus "));
    u.lang = "de-DE"; u.rate = .85;
    const v = (speechSynthesis.getVoices() || []).find(x => /^de/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) { }
}
/* Lautsprecher-Knopf: liest vor und löst NICHT die Antwort aus, in der er steckt */
document.addEventListener("click", e => {
  const b = e.target.closest && e.target.closest("[data-say]"); if (!b) return;
  e.stopPropagation(); e.preventDefault(); say(b.dataset.say);
}, true);

/* ---------- Gebärdenvideos (Videobibliothek, nur wenn eingeschaltet) ----------
   Jeder Aufruf steht wörtlich da, damit build.py die Videos findet. */
const VID = {
  plaetzchen: () => signVid('PLAETZCHEN', ''), kerze: () => signVid('KERZE', ''), vogel: () => signVid('VOGEL', ''),
  schneemann: () => signVid('SCHNEEMANN', ''), geschenk: () => signVid('GESCHENKE', ''), kugel: () => signVid('KUGEL', ''),
  muetze: () => signVid('MUETZE', ''), schlitten: () => signVid('SCHLITTEN', ''), stern: () => signVid('STERN', ''),
  herz: () => signVid('HERZ', ''), handschuh: () => signVid('HANDSCHUHE', ''), tanne: () => signVid('TANNE', ''), dose: () => signVid('DOSE', ''),
  bekommen: () => signVid('BEKOMMEN_DU', ''), kaufen: () => signVid('KAUFEN', ''), backen: () => signVid('BACKEN', ''),
  bauen: () => signVid('BAUEN', ''), bringen: () => signVid('BRINGEN_DU_MIR', ''), kommen: () => signVid('KOMMEN', ''),
  haengen: () => signVid('HAENGEN', ''), essen: () => signVid('ESSEN', ''), verlieren: () => signVid('VERLIEREN', ''),
  wegfliegen: () => signVid('FLIEGEN_VOGEL', ''), wegnehmen: () => signVid('NEHMEN', ''),
  dazu: () => signVid('DAZU', ''), mehr: () => signVid('MEHR', ''), weniger: () => signVid('WENIG_STUECKZAHL', '')
};
const vid = k => (VID[k] ? VID[k]() : "");

/* ---------- Szenen-Texte ([Tunwort] wird bei der Markier-Hilfe hervorgehoben) ---------- */
const TEXT = {
  plaetzchen:    { S: "Auf dem Blech sind {a} Plätzchen.", D: "{N} [legt] {b} dazu.", W: "{N} [isst] {b}." },
  lebkuchen:     { S: "Auf dem Teller liegen {a} Lebkuchen.", D: "{N} [legt] {b} dazu.", W: "{N} [isst] {b}." },
  kerzen:        { S: "{a} Kerzen brennen.", D: "{N} [zündet] {b} [an].", W: "{N} [bläst] {b} [aus]." },
  schneemaenner: { S: "Im Hof stehen {a} Schneemänner.", D: "{N} [baut] {b} dazu.", W: "{b} Schneemänner [schmelzen]." },
  voegel:        { S: "{a} Vögel sitzen da.", D: "{b} Vögel [kommen].", W: "{b} Vögel [fliegen weg]." },
  schneebaelle:  { S: "Auf der Mauer liegen {a} Schneebälle.", D: "{N} [legt] {b} dazu.", W: "{b} Schneebälle [fallen runter]." },
  geschenke:     { S: "Unter dem Baum liegen {a} Geschenke.", D: "{N} [bringt] {b} dazu.", W: null },
  kugeln:        { S: "Am Zweig hängen {a} Kugeln.", D: "{N} [hängt] {b} dazu.", W: null },
  muetzen:       { S: "Am Haken hängen {a} Mützen.", D: "{N} [hängt] {b} dazu.", W: "Die Kinder [nehmen] {b} Mützen." },
  handschuhe:    { S: "Auf der Heizung liegen {a} Handschuhe.", D: "{N} [legt] {b} dazu.", W: "{b} Handschuhe [fallen runter]." }
};
const fill = (t, o) => t.replace(/\{a\}/g, o.a).replace(/\{b\}/g, o.b).replace(/\{N\}/g, o.N);
const plain = t => t.replace(/[[\]]/g, "");
/* Satz als HTML; mark = Zahlen und Tunwort hervorheben (Markier-Hilfe) */
function satzHTML(t, mark, art) {
  let h = esc(t);
  if (mark) h = h.replace(/\[([^\]]+)\]/g, '<span class="verb ' + (art || "") + '">$1</span>').replace(/(\d+)/g, '<span class="zahl">$1</span>');
  else h = h.replace(/[[\]]/g, "");
  return h;
}
function textKarte(saetze, o) {
  o = o || {};
  return '<div class="karte' + (o.mark ? " mark" : "") + '">' + saetze.map(s => '<div class="satz">' + sayBtn(plain(s), true) + '<span class="stxt">' + satzHTML(s, o.mark, o.art) + '</span>'
    + (o.mark && /\[/.test(s) && o.art ? symSVG(o.art) : "") + '</div>').join("") + '</div>';
}

/* ---------- Szenen auswählen ---------- */
const szenen = filter => Object.keys(SZENE).filter(k => !(S.xmasOff && SZENE[k].xmas)).filter(filter || (() => true));
/* Bildfolge oder Bild: a, b passend zur Szene. o.art: "dazu"/"weg"/"sorten"; o.max: Obergrenze; o.text: nur Szenen mit Text */
function fall(o) {
  o = o || {};
  const art = o.art || pick(["dazu", "weg"]);
  const pool = szenen(k => (art === "weg" ? !!SZENE[k].weg && (!o.text || !!TEXT[k].W) : art === "sorten" ? !!SZENE[k].ding2 : true));
  const sz = pick(pool), cap = Math.min(SZENE[sz].max, o.max || 12), bmin = o.bmin || 1;
  let a, b;
  if (art === "weg") { a = rint(Math.max(3, bmin + 1), Math.min(cap, o.amax || 8)); b = rint(bmin, Math.min(a - 1, o.bmax || 4)); }
  else { b = rint(bmin, Math.min(o.bmax || 4, cap - 2)); a = rint(o.amin || 2, Math.max(2, Math.min(o.amax || 7, cap - b))); }
  if (o.ungleich && a === b) return fall(o);
  return { szene: sz, art, a, b, N: pick(NAMEN), ende: art === "weg" ? a - b : a + b };
}

/* ---------- Aufgaben-Bausteine ---------- */
const promptHTML = (text, sym, extra) => (sym || "") + '<span class="ptext">' + text + '</span>' + sayBtn(text) + (extra || "");
const zahlKarte = (x, y, op) => '<span class="gleich">' + x + " " + op + " " + y + '</span>';

/* Rechnung legen: eigene Aufgabe mit Feldern  a op b = c  und Bausteinen. Tauschaufgabe bei Plus zählt. */
function legenTask(spec) {
  /* spec: { a, b, op, c, fixOp } */
  const nums = new Set([spec.a, spec.b, spec.c]);
  [spec.c + 1, spec.c - 1, spec.op === "+" ? Math.abs(spec.a - spec.b) : spec.a + spec.b, spec.b + 1].forEach(n => { if (nums.size < 6 && n > 0) nums.add(n); });
  const pal = [...nums].sort((x, y) => x - y);
  let arr = ["", spec.fixOp ? spec.op : "", "", ""], sel = null;
  function istRichtig(v) {
    const x = +v[0], o = v[1], y = +v[2], z = +v[3];
    return o === spec.op && z === spec.c && ((x === spec.a && y === spec.b) || (o === "+" && x === spec.b && y === spec.a));
  }
  function fehler(v) { return v[1] !== spec.op ? "R" : "Z"; }
  function draw(ctx, loesung) {
    const voll = arr[0] !== "" && arr[1] !== "" && arr[2] !== "" && arr[3] !== "";
    const slot = i => (i === 1 && spec.fixOp) ? '<span class="lfix">' + spec.op + '</span>'
      : '<button class="lslot' + (arr[i] !== "" ? " voll" : "") + (sel === i ? " sel" : "") + '" data-s="' + i + '">' + arr[i] + '</button>';
    ctx.answers.innerHTML = '<div class="leg"><div class="lrow' + (loesung ? " right solution" : "") + '" id="lrow">' + slot(0) + slot(1) + slot(2) + '<span class="lfix">=</span>' + slot(3) + '</div>'
      + (loesung ? "" : '<div class="lpal">' + pal.map(n => '<button class="ans lp" data-n="' + n + '">' + n + '</button>').join("")
        + (spec.fixOp ? "" : '<button class="ans lp op" data-o="+">+</button><button class="ans lp op" data-o="' + MINUS + '">' + MINUS + '</button>') + '</div>'
        + '<div class="legfuss"><button class="bcheck' + (voll ? "" : " off") + '" id="lcheck" aria-label="Fertig">' + ICON.ok + '</button></div>') + '</div>';
    if (loesung) return;
    ctx.answers.querySelectorAll(".lslot").forEach(b => b.onclick = () => { if (ctx.busy()) return; const i = +b.dataset.s; arr[i] = ""; sel = i; draw(ctx); });
    ctx.answers.querySelectorAll(".lp").forEach(b => b.onclick = () => {
      if (ctx.busy()) return;
      if (b.dataset.o) { if (!spec.fixOp) arr[1] = b.dataset.o; }
      else { const freie = [0, 2, 3].filter(i => arr[i] === ""); const i = (sel !== null && sel !== 1 && arr[sel] === "") ? sel : freie[0]; if (i === undefined) return; arr[i] = b.dataset.n; }
      sel = null; draw(ctx);
    });
    $("lcheck").onclick = () => {
      if (ctx.busy() || !voll) return;
      if (istRichtig(arr)) { draw(ctx); ctx.good($("lrow")); }
      else { const e = fehler(arr); ctx.bad($("lrow"), e); if (!ctx.busy()) { arr = ["", spec.fixOp ? spec.op : "", "", ""]; draw(ctx); } }
    };
  }
  return {
    spec,
    render(ctx) { arr = ["", spec.fixOp ? spec.op : "", "", ""]; sel = null; draw(ctx); },
    solution(ctx) { arr = [spec.a, spec.op, spec.b, spec.c].map(String); draw(ctx, true); }
  };
}
const solText = f => '<span class="gleich">' + f.a + " " + (f.op || "+") + " " + f.b + " = " + f.c + '</span>';

/* ---------- A: Handlung verstehen ---------- */
function tA1(art) {
  const f = fall({ art, amax: 6, bmax: 4, max: 10 });
  const ans = ["dazu", "weg"].map(v => ({ v, e: "R", html: symSVG(v) + '<span>' + v + '</span>' + vid(v === "dazu" ? "dazu" : "") }));
  return { prompt: promptHTML("Dazu oder weg?"), show: bildfolgeSVG(f), layout: "duo", answers: ans, answer: f.art,
    hint: { wait: { icon: ICON.eye, ms: 2800, text: "Schau genau: Bild 1 → Bild 2.", show: bildfolgeSVG(f, { geist: true }) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: symSVG(f.art, "sym mini") + f.art } };
}
function reihenSVG(a, e) {   /* zwei Punktreihen zum Vergleichen (1:1) */
  const dot = (i, y, c) => '<circle cx="' + (40 + i * 46) + '" cy="' + y + '" r="17" fill="' + c + '" stroke="#1b1b24" stroke-width="3"/>';
  let h = ""; for (let i = 0; i < a; i++) h += dot(i, 50, "#9fb3d6"); for (let i = 0; i < e; i++) h += dot(i, 120, "#ffd257");
  return '<svg class="vis" viewBox="0 0 ' + (60 + Math.max(a, e) * 46) + ' 170"><text x="4" y="58" font-size="22">1</text><text x="4" y="128" font-size="22">2</text>' + h + '</svg>';
}
function mehrSym(m) { return '<svg class="sym" viewBox="0 0 100 100">' + (m ? '<rect x="14" y="58" width="20" height="30" rx="4" fill="#9fb3d6" stroke="#1b1b24" stroke-width="4"/><rect x="62" y="14" width="20" height="74" rx="4" fill="#ffd257" stroke="#1b1b24" stroke-width="4"/>'
  : '<rect x="14" y="14" width="20" height="74" rx="4" fill="#9fb3d6" stroke="#1b1b24" stroke-width="4"/><rect x="62" y="58" width="20" height="30" rx="4" fill="#ffd257" stroke="#1b1b24" stroke-width="4"/>') + '</svg>'; }
function tA2(art) {
  const f = fall({ art, amax: 6, bmax: 4, max: 10 }), v = f.art === "dazu" ? "mehr" : "weniger";
  return { prompt: promptHTML("Jetzt mehr oder weniger?"), show: bildfolgeSVG(f), layout: "duo",
    answers: [{ v: "mehr", e: "R", html: mehrSym(true) + '<span>mehr</span>' + vid("mehr") }, { v: "weniger", e: "R", html: mehrSym(false) + '<span>weniger</span>' + vid("weniger") }], answer: v,
    hint: { wait: { icon: ICON.eye, ms: 3000, text: "Vergleiche die Reihen.", show: bildfolgeSVG(f) + reihenSVG(f.a, f.ende) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: v } };
}
/* A3: Teile im Bild antippen (Anfang / dazugekommen / weg) */
function tA3() {
  const f = fall({ amax: 6, bmax: 4, max: 10 });
  const typ = pick(["anfang", f.art === "dazu" ? "neu" : "weg"]);
  const text = typ === "anfang" ? "Tippe an: Was war am Anfang da?" : typ === "neu" ? "Tippe an: Was ist dazugekommen?" : "Tippe an: Was ist weg?";
  const soll = new Set();   /* "p|i" */
  if (typ === "anfang") for (let i = 0; i < f.a; i++) soll.add("1|" + i);
  if (typ === "neu") for (let i = f.a; i < f.ende; i++) soll.add("2|" + i);
  if (typ === "weg") for (let i = f.ende; i < f.a; i++) soll.add("1|" + i);
  const keyOf = g => g.closest("[data-p]").dataset.p + "|" + g.dataset.i;
  function wire(ctx) {
    ctx.show.querySelectorAll(".tp").forEach(g => g.onclick = ev => { ev.stopPropagation(); if (ctx.busy()) return; g.classList.toggle("on"); });
  }
  function custom() {
    return {
      soll: [...soll],
      render(ctx) {
        ctx.answers.innerHTML = '<div class="tapfuss"><button class="bcheck" id="tcheck" aria-label="Fertig">' + ICON.ok + '</button></div>';
        wire(ctx);
        $("tcheck").onclick = () => {
          if (ctx.busy()) return;
          const an = new Set([...ctx.show.querySelectorAll(".tp.on")].map(keyOf));
          const ok = an.size === soll.size && [...soll].every(k => an.has(k));
          if (ok) ctx.good($("tcheck")); else { ctx.bad($("tcheck"), "Z"); if (!M.locked) ctx.show.querySelectorAll(".tp.on").forEach(g => g.classList.remove("on")); }
        };
      },
      solution(ctx) { ctx.setShow(bildfolgeSVG(f, { tap: true, geist: true })); ctx.show.querySelectorAll(".tp").forEach(g => { if (soll.has(keyOf(g))) g.classList.add("on"); }); }
    };
  }
  const t = { prompt: promptHTML(text, '<span class="psym">' + ICON.tap + '</span>'), show: bildfolgeSVG(f, { tap: true }), layout: "wide", sol: { text: "" } };
  t.custom = custom();
  t.hint = ctx => { ctx.setShow(bildfolgeSVG(f, { tap: true, geist: true })); ctx.waitHint(ICON.eye, typ === "anfang" ? "Nur Bild 1." : typ === "neu" ? "Die grünen Rahmen sind neu." : "Die roten Rahmen in Bild 2 sind leer.", 2500); wire({ show: $("show"), busy: () => M.locked || $("answers").classList.contains("locked") }); };
  return t;
}

/* ---------- B: Rechnung legen ---------- */
function zaehlHilfe(svg, n, kinds) { return { tap: { show: svg, target: n, text: "Tippe jedes Ding an.", kinds } }; }
function tB1(fixOp) {
  const f = fall({ amax: 7, bmax: 4, max: 12 }), op = f.art === "dazu" ? "+" : MINUS;
  const t = { prompt: promptHTML(fixOp ? "Lege die Zahlen." : "Lege die Rechnung.", symSVG(f.art, "psym")), show: bildfolgeSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op, c: f.ende, fixOp }), sol: { text: solText({ a: f.a, b: f.b, op, c: f.ende }) } };
  if (!fixOp) t.prompt = promptHTML("Lege die Rechnung.");
  t.hint = fixOp ? zaehlHilfe(bildfolgeSVG(f, { tap: true }), f.a + f.ende)
    : { wait: { icon: symSVG(f.art, "sym"), ms: 2800, text: "Dazu oder weg?", show: bildfolgeSVG(f, { geist: true }) } };
  return t;
}
function tB3() {
  const f = fall({ amax: 9, bmax: 5, max: 14, ungleich: true }), op = f.art === "dazu" ? "+" : MINUS;
  const kinds = { a: "", b: '<svg class="sym mini" viewBox="0 0 100 100">' + pfeilSym(f.art) + '</svg>' };
  return { prompt: promptHTML("Lege die Rechnung."), show: einBildSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op, c: f.ende }), hint: zaehlHilfe(einBildSVG(f, { tap: true }), f.a + (f.art === "dazu" ? f.b : 0), kinds),
    sol: { show: einBildSVG(f), text: solText({ a: f.a, b: f.b, op, c: f.ende }) } };
}
function tB4() {
  const f = fall({ art: "sorten", amax: 8, bmax: 6, max: 14 }), c = f.a + f.b;
  return { prompt: promptHTML("Lege die Rechnung."), show: einBildSVG(f), layout: "wide",
    custom: legenTask({ a: f.a, b: f.b, op: "+", c }), hint: zaehlHilfe(einBildSVG(f, { tap: true }), c, { a: "1:", b: "2:" }),
    sol: { show: einBildSVG(f), text: solText({ a: f.a, b: f.b, op: "+", c }) } };
}
function tB5() {
  const art = pick(["dazu", "weg", "sorten"]);
  const f = fall({ art, amax: 9, bmax: 4, max: 14, ungleich: true });
  if (art === "dazu" && f.a <= f.b) return tB5();
  const op = art === "weg" ? MINUS : "+", other = op === "+" ? MINUS : "+";
  const zx = pick([f.a + 1, Math.max(1, f.a - 1)]);
  const ans = shuffle([{ v: "ok", html: zahlKarte(f.a, f.b, op) }, { v: "r", e: "R", html: zahlKarte(f.a, f.b, other) }, { v: "z", e: "Z", html: zahlKarte(zx, f.b, op) }]);
  return { prompt: promptHTML("Welche Rechnung passt?"), show: einBildSVG(f), layout: "wide", answers: ans, answer: "ok",
    hint: zaehlHilfe(einBildSVG(f, { tap: true }), f.a + (art === "weg" ? 0 : f.b), { a: "1:", b: "2:" }),
    sol: { text: zahlKarte(f.a, f.b, op) } };
}

/* ---------- C: Wörter und Sätze ---------- */
const WOERTER = [
  { w: "Plätzchen", s: "Plätz-chen", bild: "keks", v: "plaetzchen", g: 1 }, { w: "Kerze", s: "Ker-ze", bild: "kerze", v: "kerze" },
  { w: "Vogel", s: "Vo-gel", bild: "vogel", v: "vogel" }, { w: "Schneemann", s: "Schnee-mann", bild: "schneemann", v: "schneemann" },
  { w: "Schneeball", s: "Schnee-ball", bild: "schneeball" }, { w: "Geschenk", s: "Ge-schenk", bild: "geschenk", v: "geschenk", xmas: 1 },
  { w: "Kugel", s: "Ku-gel", bild: "kugelRot", v: "kugel", xmas: 1 }, { w: "Mütze", s: "Müt-ze", bild: "muetzeRot", v: "muetze" },
  { w: "Schlitten", s: "Schlit-ten", bild: "schlitten", v: "schlitten" }, { w: "Stern", s: "Stern", bild: "stern", v: "stern", g: 1 },
  { w: "Herz", s: "Herz", bild: "herz", v: "herz", g: 1 }, { w: "Lebkuchen", s: "Leb-ku-chen", bild: "lebkuchen", g: 1, xmas: 1 },
  { w: "Handschuh", s: "Hand-schuh", bild: "handschuh", v: "handschuh" }, { w: "Tanne", s: "Tan-ne", bild: "tanne", v: "tanne" },
  { w: "Dose", s: "Do-se", bild: "dose", v: "dose" }
];
const woerter = () => WOERTER.filter(x => !(S.xmasOff && x.xmas));
const silben = x => '<span class="wortbig silben">' + x.s.split("-").map(t => '<span>' + t + '</span>').join("") + '</span>';
function tC1(x) {
  const pool = woerter().filter(y => y !== x && !(x.g && y.g));
  const opts = shuffle([x].concat(shuffle(pool).slice(0, 2)));
  return { prompt: promptHTML("Welches Bild passt?"), show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span> ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>', layout: "grid",
    answers: opts.map(y => ({ v: y.w, e: y === x ? "" : "W", html: dingIMG(y.bild) })), answer: x.w,
    hint: { wait: { icon: ICON.eye, ms: 2500, text: "Lies Silbe für Silbe.", show: '<div class="karte" style="text-align:center">' + silben(x) + ' ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>' } },
    sol: { text: dingIMG(x.bild, "lvimg") + " " + x.w } };
}
const VERBEN = [
  { w: "bekommen", art: "dazu", sz: "muetzen", v: "bekommen" }, { w: "kaufen", art: "dazu", sz: "muetzen", v: "kaufen" },
  { w: "backen", art: "dazu", sz: "plaetzchen", v: "backen" }, { w: "bauen", art: "dazu", sz: "schneemaenner", v: "bauen" },
  { w: "bringen", art: "dazu", sz: "handschuhe", v: "bringen" }, { w: "kommen", art: "dazu", sz: "voegel", v: "kommen" },
  { w: "legen", art: "dazu", sz: "plaetzchen" }, { w: "hängen", art: "dazu", sz: "muetzen", v: "haengen" },
  { w: "essen", art: "weg", sz: "plaetzchen", v: "essen" }, { w: "verlieren", art: "weg", sz: "handschuhe", v: "verlieren" },
  { w: "schmelzen", art: "weg", sz: "schneemaenner" }, { w: "wegfliegen", art: "weg", sz: "voegel", v: "wegfliegen" },
  { w: "ausblasen", art: "weg", sz: "kerzen" }, { w: "zerplatzen", art: "weg", sz: "schneebaelle" },
  { w: "wegnehmen", art: "weg", sz: "muetzen", v: "wegnehmen" }, { w: "herunterfallen", art: "weg", sz: "schneebaelle" }
];
function tC2(x) {
  const f = { szene: x.sz, art: x.art, a: 4, b: 2 };
  return { prompt: promptHTML("Dazu oder weg?"), show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span> ' + sayBtn(x.w) + ' ' + vid(x.v) + '</div>', layout: "duo",
    answers: ["dazu", "weg"].map(v => ({ v, e: "R", html: symSVG(v) + '<span>' + v + '</span>' })), answer: x.art,
    hint: { wait: { icon: ICON.eye, ms: 3000, text: "So sieht „" + x.w + "“ aus.", show: '<div class="karte" style="text-align:center"><span class="wortbig">' + x.w + '</span></div>' + bildfolgeSVG(f) } },
    sol: { show: bildfolgeSVG(f, { geist: true }), text: x.w + " = " + symSVG(x.art, "sym mini") + x.art } };
}
const C3_DINGE = [
  { key: "kerze", pl: "Kerzen" }, { key: "stern", pl: "Sterne", verb: "backt" }, { key: "herz", pl: "Herzen", verb: "backt" },
  { key: "schneemann", pl: "Schneemänner", verb: "baut" }, { key: "schneeball", pl: "Schneebälle", verb: "macht" },
  { key: "vogel", pl: "Vögel", frame: "{a} Vögel sitzen da." }, { key: "geschenk", pl: "Geschenke", xmas: 1 },
  { key: "kugelRot", pl: "Kugeln", xmas: 1 }, { key: "muetzeRot", pl: "Mützen" }, { key: "handschuh", pl: "Handschuhe" }, { key: "lebkuchen", pl: "Lebkuchen", xmas: 1 }
];
function tC3() {
  const pool = C3_DINGE.filter(x => !(S.xmasOff && x.xmas)), x = pick(pool), a = rint(2, 8), N = pick(NAMEN);
  const satz = x.frame ? fill(x.frame, { a, N }) : N + " " + (x.verb || "hat") + " " + a + " " + x.pl + ".";
  const w = pick(pool.filter(y => y !== x)), za = a === 8 ? 7 : pick([a + 1, Math.max(1, a - 1)]);
  const opts = shuffle([{ v: "ok", html: mengeSVG(x.key, a) }, { v: "z", e: "Z", html: mengeSVG(x.key, za) }, { v: "w", e: "W", html: mengeSVG(w.key, a) }]);
  return { prompt: promptHTML("Welches Bild passt?"), show: textKarte([satz]), layout: "wide", answers: opts, answer: "ok",
    hint: { wait: { icon: ICON.eye, ms: 2800, text: "Zahl und Ding:", show: '<div class="karte mark"><div class="satz"><span class="zahl">' + a + '</span> ' + dingIMG(x.key, "lvimg") + ' ' + x.pl + '</div></div>' } },
    sol: { text: a + " " + x.pl } };
}
function tC4() {
  const f = fall({ text: true, amin: 2, amax: 8, bmin: 2, bmax: 5, max: 10, ungleich: true }), T = TEXT[f.szene];
  const zweit = f.art === "dazu" ? T.D : T.W, gegen = f.art === "dazu" ? (T.W || "{N} [nimmt] {b} weg.") : T.D;
  const ok = [fill(T.S, f), fill(zweit, f)], rr = [fill(T.S, f), fill(gegen, f)], zz = [fill(T.S, { a: f.b, b: f.a, N: f.N }), fill(zweit, { a: f.b, b: f.a, N: f.N })];
  const opts = shuffle([{ v: "ok", t: ok }, { v: "r", e: "R", t: rr }, { v: "z", e: "Z", t: zz }]);
  return { prompt: promptHTML("Welcher Text passt?"), show: bildfolgeSVG(f), layout: "wide",
    answers: opts.map(o => ({ v: o.v, e: o.e, html: '<div>' + o.t.map(s => '<div class="satz">' + sayBtn(plain(s), true) + '<span class="stxt">' + satzHTML(s) + '</span></div>').join("") + '</div>' })), answer: "ok",
    hint: { wait: { icon: symSVG(f.art, "sym"), ms: 3000, text: "Wie viele am Anfang? Dazu oder weg?", show: bildfolgeSVG(f, { geist: true }) } },
    sol: { text: ok.map(plain).join(" ") } };
}
/* C5: Text → Rechnung legen (Bild nur in der Hilfe). Feste Vorlagen (R1) und Szenen-Texte */
const R1 = [
  { s: ["Tom hat 6 Kugeln.", "Tom [bekommt] 2 Kugeln."], a: 6, op: "+", b: 2, xmas: 1 },
  { s: ["Mia hat 9 Plätzchen.", "Mia [isst] 3 Plätzchen."], a: 9, op: MINUS, b: 3 },
  { s: ["4 Vögel sitzen am Haus.", "5 Vögel [kommen]."], a: 4, op: "+", b: 5 },
  { s: ["Ali baut 7 Schneebälle.", "2 Schneebälle [zerplatzen]."], a: 7, op: MINUS, b: 2 },
  { s: ["3 Kinder sitzen auf dem Schlitten.", "2 Kinder [steigen auf]."], a: 3, op: "+", b: 2 },
  { s: ["4 Kerzen brennen.", "1 Kerze [geht aus]."], a: 4, op: MINUS, b: 1 },
  { s: ["In der Dose sind 20 Plätzchen.", "Mia [legt] 10 dazu."], a: 20, op: "+", b: 10 },
  { s: ["Der Kalender hat 24 Türchen.", "10 Türchen sind [offen]."], a: 24, op: MINUS, b: 10, xmas: 1 },
  { s: ["Tom hat 50 Cent.", "Tom [kauft] einen Keks für 20 Cent."], a: 50, op: MINUS, b: 20 },
  { s: ["Lea hat 30 Perlen.", "Lea [bekommt] 20 Perlen."], a: 30, op: "+", b: 20 }
];
function tC5(fest) {
  let s, a, b, op, f = null;
  if (fest) { s = fest.s; a = fest.a; b = fest.b; op = fest.op; }
  else { f = fall({ text: true, amin: 2, amax: 9, bmin: 2, bmax: 5, max: 12, ungleich: true }); const T = TEXT[f.szene]; s = [fill(T.S, f), fill(f.art === "dazu" ? T.D : T.W, f)]; a = f.a; b = f.b; op = f.art === "dazu" ? "+" : MINUS; }
  const c = op === "+" ? a + b : a - b, art = op === "+" ? "dazu" : "weg";
  return { prompt: promptHTML("Lies. Lege die Rechnung."), show: textKarte(s), layout: "wide",
    custom: legenTask({ a, b, op, c }),
    hint: { wait: { icon: ICON.eye, ms: 3200, text: "Zahlen und Tunwort", show: textKarte(s, { mark: true, art }) + (f ? bildfolgeSVG(f) : "") } },
    sol: { show: textKarte(s, { mark: true, art }), text: solText({ a, b, op, c }) } };
}

/* ---------- Stufen und Missionen ---------- */
const ico = k => '<image href="' + dingURL(k) + '" x="10" y="10" width="180" height="180"/>';
const icoSym = a => '<g transform="translate(10 10) scale(1.8)">' + pfeilSym(a) + '</g>';
const lvIcons = keys => keys.map(k => '<img class="lvimg" src="' + dingURL(k) + '" alt="">').join("");
const N_TASKS = { a1: 8, a2: 6, a3: 6, b1: 6, b2: 8, c1: 8, c2: 8, b3: 6, b4: 6, c3: 6, c4: 6, b5: 6, c5: 8 };

const APP = {
  id: "textaufgaben-trainer",
  title: "Textaufgaben-Trainer",
  subtitle: "Rechengeschichten im Winter",
  credit: "mit KI erstellt · geprüft: J. Schneider · Zeichnungen: eigene (rough.js, MIT) · Schrift: Andika (SIL OFL)",
  videoCredit: "Gebärdenvideos: Begleit-DVD zu „Grundlagen für die Alltagskommunikation in Deutscher Gebärdensprache“ (H. M. Falke)",
  crownLabel: "Rechengeschichten-Profi",
  hero: () => '<div class="herorow">' + ["stern", "schneemann", "kerze"].map(k => '<img src="' + dingURL(k) + '" alt="">').join("") + '</div>',
  unlockShare: 0.7,
  errTypes: { R: "Rechenart/Handlung", Z: "Zahl/verzählt", W: "Wort verwechselt" },
  levels: [
    { id: "a", marks: "★", label: "Was passiert?", icons: () => lvIcons(["vogel", "vogelFlug"]), missions: ["a1", "a2", "a3"] },
    { id: "b", marks: "1", label: "Zahlen legen", icons: () => lvIcons(["stern"]), missions: ["b1", "b2"] },
    { id: "c", marks: "2", label: "Wörter", icons: () => lvIcons(["muetzeRot"]), missions: ["c1", "c2"] },
    { id: "d", marks: "3", label: "Ein Bild", icons: () => lvIcons(["kerzeAus"]), missions: ["b3", "b4"] },
    { id: "e", marks: "4", label: "Sätze", icons: () => lvIcons(["schneemann"]), missions: ["c3", "c4"] },
    { id: "f", marks: "5", label: "Text und Rechnung", icons: () => lvIcons(["lebkuchen"]), missions: ["b5", "c5"] }
  ],
  missions: {
    a1: { name: "Dazu oder weg?", icon: () => icoSym("dazu") },
    a2: { name: "Mehr oder weniger?", icon: () => '<g transform="translate(10 10) scale(1.8)">' + mehrSym(true).replace(/^<svg[^>]*>|<\/svg>$/g, "") + '</g>' },
    a3: { name: "Was war da?", icon: () => ico("vogel") },
    b1: { name: "Zahlen legen", icon: () => ico("stern") },
    b2: { name: "Plus oder Minus?", icon: () => ico("herz") },
    c1: { name: "Dingwörter", icon: () => ico("muetzeRot") },
    c2: { name: "Tunwörter", icon: () => icoSym("weg") },
    b3: { name: "Ein Bild", icon: () => ico("kerzeAus") },
    b4: { name: "Zwei Sorten", icon: () => ico("kugelBlau") },
    c3: { name: "Ein Satz", icon: () => ico("schneeball") },
    c4: { name: "Zwei Sätze", icon: () => ico("schneemann") },
    b5: { name: "Was passt?", icon: () => ico("geschenk") },
    c5: { name: "Text rechnen", icon: () => ico("lebkuchen") }
  },
  buildTasks(level, mid) {
    const n = N_TASKS[mid] || 6;
    if (!TX.ready) return Array(n).fill(null).map(() => ({}));   /* beim Start nur die Anzahl (Zeichnen erst bei Bedarf) */
    const make = {
      a1: tA1, a2: tA2, a3: tA3, b1: () => tB1(true), b2: () => tB1(false), b3: tB3, b4: tB4, b5: tB5, c3: tC3, c4: tC4
    };
    if (mid === "c1") return shuffle(woerter()).slice(0, n).map(tC1);
    if (mid === "c2") { const d = shuffle(VERBEN.filter(x => x.art === "dazu")).slice(0, n / 2), w = shuffle(VERBEN.filter(x => x.art === "weg")).slice(0, n / 2); return shuffle(d.concat(w)).map(tC2); }
    if (mid === "c5") { const fest = shuffle(R1.filter(x => !(S.xmasOff && x.xmas))).slice(0, 4); const out = fest.map(x => tC5(x)); while (out.length < n) out.push(tC5(null)); return shuffle(out); }
    if (mid === "a1" || mid === "a2") {   /* gleich viele „dazu“ und „weg“, damit Raten nichts bringt */
      const out = []; for (let i = 0; i < n; i++) out.push(make[mid](i % 2 ? "dazu" : "weg")); return shuffle(out);
    }
    return Array(n).fill(null).map(() => make[mid]());
  },
  board: {
    folge: { label: "Dazu oder weg?", cards: () => Array(8).fill(null).map(() => { const f = fall({ amax: 6, bmax: 4, max: 10 }); return { html: bildfolgeSVG(f), reveal: symSVG(f.art) + " " + f.art }; }) },
    verben: { label: "Tunwörter", cards: () => shuffle(VERBEN).map(x => ({ html: '<span class="wortbig">' + x.w + '</span>', reveal: symSVG(x.art) + " " + x.art })) },
    text: { label: "Text und Rechnung", cards: () => shuffle(R1).map(x => ({ html: textKarte(x.s), reveal: solText({ a: x.a, b: x.b, op: x.op, c: x.op === "+" ? x.a + x.b : x.a - x.b }) })) }
  },
  keepOnReset: ["tx", "ttsOff", "xmasOff"],
  teacher: {
    html: () => switchHTML("swTts", "Vorlesen (Lautsprecher-Knöpfe)") + switchHTML("swXmas", "Weihnachtsbilder (Geschenke, Kugeln, Lebkuchen)"),
    wire(root) {
      $("swTts").addEventListener("click", () => { S.ttsOff = !S.ttsOff; save(); renderSwitches(); txBody(); toast(S.ttsOff ? "Vorlesen aus." : "Vorlesen an."); });
      $("swXmas").addEventListener("click", () => { S.xmasOff = !S.xmasOff; save(); renderSwitches(); toast(S.xmasOff ? "Weihnachtsbilder aus." : "Weihnachtsbilder an."); });
    },
    render() { $("swTts").classList.toggle("on", !S.ttsOff); $("swXmas").classList.toggle("on", !S.xmasOff); }
  },
  onScreen(id) { TX.ready = true; txBody(); },
  onMissionDone({ level, mid, errs }) {
    /* Fehlertyp führt zurück: Empfehlung als Karte, nichts wird gesperrt */
    const tipps = [["R", "c2", "c"], ["Z", "a3", "a"], ["W", "c1", "c"]];
    const t = tipps.find(([e, m]) => (errs[e] || 0) >= 2 && m !== mid);
    if (!t || !unlocked(t[2])) return;
    const box = $("doneUnlock"), m = APP.missions[t[1]];
    box.insertAdjacentHTML("beforeend", '<div class="tippkarte"><svg viewBox="0 0 200 200">' + m.icon() + '</svg><span>Tipp: Übe noch einmal<br><b>' + m.name + '</b></span><button class="next" id="tippGo">' + ICON.next + '</button></div>');
    $("tippGo").onclick = () => { S.level = t[2]; save(); go("map"); };
  },
  info: '<p><b>Grundkurs, Bausteine A–C</b> (Version 1, Erprobung EP2): A Handlung verstehen (ohne Zahlen) → B Rechnung legen (Bildfolge, ein Bild, zwei Sorten) → C Wörter und Sätze (Dingwörter, Tunwörter dazu/weg, ein Satz, zwei Sätze, Text → Rechnung). Jeder Schritt bringt genau eine neue Schwierigkeit. Baustein D (Frage) folgt in Version 1b.</p>'
    + '<p><b>Hilfen:</b> Zählhilfe (alles antippen), Vergleich der Bilder (grüne Rahmen = neu, rote = leer), Silben, Markier-Hilfe (Zahlen und Tunwort). Nach dem 1. Fehler erst Hilfe, nach dem 2. die Lösung.</p>'
    + '<p><b>Fehlertypen</b> in der Klassenübersicht: Rechenart/Handlung (dazu und weg verwechselt), Zahl/verzählt, Wort verwechselt. Nach zwei gleichen Fehlern in einer Mission schlägt die App eine passende frühere Mission vor.</p>'
    + '<p><b>Vorlesen</b> nutzt die Sprachausgabe des iPads (ohne Internet). <b>Gebärdenvideos</b> sind zu Beginn aus (LS-Klasse) und lassen sich unten einschalten.</p>'
};

/* Startzustand: Gebärdenvideos aus (LS-Klasse), Vorlesen an */
const _txApply = applyState;
applyState = function (o) { _txApply(o); if (!S.tx) { S.tx = 1; S.vidOff = true; } };
applyState(null);
function txBody() { document.body.classList.toggle("notts", !ttsOk()); }
