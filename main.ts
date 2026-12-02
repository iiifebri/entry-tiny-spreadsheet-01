function rf(s){let[,c,r]=/^\$?([A-Z]+)\$?(\d+)$/.exec(s.toUpperCase());return c+ +r}
function co(g){let r=[],h=(x,y,f)=>{for(let i=x<y?x:y;i<=(x<y?y:x);)f(i++)};h(g[1].charCodeAt(0),g[2].charCodeAt(0),c=>h(+g[1].slice(1),+g[2].slice(1),d=>r.push(String.fromCharCode(c)+d)));return r}
function nm(a){let[k,x,y,z]=a;return k==='ref'?[x]:k==='range'?co(a):k==='call'?y.flatMap(nm):[y,z].flatMap(v=>v?nm(v):[])}
function tk(s){let a=[],i=0,m;while(m=/^ *("((?:[^"]|"")*)"?|(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?|([A-Za-z_$][\w$.]*)|<=|>=|<>|[^])/.exec(s.slice(i))){a.push(m[2]!==undefined?['s',m[2].replaceAll('""','"')]:m[3]!==undefined?['n',m[1]]:m[5]!==undefined?['i',m[1]]:['o',m[1]]);i+=m[0].length}return a}
function ps(f){const z=tk(f);let p=0;const pk=()=>z[p],nx=()=>z[p++];
function pr(t=nx(),u=t[1].toUpperCase(),k=t[0],c=_=>{if(nx()[1]!=')')throw 0}){if(k=='n')return['num',+t[1]];if(k=='s')return['str',t[1]];if(t[1]=='('){t=bi(0);c();return t}if(k<'o'){if(u=='TRUE'|u=='FALSE')return['bool',u=='TRUE'];try{t=rf(u)}catch{t=0}if(t){if(pk()?.[1]==':'){u=nx(nx());return['range',t,rf(u[1])]}return['ref',t]}if(pk()?.[1]=='('){t=[],nx();if(pk()[1]!=')')do{t.push(bi(0))}while(pk()[1]==','&&nx());c();return['call',u,t]}return['name',u]}throw 0}
function un(){if(pk()?.[0]=='o'&&/[+-]/.test(pk()[1]))return['un',nx()[1],un()];let e;for(e=pr();pk()?.[1]=='%';e=['un','%',e])nx();return e}
function bi(p){let e=un(),o,q,i;while(pk()&&(q=~(i='&+-*/^'.indexOf(o=pk()[1]))?(i+3)>>1:-(o<'9'))>=p){nx();e=['bin',o,e,bi(q+1)]}return e}
const e=bi(0);if(p<z.length)throw 0;return e}
function wb(t){const m=new Map;for(const l of t.split('\n')){const i=l.indexOf('\t');if(i<0)continue;const c=l.slice(i+1);m.set(l.slice(0,i),!c?['z']:c[0]=='='?['f',ps(c.slice(1))]:c[0]=="'"?['s',c.slice(1)]:c=='TRUE'||c=='FALSE'?['b',c[0]=='T']:/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(c)?['n',+c]:['s',c])}return m}

let W,M,C;const V=['e','#VALUE!'],D=['e','#DIV/0!'],N=['e','#NUM!'];
const tn=([k,x],n=+(x+'').replace(/(?<=[\d.e])%\s*$/,''))=>/^[^xbo]*\d[^xbo]*$/i.test(x)&&n==n?n/100**/%/.test(x):{n:x,b:+x,z:0,s:V}[k]??[k,x]
const ts=([k,x])=>({s:x,z:'',b:x?'TRUE':'FALSE'}[k]??(k>'m'?+x.toPrecision(15)+'':[k,x]))
const tb=v=>v[0]=='s'?{true:!0,false:!1}[v[1].toLowerCase()]??V:v[0]=='e'?v:!!v[1]
const cmp=(a,b,o,d,r=v=>~'nsb'.search(v[0]),l=(x,y)=>x[0]<'z'?x[1].toLowerCase?.()??x[1]:({n:0,s:''})[y[0]]??!1)=>{d=(r(b)||r(a))-(r(a)||r(b))||(l(a,b)>l(b,a))-(l(a,b)<l(b,a));return eval('d'+(o=='<>'?'!=':o=='='?'==':o)+'0')}
const ci=w=>{C={};for(const[u,c]of w)if(c[0]=='f'){let v={},g,s=nm(c[1]);for(const x of s)v[x]||(v[x]=1,(g=w.get(x))?.[0]=='f'&&s.push(...nm(g[1])));C[u]=v[u]}}
const val=(R,c=W.get(R)||['z'])=>C[R]?['e','#CIRC!']:M.get(R)||M.set(R,c[0]=='f'?ev(c[1]):c)&&M.get(R)
const ev=([k,o,b,c],x,y,t)=>!b?k=='ref'?val(o):k=='name'?['e','#NAME?']:[k[0],o]:k[1]=='a'?k[0]=='r'?V:fn(o,b):k[0]=='u'?(b=ev(b),t=tn(b),o=='+'?b:t[0]?t:['n',o=='%'?t/100:-t]):(b=ev(b),c=ev(c),x=tn(b),y=tn(c),b[0]=='e'?b:c[0]=='e'?c:o<'*'?['s',ts(b)+ts(c)]:o>'9'&&o<'^'?['b',cmp(b,c,o)]:x[0]?x:y[0]?y:o=='/'?y?['n',x/y]:D:o>'/'?(t=x**y,!x&&y<0?D:!x&&!y||x<0&&y%1||!isFinite(t)?N:['n',t]):['n',eval('x'+o+'y')])
const L=a=>a[0]==='ref'?[a[1]]:a[0]==='range'?co(a):0
const U=(a,f)=>{for(const x of a){const l=L(x);let i=0;for(;;){const r=f(l?val(l[i]):ev(x),l?1:0);if(r!==undefined)return r;if(!l||++i>=l.length)break}}}
const SM=(a,k)=>{let s=0,c=0,l=1/0,m=-1/0;const g=t=>{s+=t;c++;if(t<l)l=t;if(t>m)m=t},r=U(a,(v,q)=>{if(v[0]==='e')return v;if(v[0]==='n')g(v[1]);else if(!q){const t=tn(v);if(t[0]==='e')return t;g(t)}});return r||(k?k<2?c?isFinite(s)?['n',s/c]:N:D:k<3?['n',c?l:0]:['n',c?m:0]:isFinite(s)?['n',s]:N)}
const CT=a=>{let c=0;U(a,(v,q)=>{if(v[0]==='n'||!q&&v[0]==='b'||!q&&v[0]==='s'&&tn(v)[0]!=='e')c++});return['n',c]}
const CC=a=>{let s='';const r=U(a,v=>{if(v[0]==='e')return v;s+=ts(v)});return r||['s',s]}
const IF=a=>{if(a.length<2||a.length>3)return V;const b=tb(ev(a[0]));return b[0]==='e'?b:b?ev(a[1]):a[2]?ev(a[2]):['b',false]}
const fl=Math.floor,E=146097,H=719468,LR=(a,r)=>{if(a.length-1>>1)return V;let t=ev(a[0]);if(t[0]==='e')return t;t=ts(t);let n=a[1]?tn(ev(a[1])):1;if(n[0])return n;n-=n%1;return n<0?V:['s',r?n?t.slice(-n):'':t.slice(0,n)]},LN=a=>a.length-1?V:(v=>v[0]==='e'?v:['n',ts(v).length])(ev(a[0])),F=(y,m,d)=>{y-=m<3;const e=fl(y/400),o=y-e*400;return e*E+o*365+(o>>2)-fl(o/100)+fl((153*(m+(m>2?-3:9))+2)/5)+d-1-H},G=z=>{z+=H;let e=z/E|0,o=z%E,y=(o-(o/1460|0)+(o/36524|0)-(o/146096|0))/365|0,d=o-(365*y+(y>>2)-(y/100|0)),p=(5*d+2)/153|0,a=d-((153*p+2)/5|0)+1,m=p+3-(p>9)*12;y+=e*400;return[y+(m<3),m,a]},DT=a=>{if(a.length-3)return V;const g=[];let s;for(const x of a){let v=tn(ev(x));if(v[0])return v;g.push(v-v%1)}const[y,m,d]=g;if(y<1900|y>9999)return N;return(s=F(y,m,d)+25569)<61|s>2958465?N:['n',s]},YD=(a,k)=>a.length-1?V:(s=>s[0]?s:(s=fl(s))<61|s>2958465?N:['n',G(s-25569)[k]])(tn(ev(a[0])));

const Q=s=>[s.charCodeAt()-64,+s.slice(1),1,1]
const T=(a,x,y,c,r)=>a[0]==='ref'?Q(a[1]):a[0]==='range'?(x=Q(a[1]),y=Q(a[2]),[c=Math.min(x[0],y[0]),r=Math.min(x[1],y[1]),y[1]-r+1,y[0]-c+1]):0
const J=(c,r)=>String.fromCharCode(64+c)+r
const S=(t,v,y,f=-1,k)=>{for(let i=0,n=Math.max(t[2],t[3]);i<n;i++)if((k=val(J(t[0]+i*(t[3]>1),t[1]+i*(t[3]<2))))[0]==v[0]){if(cmp(k,v,y?y>0?'>':'<':'=')){if(!y)return i;break}else y?f=i:0}return f}
const VL=a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(v[0]==='e')return v;if(v[0]==='z')return['e','#N/A'];const t=T(a[1]);if(!t)return V;let c=tn(ev(a[2]));if(c[0])return c;c-=c%1;let p=true;if(a[3]){p=tb(ev(a[3]));if(p[0])return p}if(c<1)return V;if(c>t[3])return['e','#REF!'];const f=S([t[0],t[1],t[2],1],v,p?1:0);return f<0?['e','#N/A']:val(J(t[0]+c-1,t[1]+f))};
const IX=a=>{if(a.length<2||a.length>3)return V;const t=T(a[0]);if(!t)return V;let r=tn(ev(a[1]));if(r[0])return r;r-=r%1;let c=1;if(a[2]){c=tn(ev(a[2]));if(c[0])return c;c-=c%1}if(a.length===2&&t[2]===1&&t[3]>1){c=r;r=1}if(r<1||c<1)return V;if(r>t[2]||c>t[3])return['e','#REF!'];return val(J(t[0]+c-1,t[1]+r-1))};
const MT=a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(v[0]==='e')return v;if(v[0]==='z')return['e','#N/A'];const t=T(a[1]);if(!t)return V;let y=1;if(a[2]){y=tn(ev(a[2]));if(y[0])return y;y=Math.sign(y)}if(t[2]>1&&t[3]>1)return['e','#N/A'];const f=S(t,v,y);return f<0?['e','#N/A']:['n',f+1]};
function fn(n,a){return n==='SUM'?SM(a,0):n==='AVERAGE'?SM(a,1):n==='MIN'?SM(a,2):n==='MAX'?SM(a,3):n==='COUNT'?CT(a):n==='CONCAT'?CC(a):n==='IF'?IF(a):n==='LEFT'?LR(a,0):n==='RIGHT'?LR(a,1):n==='LEN'?LN(a):n==='DATE'?DT(a):n==='YEAR'?YD(a,0):n==='MONTH'?YD(a,1):n==='DAY'?YD(a,2):n==='VLOOKUP'?VL(a):n==='INDEX'?IX(a):n==='MATCH'?MT(a):['e','#NAME?']}
import f from'fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;f.readdirSync(I).sort().forEach(id=>{const t=f.readFileSync(I+'/'+id+'/workbook.txt')+'';M=new Map;ci(W=wb(t));let o='',v;t.split('\n').forEach(l=>{const[a,b]=l.split('\t');if(b?.[0]=='=')o+=a+'\t'+(v=val(a),{n:v[1],s:JSON.stringify(v[1]),b:v[1]?'TRUE':'FALSE',z:0,e:v[1]}[v[0]])+'\n'});f.mkdirSync(O+'/'+id,{recursive:!0});f.writeFileSync(O+'/'+id+'/values.txt',o)})