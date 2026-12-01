import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',fl=Math.floor;
const V={e:'#VALUE!'},R={e:'#REF!'},NA={e:'#N/A'},NM={e:'#NUM!'},DZ={e:'#DIV/0!'},NN={e:'#NAME?'},CC={e:'#CIRC!'};
const Z=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',fin=x=>Number.isFinite(x)?x:NM;
const wh=v=>Z(v)?v:Math.trunc(v),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const T=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*\/^&=<>%(),])/;
function tk(s){const o=[];for(;;){s=s.replace(/^\s+/,'');if(!s)return o;const m=T.exec(s);if(!m||m.index)throw 0;
o.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]]);s=s.slice(m[0].length)}}
const ca=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=tk(s);let i=0;
const op=v=>t[i]!==undefined&&t[i][0]=='o'&&t[i][1]==v,us=v=>{if(!op(v))throw 0;i++};
const bn=(x,o)=>()=>{let a=x();while(t[i]!==undefined&&t[i][0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,x()];return a};
const pr=()=>{const k=t[i++];if(k===undefined)throw 0;
if(k[0]=='n'||k[0]=='s')return['l',k[1]];
if(k[0]=='r'){const[a,b]=k[1].split(':').map(ca);return b===undefined?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]}
if(k[0]=='w'){if(op('(')){i++;const g=[];if(!op(')')){g.push(cp());while(op(',')){i++;g.push(cp())}}us(')');return['f',k[1],g]}
return k[1]=='TRUE'||k[1]=='FALSE'?['l',k[1]=='TRUE']:['nm']}
const e=cp();us(')');return e};
const un=()=>op('-')||op('+')?['u',t[i++][1],un()]:pr(),pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const pw=bn(pc,['^']),pd=bn(pw,['*','/']),su=bn(pd,['+','-']),ct=bn(su,['&']),cp=bn(ct,['=','<>','<','>','<=','>=']);
const r=cp();if(t[i]!==undefined)throw 0;return r}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nu=v=>typeof v=='number'?v:v===null?0:Z(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const nt=n=>n===0?'0':String(Number(n.toPrecision(15)));
const tx=v=>typeof v=='string'?v:v===null?'':Z(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nt(v);
const tb=v=>typeof v=='boolean'?v:Z(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:V)(v.toUpperCase());
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;
a===null?a=typeof b=='number'?0:typeof b=='string'?'':false:b=typeof a=='number'?0:typeof a=='string'?'':false}
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0};
const sy=(a,b)=>a!==null&&b!==null&&!Z(a)&&!Z(b)&&rk(a)==rk(b);
const dy=(y,m,d)=>{y-=m<=2?1:0;const e=fl(y/400),o=y-e*400;
return e*146097+o*365+fl(o/4)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const cv=z=>{z+=719468;const e=fl(z/146097),d=z-e*146097,
o=fl((d-fl(d/1460)+fl(d/36524)-fl(d/146096))/365),v=d-(365*o+fl(o/4)-fl(o/100)),
p=fl((5*v+2)/153),m=p+(p<10?3:-9);return[o+e*400+(m<=2?1:0),m,v-fl((153*p+2)/5)+1]};
const EP=dy(1899,12,30),SN=61,SX=2958465;
function sv(text){const A=new Map(),Q=[];
for(const l of text.split('\n')){if(l==='')continue;const k=l.indexOf('\t'),m=/^([A-Z])([1-9]\d{0,2})$/.exec(l.slice(0,k));
const r=+m[2],c=m[1].charCodeAt(0)-64,x=l.slice(k+1),q=x[0]=='=',o={c,r,f:q,a:null,v:undefined,ref:m[0]};
if(q)o.a=ps(x.slice(1));else o.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
A.set(r*32+c,o);if(q)Q.push(o)}
const nm=(n,g,q)=>{if(n[0]=='r')g.push(n);else if(n[0]=='g')q.push(n);
else if(n[0]=='b'){nm(n[2],g,q);nm(n[3],g,q)}else if(n[0]=='u')nm(n[2],g,q);else if(n[0]=='p')nm(n[1],g,q);
else if(n[0]=='f')for(const a of n[2])nm(a,g,q)};
const D=new Map();
for(const o of Q){const g=[],q=[];nm(o.a,g,q);const s=new Set();
for(const n of g){const z=A.get(n[2]*32+n[1]);if(z!==undefined&&z.f)s.add(z)}
for(const n of q)for(const z of Q)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])s.add(z);
D.set(o,[...s])}
const Y=new Set();
for(const o of Q){const s=[...D.get(o)],v=new Set();while(s.length){const z=s.pop();
if(z===o){Y.add(o);break}if(v.has(z))continue;v.add(z);for(const w of D.get(z))s.push(w)}}
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const gt=(c,r)=>{const o=A.get(r*32+c);if(o===undefined)return null;if(!o.f)return o.v;
if(Y.has(o))return CC;if(o.v===undefined){const v=ev(o.a);o.v=v===null?0:v}return o.v};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const g of a){const q=rc(g);
if(q!==null){for(const v of cs(q)){if(Z(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=nu(ev(g));if(Z(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!sy(x,v))continue;
const o=od(x,v);if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sd=(a,L)=>{if(a.length<1||a.length>2)return V;const t=tx(ev(a[0]));if(Z(t))return t;
const n=a.length==2?wh(nu(ev(a[1]))):1;if(Z(n))return n;if(n<0)return V;
return L?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!==1)return V;const v=nu(ev(a[0]));if(Z(v))return v;const n=fl(v);
if(n<SN||n>SX)return NM;return cv(n+EP)[k]};
const sm=x=>{let s=0;for(const y of x)s+=y;return s};
const ag=(a,k)=>{const x=ns(a);if(Z(x))return x;
if(k==1)return x.length?fin(sm(x)/x.length):DZ;
if(k==2)return x.length?Math.min(...x):0;
if(k==3)return x.length?Math.max(...x):0;
return fin(sm(x))};
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);
if(q!==null){for(const v of cs(q))if(typeof v=='number')n++;continue}
const v=ev(g);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!Z(nu(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=tb(ev(a[0]));if(Z(c))return c;
if(c)return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(Z(v))return v;if(v===null)return NA;
const q=rc(a[1]);if(q===null)return V;const c=wh(nu(ev(a[2])));if(Z(c))return c;
const p=a.length==4?tb(ev(a[3])):true;if(Z(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;
const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return gt(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(q===null)return V;
let r=wh(nu(ev(a[1])));if(Z(r))return r;let c=1;
if(a.length==3){c=wh(nu(ev(a[2])));if(Z(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gt(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(Z(v))return v;if(v===null)return NA;
const q=rc(a[1]);if(q===null)return V;let t=1;
if(a.length==3){t=wh(nu(ev(a[2])));if(Z(t))return t;t=Math.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);
for(const v of q!==null?cs(q):[ev(g)]){const t=tx(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!==1)return V;const t=tx(ev(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(a.length!==3)return V;const p=[];
for(const g of a){const x=wh(nu(ev(g)));if(Z(x))return x;p.push(x)}
const[y,m,d]=p;if(y<1900||y>9999)return NM;const o=y*12+(m-1),e=fl(o/12);
const s=dy(e,o-e*12+1,1)+(d-1)-EP;if(s<SN||s>SX)return NM;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bo=(o,a,b)=>{if(o=='&'){const s=tx(a);if(Z(s))return s;const t=tx(b);return Z(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(Z(a))return a;if(Z(b))return b;const q=od(a,b);
return o=='='?q===0:o=='<>'?q!==0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}
const x=nu(a);if(Z(x))return x;const y=nu(b);if(Z(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y===0?DZ:fin(x/y);if(x===0&&y===0)return NM;if(x===0&&y<0)return DZ;
const p=Math.pow(x,y);return Number.isNaN(p)?NM:fin(p)};
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return gt(n[1],n[2]);case'g':return V;case'nm':return NN;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=nu(v);return Z(x)?x:x===0?0:-x}
case'p':{const x=nu(ev(n[1]));return Z(x)?x:x/100}
case'f':{const f=FN[n[1]];return f!==undefined&&Object.hasOwn(FN,n[1])?f(n[2]):NN}
default:return bo(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>Z(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v);
let out='';
for(const o of Q)out+=o.ref+'\t'+fm(gt(o.c,o.r))+'\n';
return out}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});
writeFileSync(O+'/'+id+'/values.txt',sv(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
