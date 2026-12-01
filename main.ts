import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const V={e:'#VALUE!'},H={e:'#N/A'},R={e:'#REF!'},U={e:'#NUM!'},D={e:'#DIV/0!'},C={e:'#CIRC!'},Z={e:'#NAME?'};
const NR=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const fin=x=>isFinite(x)?x:U;
const N=v=>typeof v=='number'?v:v==null?0:v?.e?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v.trim()));
const T=v=>typeof v=='string'?v:v==null?'':v?.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':1*v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:v?.e?v:v==null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
const ord=(a,b)=>{a=z(a,b);b=z(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0};
function parse(s){
 const ts=[...s.matchAll(TK)];let i=0;
 const op=v=>ts[i]?.[5]===v;
 const bin=(n,o)=>()=>{let a=n();while(ts[i]&&o.includes(ts[i][5]))a=['b',ts[i++][5],a,n()];return a};
 const prim=()=>{
  const t=ts[i++];
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[p[0],p[1],q[0],q[1]],p===q]}
  if(t[4]){const w=t[4].toUpperCase(),a=[];
   if(!op('('))return['l',w=='TRUE'?true:w=='FALSE'?false:Z];
   for(i++;!op(')');op(',')&&i++)a.push(cmp());
   i++;return['f',w,a]}
  const x=cmp();i++;return x};
 const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
 const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a};
 const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
 return cmp();
}
const EP=Date.UTC(1899,11,30);
function wb(text){
 const cs=new Map(),od=[];let cy=0;
 for(const L of text.split('\n')){
  if(!L)continue;
  const[r,s]=L.split('\t'),[c,w]=at(r),x={};
  if(s[0]=='='){x.a=parse(s.slice(1));od.push(r)}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cs.set(w*32+c,x);
 }
 const get=(c,r)=>{
  const x=cs.get(r*32+c);
  if(!x)return null;
  if(x.b){cy++;return C}
  if(x.v===undefined){x.b=1;const c0=cy;x.v=ev(x.a)??0;if(cy>c0)x.v=C;x.b=0}
  return x.v;
 };
 const rect=n=>n[0]=='g'?n[1]:null;
 const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
 const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of all(q)){if(v?.e)return v;if(typeof v=='number')o.push(v)}}else{const v=N(ev(n));if(v?.e)return v;o.push(v)}}return o};
 const W=v=>{const x=N(ev(v));return x?.e?x:Math.trunc(x)};
 const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rk(x)-rk(v))continue;const o=ord(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
 const sum=x=>x.reduce((s,y)=>s+y,0),ext=(x,h)=>x.reduce((m,y)=>h?y>m?y:m:y<m?y:m,x.length?x[0]:0);
 const ck=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a);
 const A=f=>a=>{const x=nums(a);return x?.e?x:f(x)};
 const side=(a,l)=>{const t=T(ev(a[0]));if(t?.e)return t;const n=a.length===2?W(a[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
 const part=(a,k)=>{let n=N(ev(a[0]));if(n?.e)return n;n=Math.floor(n);if(n<61||n>2958465)return U;const g=new Date(EP+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
 const F={
  SUM:A(x=>fin(sum(x))),
  AVERAGE:A(x=>x.length?fin(sum(x)/x.length):D),
  MIN:A(x=>ext(x,0)),
  MAX:A(x=>ext(x,1)),
  COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of all(q))if(typeof v=='number')n++}else{const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!N(v)?.e))n++}}return n},
  IF:ck(a=>{const c=B(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},2,3),
  VLOOKUP:ck(a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return H;const q=rect(a[1]);if(!q)return V;const col=W(a[2]);if(col?.e)return col;const ap=a.length===4?B(ev(a[3])):true;if(ap?.e)return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=look(v,all([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?H:get(q[0]+col-1,q[1]+k)},3,4),
  INDEX:ck(a=>{const q=rect(a[0]);if(!q)return V;let row=W(a[1]);if(row?.e)return row;let col=1;if(a.length===3){col=W(a[2]);if(col?.e)return col}else if(q[1]===q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return get(q[0]+col-1,q[1]+row-1)},2,3),
  MATCH:ck(a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return H;const q=rect(a[1]);if(!q)return V;let t=1;if(a.length===3){t=W(a[2]);if(t?.e)return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return H;const k=look(v,all(q),t);return k<0?H:k+1},2,3),
  CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[ev(x)]){const t=T(v);if(t?.e)return t;s+=t}}return s},
  LEFT:ck(a=>side(a,1),1,2),RIGHT:ck(a=>side(a,0),1,2),
  LEN:ck(a=>{const t=T(ev(a[0]));return t?.e?t:t.length},1,1),
  DATE:ck(a=>{const p=[];for(const x of a){const v=W(x);if(v?.e)return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:U},3,3),
  YEAR:ck(a=>part(a,0),1,1),MONTH:ck(a=>part(a,1),1,1),DAY:ck(a=>part(a,2),1,1),
 };
 function ev(n){
  const[k,a,b,c]=n;
  if(k=='l')return a;
  if(k=='g')return b?get(a[0],a[1]):V;
  if(k=='n'){const v=ev(b);if(a=='+')return v;const x=N(v);return x?.e?x:x===0?0:-x}
  if(k=='p'){const x=N(ev(a));return x?.e?x:x/100}
  if(k=='f')return a in F?F[a](b):Z;
  const u=ev(b),w=ev(c);
  if(a=='&'){const s=T(u);if(s?.e)return s;const t=T(w);return t?.e?t:s+t}
  if('=<> < > <= >='.includes(a)){if(u?.e)return u;if(w?.e)return w;const r=ord(u,w);return a=='='?r===0:a=='<>'?r!==0:a=='<'?r<0:a=='>'?r>0:a=='<='?r<=0:r>=0}
  const x=N(u);if(x?.e)return x;
  const y=N(w);if(y?.e)return y;
  if(a=='/')return y===0?D:fin(x/y);
  if(a=='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:fin(p)}
  return fin(a=='+'?x+y:a=='-'?x-y:x*y);
 }
 return od.map(r=>{const[c,w]=at(r),v=get(c,w);return r+'\t'+(v?.e?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v))+'\n'}).join('');
}
for(const id of readdirSync(I).sort()){
 mkdirSync(O+'/'+id,{recursive:!0});
 writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
