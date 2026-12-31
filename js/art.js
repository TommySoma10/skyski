/* Disegno dei prodotti. Sci, scarponi e bastoncini usano lo stesso motore grafico:
   colori, motivi, disegno a mano, timbri, testi e logo. Le sagome nascono dalle misure inserite. */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let uid=0;
/* Larghezze dello sci ingrandite allo stesso modo ovunque, così ogni millimetro si vede */
const KW=1.75, KP=3.4;
function outline(d,s,K=KW){
  const L=d.L*10,xt=L*(s.shape==='taper'?.15:s.shape==='race'?.075:.095),xw=L*.565,twin=s.tail_==='twin',xe=L*(twin?.93:s.tail_==='semi'?.955:.985),up=[];
  const w=x=>{
    if(x<=xt){const k=(xt-x)/xt;return d.tip/2*Math.pow(1-Math.pow(k,s.shape==='race'?2.6:2.1),.52)}
    if(x<=xw){const k=(xw-x)/(xw-xt);return (d.waist+(d.tip-d.waist)*Math.pow(k,1.9))/2}
    if(x<=xe){const k=(x-xw)/(xe-xw);return (d.waist+(d.tail-d.waist)*Math.pow(k,1.9))/2}
    const k=(x-xe)/(L-xe);return d.tail/2*Math.pow(Math.max(0,1-Math.pow(k,twin?2.1:4)),twin?.55:.35)};
  for(let i=0;i<=90;i++){const z=i/90,x=L*(z<.5?2*z*z:1-2*(1-z)*(1-z));up.push([x,w(x)*K])}
  const p='M'+up.map(p=>p[0].toFixed(1)+' '+(-p[1]).toFixed(1)).join('L')+'L'+up.reverse().map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z';
  return p;
}
const shapeX=(L,s)=>[L*(s.shape==='taper'?.15:s.shape==='race'?.075:.095),L*.565,L*(s.tail_==='twin'?.93:s.tail_==='semi'?.955:.985)];

/* ---- Motivi: L lunghezza, H mezza altezza, c(i) colori a rotazione ---- */
const PATS={tinta:'Tinta unita',diag:'Diagonali',vette:'Vette',onde:'Onde',lampo:'Saetta',blocchi:'Blocchi',sfuma:'Sfumato',chev:'Frecce',punti:'Punti',topo:'Curve di livello',legno:'Legno a vista',raggi:'Raggi',camo:'Mimetico',scacchi:'Scacchi',fiamme:'Fiamme',esa:'Esagoni',bande:'Bande',righe:'Righe sottili',tri:'Triangoli',neve:'Fiocchi',pixel:'Pixel',mosaico:'Vetrata',spruzzi:'Spruzzi',rombi:'Rombi',rete:'Carbonio'};
function pattern(k,L,H,c,id){
  const u=H/90,R=(n,f)=>Array.from({length:Math.max(0,Math.round(n))},(_,i)=>f(i)).join(''),poly=(p,f)=>`<path d="${p}" fill="${f}"/>`,n=L/H,h=i=>{const x=Math.sin(i*127.1+11.7)*43758.5;return x-Math.floor(x)};
  switch(k){
   case 'diag':return R(5,i=>poly(`M${L*.5+i*62*u} ${-H}h${(34-i*5)*u}l${-150*u} ${2*H}h${-(34-i*5)*u}z`,c(i)))+poly(`M0 ${-H}H${L*.13}L${L*.05} ${H}H0z`,c(0));
   case 'vette':{const m=Math.max(4,Math.min(12,n*.65));return [0,1].map(j=>{const q=Math.round(m*(j?.75:1));return poly(`M0 ${H}L0 ${(j?60:30)*u}${R(q,i=>`L${L*(i+.45)/q} ${(j?(i%2?-6:10):(i%3?-28:-58))*u}L${L*(i+1)/q} ${(j?46:i%2?34:18)*u}`)}L${L} ${H}z`,c(j))}).join('')}
   case 'onde':{const q=Math.max(3,Math.round(n/2.4)),s=L/q;return R(6,i=>`<path d="M${-s} ${(-62+i*25)*u}${R(q+2,()=>`q${s/4} ${-30*u} ${s/2} 0t${s/2} 0`)}" fill="none" stroke="${c(i)}" stroke-width="${(11-i)*u}"/>`)}
   case 'lampo':return poly(`M0 ${-14*u}L${L*.4} ${-40*u}L${L*.36} ${-2*u}L${L*.72} ${-34*u}L${L*.67} ${6*u}L${L} ${-8*u}V${6*u}L${L*.62} ${38*u}L${L*.66} ${8*u}L${L*.3} ${36*u}L${L*.34} ${2*u}L0 ${14*u}z`,c(0))+poly(`M${L*.05} ${22*u}L${L*.33} ${46*u}L${L*.27} ${62*u}z M${L*.6} ${-62*u}L${L*.96} ${-26*u}L${L*.72} ${-44*u}z`,c(1));
   case 'blocchi':return [[0,.2],[.2,.225],[.72,.8],[.86,1],[.8,.83]].map(([a,b],i)=>poly(`M${L*a} ${-H}H${L*b}V${H}H${L*a}z`,c(i))).join('');
   case 'sfuma':{const q=c.n;return `<linearGradient id="g${id}">${R(q+1,i=>`<stop offset="${i/q}" stop-color="${i?c(i-1):c.a}"/>`)}</linearGradient><rect y="${-H}" width="${L}" height="${2*H}" fill="url(#g${id})"/>`}
   case 'chev':{const q=Math.max(4,Math.min(16,n));return R(q,i=>q>9&&i>q*.35&&i<q*.62?'':`<path d="M${L*(i+.1)/q} ${-H}l${H*.8} ${H}l${-H*.8} ${H}" fill="none" stroke="${c(i)}" stroke-width="${(i%4?13:24)*u}"/>`)}
   case 'punti':{const s=30*u,cx=Math.ceil(L/s);return R(cx*6,i=>{const x=(i%cx)*s,r=Math.floor(i/cx),y=-H+(r+.5)*s;return `<circle cx="${(x+(r%2?s/2:0)).toFixed(1)}" cy="${y.toFixed(1)}" r="${((3+9*Math.abs(Math.cos(x/L*3.1)))*u).toFixed(1)}" fill="${c(i%7?0:1+i%3)}"/>`})}
   case 'topo':return R(4,j=>R(6,i=>`<ellipse cx="${L*[.13,.38,.7,.93][j]}" cy="${[-18,22,-10,16][j]*u}" rx="${(28+i*42)*Math.min(u,1.6)}" ry="${(10+i*17)*u}" fill="none" stroke="${c(i%3===2?1:j>1&&c.n>2?2:0)}" stroke-width="${3.5*u}"/>`));
   case 'legno':return `<rect y="${-H}" width="${L}" height="${2*H}" fill="#c99a63"/>`+R(17,i=>`<path d="M0 ${(-88+i*11)*u}q${L*.25} ${(i%2?10:-8)*u} ${L*.5} 0t${L*.5} ${(i%3?3:-3)*u}" fill="none" stroke="#9a6a38" stroke-width="${(1+i%3)*u}" opacity=".7"/>`)+poly(`M0 ${-H}H${L*.09}V${H}H0z`,c(0))+poly(`M${L*.9} ${-H}H${L}V${H}H${L*.9}z`,c(1));
   case 'raggi':return R(14,i=>{const a=i*.449,r=L+H;return poly(`M${L*.56} 0L${L*.56+r*Math.cos(a)} ${r*Math.sin(a)*.6}L${L*.56+r*Math.cos(a+.18)} ${r*Math.sin(a+.18)*.6}z`,c(i))});
   case 'camo':return R(n*7,i=>{const x=h(i)*L,y=(h(i+99)*2-1)*H,a=(24+h(i+7)*34)*u,b=a*.55;return `<path d="M${(x-a).toFixed(0)} ${y.toFixed(0)}q${a*.3} ${-b*1.5} ${a} ${-b}t${a} ${b*.7}q${-a*.2} ${b*1.4} ${-a*.9} ${b}t${-a*1.1} ${-b*.7}z" fill="${c(i)}"/>`});
   case 'scacchi':{const s=H/3,q=Math.ceil(L/s);return R(q*6,i=>{const x=i%q,y=Math.floor(i/q);return (x+y)%2||(q>14&&x>q*.3&&x<q*.7)?'':`<rect x="${(x*s).toFixed(1)}" y="${(-H+y*s).toFixed(1)}" width="${s.toFixed(1)}" height="${s.toFixed(1)}" fill="${c(x)}"/>`})}
   case 'fiamme':return [1,.72,.42].map((z,j)=>poly(`M0 ${-H}${R(5,i=>{const y=-H+i*2*H/5,d=2*H/5;return `Q${L*.32*z} ${y+d*.1} ${L*(.62+.2*h(i+3))*z} ${y+d*.45}Q${L*.3*z} ${y+d*.55} ${L*.14*z} ${y+d}`})}L0 ${H}z`,c(j))).join('');
   case 'esa':{const r=26*u,w=r*1.5,q=Math.ceil(L/w)+1;return R(q*6,i=>{const x=(i%q)*w,y=-H+Math.floor(i/q)*r*1.74+(i%q%2?r*.87:0),f=h(i);return f<.38?'':`<path d="M${(x+r*.92).toFixed(1)} ${y.toFixed(1)}l${-r*.46} ${r*.8}h${-r*.92}l${-r*.46} ${-r*.8}l${r*.46} ${-r*.8}h${r*.92}z" ${f>.62?`fill="${c(i)}"`:`fill="none" stroke="${c(i)}" stroke-width="${2.5*u}"`}/>`})}
   case 'bande':return [[.06,.05],[.13,.02],[.45,.03],[.5,.09],[.61,.03],[.86,.02],[.9,.06]].map(([a,b],i)=>poly(`M${L*a} ${-H}h${L*b}v${2*H}h${-L*b}z`,c(i))).join('');
   case 'righe':return R(13,i=>`<path d="M0 ${(-84+i*14)*u}H${L}" stroke="${c(i)}" stroke-width="${(i%3?3:7)*u}"/>`);
   case 'tri':{const s=H*.66,q=Math.ceil(L/s)*2+1;return R(q*3,i=>{const x=(i%q)*s/2,r=Math.floor(i/q),y=-H+r*s,up=(i%q+r)%2;return h(i)<.3?'':poly(up?`M${x-s/2} ${y+s}h${s}l${-s/2} ${-s}z`:`M${x-s/2} ${y}h${s}l${-s/2} ${s}z`,c(Math.floor(h(i+5)*9)))})}
   case 'neve':return R(n*3.2,i=>`<path d="${STAMP.fiocco}" fill="${c(i)}" transform="translate(${(h(i)*L).toFixed(0)} ${((h(i+50)*1.8-.9)*H).toFixed(0)}) scale(${((.16+h(i+9)*.42)*u).toFixed(2)}) rotate(${(h(i+3)*60).toFixed(0)})"/>`);
   case 'pixel':{const s=H/5,q=Math.ceil(L/s);return R(q*10,i=>{const x=i%q,y=Math.floor(i/q),e=Math.abs(x/q-.5)*2;return h(i)<e*.95-.1?`<rect x="${(x*s).toFixed(1)}" y="${(-H+y*s).toFixed(1)}" width="${(s+.4).toFixed(1)}" height="${(s+.4).toFixed(1)}" fill="${c(Math.floor(h(i+31)*9))}"/>`:''})}
   case 'mosaico':return R(n*1.6,i=>{const x=i*L/(n*1.6),w=L/(n*1.6),y=(h(i)-.5)*H,z=(h(i+1)-.5)*H,g=`stroke="${c.a}" stroke-width="${4*u}"`;return `<path d="M${x} ${-H}h${w}V${z}L${x} ${y}z" fill="${c(i)}" ${g}/><path d="M${x} ${y}L${x+w} ${z}V${H}H${x}z" fill="${c(i+1+(i%2))}" ${g}/>`});
   case 'spruzzi':return R(n*16,i=>{const j=i%5,x=L*[.1,.3,.55,.78,.95][j]+(h(i)-.5)*H*2.6*h(i+2),y=(h(i+40)*2-1)*H;return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2+Math.pow(h(i+8),4)*30*u).toFixed(1)}" fill="${c(j)}"/>`});
   case 'rombi':{const w=H*1.1,q=Math.ceil(L/w)+1;return R(q*3,i=>{const x=(i%q)*w,y=-H+Math.floor(i/q)*H;return `<path d="M${x} ${y-H*.42}l${w*.42} ${H*.42}l${-w*.42} ${H*.42}l${-w*.42} ${-H*.42}z" fill="${c(i)}"/>`})}
   case 'rete':return `<pattern id="n${id}" width="${16*u}" height="${16*u}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${8*u}" height="${8*u}" fill="${c(0)}"/><rect x="${8*u}" y="${8*u}" width="${8*u}" height="${8*u}" fill="${c(1)}"/></pattern><rect y="${-H}" width="${L}" height="${2*H}" fill="url(#n${id})"/>`;
  }return '';
}
const STAMP={stella:'M0-50 14-16 50-15 21 7 31 42 0 21-31 42-21 7-50-15-14-16Z',saetta:'M10-50-30 8-4 8-12 50 30-12 4-12Z',vetta:'M-50 38-12-38 4-10 14-26 50 38ZM-12-38-24-14-14-18-8-8 2-14Z',fiocco:'M-4-50h8v32l22-22 6 6-28 28v2h2l28-28 6 6-22 22h32v8h-32l22 22-6 6-28-28h-2v2l28 28-6 6-22-22v32h-8v-32l-22 22-6-6 28-28v-2h-2l-28 28-6-6 22-22h-32v-8h32l-22-22 6-6 28 28h2v-2l-28-28 6-6 22 22Z',fiamma:'M0-50C10-24 34-14 30 16 28 38 12 50 0 50-18 50-32 36-30 14-28 0-18-6-16-22-8-14-6-6-4 0 4-14 4-32 0-50Z',goccia:'M0-50C22-14 32 0 32 18A32 32 0 0 1-32 18C-32 0-22-14 0-50Z',cerchio:'M0-46A46 46 0 1 1 0 46 46 46 0 1 1 0-46M0-26A26 26 0 1 0 0 26 26 26 0 1 0 0-26',rombo:'M0-50 28 0 0 50-28 0Z',cuore:'M0 44C-58 4-46-40-20-40-8-40 0-30 0-22 0-30 8-40 20-40 46-40 58 4 0 44Z'};
const ZONE={tutto:'Ovunque',av:'Davanti',ce:'Centro',di:'Dietro',es:'Alle estremità'};
const cols=g=>{const l=[g.c2,g.c3,...(g.x||[])].map(esc),f=i=>l[((i%l.length)+l.length)%l.length];f.n=l.length;f.a=esc(g.c1);return f};
const mark=(t,L)=>t.k==='s'?`<path d="${STAMP[t.s]||STAMP.stella}" fill="${esc(t.c)}" fill-rule="evenodd" transform="translate(${t.x/1000*L} ${t.y}) scale(${t.z/50}) rotate(${t.r===undefined?-90:t.r})"/>`
  :`<polyline points="${t.p.map((v,i)=>i%2?v:(v/1000*L).toFixed(1)).join(' ')}" fill="none" stroke="${esc(t.c)}" stroke-width="${t.w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Spazio di disegno di un prodotto: x da 0 a L, y da −H a H; fs corpo base dei testi, mw larghezza massima */
function space(m){
  const k=kind(m);if(k==='boot')return {k,L:600,H:320,fs:58,mw:190,mn:88,lz:.62,up:0};
  if(k==='pole'){const L=refLen(m)*10;return {k,L,H:m.dia*KP/2,fs:m.dia*KP*.62,mw:L*.24,mn:L*.24,lz:m.dia*KP/125,up:-90}}
  const d=dims(m,refLen(m));return {k,L:d.L*10,H:Math.max(d.tip,d.tail)*KW/2+2,fs:Math.min(d.waist*KW*.6,96),mw:d.L*10*.2,mn:d.L*10*.2,lz:d.waist*KW/150,up:-90,d};
}
/* Verso delle scritte: 0 segue la lunghezza, -90 è di traverso. b = marchio, m = modello; 'ver' è il vecchio comando unico */
const rotG=(g,q)=>{const v=g[q+'r'];return v===undefined?(g.mode==='ver'?-90:0):+v};
/* Spazio per una scritta di traverso nel punto x (0 punta, 1 coda), tolto lo spostamento di lato */
function acrossW(S,x,y){
  let w=2*S.H;if(S.d){const {tip,waist,tail}=S.d,e=x<.56?tip:tail,f=Math.min(1,Math.abs(x-.56)/.42);w=(waist+(e-waist)*f*f)*KW}
  return Math.max(12,w*.84-2*Math.abs(y)*S.H);
}
/* Un nome lungo di traverso va a capo fra le parole, scegliendo la divisione che resta più grande */
function wrapT(t,w,max){
  const p=t.split(/\s+/).filter(Boolean),n=p.length;let best={l:[t],fs:Math.min(max,w/t.length)};
  for(let k=1;k<1<<Math.min(n-1,4);k++){const l=[p[0]];for(let i=1;i<n;i++)if(k>>(i-1)&1)l.push(p[i]);else l[l.length-1]+=' '+p[i];if(l.length>3)continue;const fs=Math.min(max,w/Math.max(...l.map(q=>q.length)));if(fs>best.fs*1.08)best={l,fs}}
  return best;
}
/* Il cuore comune: tutto ciò che si stampa sulla superficie */
function art(m,S,id,o={}){
  let g=m.gfx;if(o.inv)g={...g,c1:g.c2,c2:g.c1,to:'',txt:g.txt.toLowerCase()===g.c2.toLowerCase()?g.c1:g.txt,lc:g.lc.toLowerCase()===g.c2.toLowerCase()?g.c1:g.lc,cu:g.cu===g.c1?g.c2:g.cu};
  const {L,H}=S,c=cols(g),F=fontOf(g.f),lay=(k,sc,rot,op,z,i)=>{if(!k||k==='tinta')return '';
    const zs={av:[[0,.34]],ce:[[.33,.34]],di:[[.66,.34]],es:[[0,.22],[.78,.22]]}[z],q=`${id}z${i}`,t=`translate(${L/2} 0) rotate(${rot}) scale(${sc/100*(g.fl?-1:1)} ${sc/100}) translate(${-L/2} 0)`;
    return `${zs?`<clipPath id="${q}">${zs.map(([a,b])=>`<rect x="${L*a}" y="${-H}" width="${L*b}" height="${2*H}"/>`).join('')}</clipPath>`:''}<g ${zs?`clip-path="url(#${q})"`:''} opacity="${op/100}"><g transform="${t}">${pattern(k,L,H,i?Object.assign(j=>c(j+1),{n:c.n,a:c.a}):c,id+i)}</g></g>`};
  const co=(G&&!o.co?G.co.name:o.co||'').toUpperCase(),nm=m.name.toUpperCase(),tc=esc(g.txt),out=esc(g.to||g.c1);
  const text=(t,x,y,z,key)=>{if(!t)return '';const R0=rotG(g,key?'b':'m');if(R0&&S.k==='ski'&&!(key&&g.mode==='rip')){const w=acrossW(S,x/100,y/100),b=wrapT(t,w/F[2],S.fs*z/100);if(b.l.length>1)return b.l.map((q,i)=>`<text x="0" y="${b.fs*.35}" text-anchor="middle" font-size="${b.fs.toFixed(1)}" stroke-width="${(b.fs*.16).toFixed(1)}" transform="translate(${(x/100*L+(i-(b.l.length-1)/2)*b.fs*1.05).toFixed(1)} ${y/100*H}) rotate(-90)">${esc(q)}</text>`).join('')}
    const R=rotG(g,key?'b':'m'),fs0=S.fs*z/100,fs=Math.min(fs0,(R&&S.k!=='boot'?acrossW(S,x/100,y/100):(key?S.mw:S.mn)*Math.max(1,z/100))/(t.length*F[2]+.01)),at=(X,Y,r)=>`<text x="0" y="${fs*.35}" text-anchor="middle" font-size="${fs.toFixed(1)}" stroke-width="${(fs*.16).toFixed(1)}" transform="translate(${X} ${Y})${r?` rotate(${r})`:''}">${esc(t)}</text>`,Y=y/100*H;
    if(key&&g.mode==='rip'){const w=R?fs*1.7:t.length*F[2]*fs+fs*1.2,n=Math.min(R?60:40,Math.ceil(L/w)+1);return Array.from({length:n},(_,i)=>at(w*(i+.3),Y,R)).join('')}
    return at(x/100*L,Y,R)};
  const lk=g.lk||(G&&!o.logo?G.co.logo:o.logo),lc=esc(g.lc||g.txt),bad={cer:'<circle r="62"/>',scu:'<path d="M-56-60H56V8Q50 50 0 72Q-50 50-56 8z"/>',qua:'<rect x="-60" y="-56" width="120" height="112" rx="14"/>'}[g.lb];
  const im=lk==='img'&&g.img,lo=g.lk==='no'?'':Array.from({length:g.ln||1},(_,i)=>`<g transform="translate(${((g.lx+i*(S.k==='boot'?20:(g.lz/100)*13))/100*L).toFixed(1)} ${g.ly/100*H}) scale(${(S.lz*g.lz/100).toFixed(3)}) rotate(${g.lr})">${bad?`<g fill="${lc}">${bad}</g><g transform="scale(.74)">`:''}${im?`<image href="${esc(g.img)}" x="-60" y="-60" width="120" height="120"/>`:logo(lk==='img'?'m':lk,bad?esc(g.c1):lc,co,g.f)}${bad?'</g>':''}</g>`).join('');
  return `<rect y="${-H}" width="${L}" height="${2*H}" fill="${esc(g.c1)}"/>${o.under||''}${lay(g.pat,g.ps,g.pr,g.po,g.pz,0)}${lay(g.p2,g.ps,g.pr,g.o2,g.z2,1)}${(g.st||[]).map(t=>mark(t,L)).join('')}
  ${o.text===0?'':`<g font-family="'${F[0]}','Barlow Condensed',sans-serif" ${F[1]} fill="${tc}" stroke="${out}" stroke-linejoin="round" paint-order="stroke">${g.sb?text(co,g.bx,g.by,g.bs,1):''}${g.sm?text(nm,g.mx,g.my,g.mz):''}</g>${lo}`}`;
}
const sheen=(g,L,H)=>g.fin==='opaca'?'':`<path d="M0 ${-H}H${L}V${-H*.35}Q${L/2} ${-H*.1} 0 ${-H*.45}z" fill="#fff" opacity="${g.fin==='tex'?.08:.17}"/>`;

/* Ammortizzatore a vista davanti all'attacco: segue larghezza e lunghezza dello sci */
const MODS={rvs:[.205,4,'#f1f3f4'],rvc:[.24,3,'#3d444a']};
/* Colore dell'ammortizzatore a vista: modulo, armatura o pistone. null se il sistema è dentro lo sci */
const cmOf=s=>s.damp in MODS?MODS[s.damp][2]:s.damp==='act'?'#d23b7a':s.damp==='arm'?'#4a525a':s.plate==='pis'?'#c9ced3':null;
/* Armatura in carbonio: sporge davanti e dietro la piastra */
function armG(s,L,w,x){
  const c=esc(s.gfx.cm||cmOf(s)),o=Math.max(16,Math.min(52,(L-1400)*.2)),a=x-300-o,b=x+260+o,h=w*.4,q=w*.2;
  return `<g><path d="M${a} ${-q}Q${a+4} ${-h} ${a+52} ${-h}H${b-52}Q${b-4} ${-h} ${b} ${-q}V${q}Q${b-4} ${h} ${b-52} ${h}H${a+52}Q${a+4} ${h} ${a} ${q}z" fill="${c}" stroke="#000" stroke-opacity=".45" stroke-width="3"/>${(o>40?[a+14,a+27,a+40,b-46,b-33,b-20]:[]).map(X=>`<path d="M${X} ${-q}l9 ${q}l-9 ${q}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3"/>`).join('')}</g>`;
}
/* Pistone idraulico fra puntale e talloniera */
function pisG(s,w,x){
  const c=esc(s.gfx.cm||'#c9ced3'),h=Math.min(w*.15,24);
  return `<g stroke="#000" stroke-opacity=".5" stroke-width="2.5"><rect x="${x-142}" y="${-h*.38}" width="110" height="${h*.76}" fill="#eef1f3"/><rect x="${x-44}" y="${-h}" width="132" height="${2*h}" rx="8" fill="${c}"/><rect x="${x-150}" y="${-h*.8}" width="20" height="${h*1.6}" rx="4" fill="#17191b"/><path d="M${x-30} ${-h*.45}h104" stroke="#fff" stroke-opacity=".55" stroke-width="4"/></g>`;
}
function dampG(s,L,w,x){
  const g=s.gfx,q=MODS[s.damp],e=x-292;
  if(s.damp==='act'){const r=w*.3,X=e-r-26;return `<g><circle cx="${X}" r="${r}" fill="#17191b" stroke="#fff" stroke-opacity=".35" stroke-width="3"/><circle cx="${X}" r="${r*.68}" fill="${esc(g.cm||'#d23b7a')}"/><path d="M${X} ${-r*.68}A${r*.68} ${r*.68} 0 0 1 ${X} ${r*.68}z" fill="#000" opacity=".28"/><circle cx="${X}" r="${r*.16}" fill="#17191b"/></g>`}
  if(!q)return '';
  const a=Math.min(L*q[0],e-210),h=w*.25,h2=w*.31,b=e-14,p=b-a-34,st=p/q[1];
  return `<g><path d="M${a+10} ${-h}L${e} ${-h2}V${h2}L${a+10} ${h}Q${a} ${h} ${a} ${h-10}V${10-h}Q${a} ${-h} ${a+10} ${-h}z" fill="#17191b" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>${Array.from({length:q[1]},(_,i)=>{const X=a+24+i*st,W=st-9,H=w*.165;return `<rect x="${X.toFixed(1)}" y="${-H}" width="${W.toFixed(1)}" height="${2*H}" rx="7" fill="${esc(g.cm||q[2])}"/><path d="M${(X+8).toFixed(1)} ${-H*.45}h${(W-16).toFixed(1)}M${(X+8).toFixed(1)} 0h${(W-16).toFixed(1)}M${(X+8).toFixed(1)} ${H*.45}h${(W-16).toFixed(1)}" stroke="#000" stroke-opacity=".2" stroke-width="2.5"/>`}).join('')}</g>`;
}
/* ---- Sci: punta a sinistra ---- */
function skiG(s,o={}){
  const S=space(s),d=o.d||S.d,L=d.L*10,id='k'+(++uid),g=s.gfx,p=outline(d,s),b=P('bind',s.bind),pl=P('plate',s.plate),x=L*.565,w=d.waist*KW,ct=esc(g.ct);
  if(o.d){S.L=L;S.d=d}
  return `<g><clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${esc(g.cs)}" stroke="${esc(g.cs)}" stroke-width="${(o.sw||3)+5}"/>
  <g clip-path="url(#${id})">${art(s,S,id,o)}${sheen(g,L,S.H)}</g>
  <path d="${p}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="${o.sw||3}"/>${s.damp in MODS||s.damp==='act'?dampG(s,L,w,x):s.damp==='arm'?armG(s,L,w,x):''}
  ${o.bind===0?'':`${pl.h?`<rect x="${x-300}" y="${-w*.34}" width="560" height="${w*.68}" rx="9" fill="#2b2f33"/><path d="M${x-285} ${-w*.2}h530" stroke="#fff" stroke-opacity=".25" stroke-width="4"/>${s.plate==='pis'?pisG(s,w,x):''}`:''}
  ${b.h?`<g fill="${ct}" stroke="#fff" stroke-opacity=".4" stroke-width="3"><path d="M${x-255} -42h70l28 18v48l-28 18h-70q-24-42 0-84z"/><path d="M${x+130} -44h64l64 24v40l-64 24h-64z"/></g><rect x="${x-238}" y="-12" width="38" height="24" fill="${esc(g.c2)}"/><rect x="${x+190}" y="-11" width="46" height="22" fill="${esc(g.c2)}"/>`:''}`}</g>`;
}
/* Scala fissa: uno sci più corto si vede più corto */
const boxL=m=>{const k=kind(m);return k==='pole'?(m.seg==='pjr'||m.seg==='pfs'?1250:1560):m.seg==='jr'?1560:m.seg==='sp'||m.seg==='gs'?2230:2000};
const nf1=v=>(+v).toLocaleString('it-IT',{maximumFractionDigits:1});
/* Sagoma tecnica: larghezze ×4, tratteggio = misure tipiche della categoria */
function shapeSvg(s){
  const d=dims(s,refLen(s)),L=d.L*10,K=3.5,W=Math.max(boxL(s),L+20),h=Math.max(d.tip,d.tail,PRE[s.seg].tip)*K,y=h/2+66,[xt,xw,xe]=shapeX(L,s),b={...s,...PRE[s.seg],lens:{[d.L]:0},shape:s.shape,tail_:s.tail_},f=W/900;
  const q=(x,v,n)=>`<path d="M${x} ${-v*K/2}V${v*K/2}" stroke="var(--ink)" stroke-width="${2*f}" stroke-dasharray="${7*f} ${5*f}"/><text x="${Math.min(L-60*f,Math.max(60*f,x))}" y="${-h/2-16*f}" text-anchor="middle" font-size="${21*f}" font-weight="700" fill="var(--ink)">${n} ${nf1(v)}</text>`;
  return `<svg class="shape" viewBox="-20 ${-h/2-44*f} ${W+40} ${h+62*f}" role="img" aria-label="Sagoma: punta ${nf1(d.tip)}, centro ${nf1(d.waist)}, coda ${nf1(d.tail)} millimetri"><path d="${outline(d,s,K)}" fill="color-mix(in srgb,var(--b) 30%,var(--bg))" stroke="var(--b)" stroke-width="${3*f}"/><path d="${outline(dims(b,d.L),b,K)}" fill="none" stroke="var(--mut)" stroke-width="${2*f}" stroke-dasharray="${9*f} ${7*f}"/>${q(xt,d.tip,'Punta')}${q(xw,d.waist,'Centro')}${q(xe,d.tail,'Coda')}</svg>`;
}
/* Tutte le lunghezze in commercio, alla stessa scala */
function sizesSvg(s){
  const l=lensOf(s),k=kind(s),W=boxL(s)+230;
  if(k==='pole')return `<svg viewBox="0 0 ${W} ${l.length*46+6}" role="img" aria-label="Lunghezze in scala">${l.map((x,i)=>`<g transform="translate(0 ${i*46+24})"><rect y="-7" width="${x*10}" height="14" rx="7" fill="var(--b)"/><rect y="-13" width="120" height="26" rx="10" fill="var(--ink)"/><text x="${x*10+24}" y="13" font-size="38" font-weight="700" fill="var(--ink)">${x} cm</text></g>`).join('')}</svg>`;
  let y=6;return `<svg viewBox="-10 0 ${W} ${l.reduce((a,x)=>{const d=dims(s,x);return a+Math.max(d.tip,d.tail)*1.3+16},14)}" role="img" aria-label="Lunghezze in scala">${l.map(x=>{const d=dims(s,x),h=Math.max(d.tip,d.tail)*1.3,o=`<g transform="translate(0 ${y+h/2})"><path d="${outline(d,s,1.3)}" fill="${esc(s.gfx.c1)}" stroke="var(--ink)" stroke-width="3"/><text x="${x*10+22}" y="14" font-size="42" font-weight="700" fill="var(--ink)">${x} cm</text></g>`;y+=h+16;return o}).join('')}</svg>`;
}
/* Soletta vista da sotto */
function baseSvg(s){const S=space(s),d=S.d,L=S.L,p=outline(d,s),id='b'+(++uid),h=Math.max(d.tip,d.tail)*KW+14,g=s.gfx,F=fontOf(g.f),co=(G?G.co.name:'').toUpperCase(),fs=Math.min(d.waist*KW*.8,L*.62/(co.length*F[2]+.1));
  return `<svg viewBox="-10 ${-h/2} ${boxL(s)+20} ${h}" role="img" aria-label="Soletta"><clipPath id="${id}"><path d="${p}"/></clipPath><path d="${p}" fill="${esc(g.cb)}"/><g clip-path="url(#${id})"><path d="M${L*.12} 0H${L}" stroke="#000" stroke-opacity=".35" stroke-width="12"/><text x="${L*.52}" y="${fs*.35}" text-anchor="middle" font-family="'${F[0]}',sans-serif" ${F[1]} font-size="${fs}" fill="${esc(g.c2)}" stroke="${esc(g.cb)}" stroke-width="${fs*.1}" paint-order="stroke">${esc(co)}</text></g><path d="${p}" fill="none" stroke="#9aa4ab" stroke-width="7"/></svg>`}
/* Profilo laterale, altezza esagerata per leggere ponte e rocker */
function sideSvg(s){
  const L=1000,pr={cam:[.06,15,.03],tip:[.13,14,.03],rcr:[.2,10,.13],full:[.3,3,.24]}[s.prof],tw=s.tail_==='twin',b=[],t=[];
  for(let i=0;i<=80;i++){const x=i/80,a=pr[0],c=1-pr[2];let y=0;
    if(x<a)y=62*Math.pow((a-x)/a,2.2);else if(x>c)y=(tw?48:s.tail_==='semi'?22:8)*Math.pow((x-c)/pr[2],2);else{const k=(x-a)/(c-a);y=pr[1]*Math.pow(Math.sin(Math.PI*k),2)}
    const th=4+13*Math.pow(Math.sin(Math.PI*clamp(x,0,1)),.8);b.push([x*L,-y]);t.push([x*L,-y-th])}
  const t0a=t.map(p=>p[1]),t0=f=>+t0a[Math.round(f*80)].toFixed(1),mid=t[45][1],pl=P('plate',s.plate).h,bd=P('bind',s.bind).h;
  return `<svg viewBox="-6 -92 1012 104" role="img" aria-label="Vista laterale: ${esc(P('prof',s.prof).n)}"><path d="M-6 1H1006V12H-6z" fill="var(--snow)"/><path d="M${b.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}L${t.reverse().map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}Z" fill="${esc(s.gfx.cs)}" stroke="var(--ink)" stroke-width="1.5"/>
  ${s.damp in MODS?`<path d="M${MODS[s.damp][0]*1000} ${t0(MODS[s.damp][0])}L395 ${t0(.395)}" stroke="#17191b" stroke-width="6" stroke-linecap="round"/><path d="M${MODS[s.damp][0]*1000+8} ${t0(MODS[s.damp][0])-3}L390 ${t0(.39)-3}" stroke="${esc(s.gfx.cm||MODS[s.damp][2])}" stroke-width="3" stroke-dasharray="${s.damp==='rvs'?'38 6':'44 6'}"/>`:s.damp==='act'?`<rect x="345" y="${t0(.365)-7}" width="42" height="8" rx="3" fill="${esc(s.gfx.cm||'#d23b7a')}" stroke="var(--ink)"/>`:s.damp==='arm'?`<path d="M372 ${t0(.3725)-2}L410 ${mid-2}H735L772 ${t0(.7725)-2}" fill="none" stroke="${esc(s.gfx.cm||cmOf(s))}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:s.damp==='emc'?[.3,.8].map(f=>`<rect x="${f*1000-22}" y="${t0(f)+3}" width="44" height="5" rx="1.5" fill="#e0a23c" stroke="var(--ink)" stroke-width=".8"/>`).join(''):''}${pl?`<rect x="410" y="${mid-pl-1}" width="320" height="${pl}" rx="2" fill="#6d757c" stroke="var(--ink)"/>${s.plate==='pis'?`<path d="M492 ${mid-pl/2-1}H560" stroke="#eef1f3" stroke-width="3"/><rect x="550" y="${mid-pl/2-5}" width="70" height="8" rx="3" fill="${esc(s.gfx.cm||'#c9ced3')}" stroke="var(--ink)" stroke-width=".8"/>`:''}`:''}${bd?`<g fill="var(--ink)" transform="translate(0 ${mid-pl})"><path d="M425 0v-22q22-14 42 0v22z"/><path d="M640 0v-${14+bd}h26l28 ${8+bd/2}v${6+bd/2}z"/></g>`:''}</svg>`;
}
/* Sezione al centro dello sci */
function crossSvg(s){
  const w=210,cap=s.build==='cap',semi=s.build==='semi',x0=58,core={pu:'#e9dfa8',pop:'#ecd6a8',mix:'#ddb980',ash:'#cfa56b',bam:'#d9c26a',pau:'#f0e2c4',hyb:'#e6d9b0'}[s.core],met=/t1|t2|ts|tc/.test(s.lam),cf=/cf|tc/.test(s.lam),lay=[];let y=16;
  const add=(h,f,n,o='')=>{lay.push({y,h,f,n,o});y+=h+1.5},D=s.damp,DN=P('damp',D).s||P('damp',D).n,own=['arm','noi','emc','asd','pcs','dc','dmd'].includes(D);
  if(D==='arm')add(5,esc(s.gfx.cm||cmOf(s)),DN);add(6,esc(s.gfx.c1),'Topsheet');if(D==='noi')add(5,'#8fa7b8',DN);if(D==='emc')add(5,'#e0a23c',DN,'gap');if(cf)add(4,'#23272b','Carbonio');if(met)add(5,'#b9c3cc',D==='pcs'?'Titanal e sughero':'Titanal',D==='pcs'?'cork':'');else if(D==='pcs')add(5,'#c58f5a',DN,'gap');if(D==='asd')add(5,'#3c4248',DN);add(5,'#d8e6de','Fibra di vetro');const cn='Anima: '+P('core',s.core).n.toLowerCase();if(D==='dc'){add(23,core,cn);add(5,'#3c4248',DN);add(23,core,'')}else add(52,core,cn);if(s.lam==='t2')add(5,'#b9c3cc','Titanal');add(5,'#d8e6de','Fibra di vetro');if(D==='dmd')add(5,'#23272b',DN,'side');else if(D!=='no'&&!own)add(5,D==='act'?'#d23b7a':'#3c4248',DN);
  const yb=y;add(9,esc(s.gfx.cb),'Soletta');
  const inset=l=>l.y<yb&&(cap||(semi&&l.y<40))?Math.max(0,26*(1-(l.y-16)/80)):0;
  return `<svg viewBox="0 0 470 150" role="img" aria-label="Sezione dello sci">${lay.map((l,i)=>{const a=inset(l),z=l.n==='Soletta'?14:cap?3:12;const X=x0+a+z,W=w-2*a-2*z,bk=(n,f,k)=>Array.from({length:n},(_,i)=>`<rect x="${(X+W*(i+.5)/n-W*k/n/2).toFixed(1)}" y="${l.y}" width="${(W*k/n).toFixed(1)}" height="${l.h}" fill="${f}"/>`).join('');if(l.o==='gap')return bk(4,l.f,.6);if(l.o==='side')return `<rect x="${X}" y="${l.y}" width="${W}" height="${l.h}" fill="#d8e6de"/>`+[X,X+W-42].map(q=>`<rect x="${q}" y="${l.y}" width="42" height="${l.h}" fill="${l.f}"/><rect x="${q}" y="${l.y+1.7}" width="42" height="1.6" fill="#8f98a0"/>`).join('');return `<path d="M${x0+a+z} ${l.y}H${x0+w-a-z}l${a?3:0} ${l.h}H${x0+a+z-(a?3:0)}z" fill="${l.f}"/>`+(l.o==='cork'?bk(5,'#c58f5a',.4):'')+(l.f===core?Array.from({length:9},(_,k)=>`<path d="M${x0+25+k*20} ${l.y}v${l.h}" stroke="#000" stroke-opacity=".16"/>`).join(''):'')}).join('')}
  ${cap?`<path d="M${x0} ${yb}Q${x0+6} 16 ${x0+34} 14H${x0+w-34}Q${x0+w-6} 16 ${x0+w} ${yb}" fill="none" stroke="${esc(s.gfx.c1)}" stroke-width="5"/>`:`<path d="M${x0+(semi?14:0)} ${semi?44:24}L${x0} ${yb-1}h11V${semi?44:24}zM${x0+w-(semi?14:0)} ${semi?44:24}L${x0+w} ${yb-1}h-11V${semi?44:24}z" fill="${esc(s.gfx.cs)}"/>`}
  <path d="M${x0} ${yb}h20v4h-7v5h-13zM${x0+w} ${yb}h-20v4h7v5h13z" fill="#8a949c" stroke="var(--ink)"/>
  <g font-size="13" fill="var(--ink)">${(()=>{let ly=8;return lay.map(l=>{if(!l.n)return '';ly=Math.max(ly+14,l.y+l.h/2+4);if(l.n.startsWith('Anima'))ly=Math.max(ly,50);return `<path d="M${x0+w-20} ${l.y+l.h/2}L${x0+w+28} ${ly-4}" stroke="var(--ink)" stroke-opacity=".35"/><text x="${x0+w+33}" y="${ly}">${esc(l.n)}</text>`}).join('')})()}<text x="0" y="${yb+8}">Lamina</text></g></svg>`;
}

/* ---- Scarpone: vista laterale, punta a sinistra, 600 × 640 ---- */
const bsl=mp=>Math.round(246+(mp-19.5)*8.4+(mp>=22?0:-4));
function bootShape(m){
  const t=m.b_con==='tour',f=clamp((m.flex-100)/50,-1.2,1),race=/wc/.test(m.b_sol)||SEG[m.seg].race,jr=m.seg==='bkd',top=(jr?-150:t?-205:-232)-f*22,fr=clamp((m.last-99)*1.8,-13,11),a=-(m.lean-13)*1.8,sp=f*7+(race?4:0);
  /* più la pianta è larga, più la punta è alta e piena */
  const shell=`M440 262L${452+sp} 205Q${456+sp} 140 432 92L414 40Q360 22 296 44L262 96Q226 142 168 ${166-fr}Q96 ${180-fr*1.5} 62 ${206-fr*1.6}Q42 ${222-fr} 48 262Z`;
  const cuff=`M${446+sp} 128Q${466+sp} 40 ${460+sp} ${top+66}L${455+sp} ${top}Q372 ${top-14} 292 ${top+14}L270 ${top+120}Q256 6 262 76Q300 128 358 130Q408 152 ${446+sp} 128Z`;
  const tong=m.b_con==='cab'?`M288 ${top-6}L262 ${top+110}Q240 10 238 72Q214 118 150 ${152-fr}L120 ${170-fr}L176 ${178-fr}Q262 150 290 84L300 ${top+20}Z`:`M296 ${top-14}L272 ${top+70}L262 40L300 60L322 ${top}Z`;
  return {shell,cuff,tong,top,a,sp,fr};
}
function bootG(m,o={}){
  const S=space(m),g=m.gfx,B=bootShape(m),id='t'+(++uid),{L,H}=S,rot=`rotate(${B.a} 366 116)`,ck=esc(g.cs),lin=esc(g.ct),so=esc(g.cb),cl=P('b_clo',m.b_clo).v,cu=esc(g.cu||g.c1),line='stroke="#000" stroke-opacity=".55" stroke-width="4" stroke-linejoin="round"',race=m.b_clo==='kr';
  const dial=(x,y,r=25)=>`<g transform="translate(${x} ${y})"><circle r="${r+5}" fill="#0d0f10"/><circle r="${r}" fill="${ck}" stroke="#0d0f10" stroke-width="3" stroke-dasharray="5 4"/><circle r="${r*.45}" fill="#0d0f10" opacity=".55"/></g>`;
  const buck=(x,y,r,w=92)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w*.55}" y="-9" width="${w*.6}" height="18" rx="3" fill="#0d0f10" opacity=".85"/>${[0,1,2,3].map(i=>`<path d="M${-w*.5+i*11} -7v14" stroke="${ck}" stroke-width="3"/>`).join('')}<path d="M${-w*.12} -13h${w*(race?.42:.55)}q12 0 12 13t-12 13h${-w*(race?.42:.55)}z" fill="${ck}" ${line}/><circle cx="${w*.42}" cy="0" r="5" fill="#0d0f10"/></g>`;
  const cable=l=>`<path d="${l}" fill="none" stroke="#0d0f10" stroke-width="7"/><path d="${l}" fill="none" stroke="${ck}" stroke-width="3.5"/>`;
  const fr=B.fr,low=cl[0]==='B'?cable(`M262 150L232 118M262 150L206 138M262 150L176 158M262 150L150 ${166-fr}M262 150L272 92`)+dial(268,156):[[198,166-fr*.5,-26],[150,190-fr*.7,-17]].slice(0,Math.max(0,+cl[0])).map(([x,y,r])=>buck(x+30,y-2,r)).join('');
  const tp=B.top,up=cl[1]==='B'?cable(`M340 -52L276 -118M340 -52L268 -70M340 -52L264 -22M340 -52L264 24`)+dial(346,-52):[[306,tp+(m.b_str==='v50'?108:98),-6],[300,tp+196,-3]].slice(0,+cl[1]).map(([x,y,r])=>buck(x+20,Math.min(y,40),r,104)).join('');
  const sh=P('b_str',m.b_str),st={v35:32,v45:42,v50:50,boo:40}[m.b_str],hinge=m.b_can==='no'?`<circle cx="372" cy="104" r="11" fill="#0d0f10"/>`:`<circle cx="372" cy="104" r="16" fill="${ck}" ${line}/><path d="M364 104h16" stroke="#0d0f10" stroke-width="5"/>`+(m.b_can==='d'?`<circle cx="408" cy="98" r="9" fill="${ck}" ${line}/>`:'');
  const sole={alp:`M46 258H444V300H372V288H160V300H46z`,wc:`M46 256H446V302H372V288H160V302H46z`,gw:`M44 256H446Q448 296 420 302H374V288H168V302Q80 300 44 262z`,pin:`M44 256H446Q448 296 420 302H374V288H168V302Q80 300 44 262z`,vib:`M44 256H446Q450 294 424 304h-14v-9h-12v9h-20v-12H176l-4 12h-18v-9h-12v8l-20-1v-9l-12 6Q66 288 42 262z`}[m.b_sol];
  const walk=m.b_wlk==='no'?'':`<g transform="translate(${462+B.sp} 24)"><rect x="-9" y="-46" width="20" height="${m.b_wlk==='w70'?104:84}" rx="8" fill="${ck}" ${line}/><circle cx="1" cy="-28" r="5" fill="#0d0f10"/></g>`;
  const clip=`<clipPath id="${id}a"><path d="${B.shell}"/></clipPath><clipPath id="${id}b"><path d="${B.cuff}" transform="${rot}"/></clipPath>${m.b_con==='cab'?`<clipPath id="${id}c"><path d="${B.tong}" transform="${rot}"/></clipPath>`:''}`;
  const A=art(m,S,id,{...o,text:0}),T=o.text===0?'':art({...m,gfx:{...g,pat:'tinta',p2:'',st:[]}},S,id+'t',o).replace(/^<rect[^>]*\/>/,''),tg=esc(m.b_con==='cab'?g.c3:g.ct);
  return `<g>${clip}<g transform="${rot}"><path d="M300 ${tp+30}L292 ${tp-34}Q300 ${tp-52} 330 ${tp-46}L440 ${tp-56}Q466 ${tp-54} 464 ${tp-20}L456 ${tp+50}z" fill="${lin}" ${line}/><path d="M330 ${tp-44}l6 40M368 ${tp-48}l3 38M406 ${tp-52}l1 40" stroke="#fff" stroke-opacity=".22" stroke-width="5"/>${m.b_lin==='hot'?`<circle cx="420" cy="${tp-32}" r="9" fill="#ff5a36"/>`:''}${m.b_con!=='cab'?`<path d="${B.tong}" fill="${tg}" ${line}/>`:''}</g>
  <path d="${sole}" fill="${so}" ${line}/>${m.b_sol==='pin'||m.b_sol==='vib'?'<circle cx="72" cy="258" r="8" fill="#d9dfe3" stroke="#0d0f10" stroke-width="3"/>':''}${m.b_sol==='wc'?`<path d="M46 272H446" stroke="#d9dfe3" stroke-width="5"/>`:''}
  <path d="${B.shell}" fill="${esc(g.c1)}"/><g clip-path="url(#${id}a)">${A}<path d="M296 44Q330 100 440 96L460 240H440Q300 200 262 96z" fill="#000" opacity=".1"/>${g.fin==='opaca'?'':'<path d="M60 214Q180 176 262 108L250 92Q170 160 60 196z" fill="#fff" opacity=".22"/>'}</g><path d="${B.shell}" fill="none" ${line}/>
  ${m.b_con==='over'?`<path d="M262 96Q300 150 214 236" fill="none" stroke="#000" stroke-opacity=".4" stroke-width="4"/>`:''}
  <g clip-path="url(#${id}b)"><rect width="${L}" y="${-H}" height="${2*H}" fill="${cu}"/>${A.replace(/^<rect[^>]*\/>/,'').replaceAll(id+'0',id+'8').replaceAll(id+'1',id+'9')}${g.fin==='opaca'?'':`<path d="M${428} ${-H}L446 140H424L404 ${-H}z" fill="#fff" opacity=".18"/>`}</g>
  <g transform="${rot}"><path d="${B.cuff}" fill="none" ${line}/>${m.b_con==='rear'?`<path d="M400 ${tp}Q424 -20 416 130" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="5"/>${buck(424,tp+120,84,80)}`:''}</g>
  ${m.b_con==='cab'?`<g clip-path="url(#${id}c)"><rect width="${L}" y="${-H}" height="${2*H}" fill="${tg}"/><path d="M230 -200Q190 60 130 170" stroke="#fff" stroke-opacity=".2" stroke-width="22" fill="none"/></g><path d="${B.tong}" transform="${rot}" fill="none" ${line}/>`:''}
  ${T}<g transform="${rot}"><path d="M284 ${tp+26}L${458+B.sp} ${tp+8}V${tp+8+st}L276 ${tp+28+st}z" fill="${lin}" ${line}/>${m.b_str==='boo'?`<path d="M290 ${tp+36}L450 ${tp+20}M286 ${tp+54}L450 ${tp+38}" stroke="${ck}" stroke-width="4"/>`:`<rect x="316" y="${tp+18+st*.18}" width="54" height="${st*.6}" fill="${ck}" transform="rotate(-6 340 ${tp+30})"/>`}${up}${walk}</g>${low}${hinge}</g>`;
}
/* Pianta: larghezza (last) e lunghezza della suola */
function lastSvg(m){
  const mp=refLen(m),b=bsl(mp),K=1.25,w=(m.last+(mp-26.5)*2)*K,L=b*K,sm=SEG[m.seg].la,vs=vols(m).filter(v=>m.vol&&m.vol[v]!==m.last);
  const foot=(w,L)=>`M0 0C0 ${-w*.3} ${L*.1} ${-w*.52} ${L*.3} ${-w*.5}S${L*.62} ${-w*.3} ${L*.76} ${-w*.34}S${L} ${-w*.3} ${L} 0S${L*.9} ${w*.34} ${L*.76} ${w*.34}S${L*.5} ${w*.4} ${L*.3} ${w*.5}S0 ${w*.36} 0 0Z`;
  return `<svg viewBox="-12 -92 450 172" role="img" aria-label="Pianta da ${m.last} mm"><path d="${foot((sm+(mp-26.5)*2)*K,L)}" fill="none" stroke="var(--mut)" stroke-width="2" stroke-dasharray="7 6"/><path d="${foot(w,L)}" fill="color-mix(in srgb,var(--b) 30%,var(--bg))" stroke="var(--b)" stroke-width="3"/>${vs.map(v=>`<path d="${foot((m.vol[v]+(mp-26.5)*2)*K,L)}" fill="none" stroke="var(--b)" stroke-width="2"/>`).join('')}<path d="M${L*.3} ${-w/2}V${w/2}M0 0H${L}" stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${L*.3}" y="${-w/2-9}" text-anchor="middle" font-size="17" font-weight="700" fill="var(--ink)">${volOf(m.last)} ${nf1(m.last)} mm (MP 26.5)</text><text x="${L*.7}" y="-6" text-anchor="middle" font-size="15" fill="var(--ink)">Suola ${b} mm</text></svg>`;
}
/* Curva di flex: quanto si piega in base alla spinta */
function flexSvg(m){
  const pr=(m.b_con==='cab'?1.5:1.15)+(m.b_str==='boo'?.2:0),cv=f=>Array.from({length:21},(_,i)=>{const a=i/20;return `${(46+a*330).toFixed(0)} ${(138-clamp(Math.pow(a,pr)*f*.92,0,128)).toFixed(0)}`}).join('L'),l=flexOf(m).slice(0,5);
  return `<svg viewBox="0 0 450 172" role="img" aria-label="Curva di flex"><path d="M46 10V138H390" fill="none" stroke="var(--mut)" stroke-width="2"/>${l.map(f=>`<path d="M${cv(f)}" fill="none" stroke="var(--b)" stroke-width="${f===m.flex?5:2.5}" opacity="${f===m.flex?1:.5}"/>`).join('')}${l.map((f,i)=>{const y=138-clamp(f*.92,0,128);return `<text x="382" y="${y+5}" font-size="15" font-weight="700" fill="var(--ink)">${i%2&&l.length>4?'':f}</text>`}).join('')}<text x="46" y="162" font-size="15" fill="var(--ink)">Avanzamento del gambetto</text><text x="52" y="22" font-size="15" fill="var(--ink)">Spinta</text></svg>`;
}
/* Numero più grande, scarpone più grande */
const bootScale=m=>bsl(refLen(m))/bsl(26.5);

/* ---- Bastoncino: impugnatura a sinistra ---- */
const bend=(m,L)=>m.p_sha==='gs'?x=>x<L*.3?0:-34*Math.sin(Math.PI*Math.pow((x-L*.3)/(L*.7),.9))*(L/1200):m.p_sha==='dh'?x=>x<L*.22?0:(-62*Math.sin(Math.PI*(x-L*.22)/(L*.78))+16*Math.sin(2*Math.PI*(x-L*.22)/(L*.78)))*(L/1200):()=>0;
function shaftG(m,o={}){
  const S=space(m),{L,H}=S,g=m.gfx,id='p'+(++uid),x0=L*.1,x1=L-46,t2=m.p_adj==='t2'||m.p_adj==='t3',h=x=>t2&&x>L*.5?(m.p_adj==='t3'&&x>L*.75?H*.7:H*.84):H*(1-.16*Math.max(0,(x-L*.55)/(L*.45)));
  let p='M'+x0+' '+-H,b='';for(let i=0;i<=40;i++){const x=x0+(x1-x0)*i/40;p+=`L${x.toFixed(1)} ${(-h(x)).toFixed(1)}`;b=`L${x.toFixed(1)} ${h(x).toFixed(1)}`+b}p+=b+'Z';
  return `<clipPath id="${id}"><path d="${p}"/></clipPath><g clip-path="url(#${id})">${art(m,S,id,o)}<rect x="0" y="${-H}" width="${L}" height="${H*.62}" fill="#fff" opacity="${g.fin==='opaca'?.05:.22}"/><rect y="${H*.42}" width="${L}" height="${H*.6}" fill="#000" opacity=".2"/></g><path d="${p}" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="2.5"/>`;
}
function poleG(m,o={}){
  const S=space(m),{L,H}=S,g=m.gfx,f=bend(m,L),id='q'+(++uid),gr=esc(g.cs),ba=esc(g.cb),str=esc(g.ct),ln='stroke="#000" stroke-opacity=".5" stroke-width="3" stroke-linejoin="round"',N=m.p_sha==='st'?1:26;
  const sh=shaftG(m,o);let body=sh;
  if(N>1){body=`<defs><g id="${id}">${sh}</g></defs>`;for(let i=0;i<N;i++){const a=L*i/N,b=L*(i+1)/N,k=(f(b)-f(a))/(b-a);body+=`<g transform="matrix(1 ${k.toFixed(4)} 0 1 0 ${(f(a)-k*a).toFixed(2)})"><clipPath id="${id}_${i}"><rect x="${a-.6}" y="${-H-4}" width="${b-a+1.2}" height="${2*H+8}"/></clipPath><g clip-path="url(#${id}_${i})"><use href="#${id}"/></g></g>`}}
  const R=P('p_bas',m.p_bas).r*1.9,xb=L-78,yb=f(xb),j=x=>`<rect x="${x-20}" y="${f(x)-H-7}" width="46" height="${2*H+14}" rx="6" fill="#1a1d20" ${ln}/><path d="M${x-8} ${f(x)-H-7}h26v-13h-20z" fill="${gr}" ${ln}/>`,long=m.p_gri==='long',s=H/27;
  const grip=`<g transform="scale(1 ${Math.max(.8,s)})">${long?`<rect x="150" y="-34" width="170" height="68" rx="16" fill="${gr}" ${ln}/><path d="M180 -32v64M210 -32v64M240 -32v64M270 -32v64" stroke="#000" stroke-opacity=".28" stroke-width="5"/>`:''}<path d="M-18 -40Q-36 -8 -14 38Q0 50 24 42L150 34Q166 30 164 0T150 -34L58 -36Q36 -52 12 -50Q-8 -52 -18 -40z" fill="${gr}" ${ln}/><path d="M48 41q6-14 0-24M78 39q6-14 0-24M108 37q6-14 0-24" stroke="#000" stroke-opacity=".4" stroke-width="6" fill="none"/>${m.p_gri==='cork'?`<path d="M44 -28L146 -24V-6L44 -8z" fill="#c79a63"/>`:m.p_gri==='duo'?`<path d="M40 -30L146 -26V-8L40 -10z" fill="${esc(g.c2)}"/>`:''}</g>`;
  const strap={no:'',web:`<path d="M6 40C-10 130 90 170 128 110S70 60 30 44" fill="none" stroke="${str}" stroke-width="13" stroke-linecap="round"/>`,pad:`<path d="M6 40C-10 140 96 184 138 118S74 62 30 44" fill="none" stroke="${str}" stroke-width="25" stroke-linecap="round"/><path d="M14 74C24 138 90 154 122 112" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="4" stroke-dasharray="8 7"/>`,
    rel:`<path d="M6 40C-10 130 90 170 128 110S70 60 30 44" fill="none" stroke="${str}" stroke-width="16" stroke-linecap="round"/><rect x="0" y="36" width="34" height="24" rx="5" fill="#d8232a" ${ln}/>`,trg:`<path d="M-8 34L-2 62H34L42 36z" fill="#1a1d20" ${ln}/><circle cx="16" cy="54" r="9" fill="${str}"/><path d="M18 62C30 130 112 150 128 100S86 66 60 74" fill="none" stroke="${str}" stroke-width="19" stroke-linecap="round"/>`}[m.p_str];
  const bas=m.p_bas==='con'?`<path d="M${xb-26} ${yb-R*.75}L${xb+36} ${yb-H*.6}V${yb+H*.6}L${xb-26} ${yb+R*.75}z" fill="${ba}" ${ln}/>`:`<ellipse cx="${xb}" cy="${yb}" rx="${10+R*.12}" ry="${R}" fill="${ba}" ${ln}/><ellipse cx="${xb-4}" cy="${yb}" rx="${4+R*.05}" ry="${R*.72}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4"/>${m.p_bas==='swp'?`<circle cx="${xb}" cy="${yb}" r="8" fill="#ffe14a"/>`:''}`;
  return `<g>${m.p_gua==='hand'?`<path d="M-12 -44C-70 -150 60 -176 170 -122L196 -36" fill="none" stroke="#1a1d20" stroke-width="28" stroke-linecap="round"/><path d="M-12 -44C-70 -150 60 -176 170 -122L196 -36" fill="none" stroke="${esc(g.c2)}" stroke-width="16" stroke-linecap="round"/>`:''}${body}
  <path d="M${L-48} ${f(L-48)-H*.62}L${L-14} ${f(L-20)-7}L${L} ${f(L)}L${L-14} ${f(L-20)+7}L${L-48} ${f(L-48)+H*.62}z" fill="${m.p_tip==='st'?'#9aa4ab':'#4a5157'}" ${ln}/>${m.p_tip==='fx'?`<rect x="${L-64}" y="${f(L-60)-H*.66}" width="20" height="${H*1.32}" fill="#ffe14a"/>`:''}${bas}${m.p_adj==='t2'?j(L*.5):m.p_adj==='t3'?j(L*.5)+j(L*.75):m.p_adj==='fo'?[.4,.68].map(q=>`<rect x="${L*q-16}" y="${f(L*q)-H-5}" width="32" height="${2*H+10}" rx="4" fill="#1a1d20" ${ln}/>`).join(''):''}${strap}${grip}</g>`;
}
/* Sezione dell'asta: diametro e spessore in scala 12:1 */
function tubeSvg(m){
  const r=m.dia*4.2,t={a5:1.35,a7:1.15,fg:1.9,hy:1.3,cf:1.5,ti:.95}[m.p_mat]*7,c={a5:'#b9c3cc',a7:'#8f9ba5',fg:'#d8e6de',hy:'#8f9ba5',cf:'#23272b',ti:'#c9b9a2'}[m.p_mat],ti=m.dia*KP;
  return `<svg viewBox="0 0 450 172" role="img" aria-label="Sezione dell'asta"><g transform="translate(96 86)"><circle r="${r}" fill="${c}" stroke="var(--ink)" stroke-width="2"/>${m.p_mat==='cf'||m.p_mat==='hy'?`<circle r="${r-t*.35}" fill="none" stroke="#6d757c" stroke-width="2" stroke-dasharray="4 4"/>`:''}<circle r="${r}" fill="none" stroke="${esc(m.gfx.c1)}" stroke-width="4"/><circle r="${r-t}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.5"/><path d="M${-r} 0H${r}" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 4"/></g><g font-size="17" fill="var(--ink)"><text x="196" y="66" font-weight="700">Diametro ${m.dia} mm</text><text x="196" y="92">${P('p_mat',m.p_mat).n}</text><text x="196" y="118">${P('p_adj',m.p_adj).n}</text></g></svg>`;
}
/* Punti di contatto con la neve: rotella vista dall'alto */
function basketSvg(m){const b=P('p_bas',m.p_bas),r=b.r*1.45;return `<svg viewBox="0 0 450 172" role="img" aria-label="Rotella dall'alto"><g transform="translate(96 86)"><circle r="${r}" fill="${esc(m.gfx.cb)}" stroke="var(--ink)" stroke-width="2"/>${m.p_bas==='con'?'':[0,60,120,180,240,300].map(a=>`<circle cx="${r*.62}" r="${r*.2}" fill="var(--bg)" transform="rotate(${a})"/>`).join('')}<circle r="8" fill="#4a5157" stroke="var(--ink)"/></g><g font-size="17" fill="var(--ink)"><text x="196" y="78" font-weight="700">${b.n}</text><text x="196" y="104">Diametro ${b.r*2} mm</text></g></svg>`}

/* ---- Viste comuni ---- */
const prodG=(m,o)=>({ski:skiG,boot:bootG,pole:poleG})[kind(m)](m,o);
const VIEWS={ski:m=>[['Di lato',sideSvg(m)],['Sezione',crossSvg(m)],['Soletta',baseSvg(m)]],boot:m=>[['Pianta',lastSvg(m)],['Risposta alla spinta',flexSvg(m)]],pole:m=>[['Asta',tubeSvg(m)],['Rotella',basketSvg(m)]]};
function thumb(m){const k=kind(m);if(k==='boot')return `<svg class="tb" viewBox="20 -330 460 650" role="img" aria-label="${esc(m.name)}">${bootG(m)}</svg>`;
  const S=space(m);if(k==='ski'){const h=S.H*2+14;return `<svg class="tl" viewBox="-10 ${-h/2} ${boxL(m)+20} ${h}" role="img" aria-label="${esc(m.name)}">${skiG(m)}</svg>`}
  const t=m.p_gua==='hand'?170:m.p_sha==='dh'?100:62;return `<svg class="tl" viewBox="-60 ${-t} ${boxL(m)+80} ${t+165}" role="img" aria-label="${esc(m.name)}">${poleG(m)}</svg>`}
/* Tele per disegnare: due metà per sci e bastoncini, un pezzo solo per lo scarpone */
function canvases(m){const S=space(m);if(S.k==='boot')return [{vb:'20 -330 460 650',g:bootG(m)}];const h=S.k==='pole'?S.H*2+22:S.H*2+16,g=S.k==='pole'?shaftG(m):skiG(m,{bind:0});return [0,1].map(i=>({vb:`${i?S.L/2-10:-10} ${-h/2} ${S.L/2+20} ${h}`,g}))}

/* Scena della sede: i tuoi prodotti nella neve */
function scene(ms){
  const sl=ms.slice(0,8),step=Math.min(150,960/Math.max(1,sl.length));
  return `<svg class="scene" viewBox="0 0 1200 430" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="var(--b)"/><stop offset="1" stop-color="var(--b2)"/></linearGradient></defs><rect width="1200" height="430" fill="url(#sky)"/>
  <circle cx="930" cy="96" r="44" fill="#fff" opacity=".85"/>
  <path d="M0 300L120 180 190 226 330 92 420 190 480 150 640 288 760 170 850 226 1010 104 1110 210 1200 160V430H0z" fill="#fff" opacity=".3"/>
  <path d="M330 92L420 190 392 214 350 176 330 206 296 168 262 196 240 178zM1010 104L1110 210 1066 214 1030 178 1004 204 968 172 936 190 922 174z" fill="#fff" opacity=".75"/>
  <path d="M0 356Q180 262 380 318T760 300 1200 306V430H0z" fill="#fff" opacity=".55"/><g fill="#14323a" opacity=".55">${Array.from({length:22},(_,i)=>{const x=20+i*56+(i%3)*9,h=26+(i*7)%22,y=330+((i*13)%18);return `<path d="M${x} ${y}l${h*.32} 0l-${h*.32}-${h}l-${h*.32} ${h}z"/>`}).join('')}</g>
  <path d="M0 372Q300 326 640 366T1200 350V430H0z" fill="#fff"/>
  ${sl.map((m,i)=>{const kd=kind(m),x=600+(i-(sl.length-1)/2)*step,a=(i%2?3:-3),sh=`<path d="M${x-14} 398l150 14-130 6z" fill="#7fa3ad" opacity=".45"/>`;
    if(kd==='boot'){const k=.19*bootScale(m);return sh+[0,1].map(j=>`<g transform="translate(${x-46+j*46} ${404-306*k+j*4}) scale(${k})">${bootG(m)}</g>`).join('')}
    const L=space(m).L,k=kd==='pole'?.19:.185;return sh+[0,1].map(j=>`<g transform="translate(${x+j*(kd==='pole'?26:31)} ${404-L*k*.98}) rotate(${90+a+j*2}) scale(${k} ${kd==='pole'?k*.8:k*.72})">${prodG(m,{sw:5})}</g>`).join('')}).join('')}
  <path d="M0 412Q300 390 620 406T1200 398V430H0z" fill="#eef5f6"/></svg>`;
}
