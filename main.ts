import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const[V,H,R,U,D,C,Z]=['#VALUE!','#N/A','#REF!','#NUM!','#DIV/0!','#CIRC!','#NAME?'].map(e=>({e}));
const NR=/^([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)$/;
const fin=x=>isFinite(x)?x:U;
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const txt=v=>typeof v=='string'?v:v==null?'':v?.e?v:typeof v=='boolean'?v?'TRUE':'FALSE':1*v.toPrecision(15)+'';
const num=v=>typeof v=='number'?v:v==null?0:v?.e?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:V)(NR.exec(v.trim()));
const boo=v=>typeof v=='boolean'?v:v?.e?v:v==null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=(v,o)=>v??(typeof o=='number'?0:typeof o=='string'?'':false);
function ord(a,b){a=df(a,b);b=df(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const PR={'^':4,'*':3,'/':3,'+':2,'-':2,'&':1,'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0};
function parse(s){
 const ts=[...s.matchAll(TK)];let i=0;
 const cur=()=>ts[i]?.[5];
 function prim(){
  const t=ts[i++];
  if(t[1]!=null)return['L',+t[1]];
  if(t[2]!=null)return['L',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]!=null){const q=t[3].replaceAll('$','').split(':'),a=rc(q[0]);if(q.length<2)return['C',a[0],a[1]];const b=rc(q[1]);return['R',a[0],a[1],b[0],b[1]]}
  if(t[4]!=null){const w=t[4].toUpperCase();if(cur()!=='(')return['L',w==='TRUE'?true:w==='FALSE'?false:Z];i++;const a=[];while(cur()!==')'){a.push(expr(0));if(cur()!==',')break;i++}i++;return['F',w,a]}
  const x=expr(0);i++;return x;
 }
 function un(){
  if('+-'.includes(cur())){const o=ts[i++][5];const v=un();return o==='+'?v:['U',v]}
  let v=prim();
  while(cur()==='%'){i++;v=['P',v]}
  return v;
 }
 function expr(m){
  let l=un();
  for(;;){const o=cur();if(o==null||!(o in PR)||PR[o]<m)break;i++;l=['B',o,l,expr(PR[o]+1)]}
  return l;
 }
 return expr(0);
}
const EP=-2209161600000;function wb(text){
 const cs=new Map(),od=[];let cy=0;for(const L of text.split('\n')){if(!L)continue;const[r,s]=L.split('\t'),[c,w]=rc(r),x={};if(s[0]=='='){x.a=parse(s.slice(1));od.push(r)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs.set(c<<10|w,x)}
 const get=(c,r)=>{const x=cs.get(c<<10|r);if(!x)return null;if(x.b){cy++;return C}if(x.v==undefined){x.b=1;const m=cy;x.v=ev(x.a)??0;if(cy>m)x.v=C;x.b=0}return x.v;};
 const rg=n=>n[0]=='R'&&n.slice(1),cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
 const nums=a=>{const o=[];for(const n of a){const q=rg(n);if(q){for(const v of cells(q)){if(v?.e)return v;if(v===+v)o.push(v)}}else{const v=num(ev(n));if(v?.e)return v;o.push(v)}}return o};
 const W=v=>{const x=num(ev(v));return x?.e?x:Math.trunc(x)},look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||x?.e||rk(x)-rk(v))continue;const o=ord(x,v);if(!o&&!t)return k;if(t&&(t>0?o>0:o<0))break;if(t)f=k}return f};
 const sum=a=>a.reduce((s,y)=>s+y,0),ext=(a,h)=>a.reduce((m,y)=>h?y>m?y:m:y<m?y:m,a[0]||0),ck=(f,l,h)=>a=>a.length<l||a.length>h?V:f(a),A=f=>a=>{const x=nums(a);return x?.e?x:f(x)};
 const side=(a,l)=>{const t=txt(ev(a[0]));if(t?.e)return t;const n=a.length==2?W(a[1]):1;if(n?.e)return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)},part=(a,k)=>{let n=num(ev(a[0]));if(n?.e)return n;n=Math.floor(n);if(n<61||n>2958465)return U;const g=new Date(EP+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
 const F={
  SUM:A(x=>fin(sum(x))),AVERAGE:A(x=>x.length?fin(sum(x)/x.length):D),MIN:A(x=>ext(x,0)),MAX:A(x=>ext(x,1)),
  COUNT:a=>{let n=0,v;for(const x of a){const q=rg(x);if(q){for(const v of cells(q))if(v===+v)n++}else if(typeof(v=ev(x))=='boolean'||v===+v)n++;else if(typeof v=='string'&&!num(v)?.e)n++}return n},
  IF:ck(a=>{const c=boo(ev(a[0]));if(c?.e)return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
  VLOOKUP:ck(a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return H;const q=rg(a[1]);if(!q)return V;const col=W(a[2]);if(col?.e)return col;let ap=true;if(a.length==4&&(ap=boo(ev(a[3])))?.e)return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=look(v,cells([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?H:get(q[0]+col-1,q[1]+k)},3,4),
  INDEX:ck(a=>{const q=rg(a[0]);if(!q)return V;let row=W(a[1]);if(row?.e)return row;let col=1;if(a.length==3){col=W(a[2]);if(col?.e)return col}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1)return V;if(row>q[3]-q[1]+1||col>q[2]-q[0]+1)return R;return get(q[0]+col-1,q[1]+row-1)},2,3),
  MATCH:ck(a=>{const v=ev(a[0]);if(v?.e)return v;if(v==null)return H;const q=rg(a[1]);if(!q)return V;let t=a.length==3?W(a[2]):1;if(t?.e)return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return H;const k=look(v,cells(q),t);return k<0?H:k+1},2,3),
  CONCAT:a=>{let s='';for(const x of a){for(const v of rg(x)?cells(rg(x)):[ev(x)]){const t=txt(v);if(t?.e)return t;s+=t}}return s},
  LEFT:ck(a=>side(a,1),1,2),RIGHT:ck(a=>side(a,0),1,2),
  LEN:ck(a=>{const t=txt(ev(a[0]));return t?.e?t:t.length},1,1),
  DATE:ck(a=>{const p=a.map(W);for(const v of p)if(v?.e)return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:U},3,3),
  YEAR:ck(a=>part(a,0),1,1),MONTH:ck(a=>part(a,1),1,1),DAY:ck(a=>part(a,2),1,1),
 };
 function ev(n){
  switch(n[0]){
   case 'L':return n[1];case 'C':return get(n[1],n[2]);case 'R':return V;
   case 'U':{const x=num(ev(n[1]));return x?.e?x:x?-x:0}
   case 'P':{const x=num(ev(n[1]));return x?.e?x:x/100}
   case 'F':return F[n[1]]?F[n[1]](n[2]):Z;
   default:{
    const o=n[1],u=ev(n[2]),w=ev(n[3]);
    if(o=='&'){const s=txt(u);if(s?.e)return s;const t=txt(w);return t?.e?t:s+t}
    if('=<> < > <= >='.includes(o)){if(u?.e||w?.e)return u?.e?u:w;const r=ord(u,w);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
    const x=num(u),y=num(w);if(x?.e)return x;if(y?.e)return y;
    if(o=='/')return y==0?D:fin(x/y);
    if(o=='^'){if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=x**y;return p!=p?U:fin(p)}
    return fin(o=='+'?x+y:o=='-'?x-y:x*y);
   }
  }
 }
 let o='';for(const r of od){const v=get(...rc(r));o+=r+'\t'+(v?.e?v.e:v===true?'TRUE':v===false?'FALSE':typeof v=='string'?JSON.stringify(v):v+'')+'\n'}return o;
}
for(const id of readdirSync(I).sort()){const p='/'+id;mkdirSync(O+p,{recursive:!0});writeFileSync(O+p+'/values.txt',wb(readFileSync(I+p+'/workbook.txt','utf8')));}
