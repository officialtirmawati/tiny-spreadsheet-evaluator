const fs=require('fs'),{env}=process,IN=env.MAKEFUN_INPUT_DIR||'/input',OU=env.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),ER=v=>v&&v.e,VE=E('#VALUE!'),RE=E('#REF!'),NE=E('#N/A'),UE=E('#NUM!'),DE=E('#DIV/0!'),CE=E('#CIRC!'),NQ=E('#NAME?'),D0=Date.UTC(1899,11,30),K=(q,r)=>String.fromCharCode(65+q)+r;
const ty=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function num(v){
if(v==null)return 0;
if(ty(v)!=1)return+v;
let s=v.trim();if(s.endsWith('%'))s=s.slice(0,-1);return s===''||+s!==+s||/[^0-9eE+-.]/.test(s)?VE:+s;
}
function txt(v){
if(v==null)return'';
if(ty(v)==1)return v;
if(ty(v)==2)return v?'TRUE':'FALSE';
return''+ +v.toPrecision(15);
}
function cmp(a,b){
if(a==null)return b==null?0:cmp([0,'',false][ty(b)],b);
if(b==null)return-cmp([0,'',false][ty(a)],a);
let t=ty(a)-ty(b);
if(t)return(t>0)-(t<0);
if(ty(a)==1)a=a.toLowerCase(),b=b.toLowerCase();
return(a>b)-(a<b);
}
function get(q,r){
let k=K(q,r),c=C[k];if(!c)return null;
if(!c.f)return c.v;
if(c.m!==undefined)return c.m;
return c.m=ev(c.a);
}
const nc=x=>{let v=ev(x);return ER(v)?v:num(v);};
const gi=x=>{let n=nc(x);return ER(n)?n:Math.trunc(n);};
const gb=x=>{let v=ev(x);if(ER(v))return v;if(ty(v)!=1)return!!v;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:VE;};
function ag(a,m){
if(!a.length)return VE;
let s=m==5?'':0,n=0,lo=Infinity,hi=-Infinity;
const ad=v=>{if(m==5){s+=txt(v);return;}s+=v;n++;if(v<lo)lo=v;if(v>hi)hi=v;};
for(let x of a){
if(x[0]==2){
let r;
for(r=x[2];r<=x[4];r++)for(let q=x[1];q<=x[3];q++){let v=get(q,r);if(ER(v))return v;if(v!=null&&(m==5||ty(v)==0))ad(v);}
}else{
let v=ev(x);
if(m==4){if(!ER(v)&&v!=null&&(ty(v)==0||ty(v)==2||ty(v)==1&&!ER(num(v))))n++;continue;}
if(ER(v))return v;
ad(m==5?v:num(v));
}
}
return m==5?s:m==4?n:m==1?!n?DE:isFinite(s/n)?s/n:UE:m==2?n?lo:0:m==3?n?hi:0:isFinite(s)?s:UE;
}
const FN={};
[['SUM',0],['AVERAGE',1],['MIN',2],['MAX',3],['COUNT',4],['CONCAT',5]].forEach(([k,m])=>FN[k]=x=>ag(x,m));
FN.IF=a=>{let c=gb(a[0]);if(ER(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false;};
FN.VLOOKUP=a=>{
let v=ev(a[0]);if(ER(v))return v;
if(v==null)return NE;
let t=a[1];if(t[0]!=2)return VE;
let c=gi(a[2]);if(ER(c))return c;
if(c<1)return VE;
if(c>t[3]-t[1]+1)return RE;
let ap=a.length>3?gb(a[3]):true;if(ER(ap))return ap;
let p=lk(v,t,ap?1:0);return ER(p)?p:get(t[1]+c-1,t[2]+p-1);
};
FN.INDEX=a=>{
let t=a[0];if(t[0]!=2)return VE;
let r=gi(a[1]);if(ER(r))return r;
let c=a.length>2?gi(a[2]):1;if(ER(c))return c;
let H=t[4]-t[2]+1,W=t[3]-t[1]+1;
if(H==1&&a.length==2){c=r;r=1;}
if(r<1||c<1)return VE;
return r>H||c>W?RE:get(t[1]+c-1,t[2]+r-1);
};
FN.MATCH=a=>{
let v=ev(a[0]);if(ER(v))return v;
let t=a[1];if(t[0]!=2)return VE;
let n=a.length>2?gi(a[2]):1;if(ER(n))return n;
if(n>1||n<-1)return VE;
if(t[4]-t[2]>0&&t[3]-t[1]>0)return NE;
return lk(v,t,Math.sign(n));
};
FN.LEFT=a=>lr(a,0);
FN.RIGHT=a=>lr(a,1);
FN.LEN=a=>{let t=ev(a[0]);return ER(t)?t:txt(t).length;};
FN.DATE=a=>{
let y=gi(a[0]),m=gi(a[1]),d=gi(a[2]);
if(ER(y))return y;if(ER(m))return m;if(ER(d))return d;
if(y<1900||y>9999)return UE;
let s=Math.round((Date.UTC(y,m-1,d)-D0)/864e5);
return s>=61&&s<=2958465?s:UE;
};
[['YEAR',0],['MONTH',1],['DAY',2]].forEach(([k,w])=>FN[k]=a=>yd(a,w));
function lr(a,r){
let t=ev(a[0]);if(ER(t))return t;
t=txt(t);
let n=a.length>1?gi(a[1]):1;if(ER(n))return n;
if(n<0)return VE;
return r?n?t.slice(-n):'':t.slice(0,n);
}
function yd(a,w){
let n=nc(a[0]);if(ER(n))return n;
n=Math.floor(n);
if(!(n>=61&&n<=2958465))return UE;
let q=new Date(D0+n*864e5);
return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][w];
}
function lk(v,n,t){
let la=-1,W=n[3]-n[1]+1,H=n[4]-n[2]+1;
if(W>1&&H>1)W=1;
for(let i=0;i<W*H;i++){
let c=get(n[1]+i%W,n[2]+(i/W|0));
if(c==null||ER(c)||ty(c)!=ty(v))continue;
let d=cmp(c,v);
if(t==0&&d==0)return i+1;
if(t!=0){if(t==1?d>0:d<0)break;la=i;}
}
return t!=0&&la>=0?la+1:NE;
}
let F='',T,RF,C;
function tk(){
let m=R.exec(F);
if(!m)return[0,''];
let s=m[1],r=+m[3];
if(r>0&&r<1000)return[3,m[2].charCodeAt(0)-65,r];
if(s[0]=='"')return[2,s.slice(1,-1).replace(/""/g,'"')];
if(+s==+s)return[1,+s];
if(/[A-Za-z]/.test(s[0]))return[4,s.toUpperCase()];
return[5,s];
}
function pr(){
let t=T;T=tk();
if(t[0]==1||t[0]==2)return[0,t[1]];
if(t[0]==3){
let n=[2,t[1],t[2],t[1],t[2],0];
if(T[1]==':'){T=tk();let u=pr();n=[2,Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2]),1];}
for(let r=n[2];r<=n[4];r++)for(let q=n[1];q<=n[3];q++){let k=K(q,r);C[k]&&C[k].f!==undefined&&RF.push(k);}
return n;
}
if(t[0]==4){
if(T[1]=='('){
T=tk();let a=[];
for(;T[0]!=5||T[1]!=')';){a.push(ex(0));if(T[1]!=',')break;T=tk();}
T=tk();
return[3,t[1],a];
}
return[0,{TRUE:true,FALSE:false}[t[1]]??NQ];
}
if(t[1]=='('){let e=ex(0);T=tk();return e;}
return VE;
}
function ex(b){
let l=T[0]==5&&'+-'.includes(T[1])?[6,T[1],(T=tk(),ex(6))]:pr();
for(;;){
if(T[1]=='%'){T=tk();l=[6,'%',l];continue;}
let o=T[1]||'',p=+'111233445'['=<>&+-*/^'.indexOf(o[0])]||0;
if(p<=b)break;
T=tk();l=[8,o,l,ex(p)];
}
return l;
}
function ev(n){
if(!n||n.e)return n||VE;
switch(n[0]){
case 0:return n[1];
case 2:if(n[5])return VE;return get(n[1],n[2]);
case 3:{let f=FN[n[1]];return!f?NQ:f(n[2]);}
case 6:if(n[1]=='+')return ev(n[2]);let a=nc(n[2]);if(ER(a))return a;return n[1]=='%'?a/100:-a;
case 8:{
let l=ev(n[2]);if(ER(l))return l;
let r=ev(n[3]);if(ER(r))return r;
let o=n[1];
if(o=='&')return txt(l)+txt(r);
if(o=='='||o=='<'||o=='>'||o=='<='||o=='>='||o=='<>'){let c=cmp(l,r);return[c==0,c!=0,c<0,c>0,c<=0,c>=0][['=','<>','<','>','<=','>='].indexOf(o)];}
let a=num(l);if(ER(a))return a;
let b=num(r);if(ER(b))return b;
if(o=='+')return a+b;
if(o=='-')return a-b;
if(o=='*')return a*b;
if(o=='/')return b==0?DE:a/b;
let p=a**b;return a==0&&b==0?UE:a==0&&b<0?DE:!isFinite(p)?UE:p;
}
}
}
function cyc(k){
let s={},st=[...C[k].g];
while(st.length){
let x=st.pop();
if(x==k)return true;
if(!s[x]){s[x]=1;st.push(...C[x].g);}
}
return false;
}
const R=/\s*([\d.]+|"(?:[^"]|"")*"|\$?([A-Za-z])\$?(\d+)|[A-Za-z][A-Za-z0-9]*|<=|>=|<>|.)/y;
for(let i=1;i<=10;i++){
let id='i'+('00'+i).slice(-3),ord=[];C={};
let ls=fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n');
for(let ln of ls){
if(!ln)continue;
let[rf,ct]=ln.split('\t');
let cl=ct[0]=='='?{f:ct.slice(1)}:ct[0]=="'"?{v:ct.slice(1)}:{v:ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};
C[rf]=cl;cl.f!==undefined&&ord.push(rf);
}
for(let rf of ord){
F=C[rf].f;R.lastIndex=0;T=tk();
RF=[];C[rf].a=ex(0);C[rf].g=RF;
}
for(let rf of ord)if(cyc(rf))C[rf].m=CE;
let o='';
for(let rf of ord){
let v=get(rf.charCodeAt(0)-65,+rf.slice(1));
o+=rf+'\t'+(v==null?'0':ER(v)?v.e:ty(v)==1?JSON.stringify(v):ty(v)==2?v?'TRUE':'FALSE':''+v)+'\n';
}
let O=OU+'/'+id;fs.mkdirSync(O,{recursive:true});fs.writeFileSync(O+'/values.txt',o);
}
