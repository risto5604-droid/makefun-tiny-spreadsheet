const fs=require('fs');
const IN=process.env.MAKEFUN_INPUT_DIR||'/input',OU=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[V,U,D,W,R,M,H]=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(e=>({e}));
const isE=v=>v&&v.e;
const N=v=>isE(v)?v:+v===v?v:v===!!v?v?1:0:v==null?0:(v=v.trim(),/^[+-]?(\d+(\.\d+)?|\.\d+)([eE][+-]?\d+)?%?$/.test(v)?+v.replace('%','')/(v.endsWith('%')?100:1):V);
const D0=Date.UTC(1899,11,30);
const T=v=>isE(v)?v:v===v+''?v:v==null?'':v===!!v?v?'TRUE':'FALSE':v.toPrecision(15)*1+'';
const B=v=>isE(v)?v:v===!!v?v:+v===v?v!==0:v==null?false:{true:true,false:false}[v.toLowerCase()]??V;
const ty=v=>+v===v?0:v===v+''?1:2;
function q(a,b){let n=(v,w)=>v==null?(+w===w?0:w===w+''?'':false):v;a=n(a,b);b=n(b,a);let x=ty(a),y=ty(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x==2?a===b?0:a?1:-1:a<b?-1:a>b?1:0}
function rg(a,b){let k=[],c0=Math.min(a.charCodeAt(0),b.charCodeAt(0))-65,c1=Math.max(a.charCodeAt(0),b.charCodeAt(0))-65,r0=Math.min(+a.slice(1),+b.slice(1)),r1=Math.max(+a.slice(1),+b.slice(1));for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)k.push(String.fromCharCode(65+c)+r);k.w=c1-c0+1;k.h=r1-r0+1;return k}
let RR=[];
function K(s){let t=[],m,r=/\s+|"((?:""|[^"])*)"|(\d+(?:\.\d+)?)|(\$?[A-Za-z]\$?\d+)|([A-Za-z][A-Za-z0-9]*)|(<=|>=|<>|.)/g;while(m=r.exec(s)){if(m[1]!=null)t.push(['s',m[1].replace(/""/g,'"')]);else if(m[2])t.push(['n',+m[2]]);else if(m[3])t.push(['r',m[3].toUpperCase().replace(/\$/g,'')]);else if(m[4])t.push(['w',m[4]]);else if(m[5])t.push(['o',m[5]])}return t}
const bp=o=>o.length>1?1:o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:'=<>'.includes(o)?1:-1;
function P(s){RR=[];let a=K(s),i=0;
function pr(){let t=a[i++];if(!t)throw 0;
if('ns'.includes(t[0]))return[t[0],t[1]];
if(t[0]=='r'){if(a[i]&&a[i][1]==':'){i++;let b=a[i++][1];for(let k of rg(t[1],b))RR.push(k);return['g',t[1],b]}RR.push(t[1]);return['r',t[1]]}
if(t[0]=='w'){let u=t[1].toUpperCase();if(u=='TRUE')return['b',true];if(u=='FALSE')return['b',false];if(a[i][1]=='('){i++;let g=[];if(!(a[i][0]=='o'&&a[i][1]==')')){g.push(ex(0));while(a[i][1]==','){i++;g.push(ex(0))}}i++;return['c',t[1].toUpperCase(),g]}return['x']}
if(t[1]=='('){let e=ex(0);i++;return e}
throw 0}
function un(){let t=a[i];if(t[0]=='o'&&(t[1]=='-'||t[1]=='+')){i++;let e=un();return t[1]=='-'?['u',e]:e}let e=pr();while(a[i]&&a[i][0]=='o'&&a[i][1]=='%'){i++;e=['%',e]}return e}
function ex(m){let l=un();while(a[i]&&a[i][0]=='o'&&bp(a[i][1])>=m){let o=a[i++][1];l=[o,l,ex(bp(o)+1)]}return l}
try{return ex(0)}catch(e){RR=[];return['x']}}
const Y=v=>v==null?'0':isE(v)?v.e:+v===v?''+v:v===!!v?v?'TRUE':'FALSE':JSON.stringify(v);
function S(txt){
let C={},A={},G={},F=[];
for(let ln of txt.split('\n')){let p=ln.split('\t');if(p.length<2)continue;let r=p[0],c=p[1];
if(c[0]=='='){A[r]=P(c.slice(1));G[r]=RR;F.push(r)}
else C[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:+c==c&&c!==''?+c:c}
let cy={};
for(let f of F){let s=[f],q=[f];while(q.length){let x=q.pop();for(let y of G[x])if(y in A)if(y==f)cy[f]=1;else if(!s.includes(y)){s.push(y);q.push(y)}}}
let mm={};
function cv(k){if(!(k in A))return C[k]??null;if(k in mm)return mm[k];let v=cy[k]?H:ev(A[k]);mm[k]=v;return v}
function tb(a){if(a[0]=='r'){let k=[a[1]];k.w=1;k.h=1;return k}if(a[0]!='g')return null;return rg(a[1],a[2])}
function lk(v,ks,y,st){let l=-1,z=ty(v),p=0;for(let i=0;i<ks.length;i+=st||1,p++){let c=cv(ks[i]);if(c==null||isE(c)||ty(c)!=z)continue;let m=q(c,v);if(y==0){if(m==0)return p}else{if(m*y>0)break;l=p}}return y?l:-1}
const E=a=>{let x=N(ev(a));return isE(x)?x:Math.trunc(x)};
function n1(n){let v=ev(n[1]);if(isE(v))return v;return N(v)}
function ev(n){let o=n[0];
if('nsb'.includes(o))return n[1];if(o=='x')return M;
if(o=='r')return cv(n[1]);
if(o=='g')return V;
if(o=='u'){let x=n1(n);if(isE(x))return x;x=-x;return x==0?0:x}
if(o=='%'){let x=n1(n);if(isE(x))return x;return x/100}
if(o=='c')return fn(n);
let l=ev(n[1]);if(isE(l))return l;let r=ev(n[2]);if(isE(r))return r;
if(o=='&')return T(l)+T(r);
if('+-*/^'.includes(o)){let a=N(l),b=N(r);if(isE(a))return a;if(isE(b))return b;let z;if(o=='/'){if(b==0)return D;z=a/b}else if(o=='^'){if(a==0&&b==0)return U;if(a==0&&b<0)return D;z=Math.pow(a,b)}else z={'+':a+b,'-':a-b,'*':a*b}[o];if(!isFinite(z))return U;return z}
let c=q(l,r);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function fn(n){let g=n[2],F=n[1],J=g.length;
if(!J)return V;
if(F=='IF'){if(J<2||J>3)return V;let c=ev(g[0]);if(isE(c))return c;let b=B(c);if(isE(b))return b;return b?ev(g[1]):J==3?ev(g[2]):false}
if(F=='VLOOKUP'){if(J<3||J>4)return V;let v=ev(g[0]);if(isE(v))return v;if(v==null)return W;let t=tb(g[1]);if(!t)return V;let col=E(g[2]);if(isE(col))return col;let ap=J==4?B(ev(g[3])):true;if(isE(ap))return ap;if(col<1)return V;if(col>t.w)return R;let r=lk(v,t,ap?1:0,t.w);if(r<0)return W;return cv(t[r*t.w+col-1])}
if(F=='INDEX'){if(J<2||J>3)return V;let t=tb(g[0]);if(!t)return V;let row,col;if(J==2){let x=E(g[1]);if(isE(x))return x;if(t.h==1&&t.w>1){col=x;row=1}else{row=x;col=1}}else{[row,col]=[g[1],g[2]].map(E);if(isE(row))return row;if(isE(col))return col}if(row<1||col<1)return V;if(row>t.h||col>t.w)return R;return cv(t[(row-1)*t.w+col-1])}
if(F=='MATCH'){if(J<2||J>3)return V;let v=ev(g[0]);if(isE(v))return v;if(v==null)return W;let t=tb(g[1]);if(!t)return V;let y=J==3?E(g[2]):1;if(isE(y))return y;y=Math.sign(y);if(t.h>1&&t.w>1)return W;let r=lk(v,t,y);if(r<0)return W;return r+1}
if(F=='LEFT'||F=='RIGHT'){if(J>2)return V;let s=T(ev(g[0]));if(isE(s))return s;let q=J==2?E(g[1]):1;if(isE(q))return q;if(q<0)return V;return F=='LEFT'?s.slice(0,q):s.slice(s.length-q)}
if(F=='LEN'){if(J!=1)return V;let s=T(ev(g[0]));if(isE(s))return s;return s.length}
if(F=='DATE'){if(J!=3)return V;let[y,m,d]=g.map(E);if(isE(y))return y;if(isE(m))return m;if(isE(d))return d;if(y<1900||y>9999)return U;let s=Math.round((Date.UTC(y,m-1,d)-D0)/864e5);if(s<61||s>2958465)return U;return s}
if(F=='YEAR'||F=='MONTH'||F=='DAY'){if(J!=1)return V;let s=N(ev(g[0]));if(isE(s))return s;s=Math.floor(s);if(s<61||s>2958465)return U;let dt=new Date(D0+s*864e5);return F=='YEAR'?dt.getUTCFullYear():F=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(F)){let it=g.flatMap(a=>{let L=a[0]=='r'?[a[1]]:a[0]=='g'?rg(a[1],a[2]):null;return L?L.map(k=>[cv(k),1]):[[ev(a),0]]});
if(F=='CONCAT'){let s='';for(let[v]of it){if(isE(v))return v;s+=T(v)}return s}
if(F=='COUNT'){let c=0;for(let[v,r]of it){if(isE(v))continue;if(+v===v)c++;else if(!r&&(v===!!v||v===v+''&&!isE(N(v))))c++}return c}
let o=[];for(let[v,r]of it){if(isE(v))return v;if(r){if(+v===v)o.push(v)}else{let x=N(v);if(isE(x))return x;o.push(x)}}
if(F=='MIN')return o.length?Math.min(...o):0;if(F=='MAX')return o.length?Math.max(...o):0;let s=0;for(let v of o)s+=v;if(!isFinite(s))return U;if(F=='SUM')return s;if(!o.length)return D;return s/o.length}
return M}
let out='';
for(let f of F)out+=f+'\t'+Y(cv(f))+'\n';
return out}
for(let i=1;i<11;i++){let id=i>9?'i0'+i:'i00'+i;try{fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',S(fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8')))}catch(e){}}
