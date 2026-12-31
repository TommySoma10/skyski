/* Partite salvate nel browser: un elenco leggero e un salvataggio per ogni partita.
   La prima usa la chiave di sempre, così le partite iniziate prima dell'elenco si ritrovano */
const SVK=i=>'builtski-'+i, SVL='builtski-list', SVMAX=20;
let svOk=true;
const svInfo=(id,g,w,d)=>({id,n:String(g.co&&g.co.name||'Partita'),k:g.co&&g.co.color,g:g.co&&g.co.logo,f:g.co&&g.co.f,t:g.t,m:g.cash,s:g.sb?1:0,w,d:d||''});
/* c = partita aperta, 0 se nessuna; l = elenco. Le voci rovinate si scartano */
function svAll(){
  let x=null;try{x=JSON.parse(localStorage.getItem(SVL))}catch(e){}
  if(x&&Array.isArray(x.l)){x.l=x.l.filter(e=>e&&Number.isInteger(e.id)&&e.id>0&&typeof e.n==='string'&&/^#[0-9a-f]{6}$/i.test(e.k)&&Number.isFinite(e.t)&&Number.isFinite(e.m));if(!x.l.some(e=>e.id===x.c))x.c=0;return x}
  x={c:0,l:[]};try{const g=JSON.parse(localStorage.getItem(SVK(1)));if(g&&g.co&&/^#[0-9a-f]{6}$/i.test(g.co.color)&&Number.isFinite(g.t)&&Number.isFinite(g.cash)){x.l=[svInfo(1,g,0)];x.c=1}}catch(e){}
  return x;
}
const svSet=x=>localStorage.setItem(SVL,JSON.stringify(x)), svNew=x=>x.l.reduce((a,e)=>Math.max(a,e.id),0)+1;
/* Salva la partita aperta; se non ha ancora un posto ne crea uno. false = il browser non ha spazio o non lo permette */
function svPut(g){
  try{const x=svAll(),id=x.c||svNew(x),o=x.l.find(e=>e.id===id);localStorage.setItem(SVK(id),JSON.stringify(g));const n=svInfo(id,g,Date.now(),o&&o.d);if(o)Object.assign(o,n);else x.l.push(n);x.c=id;svSet(x);svOk=true}catch(e){svOk=false}
  return svOk;
}
const svGet=id=>{try{return JSON.parse(localStorage.getItem(SVK(id)))}catch(e){return null}};
const svUse=id=>{try{const x=svAll();x.c=id;svSet(x)}catch(e){}};
const svDel=id=>{try{const x=svAll();localStorage.removeItem(SVK(id));x.l=x.l.filter(e=>e.id!==id);if(x.c===id)x.c=0;svSet(x)}catch(e){}};
/* Copia di una partita, per provare una scelta senza rischiare l'originale */
function svCopy(id){
  const x=svAll(),o=x.l.find(e=>e.id===id),d=localStorage.getItem(SVK(id));if(!o||!d)return false;const n=svNew(x);
  try{localStorage.setItem(SVK(n),d);x.l.push({...o,id:n,d:'copia',w:Date.now()});svSet(x);return true}catch(e){try{localStorage.removeItem(SVK(n))}catch(e2){}return false}
}
