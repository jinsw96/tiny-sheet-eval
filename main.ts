import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,R,NA,NM,DZ,NN,CC]=['#VALUE!','#REF!','#N/A','#NUM!','#DIV/0!','#NAME?','#CIRC!'].map(e=>({e}));
const Z=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',fin=x=>isFinite(x)?x:NM;
const wh=v=>Z(v)?v:Math.trunc(v),rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const T=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*\/^&=<>%(),])/;
function tk(s){const o=[];for(;;){s=s.replace(/^\s+/,'');if(!s)return o;const m=T.exec(s);if(!m||m.index)throw 0;
o.push(m[1]!=null?['n',+m[1]]:m[2]!=null?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]!=null?['r',m[3].replaceAll('$','')]:m[4]!=null?['w',m[4].toUpperCase()]:['o',m[5]]);s=s.slice(m[0].length)}}
const ca=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=tk(s);let i=0;
const op=v=>t[i]&&t[i][0]=='o'&&t[i][1]==v,us=v=>{if(!op(v))throw 0;i++};
const bn=(x,o)=>()=>{let a=x();while(t[i]&&t[i][0]=='o'&&o.includes(t[i][1]))a=['b',t[i++][1],a,x()];return a};
const pr=()=>{const k=t[i++];if(!k)throw 0;
if(k[0]=='n'||k[0]=='s')return['l',k[1]];
if(k[0]=='r'){const[a,b]=k[1].split(':').map(ca);return b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]}
if(k[0]=='w'){if(op('(')){i++;const g=[];if(!op(')')){g.push(cp());while(op(',')){i++;g.push(cp())}}us(')');return['f',k[1],g]}
return k[1]=='TRUE'||k[1]=='FALSE'?['l',k[1]=='TRUE']:['nm']}
const e=cp();us(')');return e};
const un=()=>op('-')||op('+')?['u',t[i++][1],un()]:pr(),pc=()=>{let a=un();while(op('%')){i++;a=['p',a]}return a};
const pw=bn(pc,['^']),pd=bn(pw,['*','/']),su=bn(pd,['+','-']),ct=bn(su,['&']),cp=bn(ct,['=','<>','<','>','<=','>=']);
const r=cp();if(t[i])throw 0;return r}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const nu=v=>typeof v=='number'?v:v===null?0:Z(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v));
const nt=n=>n===0?'0':String(Number(n.toPrecision(15)));
const tx=v=>typeof v=='string'?v:v===null?'':Z(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nt(v);
const tb=v=>typeof v=='boolean'?v:Z(v)?v:v===null?!1:typeof v=='number'?v!==0:(u=>u=='TRUE'||u=='FALSE'?u=='TRUE':V)(v.toUpperCase());
const mt=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const od=(a,b)=>{if(a===null||b===null){if(a===null&&b===null)return 0;a===null?a=mt(b):b=mt(a)}
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;
if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}
return a<b?-1:a>b?1:0};
const dt=(y,m,d)=>Date.UTC(y,m-1,d)/864e5+25569;
function sv(text){const A=new Map(),Q=[];
for(const l of text.split('\n')){if(!l)continue;const k=l.indexOf('\t'),p=/^([A-Z][1-9]\d{0,2})$/.exec(l.slice(0,k)),[c,r]=ca(p[0]),x=l.slice(k+1),q=x[0]=='=',o={c,r,f:q,a:null,v:undefined,ref:p[0]};
if(q)o.a=ps(x.slice(1));else o.v=x[0]=="'"?x.slice(1):x=='TRUE'?true:x=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
A.set(r*32+c,o);if(q)Q.push(o)}
const dep=o=>{const s=new Set(),w=n=>{const k=n[0];
if(k=='r'){const z=A.get(n[2]*32+n[1]);if(z&&z.f)s.add(z)}
else if(k=='g'){for(const z of Q)if(z.c>=n[1]&&z.c<=n[3]&&z.r>=n[2]&&z.r<=n[4])s.add(z)}
else if(k=='b'){w(n[2]);w(n[3])}else if(k=='u')w(n[2]);else if(k=='p')w(n[1]);else if(k=='f')for(const a of n[2])w(a)};
w(o.a);return s};
const Y=new Set();
for(const o of Q){const s=[...dep(o)],v=new Set();while(s.length){const z=s.pop();
if(z===o){Y.add(o);break}if(v.has(z))continue;v.add(z);for(const w of dep(z))s.push(w)}}
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const gt=(c,r)=>{const o=A.get(r*32+c);if(!o)return null;if(!o.f)return o.v;
if(Y.has(o))return CC;if(o.v===undefined){const v=ev(o.a);o.v=v===null?0:v}return o.v};
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const g of a){const q=rc(g);
if(q){for(const v of cs(q)){if(Z(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=nu(ev(g));if(Z(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];
if(x===null||Z(x)||rk(x)!=rk(v))continue;const o=od(x,v);
if(t===0){if(o===0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const sd=(a,L)=>{const t=tx(ev(a[0]));if(Z(t))return t;
const n=a.length>1?wh(nu(ev(a[1]))):1;if(Z(n))return n;if(n<0)return V;
return L?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{const v=nu(ev(a[0]));if(Z(v))return v;const n=Math.floor(v);
if(n<61||n>2958465)return NM;const d=new Date((n-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,k)=>{const x=ns(a);if(Z(x))return x;if(k==1)return x.length?fin(sm(x)/x.length):DZ;
if(k>1)return x.length?(k==2?Math.min:Math.max)(...x):0;return fin(sm(x))};
const sm=x=>{let s=0;for(const y of x)s+=y;return s};
const g=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
const FN={SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const g of a){const q=rc(g);
if(q){for(const v of cs(q))if(typeof v=='number')n++;continue}
const v=ev(g);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!Z(nu(v))))n++}return n},
IF:g(a=>{const c=tb(ev(a[0]));if(Z(c))return c;
if(c)return ev(a[1]);return a.length>2?ev(a[2]):!1},2,3),
VLOOKUP:g(a=>{const v=ev(a[0]);if(Z(v))return v;if(v===null)return NA;
const q=rc(a[1]);if(!q)return V;const c=wh(nu(ev(a[2])));if(Z(c))return c;
const p=a.length>3?tb(ev(a[3])):true;if(Z(p))return p;if(c<1)return V;if(c>q[3]-q[1]+1)return R;
const k=lk(v,cs(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return gt(q[1]+c-1,q[2]+k)},3,4),
INDEX:g(a=>{const q=rc(a[0]);if(!q)return V;
let r=wh(nu(ev(a[1])));if(Z(r))return r;let c=1;
if(a.length>2){c=wh(nu(ev(a[2])));if(Z(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return gt(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:g(a=>{const v=ev(a[0]);if(Z(v))return v;if(v===null)return NA;
const q=rc(a[1]);if(!q)return V;let t=1;
if(a.length>2){t=wh(nu(ev(a[2])));if(Z(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return NA;const k=lk(v,cs(q),t);return k<0?NA:k+1},2,3),
CONCAT:a=>{let s='';for(const g of a){const q=rc(g);
for(const v of q?cs(q):[ev(g)]){const t=tx(v);if(Z(t))return t;s+=t}}return s},
LEFT:g(a=>sd(a,1),1,2),RIGHT:g(a=>sd(a,0),1,2),
LEN:g(a=>{const t=tx(ev(a[0]));return Z(t)?t:t.length},1,1),
DATE:g(a=>{const p=[];
for(const g of a){const x=wh(nu(ev(g)));if(Z(x))return x;p.push(x)}
const[y,m,d]=p;if(y<1900||y>9999)return NM;const s=dt(y,m,d);return s<61||s>2958465?NM:s},3,3),
YEAR:g(a=>pt(a,0),1,1),MONTH:g(a=>pt(a,1),1,1),DAY:g(a=>pt(a,2),1,1)};
const bo=(o,a,b)=>{if(o=='&'){const s=tx(a);if(Z(s))return s;const t=tx(b);return Z(t)?t:s+t}
if(!'+-*/^'.includes(o)){if(Z(a))return a;if(Z(b))return b;const q=od(a,b);
return o=='='?q===0:o=='<>'?q!==0:o=='<'?q<0:o=='>'?q>0:o=='<='?q<=0:q>=0}
const x=nu(a);if(Z(x))return x;const y=nu(b);if(Z(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y===0?DZ:fin(x/y);if(x===0&&y===0)return NM;if(x===0&&y<0)return DZ;
const p=Math.pow(x,y);return p!==p?NM:fin(p)};
function ev(n){switch(n[0]){
case'l':return n[1];case'r':return gt(n[1],n[2]);case'g':return V;case'nm':return NN;
case'u':{const v=ev(n[2]);if(n[1]=='+')return v;const x=nu(v);return Z(x)?x:-x}
case'p':{const x=nu(ev(n[1]));return Z(x)?x:x/100}
case'f':{const f=FN[n[1]];return f&&Object.hasOwn(FN,n[1])?f(n[2]):NN}
default:return bo(n[1],ev(n[2]),ev(n[3]))}}
const fm=v=>Z(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
let out='';
for(const o of Q)out+=o.ref+'\t'+fm(gt(o.c,o.r))+'\n';
return out}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',sv(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
