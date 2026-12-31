/* Foto dei prodotti: una pagina da catalogo in SVG, trasformata in PNG nel browser.
   I caratteri si incorporano nell'immagine, così le scritte restano quelle scelte */
const PHB={neve:'Neve',marca:'Colore del marchio',scuro:'Scuro',niente:'Trasparente'};
const PHW=1200, PHH=1500;
const phSafe=s=>nKey(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'prodotto';
/* Righe del nome: va a capo fra le parole e sta sempre nella larghezza data */
const phText=(t,x,y,w,max,at,em=.5)=>{const b=wrapT(t,w/em,max);return {h:b.l.length*b.fs*1.02,s:b.l.map((q,i)=>`<text x="${x}" y="${(y+b.fs*.8+i*b.fs*1.02).toFixed(1)}" font-size="${b.fs.toFixed(1)}" ${at}>${esc(q)}</text>`).join('')}};
/* v: disegni del prodotto {vb,g}; sp: righe [voce,valore]; o.bg sfondo, o.tx 0 = solo prodotto; col = colore del marchio */
function photoSvg(m,v,sp,o){
  const k=kind(m),long=k==='ski'||k==='pole',tx=o.tx!==0,c=G.co.color,dk=o.bg==='scuro'||(o.bg==='marca'&&o.lt),ink=dk?'#ffffff':'#14181b',mu=dk?'#ffffffb8':'#14181bb0',F=fontOf(G.co.f);
  const bg=o.bg==='niente'?'':o.bg==='marca'?`<rect width="${PHW}" height="${PHH}" fill="${c}"/><path d="M0 ${PHH}V980L260 760 430 900 720 560 960 820 1080 720 1200 830V${PHH}z" fill="#fff" opacity=".12"/>`:o.bg==='scuro'?`<radialGradient id="phb" cx=".6" cy=".38" r=".8"><stop offset="0" stop-color="#5d6b73"/><stop offset="1" stop-color="#14181b"/></radialGradient><rect width="${PHW}" height="${PHH}" fill="url(#phb)"/><path d="M0 ${PHH}V980L260 760 430 900 720 560 960 820 1080 720 1200 830V${PHH}z" fill="#fff" opacity=".05"/>`:`<linearGradient id="phb" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8ea"/></linearGradient><rect width="${PHW}" height="${PHH}" fill="url(#phb)"/><path d="M0 ${PHH}V980L260 760 430 900 720 560 960 820 1080 720 1200 830V${PHH}z" fill="#fff" opacity=".75"/>`;
  const vbx=v.map(q=>q.vb.split(' ').map(Number)),put=(q,i,x,y,w,h)=>`<svg x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="${q.vb}" overflow="visible">${q.g}</svg>`;
  const mark=(x,y,z)=>`<g transform="translate(${x+z/2} ${y+z/2}) scale(${(z/100).toFixed(3)})">${logo(G.co.logo,ink,G.co.name,G.co.f)}</g>`,ff=`font-family="'Barlow Condensed',sans-serif" font-weight="800" font-style="italic" fill="${ink}"`,fb=`font-family="Barlow,sans-serif" font-weight="600"`;
  const co=(x,y,w,z)=>{const fs=Math.min(z*.62,(w-z-20)/(G.co.name.length*F[2]*1.05));return mark(x,y,z)+`<text x="${x+z+20}" y="${(y+z/2+fs*.36).toFixed(1)}" font-size="${fs.toFixed(1)}" font-family="'${F[0]}','Barlow Condensed',sans-serif" ${F[1]} fill="${ink}">${esc(G.co.name)}</text>`};
  let body='';
  if(long){
    const x0=tx?610:80,W=tx?520:PHW-160,H=PHH-140,s=Math.min(H/vbx[0][3],(W-40)/2/vbx[0][2]),w=vbx[0][2]*s,h=vbx[0][3]*s,gap=Math.min(k==='ski'?46:20,W-2*w),l=x0+(W-2*w-gap)/2;
    body=v.slice(0,2).map((q,i)=>put(q,i,l+i*(w+gap),70+(H-h)/2,w,h)).join('');
    if(tx){const n=phText(m.name,70,300,500,150,ff);body+=co(70,80,500,100)+n.s+`<text x="70" y="${(300+n.h+52).toFixed(0)}" font-size="36" ${fb} fill="${mu}">${esc(SEG[m.seg].n)}</text>`+sp.map(([a,b],i)=>{const y=PHH-90-(sp.length-1-i)*92,f=Math.min(40,480/(String(b).length*.52));return `<text x="70" y="${y-42}" font-size="26" ${fb} fill="${mu}">${esc(a)}</text><text x="70" y="${y}" font-size="${f.toFixed(1)}" ${fb} fill="${ink}">${esc(b)}</text>`}).join('')}
  }else{
    const H=tx?860:PHH-160,W=PHW-160,n2=v.length>1,s=Math.min(H/vbx[0][3],(n2?W*.62:W)/vbx[0][2]),w=vbx[0][2]*s,h=vbx[0][3]*s,y=(tx?200:80)+(H-h)/2;
    body=n2?put(v[1],1,PHW-80-w,y,w,h)+put(v[0],0,80,y,w,h):put(v[0],0,(PHW-w)/2,y,w,h);
    if(tx){const n=phText(m.name,70,1100,620,130,ff),q=Math.min(sp.length,4);body+=co(70,70,1060,100)+n.s+`<text x="70" y="${(1100+n.h+48).toFixed(0)}" font-size="34" ${fb} fill="${mu}">${esc(SEG[m.seg].n)}</text>`+sp.slice(0,q).map(([a,b],i)=>{const yy=1160+i*88,f=Math.min(36,400/(String(b).length*.52));return `<text x="740" y="${yy-38}" font-size="24" ${fb} fill="${mu}">${esc(a)}</text><text x="740" y="${yy}" font-size="${f.toFixed(1)}" ${fb} fill="${ink}">${esc(b)}</text>`}).join('')}
  }
  return {w:PHW,h:PHH,g:bg+body};
}
const phWrap=(p,st='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${p.w} ${p.h}" width="${p.w}" height="${p.h}">${st?`<style>${st}</style>`:''}${p.g}</svg>`;
/* Caratteri usati nel disegno, con le sole lettere che servono, scritti dentro l'immagine */
const phCss={};
async function phFonts(svg){
  const fam=[...new Set([...svg.matchAll(/font-family="(?:'([^']+)'|([A-Z][^",]*))/g)].map(q=>q[1]||q[2]))],txt=[...new Set([...svg.matchAll(/>([^<]+)<\/text>/g)].map(q=>q[1].replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&lt;|&gt;/g,'')).join(''))].join('');if(!fam.length||!txt)return '';
  const f=fam.map(n=>{const F=n==='Barlow'?['Barlow','font-weight="600"']:Object.values(FONTS).find(x=>x[0]===n);if(!F)return '';const w=(F[1].match(/weight="(\d+)/)||[])[1],it=F[1].includes('italic');return 'family='+n.replace(/ /g,'+')+(it?`:ital,wght@1,${w||400}`:w?`:wght@${w}`:'')}).filter(Boolean),u='https://fonts.googleapis.com/css2?'+f.join('&')+'&text='+encodeURIComponent(txt);
  if(phCss[u]!==undefined)return phCss[u];const ab=new AbortController(),t=setTimeout(()=>ab.abort(),8000);
  try{let c=await (await fetch(u,{signal:ab.signal})).text();const l=[...new Set([...c.matchAll(/url\((https:[^)]+)\)/g)].map(q=>q[1]))];await Promise.all(l.map(async a=>{const b=await (await fetch(a,{signal:ab.signal})).blob(),d=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});c=c.replaceAll(a,d)}));return phCss[u]=c}
  catch(e){return ''}finally{clearTimeout(t)}
}
/* Da disegno a PNG; k ingrandisce i punti. Alcuni browser caricano i caratteri un attimo dopo l'immagine: si aspetta e si ridisegna */
async function photoPng(p,k=1.5){
  const svg=phWrap(p,await phFonts(phWrap(p))),i=new Image(),wait=t=>new Promise(r=>setTimeout(r,t));i.width=p.w;i.height=p.h;i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await i.decode();
  const c=document.createElement('canvas');c.width=p.w*k;c.height=p.h*k;const x=c.getContext('2d');x.drawImage(i,0,0,c.width,c.height);await wait(150);x.clearRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('png')),'image/png'));
}
/* Foto di gruppo: la scena della sede con i colori del marchio scritti dentro */
const photoAll=(ms,c,c2)=>{const s=scene(ms).replace(/var\(--b2\)/g,c2).replace(/var\(--b\)/g,c);return {w:1200,h:430,g:s.replace(/^<svg[^>]*>|<\/svg>$/g,'')}};
