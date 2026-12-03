import{mkdirSync as t,readdirSync as n,readFileSync as r,writeFileSync as e}from"node:fs"
const o=process.env.MAKEFUN_INPUT_DIR??"/input",c=process.env.MAKEFUN_OUTPUT_DIR??"/output",u=t=>[t],s=t=>Array.isArray(t),f=t=>{if(s(t))throw t;return t},i="#VALUE!",a="#N/A",l="#NUM!",E="#DIV/0!",A="#REF!",M=u(i)
function d(t){if(T(t)||s(t))return t
if(null===t)return 0
if(p(t))return+t
const n=/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?(%?)$/i.exec(t.trim())
return n?parseFloat(t)/(n[3]?100:1):u(i)}
function N(t){return s(t)||h(t)?t:null===t?"":p(t)?t?"TRUE":"FALSE":String(+t.toPrecision(15))}
function S(t){if(p(t)||s(t))return t
if(null===t)return!1
if(T(t))return t!=0
const n=["true","false"].indexOf(t.toLowerCase())
return n<0?u(i):n==0}
const T=t=>"number"==typeof t,h=t=>"string"==typeof t,p=t=>"boolean"==typeof t,U=t=>T(t)?0:h(t)?1:2
function F(t,n){null===t&&(t=T(n)?0:!!h(n)&&""),null===n&&(n=T(t)?0:!!h(t)&&"")
const r=U(t)-U(n)
if(r)return r<0?-1:1
if(T(t)||p(t))return t<n?-1:+(t>n)
const e=t.toLowerCase(),o=n.toLowerCase()
return e<o?-1:+(e>o)}
const L=t=>isFinite(t)?t:u(l)
function R(t){const n=[],r=t=>n.push(t)
let e=0
for(;e<t.length;){const n=t[e]
if(n==" "){e++;continue}
if("(),:+-*/^%&".includes(n)){r([n]),e++;continue}
if("<>=".includes(n)){const o=t.slice(e,e+2),c=["<=",">=","<>"].includes(o);r(["c",c?o:n]),e+=c?2:1;continue}
if(n=='"'){let n=e+1,o=""
for(;n<t.length;)if(t[n]=='"'){if(t[n+1]!='"'){n++;break}o+='"',n+=2}else o+=t[n++]
r(["s",o]),e=n;continue}
const o=/^(\d+\.?\d*)|\$?([A-Z])\$?([1-9]\d{0,2})(?![\w.(])|([A-Za-z][A-Za-z0-9]*)/.exec(t.slice(e))
o?(r(o[1]?["n",parseFloat(o[1])]:o[2]?["r",o[2].charCodeAt(0)%32-1,+o[3]]:["w",o[4]]),e+=o[0].length):e++}
return n}
function w(t){let n=0
const r=()=>t[n++],e=()=>t[n]?.[0]
function o(t,n,o){let c=t()
for(;n.includes(e());){const n=r();c=[o,"c"===o?n[1]:n[0],c,t()]}
return c}
function c(){let t=u
for(const n of["^","*/","+-","&","c"]){const e=t;t=()=>o(e,n,n=="c"?n:"o")}
return t()}
function u(){let t=s()
for(;e()=="%";)r(),t=["%",t]
return t}
function s(){return e()=="-"?(r(),["-",s()]):e()=="+"?(r(),["+",s()]):function(){const t=r()
if(!t)return["?"]
if("ns".includes(t[0]))return t
if(t[0]=="("){const t=c();return r(),t}
if(t[0]=="r")return e()==":"?(r(),["g",t,r()]):t
if(t[0]=="w"){const n=t[1].toUpperCase()
if(e()=="("){r();const t=[]
for(;e()!=")";)t.push(c()),","===e()&&r()
return r(),["f",n,t]}
return n=="TRUE"||n=="FALSE"?["b",n=="TRUE"]:["?"]}
return["?"]}()}
return c()}
let y,$,O
const b=(t,n)=>String.fromCharCode(65+t)+n
function g(t,n){if(t[0]=="r")n.push(b(t[1],t[2]));else if(t[0]=="g")m(t,(t,r)=>n.push(b(t,r)));else if(t[0]=="f")for(const r of t[2])g(r,n);else for(const r of t.slice(1))Array.isArray(r)&&g(r,n)}
const C=t=>{try{return v(t)}catch(t){return t}}
function I(t){if(O.has(t))return u("#CIRC!")
const n=$.get(t)
if(void 0!==n)return n
const r=y.get(t)
if(!r)return null
if(void 0!==r.t)return r.t
const e=C(r.f)??0
return $.set(t,e),e}
const V=t=>t[0]=="r"||t[0]=="g"
function k(t){if(t[0]=="r")return[t[1],t[2],1,1]
const[n,r]=[t[1],t[2]]
return[Math.min(n[1],r[1]),Math.min(n[2],r[2]),Math.abs(n[1]-r[1])+1,Math.abs(n[2]-r[2])+1]}
const D=(t,n)=>I(b(t,n)),m=(t,n)=>{const[r,e,o,c]=k(t)
for(let t=0;t<c;t++)for(let c=0;c<o;c++)n(r+c,e+t)}
function H(t){const n=[]
return m(t,(t,r)=>n.push(D(t,r))),n}
function v(t){const[n,r,e,o]=t
switch(n){case"n":case"s":case"b":return r
case"?":return u("#NAME?")
case"r":return D(r,e)
case"g":return M
case"%":return Y(r)/100
case"+":return v(r)
case"-":return-Y(r)
case"c":case"o":{const t=f(v(e)),s=r,i=n=="o"&&s!="&"?f(d(t)):0,c=f(v(o))
if(n=="c"){const n=F(t,c);return[!n,!!n,n<0,n>0,n<1,n>-1]["= <> < > <= >=".split(" ").indexOf(r)]}
if(s=="&")return N(t)+N(c)
const a=f(d(c))
return s=="/"?a==0?u(E):L(i/a):s!="^"?L(s=="+"?i+a:s=="-"?i-a:i*a):i==0?a==0?u(l):a<0?u(E):0:L(i**a)}}
return function(t,n){const r=n.length
let e
if(t=="VLOOKUP"||t=="MATCH"){if(t=="VLOOKUP"?r<3||r>4:r<2||r>3)return M;if(e=K(n,0),null===e)return u(a);if(!V(n[1]))return M}
switch(t){case"SUM":case"AVERAGE":case"MIN":case"MAX":{const[e,o,c,s]=function(t){let n=0,r=0,e=1/0,o=-1/0
const c=t=>{n+=t,r++,e=Math.min(e,t),o=Math.max(o,t)}
return z(t,t=>{f(t),T(t)&&c(t)},t=>c(Y(t))),[n,r,e,o]}(n)
return t=="SUM"?L(e):t=="AVERAGE"?o?L(e/o):u(E):o?t=="MIN"?c:s:0}
case"COUNT":{let t=0
return z(n,n=>{T(n)&&t++},n=>{const r=C(n);(T(r)||p(r)||h(r)&&!s(d(r)))&&t++}),t}
case"IF":return r<2||r>3?M:P(n,S)?v(n[1]):3===r&&v(n[2])
case"CONCAT":{let t=""
return z(n,n=>{t+=N(f(n))},n=>{t+=N(f(v(n)))}),t}
case"LEFT":case"RIGHT":case"LEN":{if("LEN"===t?1!==r:r<1||r>2)return M
const e=P(n,N)
if("LEN"===t)return e.length
const o=2===r?G(n,1):1
return o<0?M:"LEFT"===t?e.slice(0,o):e.slice(Math.max(0,e.length-o))}
case"VLOOKUP":case"MATCH":{const o="VLOOKUP"===t
if(o?r<3||r>4:r<2||r>3)return M
const[c,i,l,E]=k(n[1])
let d=1,N=1
if(o){if(d=G(n,2),N=4===r?f(S(v(n[3])))?1:0:1,d<1)return M;if(d>l)return u(A)}else if(3===r&&(N=Math.sign(G(n,2))),l>1&&E>1)return u(a)
const T=function(t,n,r){let e=-1
for(const[o,c]of n.entries()){if(null===c||s(c)||typeof c!=typeof t)continue
const n=F(c,t)
if(0!==r){if(1===r?n>0:n<0)break;e=o}else if(0===n)return o}
return e}(e,o?H(n[1]).filter((t,n)=>n%l===0):H(n[1]),N)
return T<0?u(a):o?D(c+d-1,i+T):T+1}
case"INDEX":{if(r<2||r>3||!V(n[0]))return M
const[t,e,o,c]=k(n[0])
let s=G(n,1),f=3===r?G(n,2):1
return 3!==r&&1===c&&o>1&&(f=s,s=1),s<1||f<1?M:s>c||f>o?u(A):D(t+f-1,e+s-1)}
case"DATE":{if(3!==r)return M
const[t,e,o]=n.map((t,r)=>G(n,r)),c=(Date.UTC(t,e-1,o)/864e5|0)+25569
return t<1900||t>9999||!Z(c)?u(l):c}
case"YEAR":case"MONTH":case"DAY":{if(1!==r)return M
const e=Math.floor(P(n,d))
if(!Z(e))return u(l)
const o=new Date(864e5*(e-25569))
return"YEAR"===t?o.getUTCFullYear():"MONTH"===t?o.getUTCMonth()+1:o.getUTCDate()}}
return u("#NAME?")}(r,e)}
function z(t,n,r){for(const e of t)if(V(e))for(const t of H(e))n(t);else r(e)}
const G=(t,n)=>Math.trunc(f(d(v(t[n])))),K=(t,n)=>f(v(t[n])),P=(t,n)=>f(n(K(t,0))),Y=t=>f(d(v(t))),Z=t=>t>=61&&t<=2958465
function x(n){y=new Map,$=new Map,O=new Set
const u=[]
for(const t of r(`${o}/${n}/workbook.txt`,"utf8").split("\n")){if(!t)continue
const[n,r]=t.split("\t")
if(r.startsWith("=")){const t=w(R(r.slice(1))),e=[]
g(t,e),y.set(n,{f:t,o:e}),u.push(n)}else y.set(n,{t:r.startsWith("'")?r.slice(1):r=="TRUE"?!0:r=="FALSE"?!1:/^-?\d+(\.\d+)?$/.test(r)?parseFloat(r):r})}
for(const t of u){const n=new Set,r=[...y.get(t)?.o??[]]
for(;r.length;){const e=r.pop()
if(e===t){O.add(t);break}
n.has(e)||(n.add(e),r.push(...y.get(e)?.o??[]))}}
t(`${c}/${n}`,{recursive:!0}),e(`${c}/${n}/values.txt`,u.map(t=>`${t}\t${(t=>T(t)?String(t):h(t)?JSON.stringify(t):p(t)?t?"TRUE":"FALSE":t[0])(I(t))}\n`).join(""))}
for(const t of n(o).sort())x(t)