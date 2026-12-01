import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,M,A,U,K]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const th=v=>{throw v};
const e=v=>v&&v.e;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>ty(v)=='number'?v:v===null?0:e(v)?th(v):ty(v)=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:th(V))(NT.exec(v));
const T=v=>ty(v)=='string'?v:v===null?'':e(v)?th(v):ty(v)=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'';
const B=v=>ty(v)=='boolean'?v:e(v)?th(v):v===null?false:ty(v)=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:th(V))(v.toUpperCase());
const ty=v=>typeof v;const rk=v=>({number:0,string:1}[ty(v)]??2);
const ord=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const fin=x=>isFinite(x)?x:U;const tr=v=>Math.trunc(v);
function parse(src){
  const ts=[];let m;TK.lastIndex=0;
  while(TK.lastIndex<src.length&&(m=TK.exec(src)))ts.push(m[1]?['l',+m[1]]:m[2]?['l',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);
  let i=0;const rf=[];const op=v=>ts[i]?.[1]==v&&ts[i][0]=='o';
  const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]?.[0]=='o'&&ops.includes(ts[i][1]))a=['b',ts[i++][1],a,nx()];return a;};
  const prim=()=>{
    const t=ts[i++];
    if(t[0]=='l')return t;
    if(t[0]=='r'){let[a,b]=t[1].split(':').map(at);b=b||a;const q=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];rf.push(q);return['g',q,b==a?1:0];}
    if(t[0]=='w'){
      if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++;}i++;return['f',t[1],a];}
      return t[1]=='TRUE'?['l',true]:t[1]=='FALSE'?['l',false]:['w',t[1]];
    }
    const x=cmp();i++;return x;
  };
  const un=()=>op('-')||op('+')?['n',ts[i++][1],un()]:prim();const pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a;};
  const cmp=['^','*/','+-','&','<><=>='].reduce((f,o)=>bin(f,o),pc);
  return[cmp(),rf];
}
function wb(text){
  const m={},fr=[];for(const line of text.split('\n')){
    if(!line)continue;
    const[ref,s]=line.split('\t'),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1)};
    if(s[0]=='='){const[a,f]=parse(s.slice(1));x.a=a;x.f=f;fr.push(ref);}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    m[x.r*32+x.c]=x;
  }
  const Fm=Object.values(m).filter(x=>x.a),dp=new Map();for(const f of Fm){const s=new Set();for(const q of f.f)for(const g of Fm)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);dp.set(f,[...s]);}const C=new Set();
  for(const f of Fm){const sn=new Set(),st=[...dp.get(f)];while(st.length){const w=st.pop();if(w===f){C.add(f);break;}if(!sn.has(w)){sn.add(w);st.push(...dp.get(w));}}}
  const val=(c,r)=>{const x=m[r*32+c];if(!x)return null;if(!x.a||C.has(x))return x.a?K:x.v;if(!('v'in x)){try{const y=ev(x.a);x.v=y===null?0:y}catch(y){x.v=y}}return x.v;};const rect=n=>n[0]=='g'?n[1]:null;const cells=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
  const nums=a=>{const o=[];for(const n of a){const q=rect(n);if(q){for(const v of cells(q)){if(e(v))th(v);if(rk(v)==0)o.push(v);}}else o.push(N(ev(n)));}return o;};
  const ex=(a,h)=>{const x=nums(a);let y=x.length?x[0]:0;for(const z of x)if(h?z>y:z<y)y=z;return y;};
  const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(!o&&!t)return k;if(t&&(t>0?o<=0:o>=0))f=k;else if(t)break;}return f;};
  const side=(a,l)=>{const t=T(ev(a[0])),n=a.length==2?tr(N(ev(a[1]))):1;if(n<0)th(V);return l?t.slice(0,n):n==0?'':t.slice(-n);};
  const part=(a,k)=>{let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)th(U);const g=new Date((n-25569)*864e5).toISOString();return +g.slice([0,5,8][k],[4,7,10][k]);};
  const F={
    SUM:a=>fin(nums(a).reduce((s,y)=>s+y,0)),AVERAGE:a=>{const x=nums(a);if(!x.length)th(D);return fin(x.reduce((s,y)=>s+y,0)/x.length);},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
    COUNT:a=>{let n=0;for(const x of a){const q=rect(x);if(q){for(const v of cells(q))n+=rk(v)==0;continue;}let v;try{v=ev(x)}catch(_){continue}n+=v!==null&&rk(v)!=1||rk(v)==1&&NT.test(v);}return n;},IF:a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length==3?ev(a[2]):false;},
    VLOOKUP:a=>{const v=ev(a[0]);if(v===null)th(A);const q=rect(a[1]);if(!q)th(V);const c=tr(N(ev(a[2])));const p=a.length==4?B(ev(a[3])):true;if(c<1||c>q[2]-q[0]+1)th(c<1?V:R);const k=look(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?th(A):val(q[0]+c-1,q[1]+k);},
    INDEX:a=>{const q=rect(a[0]);if(!q)th(V);let r=tr(N(ev(a[1]))),c=a.length==3?tr(N(ev(a[2]))):1;if(a.length<3&&q[1]==q[3]&&q[2]>q[0])[c,r]=[r,1];if(r<1||c<1)th(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)th(R);return val(q[0]+c-1,q[1]+r-1);},
    MATCH:a=>{const v=ev(a[0]);if(v===null)th(A);const q=rect(a[1]);if(!q)th(V);const t=a.length==3?Math.sign(tr(N(ev(a[2])))):1;if(q[1]!=q[3]&&q[0]!=q[2])th(A);const k=look(v,cells(q),t);return k<0?th(A):k+1;},
    CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?cells(q):[ev(x)])s+=T(v);}return s;},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>T(ev(a[0])).length,
    DATE:a=>{const[y,mo,d]=a.map(x=>tr(N(ev(x))));if(y<1900||y>9999)th(U);const s=Date.UTC(y,mo-1,1)/864e5+25568+d;if(!(s>=61&&s<=2958465))th(U);return s;},
    YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),  };
  const AR={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};function ev(n){
    const k=n[0];
    if(k=='l')return n[1];
    if(k=='g')return n[2]?val(n[1][0],n[1][1]):V;
    if(k=='w')return M;
    if(k=='n'){const v=ev(n[2]),y=N(v);return n[1]=='+'?v:y==0?0:-y;}
    if(k=='p'){const x=N(ev(n[1]));return x/100;}
    if(k=='f'){const f=F[n[1]],r=AR[n[1]];if(!f)return M;if(r&&(n[2].length<(r/10|0)||n[2].length>r%10))return V;return f(n[2]);}
    const op=n[1],a=ev(n[2]),b=ev(n[3]);
    if(op=='&')return T(a)+T(b);
    if('<=>'.includes(op[0])){if(e(a))th(a);if(e(b))th(b);const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
    const x=N(a),y=N(b);
    return op=='+'?fin(x+y):op=='-'?fin(x-y):op=='*'?fin(x*y):op=='/'?y==0?th(D):fin(x/y):x==0?(y==0?th(U):y<0?th(D):0):(p=>p!=p?th(U):fin(p))(Math.pow(x,y));
  }
  const fmt=v=>e(v)?v.e:ty(v)=='boolean'?(v?'TRUE':'FALSE'):ty(v)=='string'?JSON.stringify(v):String(v||0);return fr.map(ref=>{const[c,r]=at(ref);return ref+'\t'+fmt(val(c,r))+'\n';}).join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
