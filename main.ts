import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const EP=Date.UTC(1899,11,30),A='#VALUE!',B='#N/A',Y='#NUM!',Z='#DIV/0!';
const ER=v=>typeof v?.e=='string';
const T=c=>{throw{e:c}};
const FI=x=>isFinite(x)?x:T(Y);
const NU=v=>typeof v=='number',ST=v=>typeof v=='string',BO=v=>typeof v=='boolean';
let m;
const TN=v=>NU(v)?v:v===null?0:BO(v)?v?1:0:(m=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v))?m[3]?+m[1]/100:+m[1]:T(A);
const TS=v=>ST(v)?v:v===null?'':BO(v)?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const TB=v=>BO(v)?v:v===null?false:NU(v)?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??T(A));
const RK=v=>NU(v)?0:ST(v)?1:2;
const BL=(v,t)=>v===null?(NU(t)?0:ST(t)?'':false):v;
const OR=(a,b)=>{a=BL(a,b);b=BL(b,a);const x=RK(a),y=RK(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const J=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){let t=[],x,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(x=R.exec(s)))t.push(x);
const op=v=>t[i]?.[5]==v;
const bin=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
function pr(){const x=t[i++];if(x[1])return['l',+x[1]];if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const z=x[3].replace(/\$/g,'').split(':').map(J),p=z[0],q=z[1]||p;return['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]}
if(x[4]){const w=x[4].toUpperCase();if(!op('('))return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['d',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}
const e=cm();i++;return e}
function un(){let a;if(op('-')||op('+'))a=['n',t[i++][5],un()];else a=pr();for(;op('%');i++)a=['p',0,a];return a}
const cm=bin(bin(bin(bin(bin(un,'^'),'*/'),'+-'),'&'),'=<>><=>=');return cm()}
function WB(text){
const M=[];
for(const ln of text.split('\n')){if(!ln)continue;const[rf,s]=ln.split('\t'),[c,r]=J(rf),x={c,r,n:rf};
if(s[0]=='='){x.f=1;x.a=P(s.slice(1))}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'||s=='FALSE'?s=='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
const Fs=M.filter(x=>x&&x.f);
const Wd=(n,o)=>{if(n[0]=='g')o.push(n.slice(1));else if(n[0]=='b'){Wd(n[2],o);Wd(n[3],o)}else if(n[0]=='n'||n[0]=='p')Wd(n[2],o);else if(n[0]=='f')for(const a of n[2])Wd(a,o)};
for(const f of Fs){const rs=[];Wd(f.a,rs);const s=new Set();for(const q of rs)for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3])s.add(g);f.d=s}
const C=new Set();
for(const f of Fs){const st=[f];f.t=f;let c=false;while(st.length&&!c){const x=st.pop();for(const w of x.d){if(w===f){c=true;break}if(w.t!==f){w.t=f;st.push(w)}}}if(c)C.add(f)}
const G=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(C.has(x))T('#CIRC!');x.v??=V(x.a)??0;return x.v};
const CO=q=>{let o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++){try{o.push(G(c,r))}catch(e){if(!ER(e))throw e;o.push(e)}}return o};
const LK=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ER(x)||RK(x)!=RK(v))continue;const o=OR(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const RC=n=>n[0]=='g'?n.slice(1):null;
const AC=(a,l,h)=>{if(a.length<l||a.length>h)T(A)};
const IA=x=>Math.trunc(TN(V(x)));
const SM=a=>a.reduce((s,y)=>s+y,0);
const N=a=>{let o=[];for(const n of a){const q=RC(n);if(q){for(const v of CO(q)){if(ER(v))T(v.e);if(NU(v))o.push(v)}}else o.push(TN(V(n)))}return o};
const MM=(a,h)=>{const x=N(a);return x.length?(h?Math.max(...x):Math.min(...x)):0};
const SD=(a,l)=>{AC(a,1,2);const t=TS(V(a[0]));const n=a.length==2?IA(a[1]):1;if(n<0)T(A);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const PT=(a,k)=>{AC(a,1,1);let n=Math.floor(TN(V(a[0])));if(n<61||n>2958465)T(Y);const g=new Date(EP+n*864e5);return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k]};
const F={
SUM:a=>FI(SM(N(a))),
AVERAGE:a=>{const x=N(a);return x.length?FI(SM(x)/x.length):T(Z)},
MIN:a=>MM(a,0),MAX:a=>MM(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=RC(x);if(q){for(const v of CO(q))if(NU(v))n++}else{try{const v=V(x);if(NU(v)||BO(v)||ST(v)&&!ER(TN(v)))n++}catch(e){}}}return n},
IF:a=>{AC(a,2,3);return TB(V(a[0]))?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{AC(a,3,4);const v=V(a[0]);if(v===null)T(B);const q=RC(a[1]);if(!q)T(A);const c=IA(a[2]);const ap=a.length==4?TB(V(a[3])):true;if(c<1)T(A);if(c>q[2]-q[0]+1)T('#REF!');const k=LK(v,CO([q[0],q[1],q[0],q[3]]),ap?1:0);return k<0?T(B):G(q[0]+c-1,q[1]+k)},
INDEX:a=>{AC(a,2,3);const q=RC(a[0]);if(!q)T(A);let r=IA(a[1]),c=1;if(a.length==3)c=IA(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)T(A);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)T('#REF!');return G(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{AC(a,2,3);const v=V(a[0]);if(v===null)T(B);const q=RC(a[1]);if(!q)T(A);let t=1;if(a.length==3)t=Math.sign(IA(a[2]));if(q[1]!=q[3]&&q[0]!=q[2])T(B);const k=LK(v,CO(q),t);return k<0?T(B):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=RC(x);for(const v of q?CO(q):[V(x)]){if(ER(v))T(v.e);s+=TS(v)}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{AC(a,1,1);return TS(V(a[0])).length},
DATE:a=>{AC(a,3,3);const[y,mo,d]=a.map(IA);if(y<1900||y>9999)T(Y);const s=(Date.UTC(y,mo-1,d)-EP)/864e5;return s<61||s>2958465?T(Y):s},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
const BI=(o,a,b)=>{
if(o=='&')return TS(a)+TS(b);
if(o[0]=='='||o[0]=='<'||o[0]=='>'){const r=OR(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
const x=TN(a),y=TN(b);
if(o=='/')return y==0?T(Z):FI(x/y);
if(o=='^'){if(x==0&&y<=0)T(y==0?Y:Z);const p=x**y;return p!=p?T(Y):FI(p)}
return FI(o=='+'?x+y:o=='-'?x-y:x*y)};
const V=n=>{const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[1]==n[3]&&n[2]==n[4]?G(n[1],n[2]):T(A);
if(k=='d')T('#NAME?');
if(k=='n'){if(n[1]=='+')return V(n[2]);return-TN(V(n[2]))||0}
if(k=='p')return TN(V(n[2]))/100;
if(k=='f'){const f=F[n[1]];return f?f(n[2]):T('#NAME?')}
return BI(n[1],V(n[2]),V(n[3]))};
return Fs.map(x=>{let v;try{v=G(x.c,x.r)}catch(e){v=e}return x.n+'\t'+(ER(v)?v.e:BO(v)?v?'TRUE':'FALSE':ST(v)?JSON.stringify(v):''+(v||0))+'\n'}).join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+'/values.txt',WB(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
